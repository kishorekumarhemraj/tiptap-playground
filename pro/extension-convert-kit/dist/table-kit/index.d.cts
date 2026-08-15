import * as _tiptap_core from '@tiptap/core';
import { Extension } from '@tiptap/core';
import * as _tiptap_extension_table from '@tiptap/extension-table';
import { TableOptions, TableRowOptions, TableCellOptions, TableHeaderOptions } from '@tiptap/extension-table';

/**
 * Options for the ConvertTableKit extension.
 */
interface ConvertTableKitOptions {
    /** Options for the Table extension, or `false` to disable. */
    table: Partial<TableOptions> | false;
    /** Options for the TableRow extension, or `false` to disable. */
    tableRow: Partial<TableRowOptions> | false;
    /** Options for the TableCell extension, or `false` to disable. */
    tableCell: Partial<TableCellOptions> | false;
    /** Options for the TableHeader extension, or `false` to disable. */
    tableHeader: Partial<TableHeaderOptions> | false;
}
/**
 * ConvertTableKit bundles all table-related extensions with DOCX import attributes.
 *
 * Provides custom Table (with indent), TableRow (with height/heightRule),
 * TableCell and TableHeader (with background, verticalAlign, and border attributes).
 */
declare const ConvertTableKit: Extension<ConvertTableKitOptions, any>;

/**
 * Extended Table extension for DOCX import support.
 *
 * Adds the `indent` and `width` attributes that the Tiptap Convert API
 * produces when converting DOCX tables with left indentation or a
 * declared width (`w:tblInd` / `w:tblW`).
 *
 * Pre-configures two overrides via {@link TableBase.configure} so the
 * merged option type stays {@link TableOptions} without spreading the
 * parent's options (which TypeScript widens to optional fields):
 *
 *   - `cellMinWidth: 1` — DOCX documents use very narrow spacer columns
 *     (1–15px) for layout. The default 25px minimum inflates these and
 *     distorts table proportions.
 *   - `HTMLAttributes.style: 'border-collapse: collapse'` — DOCX tables
 *     always use collapsed borders.
 */
declare const Table: _tiptap_core.Node<_tiptap_extension_table.TableOptions, any>;

/**
 * Extended TableCell extension for DOCX import support.
 *
 * Adds background color, vertical alignment, and border attributes
 * that the Tiptap Convert API produces when converting DOCX tables.
 *
 * Wraps cell content in a `<div class="cell-content">` so that rows with
 * `heightRule: "exact"` can constrain the visual height. CSS `height` and
 * `max-height` do not apply to `display: table-cell` elements per the CSS
 * spec, but a block-level wrapper `<div>` inside the cell does respect them.
 * The `.cell-content` div is purely presentational — it does not affect the
 * ProseMirror schema or the stored JSON.
 */
declare const TableCell: _tiptap_core.Node<_tiptap_extension_table.TableCellOptions, any>;

/**
 * Extended TableHeader extension for DOCX import support.
 *
 * Adds background color, vertical alignment, and border attributes
 * that the Tiptap Convert API produces when converting DOCX tables.
 *
 * Wraps cell content in a `<div class="cell-content">` — see TableCell
 * for detailed explanation of why this is needed for exact row heights.
 */
declare const TableHeader: _tiptap_core.Node<_tiptap_extension_table.TableHeaderOptions, any>;

/**
 * Valid height rule values for table rows.
 */
type TableRowHeightRule = 'exact' | 'atLeast';
/**
 * Extended TableRow extension for DOCX import support.
 *
 * Adds `height` and `heightRule` attributes that the Tiptap Convert API
 * produces when converting DOCX tables with explicit row heights.
 */
declare const TableRow: _tiptap_core.Node<_tiptap_extension_table.TableRowOptions, any>;

export { ConvertTableKit, type ConvertTableKitOptions, Table, TableCell, TableHeader, TableRow, type TableRowHeightRule };
