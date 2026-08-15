import { Node, Extensions, Editor, JSONContent, Extension } from '@tiptap/core';
import { Node as Node$1 } from '@tiptap/pm/model';
import { EditorView } from '@tiptap/pm/view';

/**
 * One endnote inside the endnotes story document. `isolating` makes each
 * endnote behave like a cell: Backspace/Delete never merge two endnotes,
 * which keeps the per-id projection stable while editing. Mirrors
 * `FootnoteItem`.
 */
declare const EndnoteItem: Node<any, any>;

/**
 * Inline atom marking an endnote in the body text — the same node shape the
 * Convert DOCX import emits (`{ type: 'endnoteReference', attrs: { noteId } }`).
 * The visible marker is never stored: a plugin decorates each reference with
 * `data-endnote-number` (a lowercase Roman numeral, matching Word's default
 * endnote format) computed from document order, and CSS renders it.
 */
declare const EndnoteReference: Node<any, any>;

/**
 * One footnote inside the footnotes story document. `isolating` makes each
 * footnote behave like a cell: Backspace/Delete never merge two footnotes,
 * which keeps the per-id projection stable while editing.
 */
declare const FootnoteItem: Node<any, any>;

/**
 * Inline atom marking a footnote in the body text — the same node shape the
 * Convert DOCX import emits (`{ type: 'footnoteReference', attrs: { noteId } }`).
 * The visible number is never stored: a plugin decorates each reference with
 * `data-footnote-number` computed from document order, and CSS renders it.
 */
declare const FootnoteReference: Node<any, any>;

/**
 * Minimal structural type for a Y.Map so this package can read and write the
 * shared `__tiptapcollab__pages_config` map without importing yjs at runtime.
 */
interface YMapLike {
    get(key: string): unknown;
    set(key: string, value: unknown): void;
    delete(key: string): void;
    observe(observer: () => void): void;
    unobserve(observer: () => void): void;
}
/**
 * Minimal structural type for a Y.Doc so this package never has to import yjs
 * at runtime. Consumers that opt into collaboration already depend on yjs
 * through `@tiptap/extension-collaboration`, so the runtime type is whatever
 * they pass in.
 */
interface YDocLike {
    readonly clientID?: number;
    /** Retrieve (or lazily create) a top-level Y.Map by name. */
    getMap(name: string): YMapLike;
}
/**
 * Identifies which sub-editor a collaboration field belongs to: a header, a
 * footer, the footnotes story, or the endnotes story.
 */
type HeaderFooterEditorType = 'header' | 'footer' | 'footnotes' | 'endnotes';
/**
 * One of the four header/footer subtypes a Pages document can render.
 */
type HeaderFooterSubType = 'default' | 'first' | 'odd' | 'even';
/**
 * Context passed to the user-supplied `headerFooterExtensions` resolver. It
 * surfaces everything the resolver needs to optionally attach the
 * `@tiptap/extension-collaboration` (and `@tiptap/extension-collaboration-cursor`)
 * extensions to each header/footer sub-editor with the correct Y field name.
 */
interface HeaderFooterExtensionsContext {
    /** Whether this resolver call is for a header or a footer editor. */
    editorType: HeaderFooterEditorType;
    /** Which subtype (default/first/odd/even) the resolver is being asked for. */
    subType: HeaderFooterSubType;
    /** True when the parent editor has a Collaboration extension installed. */
    isCollaborative: boolean;
    /** The Y.Doc from the parent's Collaboration extension, or null when not collaborating. */
    ydoc: YDocLike | null;
    /** Pre-computed Y field name for this subtype (e.g. `default_first_header`). */
    field: string;
    /** Awareness info from the parent's CollaborationCursor extension, or null when absent. */
    cursor: CollaborationCursorInfo | null;
}
/**
 * Resolver shape that consumers pass to `headerFooterExtensions` when they
 * want to opt into the callback form. Called once per subtype the overlay
 * needs to render.
 */
type HeaderFooterExtensionsResolver = (ctx: HeaderFooterExtensionsContext) => Extensions;
/**
 * Context passed to the user-supplied `footnotes.extensions` resolver. Like
 * {@link HeaderFooterExtensionsContext} but without subtypes — the footnotes
 * story is a single document bound to a single Y fragment.
 */
interface FootnotesExtensionsContext {
    /** True when the parent editor has a Collaboration extension installed. */
    isCollaborative: boolean;
    /** The Y.Doc from the parent's Collaboration extension, or null when not collaborating. */
    ydoc: YDocLike | null;
    /** Pre-computed Y field name for the footnotes story (e.g. `default_default_footnotes`). */
    field: string;
    /** Awareness info from the parent's CollaborationCaret extension, or null when absent. */
    cursor: CollaborationCursorInfo | null;
}
/**
 * Resolver shape consumers pass to `footnotes.extensions` to wire
 * Collaboration into the footnotes story editor.
 */
type FootnotesExtensionsResolver = (ctx: FootnotesExtensionsContext) => Extensions;
/**
 * Context passed to the user-supplied `endnotes.extensions` resolver. Like
 * {@link FootnotesExtensionsContext} — the endnotes story is a single document
 * bound to a single Y fragment.
 */
interface EndnotesExtensionsContext {
    /** True when the parent editor has a Collaboration extension installed. */
    isCollaborative: boolean;
    /** The Y.Doc from the parent's Collaboration extension, or null when not collaborating. */
    ydoc: YDocLike | null;
    /** Pre-computed Y field name for the endnotes story (e.g. `default_default_endnotes`). */
    field: string;
    /** Awareness info from the parent's CollaborationCaret extension, or null when absent. */
    cursor: CollaborationCursorInfo | null;
}
/**
 * Resolver shape consumers pass to `endnotes.extensions` to wire
 * Collaboration into the endnotes story editor.
 */
type EndnotesExtensionsResolver = (ctx: EndnotesExtensionsContext) => Extensions;
/**
 * Details extracted from the parent editor's `@tiptap/extension-collaboration` instance.
 */
interface CollaborationInfo {
    /** True when the parent editor has the Collaboration extension installed. */
    isCollaborative: boolean;
    /** Field name configured on the Collaboration extension, defaulting to `default`. */
    field: string;
    /** The Y.Doc instance configured on the Collaboration extension, or null. */
    ydoc: YDocLike | null;
}
/**
 * Details extracted from the parent editor's
 * `@tiptap/extension-collaboration-cursor` instance.
 */
interface CollaborationCursorInfo {
    /** Provider configured on the CollaborationCursor extension. */
    provider: unknown;
    /** Local user metadata configured on the CollaborationCursor extension. */
    user: unknown;
}
/**
 * Detect the `@tiptap/extension-collaboration` extension on the parent editor.
 *
 * Looks up the extension by its registered name (`collaboration`) and returns
 * the field/document configured on it. When the extension is not installed the
 * caller can fall through to non-collaborative behaviour.
 *
 * @param editor - The parent Tiptap editor to inspect.
 */
declare function detectCollaboration(editor: Editor): CollaborationInfo;
/**
 * Detect the awareness extension on the parent editor and return its
 * provider/user metadata so it can be forwarded to the header/footer
 * sub-editors. Recognises both `@tiptap/extension-collaboration-caret` (v3,
 * registered name `collaborationCaret`) and the legacy v2 name
 * `collaborationCursor` so consumers on either version are supported.
 *
 * @param editor - The parent Tiptap editor to inspect.
 */
declare function detectCollaborationCursor(editor: Editor): CollaborationCursorInfo | null;
/**
 * Compose the Y field name used for a specific header/footer sub-editor.
 *
 * Example: `getCollaborationField('default', 'header', 'first')` ⇒
 * `default_first_header`; `getCollaborationField('default', 'footnotes', 'default')`
 * ⇒ `default_default_footnotes`. The format is stable so that consumers can
 * reproduce it server-side or in other clients.
 *
 * @param mainField - The field configured on the parent editor's Collaboration extension.
 * @param editorType - Whether this is a header or footer editor.
 * @param subType - Which subtype (default/first/odd/even) the field belongs to.
 */
declare function getCollaborationField(mainField: string, editorType: HeaderFooterEditorType, subType: HeaderFooterSubType): string;

/**
 * Options for opening the endnotes editor programmatically.
 */
interface OpenEndnoteEditorOptions {
    /** Optionally focus a specific endnote after mounting. */
    focusNoteId?: string;
}

/**
 * Options for opening the footnotes editor programmatically.
 */
interface OpenFootnoteEditorOptions {
    /** Page number (1-indexed) whose footnotes area to edit. */
    pageNumber: number;
    /** Optionally focus a specific footnote after mounting. */
    focusNoteId?: string;
}

/**
 * Options for opening the header editor programmatically.
 */
interface OpenHeaderEditorOptions {
    /** Page number (1-indexed) */
    pageNumber: number;
}
/**
 * Options for opening the footer editor programmatically.
 */
interface OpenFooterEditorOptions {
    /** Page number (1-indexed) */
    pageNumber: number;
}

interface PageNodeInfo {
    node: Node$1;
    pos: number;
    page: number;
}
/**
 * Stateless page tracker that calculates which nodes belong to which pages on-demand.
 * Uses WeakMap caching keyed by EditorState for performance.
 */
declare class PageTracker {
    /**
     * Get all nodes on a specific page.
     * Uses cached getAllNodesWithPages for efficiency (HIGH-2).
     */
    getNodesOnPage(pageNumber: number, view: EditorView): PageNodeInfo[];
    /**
     * Get the page number for a given document position
     */
    getPageForPosition(pos: number, view: EditorView, debug?: boolean): number;
    /**
     * Get the page for the current selection in the editor
     */
    getCurrentPage(view: EditorView, debug?: boolean): number;
    /**
     * Get the total number of pages
     */
    getPageCount(view: EditorView): number;
    /**
     * Get all page numbers that have content.
     * Uses cached getAllNodesWithPages for efficiency (HIGH-2).
     */
    getPages(view: EditorView): number[];
    /**
     * Check if a specific position range spans multiple pages
     */
    doesRangeSpanPages(from: number, to: number, view: EditorView): {
        spans: boolean;
        pages: number[];
    };
    /**
     * Get summary statistics about page distribution.
     * Uses cached getAllNodesWithPages for single-pass calculation (HIGH-2).
     */
    getPageStats(view: EditorView): {
        totalPages: number;
        totalNodes: number;
        nodesPerPage: {
            [pageNumber: number]: number;
        };
        averageNodesPerPage: number;
    };
    /**
     * Get all nodes across all pages with their page information.
     * Uses WeakMap cache keyed by EditorState (HIGH-2).
     */
    getAllNodesWithPages(view: EditorView): PageNodeInfo[];
    /**
     * Find the closest node to a given position on the same page
     */
    getClosestNodeOnSamePage(targetPos: number, view: EditorView): PageNodeInfo | undefined;
    /**
     * Get page break positions in document-relative coordinates.
     * Uses footer elements as page boundaries (footer bottom = page boundary).
     */
    private getPageBreakPositions;
    /**
     * Calculate which page a position belongs to (without needing specific node)
     */
    private calculatePageForPosition;
    /**
     * Calculate which page a specific node belongs to
     */
    private calculateNodePage;
    /**
     * Fallback estimation for positions outside viewport
     */
    private estimatePageForPosition;
    /**
     * Fallback estimation for nodes outside viewport
     */
    private estimateNodePage;
}

declare const PAGE_FORMATS: {
    readonly A4: {
        readonly id: "A4";
        readonly width: number;
        readonly height: number;
        readonly margins: {
            readonly top: number;
            readonly right: number;
            readonly bottom: number;
            readonly left: number;
        };
    };
    readonly A3: {
        readonly id: "A3";
        readonly width: number;
        readonly height: number;
        readonly margins: {
            readonly top: number;
            readonly right: number;
            readonly bottom: number;
            readonly left: number;
        };
    };
    readonly A5: {
        readonly id: "A5";
        readonly width: number;
        readonly height: number;
        readonly margins: {
            readonly top: number;
            readonly right: number;
            readonly bottom: number;
            readonly left: number;
        };
    };
    readonly Letter: {
        readonly id: "Letter";
        readonly width: number;
        readonly height: number;
        readonly margins: {
            readonly top: number;
            readonly right: number;
            readonly bottom: number;
            readonly left: number;
        };
    };
    readonly Legal: {
        readonly id: "Legal";
        readonly width: number;
        readonly height: number;
        readonly margins: {
            readonly top: number;
            readonly right: number;
            readonly bottom: number;
            readonly left: number;
        };
    };
    readonly Tabloid: {
        readonly id: "Tabloid";
        readonly width: number;
        readonly height: number;
        readonly margins: {
            readonly top: number;
            readonly right: number;
            readonly bottom: number;
            readonly left: number;
        };
    };
};
type PageFormat = keyof typeof PAGE_FORMATS | CustomPageFormat;
type PageMargins = {
    top: number;
    right: number;
    bottom: number;
    left: number;
};
type CustomPageFormat = {
    id: string;
    width: number;
    height: number;
    margins: PageMargins;
};

/**
 * Content type for page headers and footers.
 *
 * Accepts an HTML string or Tiptap JSONContent for rich formatting.
 * Use `{page}` and `{total}` placeholders in strings for dynamic page numbering.
 *
 * @example Static string (plain text or HTML)
 * ```typescript
 * Pages.configure({
 *   header: 'My Document Title',
 *   footer: '<strong>Confidential</strong>'
 * })
 * ```
 *
 * @example String with placeholders
 * ```typescript
 * Pages.configure({
 *   header: 'Page {page} of {total}',
 *   footer: '{page}/{total}'
 * })
 * ```
 *
 * @example Tiptap JSONContent for rich formatting
 * ```typescript
 * Pages.configure({
 *   header: {
 *     type: 'doc',
 *     content: [
 *       {
 *         type: 'paragraph',
 *         content: [
 *           { type: 'text', text: 'Document Title', marks: [{ type: 'bold' }] }
 *         ]
 *       }
 *     ]
 *   }
 * })
 * ```
 *
 * @remarks
 * - Strings are parsed as HTML by the editor
 * - `{page}` and `{total}` placeholders are substituted at render time
 * - JSONContent provides full control over rich text formatting
 * - Use `differentFirstPage` option for a different first page header/footer
 * - Use `differentOddEven` option for different odd/even page headers/footers
 * - After user edits via double-click overlay, content is stored in
 *   `storage.headerHTML`/`storage.headerJSON` fields
 */
type PagesHeaderFooter = string | JSONContent;
type HeaderType = 'default' | 'first' | 'odd' | 'even';
type FooterType = 'default' | 'first' | 'odd' | 'even';
/**
 * Header/footer placeholder configuration:
 * - omitted / `undefined` — `{page}` and `{total}` work as usual.
 * - `false` — substitution disabled; tokens render as literal text in both
 *   the editor preview and the exported `.docx`.
 * - `{ page?, total? }` — rename one or both built-ins; the original name
 *   stops being recognized. Unlisted built-ins keep their default name.
 *
 * Substitution only runs on header/footer HTML, never on document body.
 *
 * @example
 * ```ts
 * Pages.configure({
 *   placeholders: { total: 'pages' },
 *   footer: 'Page {page} of {pages}',
 * })
 * ```
 */
type PagesPlaceholders = false | {
    page?: string;
    total?: string;
};
/**
 * Configuration for the footnotes feature of the Pages extension.
 *
 * Footnotes behave like in Microsoft Word: references in the body are
 * `footnoteReference` inline nodes (attr `noteId`, matching the Convert DOCX
 * import output), content lives in a single footnotes "story" editor, and
 * each page renders the footnotes whose references sit on it, right above
 * the footer, consuming page space.
 */
interface PagesFootnotesOptions {
    /** Master switch — footnotes are off by default. */
    enabled?: boolean;
    /**
     * Extensions for the footnotes story editor. Accepts a static array or a
     * resolver receiving collaboration context. Defaults to `ConvertKit`. The
     * `FootnoteItem` node is always added internally.
     */
    extensions?: Extensions | FootnotesExtensionsResolver;
    /** Accent color for the footnotes overlay. Falls back to `accentColor`. */
    accentColor?: string;
    /**
     * Maximum fraction of the page content height the footnotes area may take
     * before clipping. Word continues footnotes on the next page instead; that
     * is a documented v1 limitation. Default `0.5`.
     */
    maxHeightRatio?: number;
    /** Render the short Word-style separator rule above the area. Default true. */
    separator?: boolean;
    /** Whether double-clicking the area opens the editor overlay. Default true. */
    editable?: boolean;
    /**
     * Initial footnote content keyed by note id — the exact shape the Convert
     * DOCX import returns (`Record<noteId, JSONContent>`). Non-collab seeding
     * only; in collab mode the Y fragment owns content (use the `setFootnotes`
     * command after an explicit import action instead).
     */
    initialContent?: Record<string, JSONContent>;
}
/**
 * Configuration for the endnotes feature of the Pages extension.
 *
 * Endnotes behave like in Microsoft Word: references in the body are
 * `endnoteReference` inline nodes (attr `noteId`, matching the Convert DOCX
 * import output), content lives in a single endnotes "story" editor, and the
 * whole collection renders once at the END of the document — flowing onto
 * additional pages if long. Markers use lowercase Roman numerals (Word's
 * default endnote format), an independent sequence from footnotes.
 */
interface PagesEndnotesOptions {
    /** Master switch — endnotes are off by default. */
    enabled?: boolean;
    /**
     * Extensions for the endnotes story editor. Accepts a static array or a
     * resolver receiving collaboration context. Defaults to `ConvertKit`. The
     * `EndnoteItem` node is always added internally.
     */
    extensions?: Extensions | EndnotesExtensionsResolver;
    /** Accent color for the endnotes overlay. Falls back to `accentColor`. */
    accentColor?: string;
    /** Render the short Word-style separator rule above the block. Default true. */
    separator?: boolean;
    /** Whether double-clicking the block opens the editor overlay. Default true. */
    editable?: boolean;
    /**
     * Initial endnote content keyed by note id — the exact shape the Convert
     * DOCX import returns (`Record<noteId, JSONContent>`). Non-collab seeding
     * only; in collab mode the Y fragment owns content (use the `setEndnotes`
     * command after an explicit import action instead).
     */
    initialContent?: Record<string, JSONContent>;
}
/**
 * Storage interface for the Pages extension.
 *
 * Access via `editor.storage.pages` to read current state, access helper functions,
 * or retrieve edited header/footer content for export.
 *
 * @example
 * ```typescript
 * // Access current page format
 * const format = editor.storage.pages.pageFormat
 *
 * // Get edited header content for DOCX export
 * const headerJSON = editor.storage.pages.headerJSON
 *
 * // Get current page number
 * const currentPage = editor.storage.pages.getCurrentPage?.()
 *
 * // Access active header/footer editor for custom toolbar
 * const activeEditor = editor.storage.pages.activeEditor
 * ```
 */
interface PagesStorage {
    /**
     * Current page format (e.g., 'A4', 'Letter', or custom dimensions).
     * Use `setPageFormat` command to change dynamically.
     *
     * @example
     * ```typescript
     * editor.commands.setPageFormat('Letter')
     * // or custom:
     * editor.commands.setPageFormat({
     *   width: 800,
     *   height: 1200,
     *   margins: { top: 50, right: 50, bottom: 50, left: 50 }
     * })
     * ```
     */
    pageFormat: PageFormat;
    /**
     * Gap between pages in pixels. Affects visual spacing only, not print output.
     * Default: 50px. Use `setPageGap` command to modify.
     */
    pageGap: number;
    /**
     * Current zoom level applied to the editor via the CSS `zoom` property.
     * Affects visual rendering only — pagination calculations are unaffected.
     * Clamped to `[0.25, 4]`. Default: `1` (100%).
     * Use `setZoom` command to change dynamically.
     *
     * @example
     * ```typescript
     * // Read current zoom level
     * const zoom = editor.storage.pages.zoom // e.g. 0.75
     *
     * // Set zoom to 75%
     * editor.commands.setZoom(0.75)
     * ```
     */
    zoom: number;
    /**
     * Get the current zoom level.
     *
     * @returns The current zoom factor (e.g. 0.75 for 75%).
     *
     * @example
     * ```typescript
     * const zoom = editor.storage.pages.getZoom?.()
     * console.log(`Current zoom: ${zoom * 100}%`)
     * ```
     */
    getZoom?: () => number;
    /**
     * Background color for page break areas (the gap between pages).
     * Accepts any valid CSS color value.
     * Default: '#ffffff'
     */
    pageGapBackground: string;
    /**
     * Accent color for both header and footer editor overlays.
     * Default: '#6366f1'
     */
    accentColor: string;
    /**
     * Accent color for header editor overlay.
     * Default: '#6366f1'
     */
    headerAccentColor: string;
    /**
     * Accent color for footer editor overlay.
     * Default: '#6366f1'
     */
    footerAccentColor: string;
    /**
     * Whether the header editor overlay can be opened.
     *
     * When `false`, double-clicking a header is inert, the
     * `openHeaderEditor` command becomes a no-op, the hover cursor is
     * dropped, and rendered headers carry `data-editable="false"`.
     *
     * Use the `setHeaderEditable` command to change at runtime.
     */
    editableHeader: boolean;
    /**
     * Whether the footer editor overlay can be opened.
     *
     * When `false`, double-clicking a footer is inert, the
     * `openFooterEditor` command becomes a no-op, the hover cursor is
     * dropped, and rendered footers carry `data-editable="false"`.
     *
     * Use the `setFooterEditable` command to change at runtime.
     */
    editableFooter: boolean;
    /**
     * Default header template. Supports HTML string or JSONContent.
     * Use `{page}` and `{total}` placeholders for page numbers.
     *
     * @example
     * ```typescript
     * // Static text with placeholders
     * editor.commands.setHeader('Page {page} of {total}')
     * ```
     */
    header: PagesHeaderFooter;
    /**
     * Edited HTML content for the default header.
     * Populated after user edits header via double-click overlay.
     * Empty string if header hasn't been edited.
     *
     * @remarks
     * This contains the raw HTML from the header editor. For DOCX export,
     * prefer using `headerJSON` which provides structured Tiptap JSON.
     */
    headerHTML: string;
    /**
     * Tiptap JSON representation of the edited default header content.
     * `null` if header hasn't been edited via the overlay editor.
     *
     * @remarks
     * Use this for DOCX export with `@tiptap-pro/extension-export-docx`.
     * The JSON structure matches Tiptap's document format.
     *
     * @example
     * ```typescript
     * const headerContent = editor.storage.pages.headerJSON
     * if (headerContent) {
     *   // Pass to DOCX export
     *   exportDocx({ headers: { default: headerContent } })
     * }
     * ```
     */
    headerJSON: Record<string, any> | null;
    /**
     * Distance from page top edge to header content start (in pixels).
     * `undefined` uses default (50% of top margin, matching Word's 0.5" default).
     */
    headerTopMargin: number | undefined;
    /**
     * Extra height needed for default header content that exceeds the margin area.
     * Automatically calculated when header content grows beyond available space.
     * @internal Used for pagination calculations.
     */
    headerContentHeight: number;
    /**
     * Normalized HTML template for default header (cached for performance).
     * @internal Used internally for rendering optimization.
     */
    normalizedHeaderTemplate: string | null;
    /**
     * Whether first page has a different header than subsequent pages.
     * Mirrors Microsoft Word's "Different First Page" option.
     *
     * @remarks
     * When enabled via `setDifferentFirstPage(true)`, this also enables
     * `differentFirstPageFooter` to match Word behavior.
     */
    differentFirstPage: boolean;
    /**
     * Header template for the first page (when `differentFirstPage` is true).
     * Supports same format as `header` (string with placeholders or function).
     */
    headerFirstPage: PagesHeaderFooter;
    /**
     * Edited HTML content for the first page header.
     * Populated after user edits via double-click overlay.
     */
    headerFirstPageHTML: string;
    /**
     * Tiptap JSON representation of the edited first page header.
     * `null` if not edited. Use for DOCX export.
     */
    headerFirstPageJSON: Record<string, any> | null;
    /**
     * Extra height for first page header content overflow.
     * @internal
     */
    headerFirstPageContentHeight: number;
    /**
     * Normalized HTML template for first page header (cached).
     * @internal
     */
    normalizedFirstPageTemplate: string | null;
    /**
     * Whether odd and even pages have different headers.
     * Mirrors Microsoft Word's "Different Odd & Even Pages" option.
     *
     * @remarks
     * When enabled via `setDifferentOddEven(true)`, this also enables
     * `differentOddEvenFooter` to match Word behavior.
     */
    differentOddEven: boolean;
    /**
     * Header template for odd-numbered pages (1, 3, 5, ...).
     * Only used when `differentOddEven` is true.
     */
    headerOdd: PagesHeaderFooter;
    /**
     * Header template for even-numbered pages (2, 4, 6, ...).
     * Only used when `differentOddEven` is true.
     */
    headerEven: PagesHeaderFooter;
    /**
     * Edited HTML content for odd pages header.
     */
    headerOddHTML: string;
    /**
     * Edited HTML content for even pages header.
     */
    headerEvenHTML: string;
    /**
     * Tiptap JSON representation of the edited odd pages header.
     * `null` if not edited. Use for DOCX export.
     */
    headerOddJSON: Record<string, any> | null;
    /**
     * Tiptap JSON representation of the edited even pages header.
     * `null` if not edited. Use for DOCX export.
     */
    headerEvenJSON: Record<string, any> | null;
    /**
     * Extra height for odd pages header content overflow.
     * @internal
     */
    headerOddContentHeight: number;
    /**
     * Extra height for even pages header content overflow.
     * @internal
     */
    headerEvenContentHeight: number;
    /**
     * Normalized HTML template for odd pages header (cached).
     * @internal
     */
    normalizedOddTemplate: string | null;
    /**
     * Normalized HTML template for even pages header (cached).
     * @internal
     */
    normalizedEvenTemplate: string | null;
    /**
     * Default footer template. Supports HTML string or JSONContent.
     * Use `{page}` and `{total}` placeholders for page numbers.
     *
     * @example
     * ```typescript
     * // Static text with placeholders
     * editor.commands.setFooter('Page {page} of {total}')
     * ```
     */
    footer: PagesHeaderFooter;
    /**
     * Edited HTML content for the default footer.
     * Populated after user edits footer via double-click overlay.
     */
    footerHTML: string;
    /**
     * Tiptap JSON representation of the edited default footer content.
     * `null` if footer hasn't been edited via the overlay editor.
     *
     * @remarks
     * Use this for DOCX export with `@tiptap-pro/extension-export-docx`.
     */
    footerJSON: Record<string, any> | null;
    /**
     * Distance from footer content bottom to page bottom edge (in pixels).
     * `undefined` uses default (50% of bottom margin).
     */
    footerBottomMargin: number | undefined;
    /**
     * Extra height needed for default footer content that exceeds the margin area.
     * @internal
     */
    footerContentHeight: number;
    /**
     * Normalized HTML template for default footer (cached).
     * @internal
     */
    normalizedFooterTemplate: string | null;
    /**
     * Whether first page has a different footer than subsequent pages.
     *
     * @remarks
     * Typically controlled together with `differentFirstPage` via
     * `setDifferentFirstPage()` command to match Word behavior.
     */
    differentFirstPageFooter: boolean;
    /**
     * Footer template for the first page.
     */
    footerFirstPage: PagesHeaderFooter;
    /**
     * Edited HTML content for the first page footer.
     */
    footerFirstPageHTML: string;
    /**
     * Tiptap JSON representation of the edited first page footer.
     * `null` if not edited. Use for DOCX export.
     */
    footerFirstPageJSON: Record<string, any> | null;
    /**
     * Extra height for first page footer content overflow.
     * @internal
     */
    footerFirstPageContentHeight: number;
    /**
     * Normalized HTML template for first page footer (cached).
     * @internal
     */
    normalizedFirstPageFooterTemplate: string | null;
    /**
     * Whether odd and even pages have different footers.
     *
     * @remarks
     * Typically controlled together with `differentOddEven` via
     * `setDifferentOddEven()` command to match Word behavior.
     */
    differentOddEvenFooter: boolean;
    /**
     * Footer template for odd-numbered pages.
     */
    footerOdd: PagesHeaderFooter;
    /**
     * Footer template for even-numbered pages.
     */
    footerEven: PagesHeaderFooter;
    /**
     * Edited HTML content for odd pages footer.
     */
    footerOddHTML: string;
    /**
     * Edited HTML content for even pages footer.
     */
    footerEvenHTML: string;
    /**
     * Tiptap JSON representation of the edited odd pages footer.
     * `null` if not edited. Use for DOCX export.
     */
    footerOddJSON: Record<string, any> | null;
    /**
     * Tiptap JSON representation of the edited even pages footer.
     * `null` if not edited. Use for DOCX export.
     */
    footerEvenJSON: Record<string, any> | null;
    /**
     * Extra height for odd pages footer content overflow.
     * @internal
     */
    footerOddContentHeight: number;
    /**
     * Extra height for even pages footer content overflow.
     * @internal
     */
    footerEvenContentHeight: number;
    /**
     * Normalized HTML template for odd pages footer (cached).
     * @internal
     */
    normalizedOddFooterTemplate: string | null;
    /**
     * Normalized HTML template for even pages footer (cached).
     * @internal
     */
    normalizedEvenFooterTemplate: string | null;
    /**
     * Whether footnotes are enabled (from `options.footnotes.enabled`).
     */
    footnotesEnabled: boolean;
    /**
     * Whether double-clicking the footnotes area opens the editor overlay.
     * Use the `setFootnotesEditable` command to change at runtime.
     */
    editableFootnotes: boolean;
    /**
     * Accent color for the footnotes editor overlay.
     */
    footnotesAccentColor: string;
    /**
     * Maximum fraction of the page content height the footnotes area may occupy.
     */
    footnotesMaxHeightRatio: number;
    /**
     * Whether the Word-style separator rule above the area is rendered.
     */
    footnotesSeparator: boolean;
    /**
     * Footnote content keyed by note id — mirrored from the story editor on
     * every update. Same shape as the Convert DOCX import (`footnotes` field)
     * and the input consumed by DOCX export.
     */
    footnotesJSON: Record<string, Record<string, any>>;
    /**
     * Per-footnote preview HTML cache, mirrored alongside {@link footnotesJSON}.
     */
    footnotesHTML: Record<string, string>;
    /**
     * Continuous numbering map (note id → 1-based number), recomputed on doc change.
     */
    footnoteNumbers: Record<string, number>;
    /**
     * Projection of footnotes onto pages: page number → ordered note ids.
     * @internal
     */
    footnotePageAssignments: Record<number, string[]>;
    /**
     * Measured per-page footnote area heights in px.
     * @internal
     */
    footnoteAreaHeights: Record<number, number>;
    /**
     * Subscribe to events on the footnotes story editor.
     */
    footnotesEditorOn: Editor['on'] | null;
    /**
     * Unsubscribe from events on the footnotes story editor.
     */
    footnotesEditorOff: Editor['off'] | null;
    /**
     * Cached per-footnote measured heights keyed by note id.
     * @internal
     */
    footnoteHeightCache: Map<string, {
        html: string;
        height: number;
        width: number;
    }>;
    /**
     * Consecutive layout-sync mutation counter (oscillation detector).
     * @internal
     */
    footnoteSyncRounds: number;
    /**
     * Whether endnotes are enabled (from `options.endnotes.enabled`).
     */
    endnotesEnabled: boolean;
    /**
     * Whether double-clicking the endnotes block opens the editor overlay.
     * Use the `setEndnotesEditable` command to change at runtime.
     */
    editableEndnotes: boolean;
    /**
     * Accent color for the endnotes editor overlay and markers.
     */
    endnotesAccentColor: string;
    /**
     * Whether the Word-style separator rule above the block is rendered.
     */
    endnotesSeparator: boolean;
    /**
     * Endnote content keyed by note id — mirrored from the story editor on
     * every update. Same shape as the Convert DOCX import (`endnotes` field)
     * and the input consumed by DOCX export.
     */
    endnotesJSON: Record<string, Record<string, any>>;
    /**
     * Per-endnote preview HTML cache, mirrored alongside {@link endnotesJSON}.
     */
    endnotesHTML: Record<string, string>;
    /**
     * Continuous numbering map (note id → 1-based number), recomputed on doc change.
     */
    endnoteNumbers: Record<string, number>;
    /**
     * Subscribe to events on the endnotes story editor.
     */
    endnotesEditorOn: Editor['on'] | null;
    /**
     * Unsubscribe from events on the endnotes story editor.
     */
    endnotesEditorOff: Editor['off'] | null;
    /**
     * The Tiptap Editor instance for the currently open header/footer overlay.
     * `null` when no header/footer is being edited.
     *
     * @remarks
     * Use this to build custom toolbars for header/footer editing.
     * The editor instance has full Tiptap API access.
     *
     * @example
     * ```typescript
     * // In a React component
     * const activeEditor = editor.storage.pages.activeEditor
     * if (activeEditor) {
     *   return <Toolbar editor={activeEditor} />
     * }
     * ```
     */
    activeEditor: Editor | null;
    /**
     * Type of the currently active overlay editor.
     * `'header'`, `'footer'`, `'footnotes'` or `'endnotes'` when editing,
     * `null` otherwise.
     *
     * @example
     * ```typescript
     * if (editor.storage.pages.activeEditorType === 'header') {
     *   console.log('User is editing a header')
     * }
     * ```
     */
    activeEditorType: 'header' | 'footer' | 'footnotes' | 'endnotes' | null;
    /**
     * Page number of the header/footer currently being edited.
     * `null` when no overlay is open.
     */
    activePageNumber: number | null;
    /**
     * Subscribe to events on the header overlay's inner Tiptap editor.
     *
     * @example
     * ```typescript
     * editor.storage.pages.headerEditorOn?.('focus', ({ editor: inner }) => {
     *   console.log('Header focused', inner.state.selection)
     * })
     * ```
     */
    headerEditorOn: Editor['on'] | null;
    /**
     * Unsubscribe from events on the header overlay's inner Tiptap editor.
     * Bound `.off()` method of the singleton header inner editor.
     *
     * @example React cleanup
     * ```tsx
     * useEffect(() => {
     *   const handler = (props) => { ... }
     *   editor.storage.pages.headerEditorOn?.('focus', handler)
     *   return () => editor.storage.pages.headerEditorOff?.('focus', handler)
     * }, [editor])
     * ```
     */
    headerEditorOff: Editor['off'] | null;
    /**
     * Subscribe to events on the footer overlay's inner Tiptap editor.
     *
     * @example
     * ```typescript
     * editor.storage.pages.footerEditorOn?.('focus', ({ editor: inner }) => {
     *  console.log('Footer focused', inner.state.selection)
     * })
     * ```
     */
    footerEditorOn: Editor['on'] | null;
    /**
     * Unsubscribe from events on the footer overlay's inner Tiptap editor.
     *
     * @example React cleanup
     * ```tsx
     * useEffect(() => {
     *  const handler = (props) => { ... }
     *    editor.storage.pages.footerEditorOn?.('focus', handler)
     *    return () => editor.storage.pages.footerEditorOff?.('focus', handler)
     * }, [editor])
     * ```
     */
    footerEditorOff: Editor['off'] | null;
    /**
     * Get the current page number based on cursor/selection position.
     *
     * @param debug - If true, logs debug info to console
     * @returns Current page number (1-indexed)
     *
     * @example
     * ```typescript
     * const page = editor.storage.pages.getCurrentPage?.()
     * console.log(`Currently on page ${page}`)
     * ```
     */
    getCurrentPage?: (debug?: boolean) => number;
    /**
     * Get the page number for a specific document position.
     *
     * @param pos - ProseMirror position in the document
     * @returns Page number containing that position (1-indexed)
     *
     * @example
     * ```typescript
     * const pos = editor.state.selection.from
     * const page = editor.storage.pages.getPageForPosition?.(pos)
     * ```
     */
    getPageForPosition?: (pos: number) => number;
    /**
     * Get all ProseMirror nodes that appear on a specific page.
     *
     * @param pageNumber - Page number (1-indexed)
     * @returns Array of nodes on that page
     *
     * @example
     * ```typescript
     * const nodesOnPage2 = editor.storage.pages.getNodesOnPage?.(2)
     * ```
     */
    getNodesOnPage?: (pageNumber: number) => any[];
    /**
     * Get detailed statistics about page distribution.
     *
     * @returns Object with page boundaries, node distribution, etc.
     */
    getPageStats?: () => any;
    /**
     * Check if a position range spans multiple pages.
     *
     * @param from - Start position
     * @param to - End position
     * @returns Object with `spans: boolean` and `pages: number[]`
     *
     * @example
     * ```typescript
     * const { from, to } = editor.state.selection
     * const result = editor.storage.pages.doesRangeSpanPages?.(from, to)
     * if (result?.spans) {
     *   console.log('Selection spans pages:', result.pages)
     * }
     * ```
     */
    doesRangeSpanPages?: (from: number, to: number) => any;
    /**
     * Get the total number of pages in the document.
     *
     * @returns Total page count
     *
     * @example
     * ```typescript
     * const totalPages = editor.storage.pages.getPageCount?.()
     * ```
     */
    getPageCount?: () => number;
    /**
     * Get the pixel distance from a document position to the top of the
     * next `.tiptap-page-footer` element (the next page boundary below).
     * Returns null if no subsequent page boundary exists.
     *
     * @param pos - ProseMirror document position
     * @returns Distance in pixels, or null
     */
    getDistanceToNextPagebreak?: (pos: number) => number | null;
    /**
     * Get the pixel distance from a document position to the bottom of the
     * previous `.tiptap-page-footer` element (the page boundary above).
     * Returns null if no preceding page boundary exists.
     *
     * @param pos - ProseMirror document position
     * @returns Distance in pixels, or null
     */
    getDistanceToPrevPagebreak?: (pos: number) => number | null;
    /**
     * Callbacks invoked after each page layout refresh cycle completes.
     * Used by cooperating extensions (e.g., PageBreak) to update their DOM
     * measurements in sync with the pagination cycle.
     * Key: the NodeView's root DOM element (stable identity).
     * Value: the measurement callback.
     * @internal
     */
    onAfterPageLayoutCallbacks: Map<HTMLElement, () => void>;
    /**
     * Unique identifier for this Pages extension instance.
     * Used for CSS scoping to prevent conflicts with multiple editors.
     * @internal
     */
    uniqueId: string;
    /**
     * Reference to the injected style element for this instance.
     * @internal
     */
    styleElement: HTMLStyleElement | null;
    /**
     * Hash of current styles for change detection optimization.
     * @internal
     */
    styleHash: string | null;
    /**
     * MutationObserver for detecting DOM changes that affect pagination.
     * @internal
     */
    mutationObserver: MutationObserver | null;
    /**
     * PageTracker instance for position-to-page calculations.
     * @internal
     */
    pageTracker: PageTracker;
    /**
     * Stores the main editor's editable state before opening header/footer overlay.
     * Used to restore the state when overlay closes.
     * @internal
     */
    wasEditable: boolean;
    /**
     * Cleanup function for dblclick handler, called in onDestroy.
     * @internal
     */
    cleanupDblclickHandler: (() => void) | null;
    /**
     * Cleanup function for internal header/footer focus listeners.
     * Removes storage-owned handlers from the singleton overlay editors.
     * @internal
     */
    cleanupHeaderFooterFocusHandlers: (() => void) | null;
    /**
     * Y.Map at `__tiptapcollab__pages_config` on the parent Collaboration Y.Doc.
     * Holds the four `different*` toggles as `'0'`/`'1'` strings so they sync
     * across collaborating clients. Null when collaboration is not active.
     * @internal
     */
    pagesConfigMap: YMapLike | null;
    /**
     * Observer attached to `pagesConfigMap`. Kept so it can be detached in
     * `onDestroy` and during re-wiring without leaking listeners across
     * editor lifecycles.
     * @internal
     */
    pagesConfigMapObserver: (() => void) | null;
}
declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        pages: {
            /**
             * Import a file into your editor and replace the current content.
             */
            setPageFormat: (pageFormat: PageFormat) => ReturnType;
            /**
             * Set the zoom level for the editor.
             * Applies CSS `zoom` for visual scaling without affecting pagination logic.
             * Value is clamped to the range [0.25, 4].
             * @param zoom - The zoom factor (e.g. 0.5 for 50%, 1 for 100%, 2 for 200%).
             * @returns True if the zoom was set.
             */
            setZoom: (zoom: number) => ReturnType;
            /**
             * Set the footer text.
             * @param footer - The footer text.
             * @returns True if the footer was set.
             */
            setFooter: (footer: PagesHeaderFooter) => ReturnType;
            /**
             * Set the header text.
             * @param header - The header text.
             * @returns True if the header was set.
             */
            setHeader: (header: PagesHeaderFooter) => ReturnType;
            /**
             * Set the page gap background.
             * @param pageGapBackground - The page gap background.
             * @returns True if the page gap background was set.
             */
            setPageGapBackground: (pageGapBackground: string) => ReturnType;
            /**
             * Set the accent color for both header and footer editor overlays.
             * @param color - Any valid CSS color value.
             * @returns True if the color was set.
             */
            setAccentColor: (color: string) => ReturnType;
            /**
             * Set the accent color for header editor overlay.
             * @param color - Any valid CSS color value.
             * @returns True if the color was set.
             */
            setHeaderAccentColor: (color: string) => ReturnType;
            /**
             * Set the accent color for footer editor overlay.
             * @param color - Any valid CSS color value.
             * @returns True if the color was set.
             */
            setFooterAccentColor: (color: string) => ReturnType;
            /**
             * Set the page gap.
             * @param pageGap - The page gap.
             * @returns True if the page gap was set.
             */
            setPageGap: (pageGap: number) => ReturnType;
            /**
             * Set the header top margin (distance from page edge to content start).
             * @param headerTopMargin - The header top margin.
             * @returns True if the header top margin was set.
             */
            setHeaderTopMargin: (headerTopMargin: number) => ReturnType;
            /**
             * Clear the header top margin override and fall back to the active
             * format's default value.
             * @returns True if the header top margin was reset.
             */
            resetHeaderTopMargin: () => ReturnType;
            /**
             * Set the footer bottom margin (distance from content bottom to page edge).
             * @param footerBottomMargin - The footer bottom margin.
             * @returns True if the footer bottom margin was set.
             */
            setFooterBottomMargin: (footerBottomMargin: number) => ReturnType;
            /**
             * Clear the footer bottom margin override and fall back to the active
             * format's default value.
             * @returns True if the footer bottom margin was reset.
             */
            resetFooterBottomMargin: () => ReturnType;
            /**
             * Enable or disable different first page header.
             * @param enabled - Whether to enable different first page.
             */
            setDifferentFirstPage: (enabled: boolean) => ReturnType;
            /**
             * Set the header content for the first page.
             * @param header - The first page header content.
             */
            setHeaderFirstPage: (header: PagesHeaderFooter) => ReturnType;
            /**
             * Enable or disable different odd/even page headers.
             * @param enabled - Whether to enable different odd/even headers.
             */
            setDifferentOddEven: (enabled: boolean) => ReturnType;
            /**
             * Set the header content for odd pages.
             * @param header - The odd pages header content.
             */
            setHeaderOdd: (header: PagesHeaderFooter) => ReturnType;
            /**
             * Set the header content for even pages.
             * @param header - The even pages header content.
             */
            setHeaderEven: (header: PagesHeaderFooter) => ReturnType;
            /**
             * Enable or disable different first page footer.
             * @param enabled - Whether to enable different first page footer.
             */
            setDifferentFirstPageFooter: (enabled: boolean) => ReturnType;
            /**
             * Set the footer content for the first page.
             * @param footer - The first page footer content.
             */
            setFooterFirstPage: (footer: PagesHeaderFooter) => ReturnType;
            /**
             * Enable or disable different odd/even page footers.
             * @param enabled - Whether to enable different odd/even footers.
             */
            setDifferentOddEvenFooter: (enabled: boolean) => ReturnType;
            /**
             * Set the footer content for odd pages.
             * @param footer - The odd pages footer content.
             */
            setFooterOdd: (footer: PagesHeaderFooter) => ReturnType;
            /**
             * Set the footer content for even pages.
             * @param footer - The even pages footer content.
             */
            setFooterEven: (footer: PagesHeaderFooter) => ReturnType;
            /**
             * Get the current page number based on the selection.
             * @returns The current page number.
             */
            getCurrentPage: () => ReturnType;
            /**
             * Get the page number for a specific position in the document.
             * @param pos - The position in the document.
             * @returns The page number.
             */
            getPageForPosition: (pos: number) => ReturnType;
            /**
             * Get all nodes on a specific page.
             * @param pageNumber - The page number.
             * @returns Array of ProseMirror nodes on that page.
             */
            getNodesOnPage: (pageNumber: number) => ReturnType;
            /**
             * Get detailed statistics about page distribution.
             * @returns Statistics object with page information.
             */
            getPageStats: () => ReturnType;
            /**
             * Check if a position range spans multiple pages.
             * @param from - Starting position.
             * @param to - Ending position.
             * @returns Object with span information and affected pages.
             */
            doesRangeSpanPages: (from: number, to: number) => ReturnType;
            /**
             * Close whichever header or footer editor overlay is currently active.
             * @returns True if an overlay was closed, false if none was open.
             */
            closeHeaderFooterEditors: () => ReturnType;
            /**
             * Close the header editor overlay if open.
             * @returns True if the header overlay was closed, false if not open.
             */
            closeHeaderEditor: () => ReturnType;
            /**
             * Close the footer editor overlay if open.
             * @returns True if the footer overlay was closed, false if not open.
             */
            closeFooterEditor: () => ReturnType;
            /**
             * Open the header editor overlay for a specific page.
             * @param options - Options containing pageNumber (1-indexed).
             * @returns True if the editor was opened, false if the page doesn't exist.
             */
            openHeaderEditor: (options: OpenHeaderEditorOptions) => ReturnType;
            /**
             * Open the footer editor overlay for a specific page.
             * @param options - Options containing pageNumber (1-indexed).
             * @returns True if the editor was opened, false if the page doesn't exist.
             */
            openFooterEditor: (options: OpenFooterEditorOptions) => ReturnType;
            /**
             * Enable or disable the header inner editor overlay.
             *
             * When `enabled` is `false`, double-clicking a header no longer
             * opens the overlay, `openHeaderEditor` is a no-op, and any
             * currently-open header overlay is closed (which restores the
             * main editor's editable state).
             *
             * @param enabled - Whether the header editor overlay should be openable.
             * @returns True.
             */
            setHeaderEditable: (enabled: boolean) => ReturnType;
            /**
             * Enable or disable the footer inner editor overlay.
             *
             * When `enabled` is `false`, double-clicking a footer no longer
             * opens the overlay, `openFooterEditor` is a no-op, and any
             * currently-open footer overlay is closed (which restores the
             * main editor's editable state).
             *
             * @param enabled - Whether the footer editor overlay should be openable.
             * @returns True.
             */
            setFooterEditable: (enabled: boolean) => ReturnType;
            /**
             * Insert a footnote reference at the selection, create its (empty)
             * story entry, and open the footnotes editor focused on it.
             * @returns True if the reference was inserted.
             */
            insertFootnote: () => ReturnType;
            /**
             * Replace all footnote content from an id → document map — the exact
             * shape the Convert DOCX import API returns in its `footnotes` field.
             * @param footnotes - Footnote content keyed by note id.
             * @returns True if the footnotes were applied.
             */
            setFootnotes: (footnotes: Record<string, JSONContent>) => ReturnType;
            /**
             * Open the footnotes editor overlay for a specific page.
             * @param options - Page number and optional footnote to focus.
             * @returns True if the editor was opened.
             */
            openFootnoteEditor: (options: OpenFootnoteEditorOptions) => ReturnType;
            /**
             * Close the footnotes editor overlay if open.
             * @returns True if the overlay was closed.
             */
            closeFootnoteEditor: () => ReturnType;
            /**
             * Enable or disable footnotes-area editing via double-click/overlay.
             * @param enabled - Whether the footnotes editor overlay should be openable.
             * @returns True.
             */
            setFootnotesEditable: (enabled: boolean) => ReturnType;
            /**
             * Delete story entries whose reference no longer exists in the body.
             * @returns True if at least one orphan was removed.
             */
            cleanupOrphanFootnotes: () => ReturnType;
            /**
             * Set the accent color for the footnotes editor overlay and markers.
             * @param color - Any valid CSS color value.
             * @returns True.
             */
            setFootnotesAccentColor: (color: string) => ReturnType;
            /**
             * Insert an endnote reference at the selection, create its (empty)
             * story entry, and open the endnotes editor focused on it.
             * @returns True if the reference was inserted.
             */
            insertEndnote: () => ReturnType;
            /**
             * Replace all endnote content from an id → document map — the exact
             * shape the Convert DOCX import API returns in its `endnotes` field.
             * @param endnotes - Endnote content keyed by note id.
             * @returns True if the endnotes were applied.
             */
            setEndnotes: (endnotes: Record<string, JSONContent>) => ReturnType;
            /**
             * Open the endnotes editor overlay (the single document-end block).
             * @param options - Optional endnote to focus.
             * @returns True if the editor was opened.
             */
            openEndnoteEditor: (options?: OpenEndnoteEditorOptions) => ReturnType;
            /**
             * Close the endnotes editor overlay if open.
             * @returns True if the overlay was closed.
             */
            closeEndnoteEditor: () => ReturnType;
            /**
             * Enable or disable endnotes-block editing via double-click/overlay.
             * @param enabled - Whether the endnotes editor overlay should be openable.
             * @returns True.
             */
            setEndnotesEditable: (enabled: boolean) => ReturnType;
            /**
             * Delete story entries whose reference no longer exists in the body.
             * @returns True if at least one orphan was removed.
             */
            cleanupOrphanEndnotes: () => ReturnType;
            /**
             * Set the accent color for the endnotes editor overlay and markers.
             * @param color - Any valid CSS color value.
             * @returns True.
             */
            setEndnotesAccentColor: (color: string) => ReturnType;
        };
    }
    interface Storage {
        pages: PagesStorage;
    }
}
interface PagesOptions {
    /**
     * Accepts a built-in page format key (e.g. 'A4', 'Letter') or a custom page format object.
     */
    pageFormat: PageFormat;
    /**
     * Initial zoom level for the editor. Applies CSS `zoom` for visual scaling.
     * Clamped to [0.25, 4]. Default: 1 (100%).
     */
    zoom?: number;
    /**
     * Distance from page edge to header content start (in pixels).
     * Defaults to 50% of margins.top (matches Word's 0.5" default).
     */
    headerTopMargin?: number;
    /**
     * Distance from footer content bottom to page edge (in pixels).
     * Defaults to 50% of margins.bottom.
     */
    footerBottomMargin?: number;
    pageGap?: number;
    /**
     * Footer content. Supports HTML string or JSONContent.
     * Use `{page}` and `{total}` placeholders for page numbers.
     *
     * **Collaboration:** when `@tiptap/extension-collaboration` is wired on the
     * parent editor and you opt into collaborative header/footer editors via
     * the callback form of `headerFooterExtensions`, **omit this option**. With
     * collaboration enabled the per-subtype Y.XmlFragment owns the footer
     * content; a non-empty `footer` default is written into `PagesStorage` on
     * init by `initializeHeaderFooterStorage` and will visually overwrite an
     * explicit clear that another client made until you reload past the init
     * race. Letting Y own the content (empty default) avoids the conflict.
     *
     * @example
     * footer: 'Page {page} of {total}'
     * footer: { type: 'doc', content: [...] }
     */
    footer: string | JSONContent;
    /**
     * Header content. Supports HTML string or JSONContent.
     * Use `{page}` and `{total}` placeholders for page numbers.
     *
     * **Collaboration:** when `@tiptap/extension-collaboration` is wired on the
     * parent editor and you opt into collaborative header/footer editors via
     * the callback form of `headerFooterExtensions`, **omit this option**. With
     * collaboration enabled the per-subtype Y.XmlFragment owns the header
     * content; a non-empty `header` default is written into `PagesStorage` on
     * init by `initializeHeaderFooterStorage` and will visually overwrite an
     * explicit clear that another client made until you reload past the init
     * race. Letting Y own the content (empty default) avoids the conflict.
     *
     * @example
     * header: 'My Document'
     * header: { type: 'doc', content: [...] }
     */
    header: string | JSONContent;
    /**
     * Enable different header for first page.
     */
    differentFirstPage?: boolean;
    /**
     * Header content for first page (when differentFirstPage is true).
     */
    headerFirstPage?: PagesHeaderFooter;
    /**
     * Enable different headers for odd/even pages.
     */
    differentOddEven?: boolean;
    /**
     * Header content for odd pages (when differentOddEven is true).
     */
    headerOdd?: PagesHeaderFooter;
    /**
     * Header content for even pages (when differentOddEven is true).
     */
    headerEven?: PagesHeaderFooter;
    /**
     * Enable different footer for first page.
     */
    differentFirstPageFooter?: boolean;
    /**
     * Footer content for first page (when differentFirstPageFooter is true).
     */
    footerFirstPage?: PagesHeaderFooter;
    /**
     * Enable different footers for odd/even pages.
     */
    differentOddEvenFooter?: boolean;
    /**
     * Footer content for odd pages (when differentOddEvenFooter is true).
     */
    footerOdd?: PagesHeaderFooter;
    /**
     * Footer content for even pages (when differentOddEvenFooter is true).
     */
    footerEven?: PagesHeaderFooter;
    /**
     * Whether double-clicking the header opens the inline editor overlay.
     *
     * When `false`, headers are rendered but cannot be edited via the
     * overlay, the `cursor: pointer` affordance is dropped, and
     * `openHeaderEditor` becomes a no-op. Toggle at runtime with the
     * `setHeaderEditable` command.
     *
     * @default true
     */
    editableHeader?: boolean;
    /**
     * Whether double-clicking the footer opens the inline editor overlay.
     *
     * When `false`, footers are rendered but cannot be edited via the
     * overlay, the `cursor: pointer` affordance is dropped, and
     * `openFooterEditor` becomes a no-op. Toggle at runtime with the
     * `setFooterEditable` command.
     *
     * @default true
     */
    editableFooter?: boolean;
    pageGapBackground?: string;
    onPageFormatChange?: (pageFormat: PageFormat) => void;
    /**
     * Callback invoked when the zoom level changes via the `setZoom` command.
     * @param zoom - The new zoom level after clamping.
     */
    onZoomChange?: (zoom: number) => void;
    /**
     * Extensions to use for the header/footer editor.
     *
     * Accepts either a static `Extensions` array or a callback that receives a
     * `HeaderFooterExtensionsContext` for each subtype (default/first/odd/even)
     * and editor type (header/footer). Use the callback form to wire
     * `@tiptap/extension-collaboration` and `@tiptap/extension-collaboration-cursor`
     * against the auto-computed per-subtype Y field name when the parent editor
     * has Collaboration installed.
     *
     * Defaults to `ConvertKit` from `@tiptap-pro/extension-convert-kit` if not provided.
     */
    headerFooterExtensions?: Extensions | HeaderFooterExtensionsResolver;
    /**
     * Callback to prevent closing header/footer editors when double-clicking outside.
     * Applies to both headers and footers. Used as fallback if specific callbacks not provided.
     *
     * @param event - The dblclick MouseEvent
     * @returns true to prevent closing (editor stays open), false to allow closing
     *
     * @example
     * Pages.configure({
     *   onDblClickHeaderFooterPreventClose: (event) => {
     *     return someCondition // Prevent close if true
     *   }
     * })
     */
    onDblClickHeaderFooterPreventClose?: (event: MouseEvent) => boolean;
    /**
     * Callback to prevent closing header editor when double-clicking outside.
     * Takes priority over onDblClickHeaderFooterPreventClose for headers.
     *
     * @param event - The dblclick MouseEvent
     * @returns true to prevent closing (editor stays open), false to allow closing
     *
     * @example
     * Pages.configure({
     *   onDblClickHeaderPreventClose: (event) => {
     *     return true // Always prevent closing headers
     *   }
     * })
     */
    onDblClickHeaderPreventClose?: (event: MouseEvent) => boolean;
    /**
     * Callback to prevent closing footer editor when double-clicking outside.
     * Takes priority over onDblClickHeaderFooterPreventClose for footers.
     *
     * @param event - The dblclick MouseEvent
     * @returns true to prevent closing (editor stays open), false to allow closing
     *
     * @example
     * Pages.configure({
     *   onDblClickFooterPreventClose: (event) => {
     *     return true // Always prevent closing footers
     *   }
     * })
     */
    onDblClickFooterPreventClose?: (event: MouseEvent) => boolean;
    /**
     * Accent color for both header and footer editor overlays.
     * Affects caret color, toolbar border, and label background.
     * Accepts any valid CSS color value (hex, rgb, hsl, oklch, CSS variables).
     * @default '#6366f1'
     */
    accentColor?: string;
    /**
     * Accent color for header editor overlay. Overrides accentColor.
     * @default accentColor value
     */
    headerAccentColor?: string;
    /**
     * Accent color for footer editor overlay. Overrides accentColor.
     * @default accentColor value
     */
    footerAccentColor?: string;
    /**
     * Whether the editing-overlay toolbars (header, footer, footnotes, endnotes)
     * show their white fade gradient behind the label/close controls. Set to
     * `false` for a flat, gradient-free toolbar.
     * @default true
     */
    toolbarGradient?: boolean;
    /**
     * Renames the built-in `{page}` / `{total}` tokens, or disables
     * substitution entirely. See {@link PagesPlaceholders}.
     */
    placeholders?: PagesPlaceholders;
    /**
     * Word-like footnotes configuration. Disabled unless `enabled` is true.
     * See {@link PagesFootnotesOptions}.
     */
    footnotes?: PagesFootnotesOptions;
    /**
     * Callback to prevent closing the footnotes editor when double-clicking
     * outside. Takes priority over onDblClickHeaderFooterPreventClose.
     *
     * @param event - The dblclick MouseEvent
     * @returns true to prevent closing, false to allow closing
     */
    onDblClickFootnotesPreventClose?: (event: MouseEvent) => boolean;
    /**
     * Word-like endnotes configuration. Disabled unless `enabled` is true.
     * See {@link PagesEndnotesOptions}.
     */
    endnotes?: PagesEndnotesOptions;
    /**
     * Callback to prevent closing the endnotes editor when double-clicking
     * outside. Takes priority over onDblClickHeaderFooterPreventClose.
     *
     * @param event - The dblclick MouseEvent
     * @returns true to prevent closing, false to allow closing
     */
    onDblClickEndnotesPreventClose?: (event: MouseEvent) => boolean;
}
declare const Pages: Extension<PagesOptions, PagesStorage>;

/**
 * Convert centimeters to pixels based on DPI
 * @param cm - Value in centimeters
 * @param dpi - Dots per inch (default: auto-detected DPI)
 * @returns Value in pixels
 */
declare function cmToPixels(cm: number, dpi?: number): number;

/**
 * Converts inches to pixels, given a DPI (dots per inch).
 * @param inches - The value in inches to convert.
 * @param dpi - The dots per inch (default 96).
 * @returns The value in pixels.
 */
declare function inchToPixels(inches: number, dpi?: number): number;

export { type CollaborationCursorInfo, type CollaborationInfo, type CustomPageFormat, EndnoteItem, EndnoteReference, type EndnotesExtensionsContext, type EndnotesExtensionsResolver, type FooterType, FootnoteItem, FootnoteReference, type FootnotesExtensionsContext, type FootnotesExtensionsResolver, type HeaderFooterEditorType, type HeaderFooterExtensionsContext, type HeaderFooterExtensionsResolver, type HeaderFooterSubType, type HeaderType, type OpenEndnoteEditorOptions, type OpenFootnoteEditorOptions, PAGE_FORMATS, type PageFormat, Pages, type PagesEndnotesOptions, type PagesFootnotesOptions, type PagesHeaderFooter, type PagesOptions, type PagesPlaceholders, type PagesStorage, type YDocLike, cmToPixels, detectCollaboration, detectCollaborationCursor, getCollaborationField, inchToPixels };
