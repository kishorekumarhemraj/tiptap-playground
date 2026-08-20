import { Node, mergeAttributes } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import { TextSelection } from "@tiptap/pm/state";
import { SectionView } from "./SectionView";
import type { EditorMode } from "../../core/types";
import type {
  BlockDescriptor,
  PermissionPolicy,
  PolicyContext,
} from "../../core/policy";
import type { EditorEventBus } from "../../core/events";
import type { AuditLog } from "../../drivers/audit-log";

export interface SectionAttrs {
  /**
   * Stable per-instance id. Assigned and kept unique by the `node-ids`
   * module — survives versioning and drag-reorder, but a pasted *copy*
   * gets a fresh id so two sections never share one.
   */
  id: string;
  /** Optional section heading shown above the content. */
  title: string | null;
  /** Optional one-line guidance for the end user. */
  instruction: string | null;
  /**
   * When `true`, end users may add / remove / reorder blocks inside
   * this section in document mode. Blocks added by users carry the
   * global `userOrigin: true` attribute and are fully editable; the
   * template's original blocks remain frozen.
   */
  mutableContent: boolean;
}

export interface SectionExtensionOptions {
  /** Mirrored into storage so the NodeView can render mode-specific UI. */
  editorMode?: EditorMode;
  policy?: PermissionPolicy;
  getPolicyContext?: () => PolicyContext;
  events?: EditorEventBus;
  audit?: AuditLog;
}

export interface SectionExtensionStorage {
  editorMode: EditorMode;
  policy?: PermissionPolicy;
  getPolicyContext?: () => PolicyContext;
  events?: EditorEventBus;
  audit?: AuditLog;
}

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    section: {
      setSection: (attrs?: Partial<SectionAttrs>) => ReturnType;
      unsetSection: () => ReturnType;
      updateSection: (attrs: Partial<SectionAttrs>) => ReturnType;
      /** Append an empty paragraph at the end of the section at `pos`. */
      appendParagraphToSection: (pos: number) => ReturnType;
      /** Remove the section at `pos`, frame and contents. */
      deleteSection: (pos: number) => ReturnType;
      /** Toggle whether end users may restructure the section's contents. */
      setSectionMutable: (pos: number, mutable: boolean) => ReturnType;
    };
  }
  interface Storage {
    section: SectionExtensionStorage;
  }
}

/* ── Command helpers ──────────────────────────────────────────────────────
 *
 * The section NodeView used to mutate the document by calling
 * `editor.view.dispatch()` directly, which skipped the permission
 * gateway and the audit log entirely — and the structure guard cannot
 * cover for that, since it registers no plugin at all in template mode,
 * which is exactly where those controls render. These helpers keep every
 * section mutation on the documented path: consult `ctx.policy`, emit
 * `permission.denied` on refusal, and record an `AuditEvent` on success.
 */

type SectionExt = {
  editor?: { storage: { section?: SectionExtensionStorage } };
  storage: SectionExtensionStorage;
};

function storageOf(ext: SectionExt): SectionExtensionStorage {
  return ext.editor?.storage.section ?? ext.storage;
}

/** Resolve the section node at `pos`, or null if `pos` isn't one. */
function sectionAt(
  state: import("@tiptap/pm/state").EditorState,
  pos: number,
  typeName: string,
): import("@tiptap/pm/model").Node | null {
  if (pos < 0 || pos > state.doc.content.size) return null;
  const node = state.doc.nodeAt(pos);
  return node && node.type.name === typeName ? node : null;
}

function descriptorOf(
  node: import("@tiptap/pm/model").Node,
): BlockDescriptor {
  const id = node.attrs?.id;
  return {
    type: node.type.name,
    id: typeof id === "string" ? id : null,
    attrs: { ...node.attrs },
  };
}

/** Descriptor for whatever encloses the node at `pos` (often `doc`). */
function parentDescriptorOf(
  state: import("@tiptap/pm/state").EditorState,
  pos: number,
): BlockDescriptor {
  const $pos = state.doc.resolve(Math.max(0, Math.min(pos, state.doc.content.size)));
  if ($pos.depth === 0) return { type: "doc", id: null, attrs: {} };
  return descriptorOf($pos.parent);
}

/**
 * Run the structural policy check. Returns true when allowed; on denial
 * emits `permission.denied` and writes the refusal to the audit log so
 * the trail records attempts, not just successes.
 */
function gate(
  ext: SectionExt,
  action: string,
  extra: { container: BlockDescriptor },
): boolean {
  const storage = storageOf(ext);
  const ctx = storage.getPolicyContext?.();
  if (!storage.policy || !ctx) return true; // unwired host — stay permissive
  const decision = storage.policy.canModifyStructure({ ...ctx, ...extra });
  if (decision.allowed) return true;
  storage.events?.emit("permission.denied", {
    action,
    reason: decision.reason,
  });
  storage.audit?.record({
    type: "permission.denied",
    at: Date.now(),
    actor: { id: ctx.user.id, name: ctx.user.name },
    documentId: ctx.documentId,
    summary: `${action} denied: ${decision.reason ?? "no reason"}`,
    payload: { action, reason: decision.reason, container: extra.container },
  });
  return false;
}

function audit(
  ext: SectionExt,
  type: string,
  node: import("@tiptap/pm/model").Node,
  summary: string,
): void {
  const storage = storageOf(ext);
  const ctx = storage.getPolicyContext?.();
  if (!storage.audit || !ctx) return;
  const descriptor = descriptorOf(node);
  storage.audit.record({
    type,
    at: Date.now(),
    actor: { id: ctx.user.id, name: ctx.user.name },
    documentId: ctx.documentId,
    summary,
    payload: { sectionId: descriptor.id, attrs: descriptor.attrs },
  });
}

/**
 * Block-level container that groups paragraphs, fields, and other
 * blocks into a named region of the template. Sections have a stable
 * id, an optional title and instruction, and a `mutableContent` flag
 * that decides whether the end user may add blocks inside the section
 * in document mode.
 *
 * The structural rules (frame is immovable in document mode; inserts
 * obey `mutableContent`) live in the `TemplateStructureGuard` plugin,
 * not here. This file owns schema + commands only.
 */
export const Section = Node.create<SectionExtensionOptions, SectionExtensionStorage>({
  name: "section",
  group: "block",
  content: "block+",
  defining: true,
  isolating: true,

  addOptions() {
    return {};
  },

  addStorage(): SectionExtensionStorage {
    return {
      editorMode: this.options.editorMode ?? "document",
      policy: this.options.policy,
      getPolicyContext: this.options.getPolicyContext,
      events: this.options.events,
      audit: this.options.audit,
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(SectionView);
  },

  addAttributes() {
    return {
      // `id` is intentionally absent — it is supplied globally by the
      // `node-ids` module (TipTap's UniqueID extension), which assigns
      // missing ids and mints fresh ones for pasted duplicates. It still
      // serializes to `data-id`, so stored documents are unaffected.
      title: {
        default: null as string | null,
        parseHTML: (el) => el.getAttribute("data-title"),
        renderHTML: (attrs) =>
          attrs.title ? { "data-title": attrs.title } : {},
      },
      instruction: {
        default: null as string | null,
        parseHTML: (el) => el.getAttribute("data-instruction"),
        renderHTML: (attrs) =>
          attrs.instruction ? { "data-instruction": attrs.instruction } : {},
      },
      mutableContent: {
        default: false,
        parseHTML: (el) =>
          el.getAttribute("data-mutable-content") === "true",
        renderHTML: (attrs) =>
          attrs.mutableContent ? { "data-mutable-content": "true" } : {},
      },
    };
  },

  parseHTML() {
    return [{ tag: "section[data-type='section']" }];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "section",
      mergeAttributes(HTMLAttributes, { "data-type": "section" }),
      0,
    ];
  },

  addCommands() {
    return {
      setSection:
        (attrs = {}) =>
        ({ commands }) => {
          // `id` is omitted deliberately: the node-ids module assigns it
          // on the transaction this command produces, so there is exactly
          // one place that mints section ids.
          const target: Omit<SectionAttrs, "id"> = {
            title: null,
            instruction: null,
            mutableContent: false,
            ...attrs,
          };
          return commands.wrapIn(this.name, target);
        },

      unsetSection:
        () =>
        ({ commands }) =>
          commands.lift(this.name),

      updateSection:
        (attrs) =>
        ({ commands }) =>
          commands.updateAttributes(this.name, attrs),

      appendParagraphToSection:
        (pos) =>
        ({ state, dispatch }) => {
          const section = sectionAt(state, pos, this.name);
          if (!section) return false;
          // Adding a child changes the section's own structure.
          if (
            !gate(this, "structure.modify", {
              container: descriptorOf(section),
            })
          ) {
            return false;
          }
          if (dispatch) {
            const paragraph = state.schema.nodes.paragraph?.create();
            if (!paragraph) return false;
            const insertPos = pos + section.nodeSize - 1;
            const tr = state.tr.insert(insertPos, paragraph);
            tr.setSelection(TextSelection.create(tr.doc, insertPos + 1));
            dispatch(tr);
            audit(this, "structure.modify", section, "Paragraph added to section");
          }
          return true;
        },

      deleteSection:
        (pos) =>
        ({ state, dispatch }) => {
          const section = sectionAt(state, pos, this.name);
          if (!section) return false;
          // Removing the frame restructures whatever contains it —
          // usually the document outline, which is template-only.
          if (
            !gate(this, "structure.remove-frame", {
              container: parentDescriptorOf(state, pos),
            })
          ) {
            return false;
          }
          if (dispatch) {
            dispatch(state.tr.delete(pos, pos + section.nodeSize));
            audit(this, "structure.remove-frame", section, "Section deleted");
          }
          return true;
        },

      setSectionMutable:
        (pos, mutable) =>
        ({ state, dispatch }) => {
          const section = sectionAt(state, pos, this.name);
          if (!section) return false;
          // `mutableContent` decides what end users may do inside this
          // section, so changing it is a template-authoring act — gated
          // against the containing outline, not the section itself.
          if (
            !gate(this, "section.set-mutable", {
              container: parentDescriptorOf(state, pos),
            })
          ) {
            return false;
          }
          if (dispatch) {
            dispatch(
              state.tr.setNodeMarkup(pos, undefined, {
                ...section.attrs,
                mutableContent: mutable,
              }),
            );
            audit(
              this,
              "section.set-mutable",
              section,
              `Section ${mutable ? "unlocked" : "locked"}`,
            );
          }
          return true;
        },
    };
  },
});
