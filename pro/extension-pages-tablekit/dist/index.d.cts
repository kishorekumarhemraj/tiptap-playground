import * as _tiptap_core from '@tiptap/core';
import { TableKitOptions, TableView } from '@tiptap/extension-table';
export { TableKitOptions } from '@tiptap/extension-table';
import { Node } from '@tiptap/pm/model';
import { EditorView } from '@tiptap/pm/view';

declare const TableKit: _tiptap_core.Extension<TableKitOptions, any>;

/**
 * Pages-aware Table NodeView.
 *
 * Inherits the DOM shape and column-resize plumbing from `@tiptap/extension-table`'s
 * `TableView` (so prosemirror-tables' `displayColumnWidth` keeps working — it
 * hard-codes `<table>.firstChild` as the colgroup) and adds a single
 * responsibility on top: keep every `<tr>`'s `grid-template-columns` in sync
 * with the current `<col>` widths inside `<colgroup>`.
 *
 * Pages-tablekit renders rows as `display: grid` containers (so they can flow
 * inside Pages' paginated layout). The grid layout ignores `<colgroup>` widths
 * entirely, so when the `columnResizing` plugin mutates `<col>.style.width`
 * mid-drag, the rows never see it. This view mirrors those mutations onto the
 * rows via a tightly-scoped MutationObserver, giving the user live width
 * feedback for the whole drag instead of a snap on `mouseup`.
 *
 * @link pro/.../prosemirror-tables@1.8.5/dist/index.js — `displayColumnWidth`
 *   is the function that writes `<col>` widths during a drag.
 * @link pro/packages/extension-pages/src/services/mutation-observer.ts — the
 *   observer attached by the Pages extension; this view's observer is scoped
 *   to one disjoint element (`<colgroup>`) to avoid any interaction with it.
 */
declare class PagesTableView extends TableView {
    /**
     * Observer that mirrors `<col>` width mutations onto every `<tr>`'s
     * `grid-template-columns`. Scoped to `this.colgroup` only and filtered
     * to the `style` attribute so it never trips Pages' `view.dom` observer
     * and never fires on unrelated DOM activity.
     */
    private gridObserver;
    /**
     * Observer that watches `this.contentDOM` (the `<tbody>`) for `<tr>`
     * insertions / removals. ProseMirror runs the table NodeView
     * constructor *before* descending into children, so the row DOM
     * elements are appended after our constructor returns — they need
     * their `grid-template-columns` written then, not synchronously in
     * the constructor where `contentDOM` is still empty. Scoped to
     * `childList: true` only (no attributes, no subtree, no
     * characterData) — disjoint from Pages' `view.dom` attribute
     * observer and from our own `<colgroup>` style observer.
     */
    private rowsObserver;
    /**
     * Editor view, captured from the constructor's third argument so we can
     * read the `columnResizing` plugin's drag state inside `update()`.
     */
    private editorView;
    constructor(node: Node, cellMinWidth: number, view: EditorView);
    /**
     * Called by ProseMirror when the table's PM node changes (column added,
     * row added, cell attr updated) — and also whenever decorations on the
     * table change, even if the node itself is identical.
     *
     * During a `columnResizing` drag, prosemirror-tables owns the `<col>`
     * widths directly: every mousemove writes the dragged column's
     * `<col>.style.width` via `displayColumnWidth`, while PM's `colwidth`
     * attr is still the pre-drag value (the final attr write happens only
     * on `mouseup`). Letting the parent class's `update()` run while a
     * drag is in flight would call `updateColumns(node, …)` from that
     * pre-drag PM state, wiping the dragged width back to default and
     * producing a visible snap at mousedown (and on every transaction
     * during the drag). We skip the parent's `<col>` rebuild for the
     * drag window — `applyGridToRows` still runs so new rows added
     * mid-drag inherit the live preview.
     */
    update(node: Node): boolean;
    /**
     * NodeView teardown. Disconnects both observers so neither can fire
     * after the view is gone (e.g. table removed mid-drag).
     */
    destroy(): void;
    /**
     * Read every `<col>`'s current width from `this.colgroup`, build a single
     * `grid-template-columns` track list, and apply it to every `<tr>` inside
     * `this.contentDOM`. Each cell width missing from `<colgroup>` (e.g. a
     * column never resized and never width-imported) falls back to `1fr` so
     * unsized columns share the remaining row width.
     *
     * Idempotent: skips writes when the existing inline value already matches.
     * That defends against the (theoretical) case of a future observer
     * upstream watching `<tr>` style attributes and feeding back into us.
     */
    private applyGridToRows;
}

export { PagesTableView, TableKit };
