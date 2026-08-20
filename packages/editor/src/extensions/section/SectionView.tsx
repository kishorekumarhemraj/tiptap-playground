"use client";

import { useEffect, useRef, useState } from "react";
import {
  NodeViewContent,
  NodeViewWrapper,
  type NodeViewProps,
} from "@tiptap/react";
import type { SectionExtensionStorage } from "./Section";
import styles from "./SectionView.module.css";

/* ── Icons ─────────────────────────────────────────────────────────────── */

function GripIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.gripIcon}>
      <circle cx="5.5" cy="5"  r="1" fill="currentColor" />
      <circle cx="10.5" cy="5"  r="1" fill="currentColor" />
      <circle cx="5.5" cy="8"  r="1" fill="currentColor" />
      <circle cx="10.5" cy="8"  r="1" fill="currentColor" />
      <circle cx="5.5" cy="11" r="1" fill="currentColor" />
      <circle cx="10.5" cy="11" r="1" fill="currentColor" />
    </svg>
  );
}

function SectionIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.sectionIcon}>
      <rect x="2" y="2" width="12" height="4" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="2" y="8" width="12" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 1.2" />
    </svg>
  );
}

function InfoIcon({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
      <line x1="8" y1="7.5" x2="8" y2="11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="5.5" r="0.75" fill="currentColor" />
    </svg>
  );
}

function PenIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M11.5 2.5l2 2L6 12H4v-2L11.5 2.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function LockClosedIcon({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>
    </svg>
  );
}

function LockOpenIcon({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="16" r="1"/><rect width="18" height="12" x="3" y="10" rx="2"/><path d="M7 10V7a5 5 0 0 1 9.33-2.5"/>
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <line x1="8" y1="3" x2="8" y2="13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="3" y1="8" x2="13" y2="8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 5h8M6 5V4h4v1M5 5l.5 8h5l.5-8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ── Component ─────────────────────────────────────────────────────────── */

export function SectionView({
  node,
  editor,
  getPos,
  updateAttributes,
}: NodeViewProps) {
  const storage = (editor.storage as { section?: SectionExtensionStorage }).section;
  const editorMode = storage?.editorMode ?? "document";
  const isTemplate = editorMode === "template" && editor.isEditable;

  const title          = (node.attrs.title as string | null) ?? null;
  const instruction    = (node.attrs.instruction as string | null) ?? null;
  const mutableContent = node.attrs.mutableContent === true;
  const sectionId      = (node.attrs.id as string | null) ?? null;

  // Audit metadata (stamped by the block-audit extension). May be null
  // for sections persisted before the extension was added; fall back to
  // hiding the chip rather than rendering "Anonymous · just now".
  const createdByName  = (node.attrs.createdByName as string | null) ?? null;
  const createdAt      = (node.attrs.createdAt as number | null) ?? null;
  const modifiedByName = (node.attrs.modifiedByName as string | null) ?? null;
  const modifiedAt     = (node.attrs.modifiedAt as number | null) ?? null;

  const [draftTitle,       setDraftTitle]       = useState<string>(title ?? "");
  const [draftInstruction, setDraftInstruction] = useState<string>(instruction ?? "");

  // Re-sync the drafts when the node's attributes change from outside
  // this input — a collaborator's edit, a version restore, or undo/redo.
  // Without this the input keeps showing a stale value forever. (The
  // field NodeView already does this for its value; sections did not.)
  useEffect(() => { setDraftTitle(title ?? ""); }, [title]);
  useEffect(() => { setDraftInstruction(instruction ?? ""); }, [instruction]);

  // Own DOM handle for the title input. Previously this was found with
  // `document.querySelector('[data-section-id=...]')`, which returns the
  // *first* match in the document — so with a duplicated section id it
  // focused the wrong section's input.
  const titleInputRef = useRef<HTMLInputElement | null>(null);

  /** Resolve this node's current position; null if it has been removed. */
  const currentPos = (): number | null => {
    const pos = getPos();
    return typeof pos === "number" ? pos : null;
  };

  // Ask the policy whether the lock toggle is permitted, so the control
  // can be disabled rather than silently refusing on click. Mirrors the
  // pattern FieldView uses for `canChangeFieldValue`.
  const canSetMutable = (() => {
    const ctx = storage?.getPolicyContext?.();
    if (!storage?.policy || !ctx) return true;
    return storage.policy.canModifyStructure({
      ...ctx,
      container: { type: "doc", id: null, attrs: {} },
    }).allowed;
  })();

  return (
    <NodeViewWrapper
      as="section"
      className={`${styles.wrapper} ${isTemplate ? styles.templateMode : `tpe-section ${styles.documentMode}`}`}
      data-section-id={sectionId ?? undefined}
      data-mutable-content={mutableContent ? "true" : undefined}
    >
      {isTemplate ? (
        /* ── Template header ── */
        <header className={styles.header} contentEditable={false}>

          {/* Drag grip — opacity toggled by CSS :hover on parent */}
          <div className={styles.headerLeft}>
            <GripIcon />
          </div>

          {/* Title area */}
          <div className={styles.titleArea}>
            <SectionIcon />
            <input
              ref={titleInputRef}
              className={styles.titleInput}
              type="text"
              value={draftTitle}
              placeholder="Untitled section"
              aria-label="Section title"
              onChange={(e) => setDraftTitle(e.target.value)}
              onBlur={(e) => {
                const next = e.target.value.trim() || null;
                const current = (node.attrs.title as string | null) ?? null;
                if (next !== current) updateAttributes({ title: next });
              }}
            />
          </div>

          {/* Controls — opacity toggled by CSS :hover on parent */}
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.controlBtn}
              title="Edit section title"
              aria-label="Edit section title"
              onClick={() => {
                titleInputRef.current?.focus();
                titleInputRef.current?.select();
              }}
            >
              <PenIcon />
            </button>

            <button
              type="button"
              className={styles.controlBtn}
              title="Add paragraph inside section"
              aria-label="Add paragraph"
              onClick={() => {
                const pos = currentPos();
                if (pos === null) return;
                editor.chain().appendParagraphToSection(pos).focus().run();
              }}
            >
              <PlusIcon />
            </button>
            <button
              type="button"
              className={`${styles.controlBtn} ${styles.controlBtnDanger}`}
              title="Delete section"
              aria-label="Delete section"
              onClick={() => {
                const pos = currentPos();
                if (pos === null) return;
                editor.commands.deleteSection(pos);
              }}
            >
              <TrashIcon />
            </button>
          </div>
        </header>
      ) : (
        /* ── Document mode: floating label + lock icon (opacity via CSS) ── */
        <>
          <div className={styles.docLabel} contentEditable={false}>
            <span className={styles.docLabelText}>{title ?? "Section"}</span>
          </div>
          {(modifiedByName || createdByName) && (
            <AuditChip
              createdByName={createdByName}
              createdAt={createdAt}
              modifiedByName={modifiedByName}
              modifiedAt={modifiedAt}
            />
          )}
          <button
            type="button"
            className={`${styles.docLock} ${mutableContent ? styles.docLockEditable : styles.docLockLocked}`}
            contentEditable={false}
            disabled={!canSetMutable}
            aria-disabled={!canSetMutable}
            title={
              !canSetMutable
                ? "Only a template author can change whether this section is editable"
                : mutableContent
                  ? "Lock section — prevent changes to structure"
                  : "Unlock section — allow adding/removing content"
            }
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              const pos = currentPos();
              if (pos === null) return;
              editor.commands.setSectionMutable(pos, !mutableContent);
            }}
          >
            {mutableContent ? <LockOpenIcon size={12} /> : <LockClosedIcon size={12} />}
          </button>
        </>
      )}

      {/* Instruction — template: editable input row; document: blue info banner */}
      {isTemplate && (
        <div className={styles.instructionRow} contentEditable={false}>
          <span className={styles.instructionPill}>
            <InfoIcon size={11} />
            Instruction
          </span>
          <input
            className={styles.instructionInput}
            type="text"
            value={draftInstruction}
            placeholder="Add a hint for document authors…"
            aria-label="Instruction for document authors"
            onChange={(e) => setDraftInstruction(e.target.value)}
            onBlur={(e) => {
              const next = e.target.value.trim() || null;
              const current = (node.attrs.instruction as string | null) ?? null;
              if (next !== current) updateAttributes({ instruction: next });
            }}
          />
        </div>
      )}

      {instruction && !isTemplate && (
        <InstructionBanner text={instruction} />
      )}

      <NodeViewContent className={styles.content} />
    </NodeViewWrapper>
  );
}

/* ── Instruction banner (document mode) ──────────────────────────────────── */

function InstructionBanner({ text }: { text: string }) {
  return (
    <div
      className="tpe-instruction-banner"
      contentEditable={false}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 6,
        padding: "6px 10px",
        marginBottom: 6,
        background: "var(--blue-soft, rgba(37,99,235,.10))",
        borderRadius: "var(--r-md, 6px)",
        border: "1px solid rgba(37,99,235,.15)",
        fontSize: 12,
        color: "#3b5ea6",
        lineHeight: 1.4,
      }}
    >
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"
        style={{ flexShrink: 0, marginTop: 1 }}>
        <circle cx="8" cy="8" r="6" stroke="#3b5ea6" strokeWidth="1.4" />
        <line x1="8" y1="7.5" x2="8" y2="11.5" stroke="#3b5ea6" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="8" cy="5.5" r="0.75" fill="#3b5ea6" />
      </svg>
      <span>{text}</span>
    </div>
  );
}

/* ── Audit chip (document mode) ──────────────────────────────────────────── */

interface AuditChipProps {
  createdByName: string | null;
  createdAt: number | null;
  modifiedByName: string | null;
  modifiedAt: number | null;
}

function AuditChip({
  createdByName,
  createdAt,
  modifiedByName,
  modifiedAt,
}: AuditChipProps) {
  // Tooltip is the full provenance; the visible chip is a short summary.
  const isModified =
    modifiedAt && createdAt && modifiedAt > createdAt + 1000; // 1s tolerance
  const summary = isModified
    ? `Edited by ${modifiedByName ?? "—"} · ${formatRelativeTime(modifiedAt!)}`
    : createdAt
      ? `Created by ${createdByName ?? "—"} · ${formatRelativeTime(createdAt)}`
      : null;
  if (!summary) return null;

  const tooltipLines: string[] = [];
  if (createdByName && createdAt) {
    tooltipLines.push(`Created by ${createdByName} on ${formatAbsoluteTime(createdAt)}`);
  }
  if (isModified && modifiedByName && modifiedAt) {
    tooltipLines.push(`Last edited by ${modifiedByName} on ${formatAbsoluteTime(modifiedAt)}`);
  }

  return (
    <div
      className={styles.auditChip}
      contentEditable={false}
      title={tooltipLines.join("\n")}
      aria-label={tooltipLines.join(". ")}
    >
      {summary}
    </div>
  );
}

function formatRelativeTime(ms: number): string {
  const diffSec = Math.max(1, Math.floor((Date.now() - ms) / 1000));
  if (diffSec < 60)  return "just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  if (diffSec < 604800) return `${Math.floor(diffSec / 86400)}d ago`;
  return new Date(ms).toLocaleDateString();
}

function formatAbsoluteTime(ms: number): string {
  try {
    return new Date(ms).toLocaleString();
  } catch {
    return String(ms);
  }
}
