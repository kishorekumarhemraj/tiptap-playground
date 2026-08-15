import { PagesShell } from "./PagesShell";
import styles from "./page.module.css";

export const metadata = {
  title: "Pages Demo — TipTap Playground",
  description:
    "Paginated document layout with TipTap Pro's PageKit: A4/Letter pages, headers, footers, zoom, page-aware tables, and page breaks.",
};

export default function PagesPage() {
  return (
    <div className={styles.main}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.badge}>@tiptap-pro/extension-pages-pagekit</div>
          <h1 className={styles.title}>Pages Demo</h1>
          <p className={styles.subtitle}>
            Paginated document layout powered by TipTap Pro&apos;s{" "}
            <code>PageKit</code> extension — A4/Letter/Legal pages with
            configurable margins, headers, footers, zoom, page-aware tables,
            and explicit page breaks. Requires a TipTap Pro license.
          </p>
        </div>
      </header>

      <div className={styles.body}>
        <div className={styles.editorCard}>
          <PagesShell />
        </div>
      </div>

      <footer className={styles.footer}>
        TipTap Pro · Vendored in <code>pro/extension-pages-pagekit</code>
      </footer>
    </div>
  );
}
