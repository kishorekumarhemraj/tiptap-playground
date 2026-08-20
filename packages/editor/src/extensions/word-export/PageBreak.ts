// The `pageBreak` node lives in `extensions/pages/PageBreak.ts` — it's the
// single source of truth for that node name (see the comment there for why
// two independent `Node.create({ name: "pageBreak" })` configs is a schema
// hazard). This module re-exports it under its original name so existing
// imports of `PageBreakNode` from `word-export` keep working.
export { PageBreak as PageBreakNode } from "../pages/PageBreak";
