import { Extension } from '@tiptap/core';
import { BlockquoteOptions } from '@tiptap/extension-blockquote';
import { BoldOptions } from '@tiptap/extension-bold';
import { CodeOptions } from '@tiptap/extension-code';
import { CodeBlockOptions } from '@tiptap/extension-code-block';
import { HardBreakOptions } from '@tiptap/extension-hard-break';
import { HeadingOptions } from '@tiptap/extension-heading';
import { HighlightOptions } from '@tiptap/extension-highlight';
import { HorizontalRuleOptions } from '@tiptap/extension-horizontal-rule';
import { ImageOptions } from '@tiptap/extension-image';
import { ItalicOptions } from '@tiptap/extension-italic';
import { LinkOptions } from '@tiptap/extension-link';
import { BulletListOptions, OrderedListOptions, ListItemOptions, ListKeymapOptions } from '@tiptap/extension-list';
import { ParagraphOptions } from '@tiptap/extension-paragraph';
import { StrikeOptions } from '@tiptap/extension-strike';
import { SubscriptExtensionOptions } from '@tiptap/extension-subscript';
import { SuperscriptExtensionOptions } from '@tiptap/extension-superscript';
import { TextAlignOptions } from '@tiptap/extension-text-align';
import { TextStyleKitOptions } from '@tiptap/extension-text-style';
import { UnderlineOptions } from '@tiptap/extension-underline';
import { DropcursorOptions, UndoRedoOptions } from '@tiptap/extensions';
import { PageBreakOptions } from '@tiptap-pro/extension-pagebreak';
import { ConvertTableKitOptions } from './table-kit/index.cjs';
export { Table as ConvertKitTable, TableCell as ConvertKitTableCell, TableHeader as ConvertKitTableHeader, TableRow as ConvertKitTableRow, TableRowHeightRule } from './table-kit/index.cjs';
import '@tiptap/extension-table';

/**
 * Numbering format types for editor-side preview rendering.
 *
 * These types are structurally compatible with
 * `@tiptap-pro/extension-export-docx`'s `NumberingFormatDefinition`, so
 * a single array of definitions can be passed to both
 * `generateNumberingFormatCss(formats)` (editor preview) and
 * `ExportDocx.configure({ numberingFormats: formats })` (DOCX export).
 *
 * Defined locally so `extension-convert-kit` does not need to depend on
 * `extension-export-docx` (or the heavy `docx` library) at all.
 */
/**
 * Base counter glyph for a numbering level. String literals match
 * docx's `LevelFormat` constant values, so callers may pass
 * `LevelFormat.DECIMAL` (from `@tiptap-pro/extension-export-docx`)
 * directly. Unknown values fall back to `decimal` at CSS generation
 * time, so the `string` widening is safe.
 */
type NumberingBaseStyle = 'decimal' | 'decimalZero' | 'upperLetter' | 'lowerLetter' | 'upperRoman' | 'lowerRoman' | 'none' | (string & {});
/**
 * Marker-only run formatting applied to the level's marker glyph.
 * Mirrors the subset of docx `IRunOptions` that `generateNumberingFormatCss`
 * understands; additional fields are ignored.
 */
interface NumberingMarkerFont {
    /** Font family name, or a docx-style `{ name }` object. */
    font?: string | {
        name: string;
    };
    /**
     * Marker font size. A `number` is docx half-points (so `28` = 14pt); a
     * string is a docx measure such as `'14pt'` or `'0.5cm'`. Measure
     * strings that don't parse are ignored in the preview.
     */
    size?: number | string;
    bold?: boolean;
    italics?: boolean;
    /** Hex color, with or without leading `#`. */
    color?: string;
    /** Any truthy value applies `text-decoration: underline` in the preview. */
    underline?: unknown;
}
/**
 * One level entry in a multilevel ordered-list numbering format.
 */
interface NumberingLevelDefinition {
    /** Counter glyph for this level. */
    baseStyle: NumberingBaseStyle;
    /**
     * Marker text using Word's `<w:lvlText>` grammar — `%1`–`%9` reference
     * the counter at the matching 1-indexed nesting depth; all other
     * characters render literally.
     */
    textTemplate: string;
    /** Initial counter value. Defaults to `1`. */
    startAt?: number;
    /** Marker alignment within the number area. Defaults to `'left'`. */
    alignment?: 'left' | 'center' | 'right';
    /**
     * Distance from the page margin to the marker. Number of twips or a
     * docx-style measure string like `'0.5in'`, `'18pt'`, `'1cm'`.
     */
    numberIndent?: number | string;
    /**
     * Distance from the page margin to the body text. Number of twips or
     * a docx-style measure string.
     */
    textIndent?: number | string;
    /** Marker-only run formatting. */
    markerFont?: NumberingMarkerFont;
}
/**
 * A complete multilevel numbering format definition.
 */
interface NumberingFormatDefinition {
    /**
     * Stable identifier referenced by the outermost `<ol>`'s
     * `numberingFormat` attribute. Must be unique across the registry.
     */
    id: string;
    /**
     * One entry per nesting depth. When a list nests deeper than the
     * array length, depth `N` reuses `levels[N % levels.length]`.
     */
    levels: NumberingLevelDefinition[];
}

/**
 * Options for the {@link OrderedListNumbering} extension.
 */
interface OrderedListNumberingOptions {
    /**
     * The numbering format id applied to a newly created or otherwise
     * unformatted ordered list (the `numberingFormat` attribute default). The
     * format only takes effect on the outermost list — inner lists of a
     * multilevel list are kept clear. Defaults to `null` (no format; plain
     * `1. 2. 3.` numbering at export).
     */
    defaultFormat: string | null;
    /**
     * Numbering format definitions used to generate the editor-preview CSS, the
     * same array passed to `ExportDocx.configure({ numberingFormats })`. When
     * provided, the extension injects the generated stylesheet so the on-screen
     * markers match the export with no extra wiring. The stylesheet is keyed by
     * its generated content and reference counted: editors with identical formats
     * share a single element (removed only when the last of them is destroyed),
     * while editors configured with different formats each get their own correct
     * stylesheet. Defaults to `null` (no preview CSS injected).
     */
    formats: NumberingFormatDefinition[] | null;
}
/**
 * Per-editor reactive state for {@link OrderedListNumbering}.
 */
interface OrderedListNumberingStorage {
    /**
     * The numbering format id on the outermost ordered list at the current
     * selection, or `null` when the selection is not inside an ordered
     * list. Kept in sync as the selection and document change, so UI such
     * as a format-picker toolbar can read
     * `editor.storage.orderedListNumbering.activeNumberingFormat` instead of
     * walking the document itself.
     */
    activeNumberingFormat: string | null;
    /**
     * The formats currently driving the injected preview stylesheet: the
     * configured `formats` option plus everything added at runtime through
     * `registerNumberingFormats` (e.g. formats reconstructed by a DOCX
     * import). Read this to pass the full registry on to
     * `ExportDocx.configure({ numberingFormats })` for a faithful round-trip.
     */
    numberingFormats: NumberingFormatDefinition[];
}
declare module '@tiptap/core' {
    interface Storage {
        orderedListNumbering: OrderedListNumberingStorage;
    }
    interface Commands<ReturnType> {
        orderedListNumbering: {
            /**
             * Sets `numberingFormat` on the outermost ordered list ancestor of
             * the current selection. The nested ordered lists below it inherit
             * the format implicitly at DOCX export time.
             *
             * Returns `false` if the selection is not inside an ordered list.
             *
             * @param id - The id of a numbering format passed to
             *   `ExportDocx.configure({ numberingFormats })`. Pass `null` to clear.
             *   Unknown ids fall back to plain `1. 2. 3.` numbering at export.
             */
            setOrderedListNumberingFormat: (id: string | null) => ReturnType;
            /**
             * Adds numbering format definitions to the editor at runtime and
             * refreshes the injected preview stylesheet so their markers render
             * immediately. Use this for formats that are not known at
             * configuration time — typically the `numberingFormats` registry
             * returned by a DOCX import.
             *
             * Formats are merged into the current set by id (a re-registered id
             * replaces its earlier definition, so repeated imports stay
             * idempotent). The merged set is available on
             * `editor.storage.orderedListNumbering.numberingFormats`.
             *
             * @param formats - The format definitions to add, in the same shape
             *   as the extension's `formats` option.
             */
            registerNumberingFormats: (formats: NumberingFormatDefinition[]) => ReturnType;
            /**
             * Toggles an ordered list at the current selection, applying a
             * numbering format when a list is created.
             *
             * When the selection is already inside an ordered list, this toggles
             * the list off (mirroring `toggleOrderedList`). When it is not, an
             * ordered list is created and `format` is set on the new outermost
             * list. This is the one-call equivalent of `toggleOrderedList`
             * followed by `setOrderedListNumberingFormat`, bundled so a toolbar
             * button can offer it as a single action.
             *
             * Use this for a "pick a format to start a numbered list" affordance;
             * use `setOrderedListNumberingFormat` to change the format of a list
             * the selection is already in.
             *
             * @param format - The numbering format id to set on the created list.
             *   Omit to not set a format on this call: the new list then takes the
             *   configured `defaultFormat` option, which is itself `null` unless set.
             *   Resolution of ids is described on `setOrderedListNumberingFormat`.
             */
            toggleOrderedListWithFormat: (format?: string | null) => ReturnType;
        };
    }
}
/**
 * Adds the `numberingFormat` string attribute to the `orderedList` node
 * and a command to set it.
 *
 * The attribute belongs on the **outermost** `<ol>` only: one definition
 * declares every nesting level for the entire multilevel list. The
 * `parseHTML` handler enforces this on paste — if an ancestor `<ol>`
 * already exists, the attribute is dropped on the inner list. The
 * `setOrderedListNumberingFormat` command always targets the outermost
 * ancestor for the same reason.
 *
 * Pair with `ExportDocx.configure({ numberingFormats })` so the same id
 * resolves on both sides.
 *
 * @example Via ConvertKit (opt-in)
 * ```ts
 * new Editor({
 *   extensions: [
 *     ConvertKit.configure({ orderedListNumbering: true }),
 *     ExportDocx.configure({ numberingFormats: MY_FORMATS }),
 *   ],
 * })
 * ```
 */
declare const OrderedListNumbering: Extension<OrderedListNumberingOptions, OrderedListNumberingStorage>;

/**
 * Configuration options for the {@link ConvertKit} extension.
 *
 * Each option corresponds to a bundled extension. Pass a partial options
 * object to configure it, or `false` to exclude it from the editor.
 */
interface ConvertKitOptions {
    /** If set to false, the Document extension will not be registered. */
    document: Record<string, never> | false;
    /** If set to false, the Text extension will not be registered. */
    text: Record<string, never> | false;
    /** Options for the custom Paragraph extension (with DOCX spacing/indent attributes), or `false` to disable. */
    paragraph: Partial<ParagraphOptions> | false;
    /** Options for the custom Heading extension (with DOCX spacing/indent attributes), or `false` to disable. */
    heading: Partial<HeadingOptions> | false;
    /** Options for the Blockquote extension, or `false` to disable. */
    blockquote: Partial<BlockquoteOptions> | false;
    /** Options for the Bold extension, or `false` to disable. */
    bold: Partial<BoldOptions> | false;
    /** Options for the Italic extension, or `false` to disable. */
    italic: Partial<ItalicOptions> | false;
    /** Options for the Underline extension, or `false` to disable. */
    underline: Partial<UnderlineOptions> | false;
    /** Options for the Strike extension, or `false` to disable. */
    strike: Partial<StrikeOptions> | false;
    /** Options for the Code extension, or `false` to disable. */
    code: Partial<CodeOptions> | false;
    /** Options for the Link extension, or `false` to disable. */
    link: Partial<LinkOptions> | false;
    /** Options for the BulletList extension, or `false` to disable. */
    bulletList: Partial<BulletListOptions> | false;
    /** Options for the OrderedList extension, or `false` to disable. */
    orderedList: Partial<OrderedListOptions> | false;
    /** Options for the ListItem extension, or `false` to disable. */
    listItem: Partial<ListItemOptions> | false;
    /** Options for the ListKeymap extension, or `false` to disable. */
    listKeymap: Partial<ListKeymapOptions> | false;
    /**
     * Enables the OrderedListNumbering extension. Disabled by default so
     * consumers that don't use custom DOCX numbering keep a clean `orderedList`
     * schema.
     *
     * Pass `true` to enable it, or an options object to also:
     * - `defaultFormat` — the numbering format id new ordered lists start with;
     * - `formats` — the numbering format definitions (the same array passed to
     *   `ExportDocx.configure({ numberingFormats })`), from which the extension
     *   injects the editor-preview CSS so on-screen markers match the export.
     *
     * When enabled, the extension adds a `numberingFormat` attribute to
     * `orderedList` so the outermost `<ol>` can reference a numbering format id.
     */
    orderedListNumbering: boolean | Partial<OrderedListNumberingOptions>;
    /** Options for the HardBreak extension, or `false` to disable. */
    hardBreak: Partial<HardBreakOptions> | false;
    /** Options for the HorizontalRule extension, or `false` to disable. */
    horizontalRule: Partial<HorizontalRuleOptions> | false;
    /** Options for the Dropcursor extension, or `false` to disable. */
    dropcursor: Partial<DropcursorOptions> | false;
    /** If set to false, the Gapcursor extension will not be registered. */
    gapcursor: Record<string, never> | false;
    /** Options for the CodeBlock extension, or `false` to disable. */
    codeBlock: Partial<CodeBlockOptions> | false;
    /** Options for the custom Image extension (with DOCX crop attributes), or `false` to disable. */
    image: Partial<ImageOptions> | false;
    /** Options for the TextStyleKit (Color, FontFamily, FontSize, etc.), or `false` to disable. */
    textStyleKit: Partial<TextStyleKitOptions> | false;
    /** Options for the TextAlign extension, or `false` to disable. */
    textAlign: Partial<TextAlignOptions> | false;
    /** Options for the Highlight extension, or `false` to disable. */
    highlight: Partial<HighlightOptions> | false;
    /** Options for the Superscript extension, or `false` to disable. */
    superscript: Partial<SuperscriptExtensionOptions> | false;
    /** Options for the Subscript extension, or `false` to disable. */
    subscript: Partial<SubscriptExtensionOptions> | false;
    /** Options for the PageBreak extension, or `false` to disable. */
    pageBreak: Partial<PageBreakOptions> | false;
    /** Options for the ConvertTableKit (Table, TableRow, TableCell, TableHeader with DOCX attributes), or `false` to disable. */
    table: Partial<ConvertTableKitOptions> | false;
    /** Options for the UndoRedo extension (history), or `false` to disable. Bundled so editors get undo/redo without an extra import. */
    undoRedo: Partial<UndoRedoOptions> | false;
}
/**
 * ConvertKit bundles all editor extensions needed for successful DOCX import.
 *
 * It provides custom Paragraph, Heading, Image, Table, TableRow, TableCell,
 * and TableHeader extensions with additional attributes that the Tiptap Convert
 * API produces. All other common extensions (Bold, Italic, Lists, etc.) are
 * included as pass-through from OSS, including `UndoRedo` for built-in
 * undo/redo history support.
 *
 * @example
 * ```ts
 * import { ConvertKit } from '\@tiptap-pro/extension-convert-kit'
 *
 * const editor = new Editor({
 *   extensions: [ConvertKit],
 * })
 * ```
 *
 * @example Customizing individual extensions
 * ```ts
 * const editor = new Editor({
 *   extensions: [
 *     ConvertKit.configure({
 *       heading: { levels: [1, 2, 3] },
 *       codeBlock: false,
 *     }),
 *   ],
 * })
 * ```
 */
declare const ConvertKit: Extension<ConvertKitOptions, any>;

/**
 * Options for {@link generateNumberingFormatCss}.
 */
interface GenerateNumberingFormatCssOptions {
    /**
     * CSS selector prefix scoping every rule. Defaults to
     * `.tiptap.ProseMirror`. Pass an empty string for unscoped output.
     */
    scope?: string;
    /**
     * Maximum nesting depth to emit rules for. Defaults to 9 — the maximum
     * Word supports. Lower values produce smaller stylesheets.
     */
    maxDepth?: number;
}
/**
 * Generates editor-preview CSS for the supplied numbering format
 * definitions. The output reproduces, in the browser, the marker
 * layout Word renders from the same `NumberingFormatDefinition[]`
 * passed to `ExportDocx.configure({ numberingFormats })`.
 *
 * The generated CSS treats each `<li>` as a 2-column grid:
 *
 *   - col1 (`minmax(<hanging>, max-content)`) renders the marker via
 *     `::before` with Word-equivalent text and counter style.
 *   - col2 (`1fr`) holds the body text and any nested list.
 *
 * Combined with the OL's `margin-left` (computed from Word's
 * `<w:ind w:left w:hanging/>`), the marker glyph and body text land at
 * the exact absolute positions Word renders — including the stair-step
 * nested indents — without padding compounding across depth.
 *
 * @param formats - The same array you pass to `ExportDocx.configure({ numberingFormats })`.
 * @param options - Scope selector and max nesting depth. See {@link GenerateNumberingFormatCssOptions}.
 * @returns CSS text ready to inject via a `<style>` element. Returns an
 *   empty string when `formats` is empty.
 *
 * @example
 * ```ts
 * const css = generateNumberingFormatCss(MY_FORMATS)
 * const style = document.createElement('style')
 * style.textContent = css
 * document.head.appendChild(style)
 * ```
 */
declare function generateNumberingFormatCss(formats: NumberingFormatDefinition[], options?: GenerateNumberingFormatCssOptions): string;

/**
 * Valid vertical alignment values for table cells.
 */
type TableCellVerticalAlign = 'top' | 'middle' | 'bottom';

export { ConvertKit, type ConvertKitOptions, ConvertTableKitOptions, type GenerateNumberingFormatCssOptions, type NumberingBaseStyle, type NumberingFormatDefinition, type NumberingLevelDefinition, type NumberingMarkerFont, OrderedListNumbering, type OrderedListNumberingOptions, type OrderedListNumberingStorage, type TableCellVerticalAlign, generateNumberingFormatCss };
