# TipTap 3.x / ProseMirror Schema & Extension Model

This document explains the schema model underneath `packages/editor` — how TipTap
turns a set of extension configs into a ProseMirror `Schema`, what every field on
a node/mark spec does, the full extension builder API, and the concrete patterns
this repo already uses (with file references) so new modules can be added
consistently. Read this alongside `docs/requirements.md` (product intent) and the
"Architecture Principles" section of `CLAUDE.md` (driver injection, policy
gateway, module contract).

Versions in use here: `@tiptap/core` / `@tiptap/react` / `@tiptap/pm` **^3.22.4**
(`packages/editor/package.json`). ProseMirror itself is re-exported through
`@tiptap/pm/*` (`@tiptap/pm/state`, `@tiptap/pm/model`, `@tiptap/pm/view`,
`@tiptap/pm/transform`) — never install `prosemirror-*` packages directly, or
you'll get two copies of ProseMirror and duplicate-schema errors.

---

## 1. Mental model

ProseMirror is the engine: an immutable document tree, a `Schema` that decides
what's a legal document, and a transaction/plugin system that mutates state.
TipTap is a declarative layer on top: instead of hand-assembling one big
`Schema` object, you write many small `Extension` / `Node` / `Mark` configs and
TipTap merges them into a single ProseMirror schema + plugin list at editor
construction time.

```
Node.create({...})  ─┐
Mark.create({...})   ├─► TipTap merges configs ─► ProseMirror Schema + Plugin[] ─► EditorView
Extension.create({...})─┘
```

Every module in `packages/editor/src/extensions/*` is one or more of these
configs, wired together by `EditorExtensionModule.tiptap(ctx) => AnyExtension[]`
(`packages/editor/src/core/types.ts:126`) and assembled in
`packages/editor/src/extensions/index.ts`.

---

## 2. The document schema model

A ProseMirror `Schema` is just two maps: `nodes: {[name]: NodeSpec}` and
`marks: {[name]: MarkSpec}`. TipTap builds these maps from your `Node.create()` /
`Mark.create()` calls automatically (each config's `name`, `content`, `group`,
etc. become the spec).

### 2.1 NodeSpec fields (what every `Node.create({...})` can declare)

| Field | Meaning | Example in this repo |
|---|---|---|
| `name` | Unique node type name, referenced by content expressions and `editor.isActive(name)` | `"section"`, `"field"` |
| `content` | Content expression — what child nodes are legal, and in what order/quantity | `Section`: `"block+"` (`extensions/section/Section.ts:59`) |
| `group` | Named group(s) this node belongs to, so other nodes' `content` expressions can reference the group instead of every member type | `group: "block"` on `Section`, `EditableField`, `Column` |
| `inline` | `true` if this node lives inside text flow rather than being a block | `Field`: `inline: true` (`extensions/field/Field.ts:75`) |
| `atom` | `true` = opaque leaf; ProseMirror won't let the cursor step into its content, and default commands can't split/merge it | `Field`: `atom: true` — the node is filled/emptied only via `setFieldValue`, never by typing inside it |
| `attrs` | Attribute schema (name → `{ default, validate? }`); TipTap generates this from `addAttributes()` (§4.3) | see `SectionAttrs`, `FieldAttrs`, `ColumnData` |
| `marks` | Which marks are allowed on this node's inline content; omit = all, `""` = none | not overridden in this repo — StarterKit defaults apply |
| `defining` | When wrapping/lifting, this node's identity is preserved rather than merged away — you can't accidentally dissolve the wrapper by pressing Backspace at its edge | `Section`, `EditableField`: `defining: true` |
| `isolating` | Selections and gap-cursor navigation cannot cross this node's boundary; arrow keys / backspace stop at the edge instead of leaking into siblings | `Section`, `EditableField`, `Column`: `isolating: true` — this is what makes them behave like a locked frame |
| `selectable` | Whether the node can become a `NodeSelection` (click-select the whole node) | `Field`: `selectable: true` |
| `draggable` | Whether the node can be dragged via the drag handle | `Field`: `draggable: false` — you interact with the embedded control, not the frame |
| `code` | Preserve whitespace / disable mark-based decoration, used for code blocks | inherited from StarterKit's `codeBlock` |
| `parseDOM` / `parseHTML()` | Rules mapping incoming DOM → this node, used on paste/`setContent(html)` | every custom node defines `parseHTML()` |
| `toDOM` / `renderHTML()` | How the node serializes back to DOM/HTML (export, `getHTML()`) | every custom node defines `renderHTML()` |

Content expression syntax (same as raw ProseMirror):

```
"paragraph"        exactly one paragraph
"paragraph+"       one or more
"paragraph*"       zero or more
"paragraph?"       zero or one
"heading paragraph+"  a heading, then 1+ paragraphs, in that order
"(paragraph|blockquote)+"  either type, repeating
"block+"           one or more nodes tagged group: "block"
"inline*"          zero or more inline nodes (default for `content` on `paragraph`-like nodes)
```

The schema's `topNode` (usually `doc`) is the entry point; every other node
must be reachable through some legal nesting of content expressions or
`insertContent`/`parseHTML` will reject it.

### 2.2 MarkSpec fields (what every `Mark.create({...})` can declare)

| Field | Meaning | Example |
|---|---|---|
| `attrs` | Same shape as node attrs | `ChangeAttrs` on `Insertion`/`Deletion` (`extensions/track-changes/marks.ts`) |
| `inclusive` | Whether typing right after the mark's end continues the mark | `Insertion`/`Deletion`/`CommentMark`: `inclusive: false` — don't silently extend a tracked change or a comment highlight |
| `excludes` | Mark name(s) that cannot coexist with this one on the same range | `Insertion.excludes = "deletion"` and vice versa — a run of text is never simultaneously marked inserted and deleted |
| `keepOnSplit` | Whether the mark survives across a paragraph split (Enter) | `CommentMark`: `keepOnSplit: true` — a comment thread should keep annotating text after you press Enter inside it |
| `group` | Group membership (rarely used for marks) | — |
| `spanning` | Whether the mark is allowed to span multiple block nodes when serialized | default |
| `parseDOM` / `renderHTML()` | DOM round-trip, same idea as nodes | `Insertion` → `<ins data-track-change>`, `Deletion` → `<del data-track-change>` |

### 2.3 Attributes — the extra layer TipTap adds

Raw ProseMirror `attrs` are just `{ default }`. TipTap's `addAttributes()`
wraps that with `parseHTML`/`renderHTML` per attribute so you don't have to
hand-write a full `toDOM`/`parseDOM` pair:

```ts
addAttributes() {
  return {
    mutableContent: {
      default: false,
      parseHTML: (el) => el.getAttribute("data-mutable-content") === "true",
      renderHTML: (attrs) =>
        attrs.mutableContent ? { "data-mutable-content": "true" } : {},
    },
  };
}
```
(`extensions/section/Section.ts:94-100`)

`renderHTML` at the node level then calls `mergeAttributes(HTMLAttributes, {...})`
to fold all per-attribute HTML fragments together with any static attributes.

### 2.4 Global attributes — bolting attrs onto *other* nodes without editing them

`Extension.create({...}).addGlobalAttributes()` lets one module inject an
attribute definition onto node types it doesn't own. This is the repo's
canonical "extend without forking" pattern:

```ts
// extensions/block-instruction/BlockInstruction.ts:101-128
addGlobalAttributes() {
  return [{
    types: ["paragraph", "heading", "blockquote", "codeBlock"],
    attributes: {
      instruction: {
        default: null,
        keepOnSplit: false,
        parseHTML: (el) => el.getAttribute("data-instruction") || null,
        renderHTML: (attrs) => attrs.instruction ? { "data-instruction": attrs.instruction } : {},
      },
    },
  }];
}
```

`section` and `editableField` declare `instruction` themselves (it's intrinsic
to those node types); everything else gets it bolted on globally so any block
can carry an author instruction without every block type needing to know
about the instruction feature.

---

## 3. How TipTap assembles the schema

- `Node.create<Options, Storage>({ name, ... })`, `Mark.create({...})`, and
  `Extension.create({...})` all return a config object with a `.type` of
  `"node" | "mark" | "extension"`.
- `useEditor({ extensions: [...] })` (or `new Editor({ extensions })`) walks the
  array, resolves `option` overrides via `.configure(options)`, and merges
  every node/mark config into one `Schema`. Duplicate `name`s collide —
  whichever extension is later in the array wins (see the ordering comment in
  `extensions/index.ts:20-24`: *"modules registered earlier win name
  collisions and render their toolbar entries first"*).
- `Extension`s (no `content`/`group`) never touch the schema shape directly —
  they contribute plugins, commands, keyboard shortcuts, global attributes,
  and storage. `StarterKit` itself is an `Extension` whose `addExtensions()`
  returns a bundle of `Node`/`Mark`/`Extension` configs (Document, Paragraph,
  Text, Heading, Bold, Italic, History, …) — see
  `extensions/core-formatting/index.ts:43-54` for how this repo configures it
  (`heading: { levels: [1,2,3] }`, disabling `undoRedo` when Yjs collaboration
  supplies its own history).

### Extending an existing extension instead of writing a new node

`SomeExtension.extend({...})` returns a new config that overrides specific
fields (add an attribute, change `parseHTML`, add a command) while keeping
everything else. This is the standard way to customize a third-party node
(e.g. StarterKit's `Heading`) without forking its source — not used much in
this repo today (most customization instead composes new node types + global
attributes), but it's the right tool when you need to change the behavior of
a node you don't own.

---

## 4. The extension builder API (full surface)

Every `Node.create()` / `Mark.create()` / `Extension.create()` config accepts
these builder methods (`this` inside them is the extension instance — you get
`this.name`, `this.options`, `this.editor`, `this.type`, `this.parent` for
calling the base implementation when overriding via `.extend()`):

| Method | Purpose | Repo example |
|---|---|---|
| `addOptions()` | Static config defaults, set via `.configure({...})` | every module |
| `addStorage()` | Mutable runtime state, namespaced at `editor.storage[name]`; typed via `declare module "@tiptap/core" { interface Storage { ... } }` | `FieldExtensionStorage` carries the driver refs (`registry`, `policy`, `events`, `audit`) so commands can reach them without prop-drilling |
| `addAttributes()` | Node/mark attribute schema (§2.3) | all custom nodes/marks |
| `addGlobalAttributes()` | Attribute schema applied to *other* node/mark types (§2.4) | `BlockInstruction` |
| `parseHTML()` / `renderHTML()` | DOM ⇄ node/mark round-trip | all custom nodes/marks |
| `addNodeView()` | Replace the default DOM rendering with a custom NodeView (§5) | `Section`, `Field`, `EditableField` → `ReactNodeViewRenderer`; `Column` → raw `{ dom, contentDOM }` |
| `addCommands()` | Register chainable editor commands; typed via `declare module "@tiptap/core" { interface Commands<ReturnType> { ... } }` | `setSection`, `insertField`, `setFieldValue`, … |
| `addKeyboardShortcuts()` | Map key combos to commands | not heavily used yet in this repo — StarterKit supplies the defaults |
| `addInputRules()` | Regex-triggered auto-transforms as you type (e.g. `## ` → heading) | provided by StarterKit/Typography; no custom ones yet |
| `addPasteRules()` | Regex-triggered transforms on paste | provided by StarterKit/`Link`(autolink) |
| `addProseMirrorPlugins()` | Drop down to raw ProseMirror `Plugin`s for anything commands/attrs can't express — decorations, transaction filtering, `PluginView`s (§6) | `TemplateStructureGuard`, `BlockInstruction`, `ColumnResizePlugin`, `PagesPlugin` |
| `addExtensions()` | Bundle other extension configs (how `StarterKit` composes Document+Paragraph+Text+…) | not used directly in this repo; consumed via `StarterKit` |
| `onCreate` / `onUpdate` / `onSelectionUpdate` / `onTransaction` / `onFocus` / `onBlur` / `onDestroy` | Editor lifecycle hooks | `BlockInstruction.onCreate()` syncs the CSS toggle on mount |
| `.extend({...})` | Subclass an existing config, overriding any of the above while calling `this.parent.*()` to fall back to the base behavior | the mechanism behind "extend an existing extension" (§3) |
| `.configure(options)` | Instantiate with option overrides (shallow-merged into `addOptions()` defaults) | `StarterKit.configure({...})`, `Highlight.configure({...})` |

### 4.1 Typed commands via module augmentation

Every custom node/mark that adds commands declares them on TipTap's
`Commands<ReturnType>` interface so `editor.commands.setSection(...)` and
`editor.chain().focus().setSection(...).run()` are type-checked:

```ts
declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    section: {
      setSection: (attrs?: Partial<SectionAttrs>) => ReturnType;
      unsetSection: () => ReturnType;
      updateSection: (attrs: Partial<SectionAttrs>) => ReturnType;
    };
  }
  interface Storage {
    section: SectionExtensionStorage;
  }
}
```
(`extensions/section/Section.ts:32-43`)

A command function has the signature
`(...args) => (props: CommandProps) => boolean`, where `CommandProps` gives you
`{ editor, tr, state, dispatch, commands, chain, can }`. Returning `false`
aborts the chain (used for validation, e.g. `setFieldValue` bailing out if the
selection isn't on a `field` node — `extensions/field/Field.ts:165-166`).

---

## 5. NodeViews — custom rendering for a node type

`addNodeView()` swaps ProseMirror's default DOM renderer (driven by `toDOM`)
for a custom view. Two flavors are used in this repo:

**React NodeViews** — `ReactNodeViewRenderer(SomeReactComponent)`
(`extensions/section/Section.ts:72`, `extensions/field/Field.ts:96`,
`extensions/editable-field/EditableField.ts:67`). The component receives
`node`, `updateAttributes`, `selected`, `editor`, `getPos`, etc. as props and
renders with `NodeViewWrapper` (for the outer DOM element ProseMirror manages)
and `NodeViewContent` (for the `contentDOM` — the region where child nodes are
rendered, required for any non-atom node with `content`).

**Raw DOM NodeViews** — return `{ dom, contentDOM }` directly from
`renderHTML()` when you need imperative control without React overhead:

```ts
renderHTML({ HTMLAttributes }) {
  const div = document.createElement("div");
  div.className = "editor-column";
  div.setAttribute("data-node-type", "column");
  for (const [k, v] of Object.entries(HTMLAttributes)) div.setAttribute(k, String(v));
  return { dom: div, contentDOM: div };
}
```
(`extensions/multi-column/ColumnNode.ts:56-64`)

Rule of thumb from this codebase: **atom nodes never get a `contentDOM`**
(`Field` is atom + NodeView but has no editable inner content — the "content"
is a host-rendered control, not ProseMirror child nodes). **Non-atom
container nodes always need one** (`Section`, `EditableField`, `Column` all
have `content: "block+"` and must expose where children mount).

---

## 6. The ProseMirror plugin layer

`addProseMirrorPlugins()` is the escape hatch below TipTap's declarative API —
this is where you reach for raw `@tiptap/pm/state` / `@tiptap/pm/view`
primitives. Three concrete patterns already live in this repo:

### 6.1 Transaction filtering — policy enforcement at the deepest level

`TemplateStructureGuard` (`extensions/template-guard/TemplateStructureGuard.ts`)
is the reference implementation for "how do I veto an edit before it
happens." It registers a `Plugin` with `filterTransaction(tr, state)`:

- Returns `false` to reject the transaction outright (nothing is applied,
  history is untouched).
- Walks `tr.steps[i].getMap()` to find every `[oldStart, oldEnd]` range the
  transaction touches, resolves it against the *pre-transaction* doc
  (`tr.docs[i]`), and checks it against structural rules (is this inside an
  `editableField`? inside a `mutableContent` section? does it touch a
  frame's boundary?).
- Routes the decision through `ctx.policy.canFillField` / `canModifyStructure`
  so host apps can override the default rules.
- Emits `permission.denied` on the event bus and writes an `AuditEvent` on
  every denial — never fails silently.
- Honors an explicit bypass (`tr.setMeta(TEMPLATE_GUARD_BYPASS_META, true)`)
  for privileged internal operations (e.g. version restore), and always
  audits when that bypass is used.
- Skips its own veto for Yjs-originated transactions (`tr.getMeta("y-sync$")`)
  — a remote peer's own guard already validated that edit; a local veto here
  would only cause the CRDT states to diverge.

This is **the** pattern to copy for any new "block this edit unless X" rule.

### 6.2 Decorations — read-only UI that isn't part of the document

`BlockInstruction` (`extensions/block-instruction/BlockInstruction.ts`) shows
widget decorations: a stateful `Plugin` whose `state.init/apply` builds a
`DecorationSet` from `doc.forEach(...)`, inserting a
`Decoration.widget(pos, renderFn, { side: -1, key })` before any block that
has an `instruction` attribute. Decorations are **not part of the document** —
they don't round-trip through `getJSON()`/`getHTML()`, don't affect the
schema, and are the correct tool for "author guidance that must never appear
in an exported document" (a direct requirement from `docs/requirements.md`).
Note the perf detail: on transactions that don't change the doc, the plugin
maps the existing `DecorationSet` through `tr.mapping` instead of rebuilding
it (`set.map(tr.mapping, tr.doc)`), only rebuilding on `docChanged` or an
explicit toggle meta.

### 6.3 PluginView — imperative DOM event handling

`ColumnResizePlugin` (`extensions/multi-column/ColumnResizePlugin.ts`) shows
the `view(editorView) => PluginView` hook for wiring native DOM listeners
(`mousedown`/`mousemove`/`mouseup`) that live outside React's render cycle,
storing ephemeral interaction state (`hover` / `resize`) in the plugin's own
state via `tr.setMeta(KEY, nextState)`, and rendering a resize handle via
`Decoration.node(...)` while dragging. `PluginView.destroy()` tears down the
listeners — required whenever a plugin attaches anything outside ProseMirror's
own DOM management.

### 6.4 Other plugin hooks available (not all used yet)

- `appendTransaction(transactions, oldState, newState)` — inspect a batch of
  transactions after they're applied and append a *follow-up* transaction
  (e.g. auto-fixing derived state). Different from `filterTransaction`: this
  runs after the fact and can only add, not veto.
- `props: { decorations, attributes, handleKeyDown, handleClick,
  handleDOMEvents, handlePaste, handleDrop, ... }` — merge into the
  `EditorView`'s props; multiple plugins' props are combined.
- `PluginKey` — used to namespace plugin state/meta and to look it up
  elsewhere (`KEY.getState(view.state)`), as both `ColumnResizePlugin` and
  `BlockInstruction` do.

---

## 7. Positions, transactions, and transforms (the primitives underneath commands)

- The document is a tree of `Node`s; every location in it is an integer
  **position** (not a DOM path). `doc.resolve(pos)` gives a `ResolvedPos`
  (`$pos`) with `.depth`, `.node(depth)`, `.before(depth)`, `.after(depth)`,
  `.parent`, etc. — used throughout `TemplateStructureGuard` and
  `EditableField.unsetEditableField` to walk up the ancestor chain
  (`extensions/editable-field/EditableField.ts:118-136`).
- All document changes go through a `Transaction` (`state.tr`), built from
  `Step`s (`ReplaceStep`, `AddMarkStep`, …). Transactions are immutable-in,
  immutable-out: `dispatch(tr)` produces a new `EditorState`, never mutates
  the old one.
- `tr.setMeta(key, value)` attaches out-of-band metadata a plugin can read in
  `apply`/`filterTransaction`/`appendTransaction` — the mechanism behind the
  template-guard bypass flag, the Yjs sync-origin check, and the
  column-resize plugin's own state transport.
- `Mapping` / `step.getMap()` let you translate a position from before a
  transaction to after it — essential for decorations and any plugin state
  that references positions across transactions.

---

## 8. How this maps onto the repo's module contract

`EditorExtensionModule` (`packages/editor/src/core/types.ts:126-133`) is a
thin wrapper the app-level `Editor` component uses to assemble the final
`extensions: AnyExtension[]` array and the toolbar, per module:

```ts
interface EditorExtensionModule {
  id: string;
  name: string;
  tiptap?: (ctx: EditorExtensionContext) => AnyExtension[];
  toolbar?: (ctx: EditorExtensionContext) => ToolbarItem[];
  enabled?: (ctx: EditorExtensionContext) => boolean;
}
```

`ctx: EditorExtensionContext` is how every extension config gets at drivers
(`ctx.drivers.auditLog`, `.versionStore`, `.fields`, `.threadStore`, …),
`ctx.policy`, `ctx.events`, and `ctx.mode`/`ctx.readOnly` — this is *how*
`TemplateStructureGuard` gets its `policy`/`audit`/`events` options, and how
`Field` gets its `FieldRegistry`. When you add a new node/mark that needs to
call the policy gate or write an audit event, thread it through
`options`/`storage` exactly this way — don't import a driver directly into an
extension file (violates the "driver injection" architecture principle).

Per **CLAUDE.md**, adding a whole new feature module is a two-step change:
create `extensions/<feature>/index.ts` exporting an `EditorExtensionModule`,
then append it to `defaultExtensionModules` in `extensions/index.ts`. No
other file should need to change.

---

## 9. Playbook: extending TipTap at the deepest level

**New block/inline node with its own schema shape**
1. `packages/editor/src/extensions/<feature>/<Node>.ts` → `Node.create({...})`
   with `name`, `group`, `content`/`inline`/`atom`, `addAttributes()`,
   `parseHTML()`, `renderHTML()`.
2. Decide `defining`/`isolating`/`selectable`/`draggable` based on how it
   should behave under Backspace/arrow-key navigation and drag handles —
   copy `Section`/`EditableField` (frame-like, isolating+defining) or `Field`
   (atomic leaf, selectable but not draggable) as the closest template.
3. Add commands via `addCommands()` and declare them on `Commands<ReturnType>`.
4. If it needs custom rendering, add a NodeView (§5) — React for anything
   with interactive UI, raw `{dom, contentDOM}` for cheap structural wrappers.
5. Export an `EditorExtensionModule` from `extensions/<feature>/index.ts` and
   append it to `defaultExtensionModules`.

**New cross-cutting behavior (decoration, transaction veto, custom DOM
interaction)** — don't create a node; create an `Extension.create({...})` with
`addProseMirrorPlugins()`. Pick the sub-pattern from §6 that matches: veto →
`filterTransaction`; visual-only, non-document UI → `Decoration`s; imperative
DOM listeners → `PluginView`.

**Bolt an attribute onto node types you don't own** — `addGlobalAttributes()`
(§2.4) instead of forking the target node.

**Change behavior of a third-party extension (StarterKit's `Heading`, etc.)**
— `TargetExtension.extend({...})`, override only what you need, call
`this.parent.addAttributes()` (etc.) to keep the base behavior for everything
else.

**Enforce a new permission rule** — add the check to `PermissionPolicy`
(`core/policy.ts`) and call it from `filterTransaction` (structural/content
edits) or from a command (single-action gates like `setFieldValue`), always
pairing a denial with `events.emit("permission.denied", ...)` and
`audit.record(...)` — never let a rule fail silently.

**Gotchas seen in this codebase:**
- Atom nodes (`Field`) can't use `wrapIn`/content-editing commands — mutate
  them via `insertContent`/`updateAttributes` only.
- `isolating: true` containers (`Section`, `EditableField`, `Column`) block
  selections/gap-cursor from crossing their boundary — this is *why*
  `TemplateStructureGuard` can reason about "inside vs. outside a frame" by
  walking `$pos.depth` ancestors rather than doing text-range math.
  content-fill decisions (`canFillField`) from structural decisions
  (`canModifyStructure`) — merging them mis-denies valid edits (see the
  comment at `TemplateStructureGuard.ts:180-188` about why the *editable
  ancestor*, not the innermost block, must be used as the policy container).
- Yjs collaboration transactions (`y-sync$`/`y-undo$` meta) must bypass local
  `filterTransaction` vetoes — the remote peer already validated; re-vetoing
  locally diverges the CRDT.

---

## 10. Skill files for TipTap / ProseMirror

Checked both this account's enabled Claude Skills (`SearchSkills`) and the
org's plugin marketplace (`SearchPlugins`) for `tiptap` / `prosemirror` /
"rich text editor" / "schema" — **no dedicated skill or plugin exists** for
either library today. The closest matches are unrelated (SEO schema-markup,
CockroachDB/Sanity/Airtable data-schema tooling).

Practical implication: there's no packaged "TipTap expert" skill to load —
this document *is* the reusable reference for future sessions. If deep
TipTap/ProseMirror work becomes a recurring task in this repo, the natural
next step is turning §4–§9 above into a project-local skill
(`.claude/skills/tiptap-extension/SKILL.md`) so it's triggered automatically
instead of re-derived each session — not created here since it wasn't asked
for, but straightforward to add on request.

---

## 11. Primary references

- TipTap docs: `https://tiptap.dev/docs/editor/extensions/custom-extensions`,
  `.../custom-extensions/create-new`, `.../custom-extensions/node-views`,
  `.../core-concepts/schema`
- ProseMirror guide: `https://prosemirror.net/docs/guide/`
- ProseMirror API reference (NodeSpec/MarkSpec/Schema): `https://prosemirror.net/docs/ref/`
- In-repo ground truth for every pattern above: `packages/editor/src/extensions/`
