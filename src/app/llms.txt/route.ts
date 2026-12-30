import { getAllPosts } from "@/lib/posts";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://insightconsole.in";

const PILLAR_LABEL: Record<string, string> = {
  analytics: "Analytics",
  career: "Career",
  healthcare: "Healthcare",
};

export async function GET() {
  const posts = getAllPosts();

  const sections: Record<string, string[]> = {};
  for (const post of posts) {
    const label = PILLAR_LABEL[post.pillar] ?? post.pillar;
    sections[label] ??= [];
    sections[label].push(
      `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description}`,
    );
  }

  const body = `# Insight Console by Anantha Nanduri

> Insight Console is the personal site of Anantha Nanduri, an SEO and
> AI-search (AEO and GEO) consultant in India. Before marketing, Anantha spent
> about ten years in pharmaceutical R&D at Apotex, Dr. Reddy's, Biocon and the
> United States Pharmacopeia. The site writes up real work on AI-search
> visibility, technical SEO, GA4 and link building, for this site and for
> clients, with the numbers.

## Work with Anantha

- [Services](${SITE_URL}/#work): AI-visibility audits for ChatGPT, Gemini and Google AI Overviews, technical SEO and GA4, and white-hat off-page SEO and link building.
- [Case study: SAP landing pages for SEO and AI search](${SITE_URL}/blog/tecnics-sap-landing-pages-case-study): two SAP product pages built for Google and AI answers; the client approved the optimized page with no edits.
- [About Anantha Nanduri](${SITE_URL}/about): background, from pharma R&D to SEO.
- [LinkedIn](https://www.linkedin.com/in/ananthananduri/) and [Upwork](https://www.upwork.com/freelancers/~01fb69bae19d0b54bb): profiles for contact and hiring.

## Products

- [Cited or Invisible: AI Search Visibility Audit Kit](${SITE_URL}/ai-visibility-audit-kit): a 30-minute AEO and GEO scorecard with 40 checks and a 30-day plan.
- [Off-Page Desk](${SITE_URL}/off-page-desk): a Notion system for off-page SEO, from outreach to outcome reporting.
- [Kite Planner 2027](${SITE_URL}/kite-planner-2027): a free planner with 12-week cycles and a habit tracker.

${Object.entries(sections)
  .map(([label, items]) => `## ${label} posts\n\n${items.join("\n")}`)
  .join("\n\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
