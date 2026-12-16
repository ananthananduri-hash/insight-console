"use client";

import { useEffect, useState } from "react";
import type { Pillar } from "@/lib/posts";
import {
  getStoredPreference,
  setStoredPreference,
  type StoredPreference,
} from "@/lib/preference";

const OPTIONS: { pillar: Pillar; label: string; blurb: string }[] = [
  {
    pillar: "analytics",
    label: "Marketing Analytics",
    blurb: "GA4, dashboards, attribution — built in public.",
  },
  {
    pillar: "career",
    label: "Career & Job Search",
    blurb: "Notes from an active analytics job search.",
  },
  {
    pillar: "healthcare",
    label: "Healthcare Analytics",
    blurb: "The niche most marketing blogs skip.",
  },
];

export default function PreferenceBanner() {
  const [loaded, setLoaded] = useState(false);
  const [preference, setPreference] = useState<StoredPreference>(null);

  useEffect(() => {
    // Reads localStorage, so it must run post-hydration, client-side only.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPreference(getStoredPreference());
    setLoaded(true);
  }, []);

  const choose = (pillar: Pillar) => {
    const next = preference === pillar ? "skipped" : pillar;
    setStoredPreference(next);
    setPreference(next);
  };

  if (!loaded) return null;

  return (
    <section>
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "20px",
          color: "var(--text-primary)",
          margin: "0 0 16px",
        }}
      >
        Pick what you&apos;re here for
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {OPTIONS.map((opt) => (
          <button
            key={opt.pillar}
            className={`pillar-btn${preference === opt.pillar ? " active" : ""}`}
            onClick={() => choose(opt.pillar)}
          >
            <h3>{opt.label}</h3>
            <p>{opt.blurb}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
