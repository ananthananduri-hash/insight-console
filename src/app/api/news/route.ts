import { NextResponse } from "next/server";

// Headlines for the Kite Planner's news card. Only these fixed feeds can be
// fetched, so the route can't be used to load arbitrary URLs. Each headline
// is shown with its source name and links to the publisher's own page.
const BBC = ["bbc.co.uk", "bbc.com"];
const HINDU = ["thehindu.com"];

const FEEDS: Record<string, { label: string; source: string; url: string; hosts: string[] }> = {
  world: { label: "World", source: "BBC News", url: "https://feeds.bbci.co.uk/news/world/rss.xml", hosts: BBC },
  india: { label: "India", source: "The Hindu", url: "https://www.thehindu.com/news/national/feeder/default.rss", hosts: HINDU },
  tech: { label: "Technology", source: "BBC News", url: "https://feeds.bbci.co.uk/news/technology/rss.xml", hosts: BBC },
  business: { label: "Business", source: "BBC News", url: "https://feeds.bbci.co.uk/news/business/rss.xml", hosts: BBC },
  science: { label: "Science", source: "BBC News", url: "https://feeds.bbci.co.uk/news/science_and_environment/rss.xml", hosts: BBC },
  health: { label: "Health", source: "BBC News", url: "https://feeds.bbci.co.uk/news/health/rss.xml", hosts: BBC },
  entertainment: { label: "Entertainment", source: "BBC News", url: "https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml", hosts: BBC },
};

const PER_TOPIC = 5;
const CORS = { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600" };

type Item = { title: string; link: string; date: string | null };

function decode(s: string): string {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();
}

function tag(block: string, name: string): string {
  const m = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"));
  return m ? decode(m[1]) : "";
}

function parse(xml: string, hosts: string[]): Item[] {
  const out: Item[] = [];
  for (const m of xml.matchAll(/<item[\s>][\s\S]*?<\/item>/gi)) {
    const title = tag(m[0], "title");
    const link = tag(m[0], "link");
    if (!title || !link) continue;
    let url: URL;
    try {
      url = new URL(link);
    } catch {
      continue;
    }
    // Keep only https links on the publisher's own site.
    const ok = hosts.some((h) => url.hostname === h || url.hostname.endsWith("." + h));
    if (url.protocol !== "https:" || !ok) continue;
    const d = Date.parse(tag(m[0], "pubDate"));
    out.push({ title: title.slice(0, 200), link: url.toString(), date: Number.isNaN(d) ? null : new Date(d).toISOString() });
    if (out.length >= PER_TOPIC) break;
  }
  return out;
}

async function load(key: string) {
  const f = FEEDS[key];
  try {
    const res = await fetch(f.url, { next: { revalidate: 1800 }, headers: { "User-Agent": "KitePlannerNews/1.0" } });
    if (!res.ok) throw new Error(String(res.status));
    return { key, label: f.label, source: f.source, items: parse(await res.text(), f.hosts) };
  } catch (err) {
    console.warn(`[news] ${key} feed failed:`, err);
    return { key, label: f.label, source: f.source, items: [] as Item[] };
  }
}

export async function GET(request: Request) {
  const asked = (new URL(request.url).searchParams.get("t") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter((k) => k in FEEDS);
  const keys = [...new Set(asked)].slice(0, 4);
  if (!keys.length) {
    return NextResponse.json(
      { topics: Object.entries(FEEDS).map(([key, f]) => ({ key, label: f.label })) },
      { headers: CORS },
    );
  }
  const topics = await Promise.all(keys.map(load));
  return NextResponse.json({ topics }, { headers: CORS });
}
