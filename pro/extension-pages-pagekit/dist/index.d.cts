import { Extension } from '@tiptap/core';
import { PageBreakOptions } from '@tiptap-pro/extension-pagebreak';
import { PagesOptions } from '@tiptap-pro/extension-pages';
import { TableKitOptions } from '@tiptap-pro/extension-pages-tablekit';

/**
 * Options for the PageKit extension
 */
interface PageKitOptions {
    /** Options for the Pages extension */
    pages: PagesOptions;
    /** Options for the TableKit extension, or `false` to disable */
    table: TableKitOptions | false;
    /** Options for the PageBreak extension, or `false` to disable */
    pagebreak: PageBreakOptions | false;
}
/**
 * PageKit bundles Pages, TableKit, and PageBreak into a single extension.
 * PageBreak is included by default and can be disabled by setting `pagebreak: false`.
 */
declare const PageKit: Extension<PageKitOptions, any>;

export { PageKit };
