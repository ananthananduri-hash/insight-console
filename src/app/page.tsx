import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import TopicFilter from "@/components/TopicFilter";
import NewsletterForm from "@/components/NewsletterForm";
import sidePhoto from "../../public/images/anantha-side.jpg";

const SITE_URL = "https://insightconsole.in";
const LINKEDIN = "https://www.linkedin.com/in/ananthananduri/";
const UPWORK = "https://www.upwork.com/freelancers/~01fb69bae19d0b54bb";
const GITHUB = "https://github.com/ananthananduri-hash";
const GA_CERT_URL = "https://skillshop.credential.net/655a686a-7255-4111-bc34-a1e544ec0528";
const PAGESPEED_URL = "https://pagespeed.web.dev/analysis?url=https%3A%2F%2Finsightconsole.in%2F";

// Lab scores from PageSpeed Insights (Lighthouse 13.9) for this homepage.
// Update both numbers and the date together when the test is re-run.
const SPEED = { mobile: 98, desktop: 99, tested: "2026-12-29", testedLabel: "29 Dec 2026" };

const SKILLS = ["AEO and GEO", "Technical SEO", "GA4", "Link building", "Digital PR", "Content for B2B tech"];

const TITLE = "SEO and AEO Notes by Anantha Nanduri | Insight Console";
const DESCRIPTION =
  "I spent ten years in pharma labs before moving into SEO. Here I write up real work on AI-search visibility, GA4, link building and pharma marketing.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Insight Console by Anantha Nanduri",
    title: "I used to test drugs. Now I test what gets found.",
    description: "Notes on SEO, AEO and GA4 from a former pharma scientist, with the numbers.",
    images: [{ url: "/images/headshot.jpg", width: 1106, height: 1422, alt: "Anantha Nanduri" }],
  },
  twitter: {
    card: "summary",
    title: "I used to test drugs. Now I test what gets found.",
    description: "Notes on SEO, AEO and GA4 from a former pharma scientist, with the numbers.",
    images: ["/images/headshot.jpg"],
  },
};

const BENCH = [
  {
    date: "2026-12-16",
    label: "16 Dec 2026",
    title: "Five design skills for this blog",
    tried: "Five Claude Code skills to make this site look designed, not generated.",
    found: "One did the real work. It caught a missing focus ring and a mobile overflow bug.",
    next: "",
    href: "/blog/5-claude-code-design-skills-i-only-needed-one",
    cta: "Read the entry",
  },
  {
    date: "2026-11-16",
    label: "16 Nov 2026",
    title: "One desk for off-page SEO",
    tried: "Moving link building, listings and reclaims out of inbox threads into one workspace.",
    found: "In one month: 52 follow-ups across 24 items, 7 links confirmed live and 4 new referring domains.",
    next: "A longer baseline before I claim any ranking change.",
    href: "/blog/building-the-off-page-desk",
    cta: "Read the case study",
  },
  {
    date: "2026-11-13",
    label: "13 Nov 2026",
    title: "This site's technical SEO",
    tried: "Canonicals, JSON-LD, Consent Mode v2, Core Web Vitals into GA4 and an llms.txt.",
    found: "The implementation tax on good technical SEO has dropped close to zero.",
    next: "",
    href: "/blog/technical-seo-lessons-from-building-this-with-claude-code",
    cta: "Read the entry",
  },
];

const FAQ = [
  {
    q: "Who writes Insight Console?",
    a: "I do. I'm Anantha Nanduri, a former pharma R&D scientist now working in SEO, AEO and analytics. I write every post from work I've actually done.",
  },
  {
    q: "What are AEO and GEO?",
    a: "AEO (answer engine optimisation) is making your page the answer a search engine or assistant picks. GEO (generative engine optimisation) is getting cited inside AI answers such as ChatGPT or Google's AI Overviews. Both sit on top of solid SEO.",
  },
  {
    q: "Do you work with healthcare and pharma brands?",
    a: "Yes. My lab years help me read the science and respect the compliance limits, so the content stays accurate.",
  },
];

export default function Home() {
  const posts = getAllPosts();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Insight Console",
        alternateName: ["Insight Console by Anantha Nanduri", "insightconsole.in"],
        inLanguage: "en",
        description: "SEO, AEO and GA4 notes from a former pharma scientist, written from real work.",
        publisher: { "@id": `${SITE_URL}/#anantha` },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#anantha` },
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}/images/headshot.jpg` },
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#anantha`,
        name: "Anantha Nanduri",
        url: `${SITE_URL}/about`,
        image: `${SITE_URL}/images/headshot.jpg`,
        jobTitle: "SEO and AI-search consultant",
        description:
          "Former pharmaceutical R&D scientist (Apotex, Dr. Reddy's, Biocon, United States Pharmacopeia) now working in SEO, AEO, GEO and GA4.",
        knowsAbout: [
          "Search engine optimisation",
          "Answer engine optimisation",
          "Generative engine optimisation",
          "Google Analytics 4",
          "Link building",
          "Pharmaceutical R&D",
        ],
        sameAs: [LINKEDIN, UPWORK, GITHUB],
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name: "Google Analytics Certification (2026)",
          credentialCategory: "certification",
          url: GA_CERT_URL,
          recognizedBy: { "@type": "Organization", name: "Google" },
          dateCreated: "2026-12-02",
          validFor: "P1Y",
        },
      },
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/#blog`,
        url: `${SITE_URL}/blog`,
        name: "Insight Console",
        author: { "@id": `${SITE_URL}/#anantha` },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: `${SITE_URL}/blog/${post.slug}`,
          datePublished: post.date,
          author: { "@id": `${SITE_URL}/#anantha` },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <aside className="quote-strip" aria-label="What a client says">
        <p>
          <span className="quote-strip-text">&ldquo;I would gladly recommend her work.&rdquo;</span>{" "}
          <span className="quote-strip-who">Venkat, SAP Practice Head, TECNICS</span>{" "}
          <Link href="/blog/tecnics-sap-landing-pages-case-study" className="quote-strip-link">
            Read the case study
          </Link>
        </p>
      </aside>

      <section className="home-hero">
        <div className="home-hero-photo">
          <Image
            src={sidePhoto}
            alt="Anantha Nanduri"
            fill
            priority
            placeholder="blur"
            sizes="(max-width: 760px) 88px, (max-width: 980px) 160px, 200px"
            style={{ objectFit: "cover", objectPosition: "center 30%" }}
          />
        </div>
        <div className="home-hero-content">
          <h1 className="home-h1">
            I used to test drugs. Now I test what gets <span className="found">found</span>.
          </h1>
          <p className="home-lede">
            For ten years I worked in pharma R&amp;D labs at Apotex, Dr. Reddy&apos;s, Biocon and the
            United States Pharmacopeia. Today I work on SEO and AI search: how pages rank on Google
            and get cited in ChatGPT, Gemini and Perplexity. This is where I write up what I try, with
            the numbers, including what didn&apos;t work.
          </p>
          <div className="home-actions">
            <a href="#latest" className="btn btn-solid">
              Read my latest notes
            </a>
            <a href="#work" className="btn btn-outline">
              Work with me
            </a>
          </div>
        </div>
      </section>

      <section className="proof-strip" aria-label="Certification, site speed and skills">
        <div className="proof-inner">
          <a href={GA_CERT_URL} className="proof-card" target="_blank" rel="noopener">
            <Image
              src="/images/badges/google-analytics-certification-2026.webp"
              alt="Google Analytics Certified badge"
              width={64}
              height={64}
              className="proof-badge"
            />
            <span className="proof-text">
              <strong>Google Analytics Certified</strong>
              <span>Issued by Google Skillshop, December 2026</span>
              <span className="proof-link">Verify my certificate</span>
            </span>
          </a>

          <a href={PAGESPEED_URL} className="proof-card" target="_blank" rel="noopener">
            <span className="speed-ring" aria-hidden="true">
              <svg viewBox="0 0 36 36" width="64" height="64">
                <circle cx="18" cy="18" r="15.5" className="speed-track" />
                <circle
                  cx="18"
                  cy="18"
                  r="15.5"
                  className="speed-arc"
                  strokeDasharray={`${(SPEED.mobile / 100) * 97.4} 97.4`}
                />
              </svg>
              <span className="speed-num">{SPEED.mobile}</span>
            </span>
            <span className="proof-text">
              <strong>
                PageSpeed {SPEED.mobile} on mobile, {SPEED.desktop} on desktop
              </strong>
              <span>
                This page, tested on <time dateTime={SPEED.tested}>{SPEED.testedLabel}</time>
              </span>
              <span className="proof-link">Run the test yourself</span>
            </span>
          </a>

          <div className="proof-skills">
            <strong>What I work on</strong>
            <ul>
              {SKILLS.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="home-wrap">
        <section className="home-section" aria-labelledby="story">
          <h2 id="story" className="home-h2">
            Why a scientist writes about search
          </h2>
          <div className="hud-prose" style={{ maxWidth: "65ch" }}>
            <p>
              In the lab, nothing counted until it was written down and someone else could repeat
              it. At Apotex I once ran a live dissolution test in front of an FDA auditor. I still
              think about that day when I write: show the method, show the result, and don&apos;t
              hide the messy part.
            </p>
            <p>
              In 2024 I became a parent and left lab work. I rebuilt my career in marketing from
              scratch: on-page and off-page SEO, digital PR, and now AEO and GEO, which decide
              whether a brand shows up inside AI answers.
            </p>
            <p>
              I built this site myself with Claude Code, down to the analytics and the schema, so
              the blog is also my test bench. If I recommend something here, I&apos;ve run it on this
              site or on client work first. <Link href="/about">More about me</Link>
            </p>
          </div>
        </section>

        <section className="home-section" aria-labelledby="bench">
          <h2 id="bench" className="home-h2">
            What&apos;s on my bench right now
          </h2>
          <p className="home-sub">
            I write these the way I kept lab notebooks: what I tried, what I found, what&apos;s next.
          </p>
          <div className="bench-grid">
            {BENCH.map((entry) => (
              <article key={entry.href} className="hud-panel bench-card">
                <time dateTime={entry.date} className="bench-date">
                  {entry.label}
                </time>
                <h3>{entry.title}</h3>
                <p>
                  <strong>Tried:</strong> {entry.tried}
                </p>
                <p>
                  <strong>Found:</strong> {entry.found}
                </p>
                {entry.next && (
                  <p>
                    <strong>Next:</strong> {entry.next}
                  </p>
                )}
                <Link href={entry.href} className="bench-link">
                  {entry.cta}
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="latest" className="home-section" aria-labelledby="latest-h">
          <h2 id="latest-h" className="home-h2">
            Latest writing
          </h2>
          <TopicFilter posts={posts} />
          <p className="mt-6">
            <Link href="/blog" className="text-link">
              See every post
            </Link>
          </p>
        </section>

        <section className="home-section" aria-labelledby="planner">
          <div className="hud-panel planner-panel">
            <div>
              <h2 id="planner" className="home-h2">
                A free 2027 planner I built with Claude
              </h2>
              <p>
                Finish a habit and a kite flies over the lake. It has four 12-week cycles, a weekly
                score, a wheel of life, a low-energy day button and a watchlist. It&apos;s free, and
                your entries stay in your own browser.
              </p>
              <Link href="/kite-planner-2027" className="btn btn-solid">
                Get the free planner
              </Link>
            </div>
            <Image
              src="/images/kite-planner/kites-flying.webp"
              alt="Kite Planner 2027 with three kites flying over a lake after three habits were ticked"
              width={1116}
              height={452}
              sizes="(max-width: 760px) 100vw, 45vw"
              style={{ width: "100%", height: "auto", borderRadius: "10px", border: "1px solid var(--border)" }}
            />
          </div>
        </section>

        <section className="home-section" aria-labelledby="desk">
          <div className="hud-panel desk-panel">
            <h2 id="desk" className="home-h2">
              The off-page system I use, as a template
            </h2>
            <p>
              It&apos;s the same desk from the case study: Earn, Claim and Reclaim items, chase dates,
              escalation rules and a monthly outcomes report. It runs on Notion&apos;s free plan, and
              it&apos;s a one-time purchase: ₹5,999 on Kreato or $69 via Dodo Payments.
            </p>
            <Link href="/off-page-desk" className="btn btn-solid">
              See the Off-Page Desk
            </Link>
          </div>
        </section>

        <section className="home-section" aria-labelledby="kit">
          <div className="hud-panel desk-panel">
            <h2 id="kit" className="home-h2">
              Find out if AI search names your company
            </h2>
            <p>
              The Cited or Invisible Audit Kit is the scorecard I use in AI visibility audits: 40
              checks in 8 areas, a score out of 100, a 10-question test across ChatGPT, Gemini,
              Perplexity, AI Overviews and Copilot, and a 30-day plan. It takes about 30 minutes and
              costs ₹1,999 on Kreato.
            </p>
            <Link href="/ai-visibility-audit-kit" className="btn btn-solid">
              See the Audit Kit
            </Link>
          </div>
        </section>

        <section id="work" className="home-section work-grid" aria-labelledby="work-h">
          <div>
            <h2 id="work-h" className="home-h2">
              Work with me
            </h2>
            <p className="home-sub" style={{ marginBottom: "24px" }}>
              I&apos;m taking on freelance SEO and AI-search work for B2B tech and healthcare brands.
              The easiest way to start is a free check of where you show up today.
            </p>
            <a href={LINKEDIN} className="btn btn-solid" rel="noopener">
              Ask me for a free AI-visibility check
            </a>
            <figure className="work-quote">
              <h3>Landing pages for two SAP products</h3>
              <blockquote>
                <p>
                  &ldquo;What I particularly appreciated was her ability to improve the structure,
                  performance and SEO of the pages while retaining our original messaging. She
                  explained her recommendations clearly, sought our approval at every stage and
                  provided individual page scores that helped us see the improvements firsthand. I
                  would gladly recommend her work.&rdquo;
                </p>
              </blockquote>
              <figcaption>Venkat, SAP Practice Head, TECNICS Integration Technologies</figcaption>
              <p className="work-quote-note">
                True Ledger and IGAP landing pages: SEO, AI search and page speed.{" "}
                <Link href="/blog/tecnics-sap-landing-pages-case-study">Read the case study</Link>
              </p>
            </figure>
          </div>
          <div className="work-list">
            <h3>AI-visibility check (free)</h3>
            <p>Where your brand shows up in Google&apos;s AI features, ChatGPT and Copilot, with three fixes.</p>
            <h3>Technical SEO and GA4</h3>
            <p>Set up the way I built this site: clean tracking, schema and Core Web Vitals.</p>
            <h3>Off-page SEO and link building</h3>
            <p>Run on the same desk I sell above, with a monthly outcomes report.</p>
          </div>
        </section>

        <section className="home-section work-grid" aria-label="Newsletter and questions">
          <div>
            <NewsletterForm />
          </div>
          <div>
            <h2 className="home-h2">Questions people ask me</h2>
            <div className="faq">
              {FAQ.map((item) => (
                <details key={item.q}>
                  <summary>
                    <h3>{item.q}</h3>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
