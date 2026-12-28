import Link from "next/link";

const NAV = [
  { href: "/blog", label: "Writing" },
  { href: "/off-page-desk", label: "Off-Page Desk" },
  { href: "/kite-planner-2027", label: "Free 2027 Planner" },
  { href: "/#work", label: "Work with me" },
  { href: "/about", label: "About" },
];

export default function Header() {
  return (
    <header className="statusbar">
      <div className="statusbar-group">
        <Link href="/" style={{ fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.04em" }}>
          Insight Console
        </Link>
        <nav>
          {NAV.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
