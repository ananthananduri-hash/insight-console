import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[color:var(--border)]">
      <div
        className="mx-auto max-w-3xl px-6 py-6 flex flex-wrap justify-between gap-2"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "12px",
          color: "var(--text-tertiary)",
        }}
      >
        <span>Insight Console, written by Anantha Nanduri</span>
        <span style={{ display: "flex", gap: "18px", flexWrap: "wrap" }}>
          <Link href="/about">About</Link>
          <Link href="/off-page-desk">Off-Page Desk</Link>
          <Link href="/ai-visibility-audit-kit">Audit Kit</Link>
          <a href="https://www.linkedin.com/in/ananthananduri/" rel="noopener">
            LinkedIn
          </a>
        </span>
      </div>
    </footer>
  );
}
