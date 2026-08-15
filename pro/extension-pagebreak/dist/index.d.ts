import { Node } from '@tiptap/core';

/**
 * Configuration options for the PageBreak extension.
 */
interface PageBreakOptions {
    /**
     * The label text rendered inside the page break visual hint.
     * Override this to support i18n or custom labelling.
     * @default 'Page break'
     */
    label: string;
    /**
     * The node type name to insert after a page break when it is placed
     * at the end of the document, so the cursor lands in an editable block.
     * @default 'paragraph'
     */
    nextNodeType: string;
    /**
     * Custom HTML attributes to apply to the page break node.
     * @default {}
     */
    HTMLAttributes: Record<string, unknown>;
}
declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        pageBreak: {
            /**
             * Insert a page break at the current selection.
             * One empty paragraph is kept before the break (an empty line), and the
             * caret is put right after the break, at the start of the next block.
             */
            insertPageBreak: () => ReturnType;
        };
    }
}
/**
 * PageBreak is a block-level leaf node that represents an explicit page break.
 *
 * It renders as a dashed horizontal divider with a centered label (default "Page break").
 * Compatible with DOCX import — the convert service emits `{ type: "pageBreak" }` which
 * maps directly to this node.
 *
 * When the Pages extension is not present, it serves as a purely visual hint.
 * When the Pages extension is present, it fills the remaining page space to
 * push subsequent content to the next page — mirroring MS Word's page break behavior.
 *
 * @example Basic usage
 * ```typescript
 * import { PageBreak } from '@tiptap-pro/extension-pagebreak'
 *
 * const editor = new Editor({
 *   extensions: [
 *     PageBreak,
 *   ],
 * })
 * ```
 *
 * @example Custom label for i18n
 * ```typescript
 * PageBreak.configure({
 *   label: 'Saut de page',
 * })
 * ```
 */
declare const PageBreak: Node<PageBreakOptions, any>;

export { PageBreak, type PageBreakOptions };
