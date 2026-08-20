import { Node, mergeAttributes } from "@tiptap/core";
import type { CommandProps } from "@tiptap/core";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    pageBreak: {
      /** Insert a page break at the current selection. */
      setPageBreak: () => ReturnType;
      /** Alias for `setPageBreak` — kept so callers written against the
       *  word-export module's original command name keep working. */
      insertPageBreak: () => ReturnType;
    };
  }
}

/**
 * Block-level atom node that forces a hard page break at the current
 * position. Renders as a labelled divider in the editor; in print/page
 * view the pagination plugin treats this node as a mandatory break, and
 * the Word exporter maps it 1:1 to a docx `PageBreak` run (keyed off
 * `node.type.name === "pageBreak"` in the JSON, not this DOM shape).
 *
 * This is the single source of truth for the `pageBreak` node name.
 * `word-export/PageBreak.ts` re-exports this as `PageBreakNode` rather
 * than declaring a second `Node.create({ name: "pageBreak" })` — two
 * independent node configs sharing one ProseMirror node name is a schema
 * hazard: whichever ends up later in an editor's `extensions` array
 * silently wins, discarding the other's commands/attrs/DOM shape with no
 * error. `PageKit` (this module) and `wordExportModule` (word-export/
 * index.ts) can therefore both be included in the same editor safely.
 */
export const PageBreak = Node.create<{ label: string }>({
  name: "pageBreak",
  group: "block",
  atom: true,
  selectable: true,
  draggable: true,

  addOptions() {
    return { label: "Page break" };
  },

  parseHTML() {
    return [{ tag: "div[data-type='page-break']" }];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "page-break",
        class: "tpe-page-break-node",
        contenteditable: "false",
      }),
      this.options.label,
    ];
  },

  addCommands() {
    const insert =
      () =>
      ({ chain }: CommandProps) =>
        chain().insertContent({ type: this.name }).run();

    return {
      setPageBreak: insert,
      insertPageBreak: insert,
    };
  },

  addKeyboardShortcuts() {
    return {
      "Mod-Enter": () => this.editor.commands.setPageBreak(),
    };
  },
});
