"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function NewsletterForm({
  compact = false,
  source,
  heading = "Get my next notebook entry by email",
  body = "When I publish something new, I send it to you with one line on why it matters. Nothing else.",
  buttonLabel = "Subscribe",
}: {
  compact?: boolean;
  source?: string;
  heading?: string;
  body?: string;
  buttonLabel?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage(null);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(source ? { email, source } : { email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong.");
        return;
      }
      setStatus("success");
      setEmail("");
      window.gtag?.("event", "newsletter_signup", source ? { source } : undefined);
    } catch {
      setStatus("error");
      setMessage("That didn't go through. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div
        className={compact ? "" : "hud-panel px-7 py-8"}
        style={{ fontFamily: "var(--font-mono)", fontSize: "14px", color: "var(--accent)" }}
      >
        You&apos;re in. Check your inbox to confirm.
      </div>
    );
  }

  return (
    <div className={compact ? "" : "hud-panel px-7 py-8"}>
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: compact ? "16px" : "22px",
          color: "var(--text-primary)",
          margin: compact ? "0 0 6px" : "0 0 10px",
        }}
      >
        {heading}
      </h3>
      <p
        style={{
          fontSize: "14px",
          lineHeight: 1.6,
          color: "var(--text-secondary)",
          margin: "0 0 18px",
          maxWidth: "48ch",
        }}
      >
        {body}
      </p>
      <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          required
          placeholder="you@example.com"
          aria-label="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "loading"}
          style={{
            flex: 1,
            minHeight: "44px",
            background: "var(--bg)",
            border: "1px solid var(--text-tertiary)",
            borderRadius: "6px",
            padding: "10px 14px",
            color: "var(--text-primary)",
            fontFamily: "var(--font-mono)",
            fontSize: "13px",
          }}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          style={{
            minHeight: "44px",
            background: "var(--accent-dim)",
            border: "1px solid var(--border-strong)",
            borderRadius: "6px",
            padding: "10px 20px",
            color: "var(--accent)",
            fontFamily: "var(--font-mono)",
            fontSize: "13px",
            cursor: status === "loading" ? "default" : "pointer",
            opacity: status === "loading" ? 0.6 : 1,
          }}
        >
          {status === "loading" ? "Sending..." : buttonLabel}
        </button>
      </form>
      {status === "error" && (
        <p style={{ marginTop: "10px", fontSize: "12px", color: "var(--amber)" }}>{message}</p>
      )}
    </div>
  );
}
