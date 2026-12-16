# Insight Console — project notes for Claude Code

This is Anantha's marketing analytics blog (Next.js + MDX, deployed to Vercel at
insightconsole.in). It's also a running proof-of-work portfolio piece, so posts
should reflect real decisions made on this exact site, not hypotheticals.

## Content voice & style (blog posts and LinkedIn posts)

These rules apply to every blog post (`content/posts/*.mdx`) and every
LinkedIn post drafted for this project, going forward. Given directly by the
user after dash-heavy, templated-sounding copy read as bot-written.

Write like a sharp, plainspoken practitioner talking to a peer, not like a
brochure or an essay.

**Voice & rhythm:**
- Use contractions naturally (don't, it's, you'll).
- Mix short, blunt sentences with longer ones that carry nuance.
- Lead with the actual point. Cut throat-clearing intros and summary
  conclusions.
- Prefer concrete nouns, numbers, and real trade-offs over abstract hype.
- Take a clear stance when appropriate instead of hedging both sides.

**Hard bans (AI tells):**
- No em dashes (—). Use commas, periods, parentheses, or split the sentence.
  Hyphens stay fine only inside real compound words (off-page, in-house,
  2-min), never as a connector between clauses.
- No cliché transitions or filler ("delve," "tapestry," "game-changer," "in
  today's fast-paced world," "it's important to note," "at the end of the
  day").
- No symmetrical three-bullet setups in every section, and no robotic "X
  isn't just Y, it's Z" contrast hooks.
- No fake enthusiasm or corporate buzzwords unless the user explicitly asks
  for them.

**Self-check before responding:** read every paragraph out loud, mentally.
If a sentence sounds like a LinkedIn template or a textbook, rewrite it
plainly.

**Specific over clever.** Real numbers, real commit links, real screenshots,
the actual command that was run. A claim a competitor's blog could also make
is a sign the sentence needs a more specific noun.

**Match the voice already on the site**: first person, direct, short
paragraphs, bold used sparingly for genuinely load-bearing phrases, tables
for real data. Read an existing post (e.g. `building-the-off-page-desk.mdx`)
before drafting a new one if unsure.

Before publishing a new post or LinkedIn draft, grep it for `—` and for any
of the banned filler phrases above, and rewrite every hit before showing it
to the user.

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
