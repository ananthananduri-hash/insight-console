import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://insightconsole.in";
const PAGE_PATH = "/ai-visibility-audit-kit";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const TITLE = "Cited or Invisible: AI Search Visibility Audit Kit";
const DESCRIPTION =
  "A 30-minute AEO/GEO scorecard for CEOs and CMOs. 40 checks, a score out of 100 and a 30-day plan to find out if ChatGPT, Gemini and Google AI Overviews name your company.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: { type: "website", url: PAGE_URL, title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

// Set DODO to the Dodo Payments checkout link to show the second button.
// Left empty while Dodo can't take payments yet.
const BUY_LINKS = {
  kreato: "https://kreato.co.in/anantha-nanduri/562a9ed3-77cb-4f22-ac09-d5e60d2e2535",
  bundle: "https://kreato.co.in/anantha-nanduri/bd95514b-9231-4dab-b856-dfb223625087",
  dodo: "",
};

const AREAS = [
  "AI answer presence",
  "Brand clarity",
  "Answer-ready content",
  "Proof",
  "Third-party citations",
  "Technical access",
  "Measurement",
  "Ownership",
];

const BANDS = [
  { name: "Invisible", note: "AI doesn't name you" },
  { name: "Mentioned", note: "You show up, sometimes" },
  { name: "Cited", note: "AI quotes your pages" },
  { name: "Recommended", note: "AI puts you on the shortlist" },
];

const INSIDE = [
  "40 checks across 8 areas, each with a plain “what yes looks like”, so you know what to ask your team for",
  "A score out of 100 and one of four bands: Invisible, Mentioned, Cited or Recommended",
  "The 10-question test: the buyer questions to ask ChatGPT, Gemini, Perplexity, Google AI Overviews and Copilot, with a grid to record what each one says",
  "A fix-first order, so the first week goes on what moves the score",
  "A 30-day plan your team can start on Monday",
  "8 questions to ask your marketing team or agency",
  "An auto-scoring sheet that adds it all up and tracks your score month by month",
];

const FAQ = [
  {
    q: "Do I need to be technical?",
    a: "No. Where a check needs a specialist, the scorecard tells you what to ask for.",
  },
  {
    q: "Does it work outside India?",
    a: "Yes. The checks apply to any B2B company.",
  },
  {
    q: "Will this guarantee AI citations?",
    a: "No one can promise that. It shows you where you stand and the order to fix things in.",
  },
  {
    q: "What format is it?",
    a: "A zip with a 10-page PDF and an Excel sheet that also works in Google Sheets and Numbers. It's an instant download and easiest to open on a laptop.",
  },
  {
    q: "Can I get a refund?",
    a: "All sales are final. There are no refunds.",
  },
];

function BuyButton({ href, label, sublabel }: { href: string; label: string; sublabel: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="hud-panel"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "4px",
        padding: "18px 20px",
        textAlign: "center",
        color: "var(--text-primary)",
      }}
    >
      <span style={{ fontWeight: 600, fontSize: "15px" }}>{label}</span>
      <span style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>{sublabel}</span>
    </a>
  );
}

function ScoreCard() {
  return (
    <div className="hud-panel kit-score" aria-hidden="true">
      <div className="kit-score-head">
        <span>Your AI visibility score</span>
        <strong>?/100</strong>
      </div>
      <ol className="kit-bands">
        {BANDS.map((b) => (
          <li key={b.name}>
            <span className="kit-band-name">{b.name}</span>
            <span className="kit-band-note">{b.note}</span>
          </li>
        ))}
      </ol>
      <div className="kit-areas">
        {AREAS.map((a) => (
          <span key={a}>{a}</span>
        ))}
      </div>
    </div>
  );
}

export default function AuditKitPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Cited or Invisible: AI Search Visibility Scorecard for CEOs and CMOs",
    description: DESCRIPTION,
    url: PAGE_URL,
    brand: { "@type": "Person", name: "Anantha Nanduri" },
    offers: {
      "@type": "Offer",
      price: "1999",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: BUY_LINKS.kreato,
    },
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="section-label mb-6">
        PRODUCT <span className="rule" />
      </div>
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "clamp(28px, 4vw, 40px)",
          lineHeight: 1.15,
          color: "var(--text-primary)",
          margin: "0 0 14px",
        }}
      >
        Is your company cited or invisible in AI search?
      </h1>
      <p style={{ fontSize: "17px", lineHeight: 1.6, color: "var(--text-secondary)", marginBottom: "28px", maxWidth: "60ch" }}>
        The Cited or Invisible Audit Kit is the scorecard I use to check whether ChatGPT, Gemini and
        Google AI Overviews name a company when buyers ask for a shortlist. It takes about 30
        minutes, and you don&apos;t need to be technical to run it.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "14px",
          marginBottom: "12px",
        }}
      >
        <BuyButton href={BUY_LINKS.kreato} label="Buy on Kreato" sublabel="₹1,999 · UPI, cards, netbanking" />
        {BUY_LINKS.dodo ? (
          <BuyButton href={BUY_LINKS.dodo} label="Buy via Dodo Payments" sublabel="Global checkout" />
        ) : null}
        <BuyButton href={BUY_LINKS.bundle} label="Bundle with Kite Leader Desk" sublabel="₹2,999 on Kreato" />
      </div>
      <p style={{ fontSize: "13px", color: "var(--text-tertiary)", margin: "0 0 40px" }}>
        One-time purchase. Instant download.
      </p>

      <ScoreCard />

      <div
        className="hud-prose prose max-w-none prose-headings:font-semibold prose-headings:tracking-tight"
        style={{ maxWidth: "65ch", marginTop: "40px" }}
      >
        <p>
          Your buyers now ask ChatGPT, Gemini and Perplexity to shortlist vendors before they ever
          open your website. If AI doesn&apos;t name you, you&apos;re not on the shortlist, and your
          analytics won&apos;t tell you that.
        </p>
        <p>
          I built this kit from the checks I run in AI visibility audits for B2B tech brands. For
          one B2B tech client, that work took a core buying query from #8 to #1 in Google&apos;s AI
          Overviews. The kit is that same checklist, written so a CEO or CMO can score their own
          company and hand the fixes to the right person.
        </p>

        <h3>What&apos;s inside</h3>
        <ul>
          {INSIDE.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3>Who this is for</h3>
        <p>
          CEOs, founders, CMOs and marketing heads at B2B tech and services companies who want a
          straight answer on AI search before they spend on it. If you run SEO yourself, it works as
          a client-facing audit structure too.
        </p>

        <h3>Want the bundle?</h3>
        <p>
          The ₹2,999 bundle adds Kite Leader Desk, my dashboard add-on for the Kite Planner. Score your
          AI visibility once, then track it every week next to your goals and numbers. It&apos;s on{" "}
          <a href={BUY_LINKS.bundle} target="_blank" rel="noopener noreferrer">
            Kreato
          </a>
          .
        </p>

        <h3>FAQ</h3>
        {FAQ.map((f) => (
          <p key={f.q}>
            <strong>{f.q}</strong> {f.a}
          </p>
        ))}

        <p>
          Rather have me run the audit for you?{" "}
          <Link href="/#work">Ask me for a free AI-visibility check</Link>.
        </p>
      </div>
    </div>
  );
}
