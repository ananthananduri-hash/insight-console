import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://insightconsole.in";
const PAGE_URL = `${SITE_URL}/kite-planner-2027`;
const PLANNER_URL = "/planner/kite-planner-2027.html";
const TITLE = "Free 2027 Planner: 12-Week Cycles and Habit Tracker";
const DESCRIPTION =
  "Kite Planner 2027 is a free planner with four 12-week cycles, a habit tracker where finished habits fly kites, a wheel of life and a watchlist. No sign-up. Your entries stay in your browser.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/kite-planner-2027" },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Kite Planner 2027: a free planner where finished habits fly kites",
    description: DESCRIPTION,
    images: [{ url: "/images/kite-planner/og.png", width: 1200, height: 630, alt: "Kite Planner 2027 with three kites flying over a lake" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kite Planner 2027: a free planner where finished habits fly kites",
    description: DESCRIPTION,
    images: ["/images/kite-planner/og.png"],
  },
};

const FEATURES = [
  {
    title: "Finish a habit and a kite flies",
    body: "Pick five habits. Tick one on the Today page and its kite lifts off the lake. Each habit card also shows your streak and the week so far.",
    img: "/images/kite-planner/kites-flying.webp",
    alt: "Three kites flying over a lake after three habits were ticked",
    w: 1116,
    h: 452,
  },
  {
    title: "Your day in four parts",
    body: "Tasks sit under morning, afternoon, evening and night, and the part of the day you're in is marked Now.",
    img: "/images/kite-planner/day-sessions.webp",
    alt: "Today's tasks split into morning, afternoon, evening and night",
    w: 1116,
    h: 407,
  },
  {
    title: "Four 12-week cycles and a weekly score",
    body: "The year runs as four 12-week cycles: Begin, Build, Grow and Finish well. Habits count themselves, and the weekly score aims for about 85%, not perfection.",
    img: "/images/kite-planner/weekly-score.webp",
    alt: "This week's actions with progress bars and a weekly score of 37 percent",
    w: 1116,
    h: 590,
  },
  {
    title: "A wheel of life you can share",
    body: "Rate eight areas from 1 to 10 at the start of each cycle. The planner points out where you have the most room to grow, and you can save the wheel as a picture.",
    img: "/images/kite-planner/wheel-of-life.webp",
    alt: "Wheel of life chart with sliders for career, money, health, family, friends, learning, joy and home",
    w: 1116,
    h: 512,
  },
  {
    title: "A button for hard days",
    body: "Low-energy day swaps every habit for a smaller version you wrote yourself, like a 10-minute walk instead of a full workout. Small steps still count.",
    img: "/images/kite-planner/low-energy-day.webp",
    alt: "Habit cards switched to smaller versions on a low-energy day",
    w: 1116,
    h: 170,
  },
  {
    title: "A watchlist for shows and films",
    body: "Keep the shows and films you want to watch, note where they stream, and tick them off once you've seen them.",
    img: "/images/kite-planner/watchlist.webp",
    alt: "Watchlist with five shows and films, two marked as seen",
    w: 1116,
    h: 388,
  },
];

const ALSO = [
  "Warm pastels (peach, blush, butter) or cool ones (mint, sky, lavender)",
  "A calendar with your own important dates",
  "Six buckets for career, money, health, family, learning and home",
  "A money tab with a monthly limit and savings garlands",
  "Twelve books for the year, one a month",
  "A daily journal and a Sunday review",
  "A year view that blooms like a flower as your days fill in",
  "Daily rings for movement minutes, this week's workouts and habits",
  "A weekly meal prep plan with cook-ahead and shopping lists",
  "A workout plan you can add to your phone calendar, or fill in from a Strava or Garmin export",
  "A medicine cabinet with dose ticks, refill alerts and phone calendar reminders",
  "An optional cycle log that stays off until you turn it on",
  "A quick mood button and top news on the topics you pick",
];

const FAQ = [
  {
    q: "Is Kite Planner 2027 really free?",
    a: "Yes. There's no price, no sign-up and no account. Open it and start planning.",
  },
  {
    q: "Where are my entries saved?",
    a: "Only in your own browser, on your device. Nobody else can see them, including me. The one exception is the news card: to fetch headlines, it sends only the topics you pick to insightconsole.in. Use the same browser each time, and use the backup button in Setup to move your planner to another device.",
  },
  {
    q: "Is my health data private?",
    a: "Yes. Your medicines, cycle log, moods and workouts stay in your browser and are never sent to me, my newsletter or any fitness app. The medicine cabinet and cycle log are simple logs, not medical advice, so follow your doctor's or pharmacist's directions.",
  },
  {
    q: "Can it connect to my smartwatch?",
    a: "Not directly, because watches don't share data with web pages. You can load a workout export from Strava or Garmin, and each day's minutes fill in. The file is read in your browser and never uploaded.",
  },
  {
    q: "What is a 12-week cycle?",
    a: "The planner splits 2027 into four 12-week stretches. Twelve weeks is long enough to finish something real and short enough that this week still matters.",
  },
  {
    q: "Does it work on a phone?",
    a: "Yes. It works in any modern browser on a phone, tablet or computer, and you can add it to your iPhone or Android Home Screen so it opens like an app, even offline.",
  },
  {
    q: "How did you build it?",
    a: "I built it by chatting with Claude, without writing code. I started with one line, described the look I liked from Instagram planner reels, and let Claude ask about my goals before it built anything.",
  },
];

const headingStyle = {
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  color: "var(--text-primary)",
} as const;

export default function KitePlannerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}/images/kite-planner/og.png` },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${PAGE_URL}#app`,
        name: "Kite Planner 2027",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Any modern web browser",
        url: `${SITE_URL}${PLANNER_URL}`,
        description: DESCRIPTION,
        image: `${SITE_URL}/images/kite-planner/og.png`,
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        author: { "@id": `${SITE_URL}/#anantha` },
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: FAQ.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Kite Planner 2027", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <h1
        style={{
          ...headingStyle,
          fontSize: "clamp(30px, 4.6vw, 44px)",
          lineHeight: 1.12,
          margin: "0 0 14px",
        }}
      >
        Kite Planner 2027: a free planner where finished habits fly kites
      </h1>
      <p style={{ fontSize: "17px", lineHeight: 1.6, color: "var(--text-secondary)", margin: "0 0 26px", maxWidth: "60ch" }}>
        I built this planner for my own 2027 and then made a clean copy anyone can use. It runs in
        your browser, it&apos;s free, and there&apos;s nothing to sign up for.
      </p>

      <div className="flex flex-col sm:flex-row gap-3" style={{ marginBottom: "30px" }}>
        <a
          href={PLANNER_URL}
          target="_blank"
          rel="noopener"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "48px",
            padding: "12px 26px",
            borderRadius: "8px",
            background: "var(--accent)",
            color: "#ffffff",
            fontWeight: 600,
            fontSize: "16px",
          }}
        >
          Open the planner
        </a>
        <a
          href="#reset-kit"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "48px",
            padding: "12px 22px",
            borderRadius: "8px",
            border: "1px solid var(--border-strong)",
            color: "var(--accent)",
            fontWeight: 600,
            fontSize: "16px",
          }}
        >
          Get the monthly reset kit
        </a>
      </div>

      <figure className="hud-panel" style={{ margin: "0 0 44px", padding: "10px" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- animated GIF, served as is */}
        <img
          src="/images/kite-planner/kite-moment.gif"
          alt="A habit is ticked and a pink kite flies up over a lake at sunrise"
          width={720}
          height={219}
          style={{ width: "100%", height: "auto", borderRadius: "6px", display: "block" }}
        />
        <figcaption style={{ fontSize: "13px", color: "var(--text-tertiary)", marginTop: "8px" }}>
          The kite moment, with sample entries.
        </figcaption>
      </figure>

      <h2 style={{ ...headingStyle, fontSize: "28px", margin: "0 0 18px" }}>What&apos;s inside</h2>
      <div style={{ display: "grid", gap: "38px", marginBottom: "40px" }}>
        {FEATURES.map((f) => (
          <section key={f.title}>
            <h3 style={{ ...headingStyle, fontSize: "21px", margin: "0 0 6px" }}>{f.title}</h3>
            <p style={{ fontSize: "16px", lineHeight: 1.6, color: "var(--text-secondary)", margin: "0 0 14px", maxWidth: "62ch" }}>
              {f.body}
            </p>
            <Image
              src={f.img}
              alt={f.alt}
              width={f.w}
              height={f.h}
              sizes="(max-width: 800px) 100vw, 720px"
              style={{ width: "100%", height: "auto", borderRadius: "10px", border: "1px solid var(--border)" }}
            />
          </section>
        ))}
      </div>

      <h2 style={{ ...headingStyle, fontSize: "24px", margin: "0 0 12px" }}>Also in the planner</h2>
      <ul style={{ margin: "0 0 44px", paddingLeft: "20px", color: "var(--text-secondary)", lineHeight: 1.7, listStyle: "disc" }}>
        {ALSO.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2 style={{ ...headingStyle, fontSize: "24px", margin: "0 0 12px" }}>How I built it</h2>
      <div style={{ fontSize: "16px", lineHeight: 1.65, color: "var(--text-secondary)", maxWidth: "62ch", marginBottom: "44px" }}>
        <p style={{ margin: "0 0 14px" }}>
          On 27 December I typed one line to Claude: &quot;I want to build a planner for 2027,
          surprise me.&quot; Instagram planner reels gave me the look I wanted.
        </p>
        <p style={{ margin: 0 }}>
          The step that helped most wasn&apos;t the code. Claude asked about my goals first and
          waited for my OK before it built anything. I wrote no code myself. If you want more notes
          like this on SEO, AI search and building with AI, the{" "}
          <Link href="/blog" style={{ textDecoration: "underline", textDecorationColor: "var(--border-strong)" }}>
            blog
          </Link>{" "}
          is where they go.
        </p>
        <p style={{ margin: "14px 0 0" }}>
          The full story, and how to add the planner to your iPhone or Android Home Screen, is in{" "}
          <Link href="/blog/kite-planner-2027-home-screen-app" style={{ textDecoration: "underline", textDecorationColor: "var(--border-strong)" }}>
            how I built Kite Planner 2027
          </Link>
          .
        </p>
      </div>

      <div id="reset-kit" style={{ marginBottom: "48px", scrollMarginTop: "90px" }}>
        <NewsletterForm
          source="kite-planner-2027"
          heading="Get a free monthly reset kit"
          body="One short email a month with a reset checklist for your planner and one planning prompt. You can leave any time."
          buttonLabel="Send me the reset kit"
        />
      </div>

      <h2 style={{ ...headingStyle, fontSize: "24px", margin: "0 0 12px" }}>Questions</h2>
      <div className="faq" style={{ marginBottom: "40px" }}>
        {FAQ.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p style={{ margin: "0 0 16px", lineHeight: 1.6, color: "var(--text-secondary)" }}>{item.a}</p>
          </details>
        ))}
      </div>

      <a
        href={PLANNER_URL}
        target="_blank"
        rel="noopener"
        style={{
          display: "inline-flex",
          alignItems: "center",
          minHeight: "48px",
          padding: "12px 26px",
          borderRadius: "8px",
          background: "var(--accent)",
          color: "#ffffff",
          fontWeight: 600,
          fontSize: "16px",
        }}
      >
        Open Kite Planner 2027
      </a>
    </div>
  );
}
