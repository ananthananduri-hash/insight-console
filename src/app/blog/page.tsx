import type { Metadata } from "next";
import { getAllPosts, type Pillar } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export const metadata: Metadata = {
  title: "Blog: SEO, AEO and GA4 Notes by Anantha Nanduri",
  description:
    "Every post on Insight Console: hands-on notes on AI-search visibility, technical SEO, GA4 and link building, plus career and healthcare pieces, by Anantha Nanduri.",
  alternates: { canonical: "/blog" },
};

const PILLAR_LABEL: Record<Pillar, string> = {
  analytics: "Analytics",
  career: "Career",
  healthcare: "Healthcare",
};

export default async function BlogIndex({
  searchParams,
}: {
  searchParams: Promise<{ pillar?: string }>;
}) {
  const { pillar } = await searchParams;
  const allPosts = getAllPosts();
  const posts =
    pillar && (pillar === "analytics" || pillar === "career" || pillar === "healthcare")
      ? allPosts.filter((post) => post.pillar === pillar)
      : allPosts;

  const heading =
    pillar && pillar in PILLAR_LABEL ? `${PILLAR_LABEL[pillar as Pillar]} feed` : "Full data feed";

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <div className="section-label mb-2">
        <span className="n">{"//"}</span> {heading.toUpperCase()} <span className="rule" />
      </div>
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "32px",
          color: "var(--text-primary)",
          margin: "8px 0 4px",
        }}
      >
        {pillar && pillar in PILLAR_LABEL
          ? `${PILLAR_LABEL[pillar as Pillar]} posts by Anantha Nanduri`
          : "Notes on SEO, AEO and GA4 by Anantha Nanduri"}
      </h1>
      {posts.length === 0 ? (
        <p style={{ color: "var(--text-secondary)", marginTop: "16px" }}>No posts yet in this category.</p>
      ) : (
        <div className="mt-2">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
