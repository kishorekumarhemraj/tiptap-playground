import { UniqueID } from "@tiptap/extension-unique-id";
import type { EditorExtensionModule } from "../../core/types";
import { generateNodeId } from "../../core/ids";

/**
 * Meta key TipTap's UniqueID extension stamps on the transactions it
 * appends when it assigns or repairs node ids.
 *
 * Those transactions are machine-generated bookkeeping, not user edits,
 * so the two extensions that inspect every transaction must let them
 * through untouched:
 *   - `TemplateStructureGuard` would otherwise veto them in document
 *     mode (an attribute write on a frozen block looks like an illegal
 *     structural edit), leaving pasted content permanently id-less.
 *   - `TrackChanges` would otherwise wrap the re-stamped node's text in
 *     an `insertion` mark, showing an id repair as an authored change.
 */
export const UNIQUE_ID_META = "__uniqueIDTransaction";

/**
 * Node types that carry a stable per-instance id. These are the types
 * whose ids flow into `BlockDescriptor.id` (and therefore into policy
 * decisions and audit entries), so they must be unique per node.
 */
export const NODE_ID_TYPES = ["section", "editableField", "field"] as const;

/** Keeps the historical `sec_` / `ef_` / `fld_` id prefixes. */
const ID_PREFIX: Record<string, string> = {
  section: "sec",
  editableField: "ef",
  field: "fld",
};

/**
 * Assigns and repairs the stable `id` attribute on `section`,
 * `editableField`, and `field` nodes.
 *
 * Previously each of those nodes declared its own `id` attribute
 * defaulting to `null`, and only the *insert command* filled it in. Any
 * other path that produced a node — `insertContent`, paste, collaborative
 * sync, schema auto-fill — left `id` null, and because the id round-trips
 * through `data-id` in `parseHTML`/`renderHTML`, copy-pasting a block
 * produced two nodes sharing one id.
 *
 * That matters because `blockDescriptorOf()` feeds these ids to
 * `policy.canModifyStructure` / `canFillField` and to every audit entry,
 * and `SectionView` locates its own DOM by `[data-section-id]`.
 *
 * TipTap's `UniqueID` extension owns the attribute now: it fills missing
 * ids, and on paste it detects duplicates and mints fresh ids for the
 * copies while leaving drag-moved nodes' ids intact. It serializes to the
 * same `data-id` attribute the hand-rolled version used, so documents
 * already in storage round-trip unchanged.
 */
export const nodeIdsModule: EditorExtensionModule = {
  id: "node-ids",
  name: "Stable node ids",
  description:
    "Assigns and de-duplicates the stable `id` attribute on section, editableField, and field nodes via @tiptap/extension-unique-id.",
  tiptap: (ctx) => [
    UniqueID.configure({
      types: [...NODE_ID_TYPES],
      // Serializes to `data-id` — the attribute these nodes already used.
      attributeName: "id",
      generateID: ({ node }) =>
        generateNodeId(ID_PREFIX[node.type.name] ?? "n"),
      // Read-only surfaces (diff panes, review views) must not write to
      // the document just to backfill ids.
      updateDocument: !ctx.readOnly,
    }),
  ],
};
