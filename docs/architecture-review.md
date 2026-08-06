# Architecture & Design Review — tiptap-playground

**Date**: 2026-08-06
**Scope**: `packages/editor` (library) and `apps/playground` (host), reviewed against `docs/requirements.md`, `CLAUDE.md`, and the code as it stands on `main` (`fe04928`).
**Lens**: modularity first, then implementation correctness, then design/UX.

---

## 1. Verdict

The architecture is sound in its *intent* and unusually disciplined for a playground: driver injection, a permission gateway, mode segregation, and an audit trail are all real, not decorative. The problem is that the **module contract is narrower than what a feature actually needs**, so every feature added since the contract was written has leaked into central files. The stated invariant in `CLAUDE.md` —

> Adding a new feature = create `extensions/<feature>/index.ts`, export the module, append it to `defaultExtensionModules`. **No other file needs to change.**

— is not true today. Adding the Comments module required edits to at least five central files. The fix is not a rewrite; it is widening the contract so the leaks have a legitimate place to go.

Second-order problem: **the library has no styling contract of its own**. Every design token it consumes is defined only in the host app's `globals.css`, and the `./styles.css` entry the package advertises does not exist. A second host would render a broken editor.

---

## 2. What is genuinely good

Worth naming, because the fixes below should not disturb it.

- **`EditorExtensionContext` as the single injection seam.** One object carries user, mode, drivers, policy, and events. Modules read slices. This is the right shape.
- **`TemplateStructureGuard`** ([TemplateStructureGuard.ts:82](packages/editor/src/extensions/template-guard/TemplateStructureGuard.ts:82)) is careful work: it inspects step maps rather than selections, distinguishes frame removal from content edits, routes `editableField` edits to `canFillField` instead of `canModifyStructure`, and — importantly — *lets remote Yjs transactions through* rather than vetoing them into divergence. It also emits `permission.denied` and writes audit entries on every denial, which closes design gap C2/M1.
- **`defaultPermissionPolicy` deriving structural rules from mode**, so the guard has a sane default without the host writing any policy.
- **Extension name-collision detection** in `buildTiptapExtensions` ([registry.ts:24](packages/editor/src/core/registry.ts:24)) — a real hazard in TipTap, handled.
- **`peerDependenciesMeta` marking `yjs` and `@react-pdf/renderer` optional**, with `collaborationModule` and `commentsModule` self-disabling via `enabled()` when their driver is absent. That is the correct optional-dependency pattern.
- Track-change marks use underline + strikethrough alongside colour, satisfying NFR-02.

---

## 3. Modularity — the core ask

### M-1 · The module contract covers 2 of the ~7 extension points a feature needs

`EditorExtensionModule` exposes `tiptap` and `toolbar`. A real feature also needs to contribute slash-command entries, UI surfaces, export mappings, driver slots, event names, policy gates, and lifecycle hooks. Today each of those is a central file a module author must edit:

| A module needs to… | Where it actually lives today | Evidence |
|---|---|---|
| Add a `/` palette entry | Hardcoded in the slash-command module | `section` and `editableField` entries are authored inside [slash-command/index.ts:89-140](packages/editor/src/extensions/slash-command/index.ts:89) |
| Render floating / panel UI | Hardcoded in the `Editor` component | `Editor.tsx` name-sniffs the extension list for `"pages"` and `"comments"` to decide what to mount — [Editor.tsx:135-160](packages/editor/src/react/Editor.tsx:135) |
| Contribute a Word mapping | Central default-schema table | [word-export/docx/defaultSchema/blocks.ts](packages/editor/src/extensions/word-export/docx/defaultSchema/blocks.ts), wired with `as any` in [serializer.ts:19-22](packages/editor/src/extensions/word-export/serializer.ts:19) |
| Contribute a PDF mapping | Central `switch (node.type)` | [pdf-export/serializer.tsx:196](packages/editor/src/extensions/pdf-export/serializer.tsx:196) |
| Add a driver | Add a field to `EditorDrivers` | `threadStore?: ThreadStore` in [types.ts:53](packages/editor/src/core/types.ts:53) |
| Emit a new event | Add a key to `EditorEventMap` | [events.ts:14](packages/editor/src/core/events.ts:14) |
| Add a permission gate | Add a method to `PermissionPolicy` | [policy.ts:72](packages/editor/src/core/policy.ts:72) |
| Hook `onCreate` / `onDestroy` | **No hook exists** — the module monkey-patches TipTap | [comments/index.ts:24-48](packages/editor/src/extensions/comments/index.ts:24), whose own comment admits: *"We do this via config patching because the EditorExtensionModule API doesn't expose onCreate/onDestroy."* |

Note the exporters degrade *gracefully* for unknown container nodes — both unwrap children and drop the wrapper ([docxExporter.ts:116](packages/editor/src/extensions/word-export/docx/docxExporter.ts:116), [serializer.tsx:279](packages/editor/src/extensions/pdf-export/serializer.tsx:279)), which is why `section`/`editableField` export correctly and satisfies REQ-EX-03. But a module introducing a node that *should* render (a callout, a signature block) has no way to say so, and will silently vanish from both exports.

**Recommendation — widen the contract:**

```ts
export interface EditorExtensionModule {
  id: string;
  name: string;
  description?: string;
  enabled?: (ctx: EditorExtensionContext) => boolean;

  tiptap?: (ctx: EditorExtensionContext) => AnyExtension[];
  toolbar?: (ctx: EditorExtensionContext) => ToolbarItem[];

  // NEW — each removes one central-file edit:
  slashItems?: (ctx: EditorExtensionContext) => SlashItem[];
  surfaces?:   (ctx: EditorExtensionContext) => EditorSurface[]; // { slot, render }
  panels?:     (ctx: EditorExtensionContext) => PanelDescriptor[];
  exporters?: {
    docx?: DocxBlockMapping;
    pdf?:  PdfBlockMapping;
  };
  lifecycle?: {
    onCreate?:  (ctx: EditorExtensionContext, editor: Editor) => void | (() => void);
    onDestroy?: (ctx: EditorExtensionContext, editor: Editor) => void;
  };
}
```

`EditorSurface` should be slot-keyed (`"floating" | "below-content" | "status-bar" | "gutter"`), so `Editor.tsx` renders `surfaces.filter(s => s.slot === "floating")` instead of hardcoding `FloatingCommentComposer` and `EditorStatusBar`.

**And make the three closed registries open**, using the declaration-merging pattern the codebase already uses for `CustomEditorFeatures`:

- `EditorDrivers` → an index-signature base plus `declare module` augmentation from each module's own file.
- `PermissionPolicy` → collapse to `can(action: PolicyAction, ctx): PolicyDecision` over a module-augmented `PolicyActionMap`, keeping the current named methods as thin typed helpers for source compatibility.
- `EditorEventMap` → module-augmented the same way.

The payoff: `commentsModule` declares its own `threadStore` driver, its own `comment.added` / `comment.resolved` events, and its own `canComment` / `canResolveComment` gates, entirely inside `extensions/comments/`. Then `CLAUDE.md`'s invariant becomes true.

### M-2 · Layering inversion: the "UI-agnostic core" imports React

The package describes itself as a *"driver-injected, UI-agnostic core with optional React bindings"*, and `react.ts` claims *"the core library doesn't import this module at all."* Both are false:

- **10 of 17 extension modules** import from `../../react/icons` (comments, section, editable-field, word-export, pdf-export, versioning, core-formatting, multi-column, block-instruction, track-changes).
- `ToolbarItem.icon` is typed `ReactNode` in `core/types.ts` — React types are in the core contract.
- `index.ts` re-exports `./extensions`, so importing the *non-React* entrypoint transitively pulls in `react/icons.tsx`.

**Recommendation**: make `icon` a string token (`icon: "bold"`) resolved by the React `Toolbar` through an icon registry the host can override. Move `icons.tsx` behind the `/react` entrypoint. This also gives hosts icon-set theming for free — currently impossible.

There is one reverse dependency too: `react/PagesControls.tsx` imports `PageFormat` from `../extensions/pages`. Type-only, so harmless, but it belongs in `core/`.

### M-3 · Toolbar composition is positional, not declarative

`buildToolbarItems` ([registry.ts:39](packages/editor/src/core/registry.ts:39)) inserts a divider between any two modules that both contribute. Modules *also* push their own dividers — `trackChangesModule` opens with `{ kind: "divider", id: "review-divider" }` and `commentsModule` with `comments-divider`. The result is **two adjacent dividers** at those boundaries.

More structurally: ordering is purely a function of array order in `extensions/index.ts`. There is no `group`, no `order`, no overflow menu, and no mode filter at the toolbar layer — mode filtering is each module returning `[]` from `toolbar()`, which works but scatters the policy.

**Recommendation**: give `ToolbarItem` a `group: "format" | "structure" | "review" | "export"` and an `order: number`; let `buildToolbarItems` sort, group, and emit exactly one divider per group boundary; drop module-authored dividers. Add an overflow menu — the strip already sets `overflow-x` with hidden scrollbars, which is a poor pattern at narrow widths.

### M-4 · Styling is split three ways, and the library ships no tokens

Three coexisting mechanisms:

1. **CSS Modules** — the well-behaved case (`Toolbar.module.css`, `SectionView.module.css`, …).
2. **Runtime `<style>` injection into `document.head`** — five sites: [collaboration/index.ts:66](packages/editor/src/extensions/collaboration/index.ts:66), [slash-command/SlashCommand.ts:101](packages/editor/src/extensions/slash-command/SlashCommand.ts:101), [pages/Pages.ts:164](packages/editor/src/extensions/pages/Pages.ts:164), [TrackChangesOverlay.ts:212](packages/editor/src/extensions/track-changes/TrackChangesOverlay.ts:212), [BlockInstruction.ts:69](packages/editor/src/extensions/block-instruction/BlockInstruction.ts:69). These are global, unscoped, and un-overridable by the host.
3. **Inline styles with hardcoded hex** — [BlockInstruction.ts:183-200](packages/editor/src/extensions/block-instruction/BlockInstruction.ts:183) hardcodes `#3b5ea6` and `rgba(37,99,235,0.10)` directly onto the element. **This ignores the token layer entirely, so block instructions do not adapt to dark mode.**

And the ownership is inverted: track-change mark styling lives in `react/Editor.module.css:171-185`, not with the track-changes module.

Meanwhile the library defines **zero** design tokens — every `var(--accent)`, `var(--fg)`, `var(--border)` it uses resolves only because `apps/playground/app/globals.css` happens to define them. `package.json` advertises `"./styles.css": "./src/react/styles.css"`, **and that file does not exist**, so `import "@tiptap-playground/editor/styles.css"` fails today.

**Recommendation**:
- Create the promised `react/styles.css` with a `:root` token layer (default light + `prefers-color-scheme: dark`), namespaced `--tpe-*` with fallbacks to the unprefixed names so the playground keeps working.
- Convert all five injection sites to static CSS imported from the module folder; keep injection only for genuinely dynamic per-user values (collab caret colours), and scope those to a CSS custom property set on the element rather than a global rule.
- Replace every hardcoded hex with a token.
- Co-locate each module's CSS with the module.

### M-5 · Host UI is not composable either

`RightPanel.tsx` hardcodes `"versions" | "comments" | "json"` and reaches into `tiptapEditor.storage.comments.pendingComment` on every transaction to auto-switch tabs. Once modules can contribute `panels`, this becomes a generic tab host driven by the registry — and the storage-sniffing becomes an event subscription.

Minor, but worth noting: a raw JSON inspector sits at the same nav level as user-facing features. It is a developer affordance and should be behind a dev flag.

---

## 4. Implementation issues

### I-1 · `pnpm typecheck` fails on `main` — and there are zero tests

```
src/extensions/block-instruction/BlockInstruction.ts(241,11): error TS2322
```

`props.attributes` returns `{} | { class: string }`, which does not satisfy `{ [name: string]: string }`. One-line fix (annotate the return as `Record<string, string>`).

More significant: **the repository contains no test files at all** — no `*.test.*`, no `*.spec.*`, no test runner in any `package.json`, and no CI workflow. For a system whose selling point is a permission gateway and an audit trail, the absence of tests around `TemplateStructureGuard`, `defaultPermissionPolicy`, and the track-changes accept/reject paths is the single largest risk in the repo. Those three are pure-ish functions over ProseMirror state and are very testable.

**Recommendation**: add Vitest, a CI workflow running `typecheck` + `test` + `lint`, and start with:
- `TemplateStructureGuard`: table-driven cases over (mode, container type, `mutableContent`, step kind) → allowed/denied + expected `permission.denied` payload.
- `defaultPermissionPolicy`: the mode × container matrix.
- Track changes: accept/reject one `changeId`, accept-all, reject-all, and `canActOnChange` role gating.

### I-2 · Broken package export

`"./styles.css": "./src/react/styles.css"` points at a non-existent file (see M-4).

Also worth flagging: the package publishes raw `.ts`/`.tsx` from `src/` as `main`/`module`/`types` with no build step. That works because Next transpiles the workspace, but it means the library cannot be consumed by any host that does not transpile `node_modules`, and CSS Modules resolution is bound to Next's loader conventions. If the library is meant to be portable (NFR-07 says it is), it needs a real build (tsup/unbuild) emitting ESM + `.d.ts` + a single bundled stylesheet.

### I-3 · The library owns `localStorage`, violating its own principle

`CLAUDE.md` principle 6: *"`localStorage`, HTTP calls, and websocket transports all live in `apps/playground/` — never in `packages/editor/`."*

[BlockInstruction.ts:24-45](packages/editor/src/extensions/block-instruction/BlockInstruction.ts:24) reads and writes `localStorage` under `tpe:block-instruction:show`. The inline comment argues it is a UI preference, not document data — fair, but the principle does not carve that out, and it makes the module non-SSR-safe and non-testable without a DOM. Introduce a tiny `preferences?: PreferenceStore` driver (get/set/subscribe) and default it to an in-memory implementation.

### I-4 · A global DOM event is used as an internal bus, and the editor re-renders on every keystroke

`BlockInstruction.toggleInstructions` dispatches `window.dispatchEvent(new CustomEvent("tpe-force-update"))` ([BlockInstruction.ts:152](packages/editor/src/extensions/block-instruction/BlockInstruction.ts:152)), which `Editor.tsx:124` listens for. There is already a typed `EditorEventBus` in context — use it.

Worse, in the same effect ([Editor.tsx:117-127](packages/editor/src/react/Editor.tsx:117)):

```ts
editor.on("transaction", () => setTick(t => t + 1));
```

This re-renders `Editor`, the whole `Toolbar`, `FloatingToolbar`, `FloatingCommentComposer`, and `EditorStatusBar` **on every ProseMirror transaction — i.e. every keystroke**. With collaboration on, remote transactions do it too. Replace with `useSyncExternalStore` subscriptions scoped to what each consumer actually reads (toolbar active-state, instruction visibility), or at minimum `useEditorState` with an equality-checked selector.

### I-5 · Async comment creation has no error path

[CommentsExtension.ts (`createCommentThread`)](packages/editor/src/extensions/comments/CommentsExtension.ts): `threadStore.createThread(...).then(...)` with no `.catch`, and the command returns `true` before the promise settles. If the store rejects (the REST-backed `RESTYjsThreadStore` certainly can), the user sees the composer close, no mark is applied, and nothing is reported — an unhandled rejection in the console is the only trace. Add rejection handling that emits `permission.denied`-style feedback (or a new `comment.failed` event) and restores the composer.

### I-6 · `syncOrphanMarks` mixes two document versions — worth verifying

[CommentsExtension.ts (`syncOrphanMarks`)](packages/editor/src/extensions/comments/CommentsExtension.ts) walks `state.doc` for positions but clamps `to` against `tr.doc.content.size - 1`, while accumulating `removeMark`/`addMark` steps into the same `tr`. `removeMark`/`addMark` do not shift positions, so this is probably benign in practice — but it is reading positions from one doc and applying them to another, and the `- 1` clamp is unexplained. Worth a test with several marks toggling orphan state in one pass. The `editor` parameter is also typed `{ view: { state: any; ... } }` rather than `Editor`.

### I-7 · Hand-rolled tooltip singleton in `Toolbar`

[Toolbar.tsx:16-151](packages/editor/src/react/Toolbar.tsx:16) is ~135 lines implementing positioning, flip, clamping, and show/hide timers by hand. Two problems: the timers (`showTimer`, `hideTimer`) and the DOM nodes are **module-level singletons**, so two mounted toolbars (the main editor plus the one inside `DiffView`) fight over one tooltip and one pair of timers; and the injected nodes are never removed from `document.body` on unmount. The docblock above `Toolbar` also still describes the old CSS-only approach ("CSS-driven tooltips via `data-tooltip` — no JS"), which the code contradicts.

Either scope the state per-instance via a ref, or take the dependency — this is exactly what Floating UI is for, and TipTap already pulls it in transitively.

### I-8 · The canonical docs have drifted, which actively misleads

`CLAUDE.md` instructs every session to start from it and from `docs/requirements.md`. Both now misstate the codebase:

| Doc claim | Reality |
|---|---|
| `CLAUDE.md` module table: Comments ❌ *Not implemented* | Implemented — `extensions/comments/`, `CommentsPanel`, `FloatingCommentComposer`, four `ThreadStore` drivers |
| `CLAUDE.md` module table: PDF export ❌ *Not implemented* | Implemented — `extensions/pdf-export/` |
| `CLAUDE.md` gap table: M4 *PDF export missing*, M2 *no inline accept/reject* | Both resolved |
| `docs/gap-analysis-and-plan.md`: REQ-CM-01…10 ❌ | Implemented |
| `docs/design-gap.md`: C1, C2, M1 🔴 Open | Largely addressed by `ModeBanner`, `PermissionToast`, and the guard's `permission.denied` emissions |
| `CLAUDE.md` repo layout | Omits `extensions/multi-column`, `extensions/block-audit`, `drivers/thread-store/` |

Also: `defaultExtensionModules` now includes `multiColumnModule` and `blockAuditModule`, neither of which appears in the module table.

**Recommendation**: fold the three overlapping docs into one status source. `requirements.md` stays canonical for *intent*; a single `docs/status.md` (generated or hand-maintained) tracks *coverage*; `CLAUDE.md` links to both rather than duplicating a table that goes stale. Add a CI check that every entry in `defaultExtensionModules` appears in the status table.

### I-9 · Accessibility NFRs are largely unimplemented

- **NFR-01** — zero occurrences of `aria-readonly`, `role="region"`, `role="textbox"`, or `aria-multiline` anywhere in `packages/editor/src`. Locked regions and sections are invisible to assistive technology.
- **NFR-04** — toolbar buttons are `28×28 px` ([Toolbar.module.css:44](packages/editor/src/react/Toolbar.module.css:44)); the requirement is ≥ 44×44. The `Toolbar` docblock states 28×28 as a design principle, which directly contradicts the NFR — one of the two needs to change, deliberately.
- **NFR-03** — slash palette keyboard navigation exists; screen-reader semantics (`role="listbox"`/`option`, `aria-activedescendant`) do not.
- NFR-02 is met.

### I-10 · Smaller items

- `defaultPermissionPolicy`'s no-op `evaluateCondition` `console.warn`s **on every call in document mode** ([policy.ts:154](packages/editor/src/core/policy.ts:154)). If conditional visibility ever runs per-render this floods the console. Warn once.
- `BlockInstruction.ts:77-78`: `function attachStyles() {}` / `function detachStyles() {}` — dead no-ops.
- `slash-command/SlashCommand.ts:308-311` and `TrackChangesOverlay.ts:359` build menus via `innerHTML` from item titles/descriptions and author names. Today those are all internal, but author display names originate from the collaboration provider — that is untrusted input reaching `innerHTML`. Switch to `textContent` / DOM construction.
- 14 `as any` casts in the library, concentrated in the comments lifecycle patch and the export serializers — both disappear once the contract is widened (M-1).

---

## 5. Design & UX

Ranked by impact on the two personas.

**D-1 · Template mode and document mode still share one flat toolbar.** `ModeBanner` closes the *labelling* gap (C1), but the toolbar is one strip in both modes with structure tools appended after formatting. Template authoring is a fundamentally different task — it deserves its own left rail or a distinct toolbar profile, not four extra buttons at the end of a formatting strip. This also completes REQ-TA-12/13 properly, rather than via each module returning `[]`.

**D-2 · Instructions are always-on chrome inside the page canvas, and they break in dark mode.** REQ-DA-04 asks for a clean document surface; REQ-DA-08 asks for instructions as a hover tooltip or info banner. Today every instructed block renders a permanent blue banner *inside* the A4 canvas, pushing content down and changing pagination. Combined with the hardcoded `#3b5ea6` (M-4), instructions are both intrusive and theme-broken.
Suggested: move instructions into the **page margin as a gutter marker** — a small dot or icon in the left margin, expanding to a popover on hover/focus. Keeps the document surface clean, keeps pagination honest, and reads as guidance rather than content. Keep the always-on rendering as an opt-in "show guidance" mode (the toggle already exists).

**D-3 · No presence avatars (REQ-CO-04).** Yjs awareness is wired and carries name + colour; nothing surfaces it. A row of avatar pills in `TopNav` is a small, high-visibility win — it is the single clearest signal that the collaboration story is real.

**D-4 · No page numbers (REQ-DA-03).** `Pages` already computes page boundaries and emits `tpe-page-footer-area`. Rendering an index in the footer is a decoration-level change.

**D-5 · No floating `+` at block boundaries (REQ-TA-01/06, gap M5).** The `/` palette is discoverable only to users who know it exists. A hover-revealed `+` in the gutter — next to the existing drag handle, which already tracks the hovered block — is the standard affordance and reuses machinery that is already there.

**D-6 · Per-block instruction and editable/read-only controls exist only on `section` and `editableField` (REQ-TA-07/08/09).** `BlockInstruction` adds the `instruction` attribute to paragraphs, headings, blockquotes, and code blocks, but there is **no UI to author it** on those types — a template author can only set instructions on the two node types with custom NodeViews. This is the largest functional gap in template authoring. A block property popover, anchored to the drag handle and opened from the gutter, would cover instruction + editability + block type in one surface.

**D-7 · Right panel mixes user features with a developer tool.** Versions / Comments / JSON at one nav level. Move JSON behind a dev flag.

**D-8 · Locked-region feedback is a toast.** `PermissionToast` correctly surfaces `permission.denied` (closing M1), but a toast in the corner is a weak response to "I clicked here and nothing happened." Pair it with an in-place cue: a brief outline pulse on the block that rejected the edit, using the `permission.denied` payload to locate it. Requires adding the blocked position to the event payload.

---

## 6. Suggested sequencing

Ordered so each step reduces the cost of the next.

**Phase 0 — stop the bleeding (hours)**
1. Fix the `BlockInstruction` type error; add CI running `typecheck` + `lint`.
2. Create `react/styles.css` with the token layer; the export map already promises it.
3. Reconcile `CLAUDE.md` / `design-gap.md` / `gap-analysis-and-plan.md` with reality (I-8).

**Phase 1 — make the contract honest (the modularity ask)**
4. `ToolbarItem.icon` → string token + icon registry; move `icons.tsx` behind `/react` (M-2).
5. Add `group` / `order` to `ToolbarItem`; centralise divider emission; delete module-authored dividers (M-3).
6. Add `lifecycle`, `slashItems`, and `surfaces` to `EditorExtensionModule`; delete the comments monkey-patch, the slash-command hardcoding, and the extension-name sniffing in `Editor.tsx` (M-1).
7. Open `EditorDrivers`, `EditorEventMap`, and `PermissionPolicy` to module augmentation; migrate `commentsModule` to declare its own driver, events, and gates as the proof case (M-1).

**Phase 2 — safety net**
8. Vitest + tests for `TemplateStructureGuard`, `defaultPermissionPolicy`, track-changes accept/reject (I-1).
9. Replace the transaction-rate `setTick` with scoped subscriptions (I-4); fix the tooltip singleton (I-7).
10. `preferences` driver for the instruction toggle (I-3); error path for comment creation (I-5); `innerHTML` → `textContent` (I-10).

**Phase 3 — design**
11. Instructions → margin gutter markers (D-2).
12. Template-mode toolbar profile / authoring rail (D-1).
13. Block property popover for instruction + editability on any block (D-6).
14. Presence avatars (D-3), page numbers (D-4), floating `+` (D-5).
15. Accessibility pass: NFR-01 landmarks, NFR-04 touch targets, NFR-03 palette semantics (I-9).

**Phase 4 — portability**
16. Real build step (tsup) emitting ESM + `.d.ts` + bundled CSS, so the library is consumable outside this monorepo (I-2, NFR-07).

---

## 7. The one-paragraph version

The bones are right: a single injection context, a real permission gateway, a careful structure guard. What is missing is that the module contract stopped at `tiptap` + `toolbar` while features kept needing more, so slash items, floating UI, export mappings, drivers, events, and policy gates all leaked into central files — and one module resorted to monkey-patching TipTap to get a lifecycle hook. Widen the contract along those seven axes, make the icon dependency a string token so the core stops importing React, ship the design tokens the library already assumes, and add tests around the guard and the policy. That turns `CLAUDE.md`'s "no other file needs to change" from an aspiration into a property of the system.
