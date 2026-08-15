import type { EditorExtensionModule } from "../../core/types";
import { PageKit } from "@tiptap-pro/extension-pages-pagekit";
import { IconPageHeader, IconPageFooter } from "../../react/icons";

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

  toolbar: () => [
    { kind: "divider", id: "pages-header-footer-divider" },
    {
      kind: "button",
      id: "pages-edit-header",
      label: "Header",
      title: "Edit page header",
      icon: IconPageHeader(),
      isActive: (editor) => editor.storage.pages?.activeEditorType === "header",
      onRun: (editor) => {
        if (editor.storage.pages?.activeEditorType === "header") {
          editor.commands.closeHeaderEditor();
        } else {
          editor.commands.openHeaderEditor({ pageNumber: 1 });
        }
      },
    },
    {
      kind: "button",
      id: "pages-edit-footer",
      label: "Footer",
      title: "Edit page footer",
      icon: IconPageFooter(),
      isActive: (editor) => editor.storage.pages?.activeEditorType === "footer",
      onRun: (editor) => {
        if (editor.storage.pages?.activeEditorType === "footer") {
          editor.commands.closeFooterEditor();
        } else {
          editor.commands.openFooterEditor({ pageNumber: 1 });
        }
      },
    },
  ],
};
