import type { EditorExtensionModule } from "../../core/types";
import { PageKit } from "@tiptap-pro/extension-pages-pagekit";

/**
 * Integrates TipTap Pro's PageKit (Pages + TableKit + PageBreak) into the
 * standard editor module system. PageKit owns the "pageBreak" node — other
 * modules (e.g. word-export) must not register their own node with that name.
 */
export const pagesModule: EditorExtensionModule = {
  id: "pages",
  name: "Pages",
  description: "A4 page layout with automatic overflow pagination, headers, footers, and page-aware tables.",

  tiptap: () => [
    PageKit.configure({
      pages: {
        pageFormat: "A4",
        header: "",
        footer: "",
        pageGap: 40,
        pageGapBackground: "#f1f1ef",
        zoom: 1,
      },
      table: { table: {}, tableCell: {}, tableHeader: {}, tableRow: {} },
      pagebreak: { label: "Page break", nextNodeType: "paragraph", HTMLAttributes: {} },
    }),
  ],
};
