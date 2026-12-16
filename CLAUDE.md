# Insight Console — project notes for Claude Code

This is Anantha's marketing analytics blog (Next.js + MDX, deployed to Vercel at
insightconsole.in). It's also a running proof-of-work portfolio piece, so posts
should reflect real decisions made on this exact site, not hypotheticals.

## Content voice & style (blog posts and LinkedIn posts)

These rules apply to every blog post (`content/posts/*.mdx`) and every LinkedIn
post drafted for this project, going forward. They came from direct user
feedback that dash-heavy copy reads as bot-written.

- **No em dashes, en dashes, or hyphens used as sentence punctuation.** Never
  write `word — word` or `word -- word` as a stand-in for a comma, colon, or
  period. Split the sentence instead, or use a comma/colon/period.
  Hyphens are fine only inside real hyphenated words or compound terms
  (off-page, in-house, 2-min) — never as a connective pause between clauses.
- **Write humanized, not generated.** Use contractions (it's, don't, I'm).
  Vary sentence length on purpose: a short sentence next to a longer one reads
  as a person talking, not a template. Avoid starting consecutive sentences or
  paragraphs the same way. Avoid AI-cliché phrasing: no "not just X, it's Y",
  no buzzword triads (fast, simple, powerful), no filler openers ("In today's
  landscape...", "Built for the modern..."), no generic rebuttal cadence.
- **Specific over clever.** Real numbers, real commit links, real screenshots,
  the actual command that was run. A claim a competitor's blog could also make
  is a sign the sentence needs a more specific noun.
- **Match the voice already on the site**: first person, direct, short
  paragraphs, bold used sparingly for genuinely load-bearing phrases, tables
  for real data. Read an existing post (e.g. `building-the-off-page-desk.mdx`)
  before drafting a new one if unsure.

Before publishing a new post or LinkedIn draft, grep the draft for `—`, `--`,
and ` - ` used as punctuation and rewrite any hit before showing it to the
user.

## Design system

The site's visual identity (palette, Fraunces/IBM Plex type pairing,
corner-bracket "hud-panel" console motif) is intentional and should be kept
across changes. Do not reintroduce eyebrow labels, tracked-caps text,
dot-joined meta strings, or arrow-glued link text — these were deliberately
removed in a Hallmark polish pass (commit `e9cd9be`) because they read as
AI-generated. See that commit and the post
`content/posts/5-claude-code-design-skills-i-only-needed-one.mdx` for the
full reasoning.

## Known environment quirks (this machine)

- `npm run dev`/`npm run build` may stop once to show a Next.js security
  upgrade reminder. Retrying the same command continues normally.
- `git push` with binary files can fail with `HTTP 400` / chunked-transfer
  errors in this sandbox. Workaround (no config file changes):
  `git -c http.postBuffer=524288000 -c http.version=HTTP/1.1 push`.
- Node and Vercel CLI live in user-space installs
  (`$HOME/.local/node/bin`, `npx vercel`), not system-wide.
