import type { EditorExtensionModule } from "../../core/types";
import { Pages } from "./Pages";

/**
 * Integrates the Pages extension into the standard editor module system.
 * Handles real page overflow detection and visual page separation using
 * ProseMirror widget decorations — content flows to the next page
 * automatically, like Microsoft Word.
 *
 * Note: PageBreak node registration is left to wordExportModule so the
 * `pageBreak` node is registered exactly once in `defaultExtensionModules`.
 * Both modules resolve to the same underlying node definition
 * (`extensions/pages/PageBreak.ts`), so this is just about avoiding a
 * redundant duplicate registration, not a schema-collision workaround —
 * see the comment on `PageBreak` for why that used to be a real hazard.
 */
export const pagesModule: EditorExtensionModule = {
  id: "pages",
  name: "Pages",
  description: "A4 page layout with automatic overflow pagination.",

  tiptap: () => [
    Pages.configure({
      pageFormat: "A4",
      margin: { top: 60, right: 80, bottom: 60, left: 80 },
      pageGap: 40,
      pageGapBackground: "#f1f1ef",
      headerHeight: 0,
      footerHeight: 0,
      header: "",
      footer: "",
      zoom: 1,
    }),
  ],
};
