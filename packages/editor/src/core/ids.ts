/**
 * Generate a stable id for newly-inserted nodes (sections, editable
 * fields, field instances). Uses `crypto.randomUUID` when available
 * and falls back to a base36 timestamp + random suffix elsewhere.
 *
 * Node ids are minted once per node and preserved through version
 * snapshots, drag-reorder, and template → document instantiation. They
 * are deliberately NOT preserved when a node is *copied*: the `node-ids`
 * module mints a fresh id for pasted duplicates so that two nodes never
 * share one (block ids flow into policy decisions and audit entries).
 */
export function generateNodeId(prefix: string = "n"): string {
  const cryptoObj =
    typeof globalThis !== "undefined"
      ? (globalThis.crypto as Crypto | undefined)
      : undefined;
  if (cryptoObj && typeof cryptoObj.randomUUID === "function") {
    return `${prefix}_${cryptoObj.randomUUID()}`;
  }
  const time = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${time}${rand}`;
}
