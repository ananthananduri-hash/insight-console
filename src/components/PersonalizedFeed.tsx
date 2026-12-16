"use client";

import { useEffect, useState } from "react";
import type { PostMeta } from "@/lib/posts";
import {
  getStoredPreference,
  PREFERENCE_EVENT,
  type StoredPreference,
} from "@/lib/preference";
import PostCard from "@/components/PostCard";

const PILLAR_LABEL: Record<string, string> = {
  analytics: "Analytics",
  career: "Career",
  healthcare: "Healthcare",
};

export default function PersonalizedFeed({ posts }: { posts: PostMeta[] }) {
  const [preference, setPreference] = useState<StoredPreference>(null);

  useEffect(() => {
    // Reads localStorage, so it must run post-hydration, client-side only.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPreference(getStoredPreference());
    const onChange = () => setPreference(getStoredPreference());
    window.addEventListener(PREFERENCE_EVENT, onChange);
    return () => window.removeEventListener(PREFERENCE_EVENT, onChange);
  }, []);

  const hasPreference = preference && preference !== "skipped";

  const picked = hasPreference ? posts.filter((post) => post.pillar === preference) : [];
  const rest = hasPreference ? posts.filter((post) => post.pillar !== preference) : posts;

  return (
    <section>
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "20px",
          color: "var(--text-primary)",
          margin: "0 0 4px",
        }}
      >
        Latest posts
      </h2>

      {hasPreference && picked.length > 0 && (
        <div className="mb-8">
          <div
            className="mb-1 mt-4"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--accent)",
            }}
          >
            Picked for you &middot; {PILLAR_LABEL[preference as string]}
          </div>
          <div>
            {picked.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      )}

      {rest.length > 0 && (
        <div>
          {hasPreference && (
            <div
              className="mb-1 mt-4"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                color: "var(--text-tertiary)",
              }}
            >
              More from Insight Console
            </div>
          )}
          <div>
            {rest.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
