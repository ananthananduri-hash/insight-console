"use client";

import { useState, type ReactNode } from "react";
import AudioNarration from "@/components/AudioNarration";

export default function ReadModeToggle({
  title,
  content,
  tldr,
  children,
}: {
  title: string;
  content: string;
  tldr: string;
  children: ReactNode;
}) {
  const [showFull, setShowFull] = useState(true);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <div
          className="flex items-center gap-1 p-1"
          style={{
            display: "inline-flex",
            border: "1px solid var(--border)",
            borderRadius: "999px",
            fontFamily: "var(--font-mono)",
            fontSize: "13px",
          }}
        >
          <button
            onClick={() => setShowFull(true)}
            className="px-4"
            style={{
              minHeight: "44px",
              borderRadius: "999px",
              color: showFull ? "var(--bg)" : "var(--text-secondary)",
              background: showFull ? "var(--accent)" : "transparent",
            }}
          >
            Full post
          </button>
          <button
            onClick={() => setShowFull(false)}
            className="px-4"
            style={{
              minHeight: "44px",
              borderRadius: "999px",
              color: !showFull ? "var(--bg)" : "var(--text-secondary)",
              background: !showFull ? "var(--accent)" : "transparent",
            }}
          >
            2 min summary
          </button>
        </div>
        <AudioNarration
          key={showFull ? "full" : "summary"}
          title={title}
          content={showFull ? content : tldr}
          plainText={!showFull}
        />
      </div>

      {showFull ? (
        children
      ) : (
        <p
          className="hud-prose"
          style={{ fontSize: "17px", lineHeight: 1.7 }}
        >
          {tldr}
        </p>
      )}
    </div>
  );
}
