import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://insightconsole.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.date,
  }));

  return [
    { url: SITE_URL, lastModified: new Date() },
    { url: `${SITE_URL}/blog`, lastModified: new Date() },
    { url: `${SITE_URL}/about` },
    { url: `${SITE_URL}/off-page-desk` },
    { url: `${SITE_URL}/ai-visibility-audit-kit` },
    { url: `${SITE_URL}/kite-planner-2027` },
    ...posts,
  ];
}
