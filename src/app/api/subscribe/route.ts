import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let email: unknown;
  let source: unknown;
  try {
    const body = await request.json();
    email = body?.email;
    source = body?.source;
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  if (typeof email !== "string" || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.KIT_API_KEY;
  const formId = process.env.KIT_FORM_ID;

  if (!apiKey || !formId) {
    return NextResponse.json(
      { error: "Newsletter isn't configured yet — missing Kit credentials." },
      { status: 503 },
    );
  }

  const headers = {
    "Content-Type": "application/json",
    "X-Kit-Api-Key": apiKey,
  };

  // Kit's "add to form" endpoint only accepts subscribers that already
  // exist on the account, so a new subscriber has to be created first.
  const createRes = await fetch("https://api.kit.com/v4/subscribers", {
    method: "POST",
    headers,
    body: JSON.stringify({ email_address: email }),
  });

  if (!createRes.ok) {
    const detail = await createRes.json().catch(() => null);
    return NextResponse.json(
      { error: detail?.errors?.[0] ?? detail?.message ?? "Subscription failed. Try again in a moment." },
      { status: 502 },
    );
  }

  const addRes = await fetch(`https://api.kit.com/v4/forms/${formId}/subscribers`, {
    method: "POST",
    headers,
    body: JSON.stringify({ email_address: email }),
  });

  if (!addRes.ok) {
    const detail = await addRes.json().catch(() => null);
    return NextResponse.json(
      { error: detail?.errors?.[0] ?? detail?.message ?? "Subscription failed. Try again in a moment." },
      { status: 502 },
    );
  }

  // Planner signups also get the "Kite Planner" tag, so the monthly reset kit
  // can go to them alone. KIT_PLANNER_TAG_ID wins if it's set; otherwise the
  // tag is found by name through the same Kit API key.
  if (source === "kite-planner-2027") {
    const tagId = process.env.KIT_PLANNER_TAG_ID ?? (await findPlannerTagId(headers));
    if (!tagId) {
      console.warn("Kite Planner tag not found in Kit; signup kept without the tag.");
    } else {
      const tagRes = await fetch(`https://api.kit.com/v4/tags/${tagId}/subscribers`, {
        method: "POST",
        headers,
        body: JSON.stringify({ email_address: email }),
      }).catch(() => null);
      if (!tagRes?.ok) console.warn(`Kite Planner tag ${tagId} could not be added (status ${tagRes?.status ?? "network"}).`);
    }
  }

  return NextResponse.json({ ok: true });
}

// Cached for the life of the server instance, so the lookup runs about once.
let plannerTagId: string | null = null;

async function findPlannerTagId(headers: Record<string, string>): Promise<string | null> {
  if (plannerTagId) return plannerTagId;
  type Tag = { id: number | string; name: string };
  const tags: Tag[] = [];
  let after: string | null = null;
  for (let page = 0; page < 20; page++) {
    const url = new URL("https://api.kit.com/v4/tags");
    url.searchParams.set("per_page", "1000");
    if (after) url.searchParams.set("after", after);
    const res = await fetch(url, { headers }).catch(() => null);
    if (!res?.ok) break;
    const data = await res.json().catch(() => null);
    tags.push(...((data?.tags as Tag[] | undefined) ?? []));
    if (!data?.pagination?.has_next_page) break;
    after = data.pagination.end_cursor ?? null;
    if (!after) break;
  }
  const norm = (n: string) => n.trim().toLowerCase();
  const match =
    tags.find((t) => norm(t.name) === "kite planner") ??
    tags.find((t) => norm(t.name).startsWith("kite planner"));
  plannerTagId = match ? String(match.id) : null;
  return plannerTagId;
}
