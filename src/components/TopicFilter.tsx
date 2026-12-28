"use client";

import { useState } from "react";
import type { Pillar, PostMeta } from "@/lib/posts";
import PostCard from "@/components/PostCard";

const TOPICS: { key: Pillar | "all"; label: string }[] = [
  { key: "all", label: "Everything" },
  { key: "analytics", label: "Analytics and search" },
  { key: "healthcare", label: "Healthcare and data" },
  { key: "career", label: "Career notes" },
];

// Every post is rendered on the server, so crawlers see the full list.
// The buttons only narrow what a reader sees.
export default function TopicFilter({ posts }: { posts: PostMeta[] }) {
  const [topic, setTopic] = useState<Pillar | "all">("all");
  const shown = topic === "all" ? posts : posts.filter((post) => post.pillar === topic);

  return (
    <div>
      <div className="topic-filter" role="group" aria-label="Filter posts by topic">
        {TOPICS.map((t) => {
          const count = t.key === "all" ? posts.length : posts.filter((p) => p.pillar === t.key).length;
          if (count === 0) return null;
          return (
            <button
              key={t.key}
              type="button"
              aria-pressed={topic === t.key}
              className={topic === t.key ? "active" : ""}
              onClick={() => setTopic(t.key)}
            >
              {t.label} ({count})
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "post" : "posts"}
      </p>
      <div className="mt-6">
        {shown.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
