import Image from "next/image";
import { getAllPosts } from "@/lib/posts";
import PreferenceBanner from "@/components/PreferenceBanner";
import PersonalizedFeed from "@/components/PersonalizedFeed";
import NewsletterForm from "@/components/NewsletterForm";
import heroLandscape from "../../public/images/hero-landscape.jpg";

export default function Home() {
  const posts = getAllPosts();

  return (
    <div>
      <section className="hero-banner">
        <Image
          src={heroLandscape}
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 35%" }}
        />
        <div className="hero-banner-content">
          <div className="hero-banner-text">
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "clamp(28px, 4.4vw, 44px)",
                lineHeight: 1.14,
                letterSpacing: "-0.01em",
                textWrap: "balance",
                overflowWrap: "break-word",
                minWidth: 0,
                margin: "0 0 20px",
                color: "var(--text-primary)",
              }}
            >
              Every insight, built{" "}
              <span style={{ fontWeight: 500, color: "var(--accent)" }}>in the open</span>.
            </h1>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.7,
                color: "var(--text-secondary)",
                maxWidth: "50ch",
                margin: "0 0 26px",
              }}
            >
              Real GA4 work, an active marketing-analytics job search, and{" "}
              <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                healthcare analytics
              </strong>{" "}
              &mdash; the blind spot most marketing blogs skip. Nothing here is hypothetical.
            </p>
            <a
              href="#feed"
              className="focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "14px",
                fontWeight: 600,
                color: "var(--text-primary)",
                borderBottom: "2px solid var(--amber)",
                paddingBottom: "3px",
              }}
            >
              Read the latest post
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-6 py-10" id="feed">
        <PreferenceBanner />

        <div className="mt-24">
          <PersonalizedFeed posts={posts} />
        </div>

        <section className="mt-28 mb-4">
          <NewsletterForm />
        </section>
      </div>
    </div>
  );
}
