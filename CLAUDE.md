# shubhambhauka.com — guide for Claude

Personal website + Instagram link-in-bio for Shubham Bhauka (Chartered Accountant, Bengaluru; from Jamshedpur; age 29).
Interests: finance, taxation, equity markets, politics, economics, travel, spirituality, fitness, learning, deep conversations.
Goal: build a community and a personal brand. Voice: first person, warm, curious, no jargon, no exaggeration.

## Stack
Astro 7 (static) · plain CSS with tokens · tiny inline vanilla JS · GitHub Pages · DNS at Hostinger.
Domain: shubhambhauka.com. Repo name: shubhambhauka-site. Link-in-bio URL: /contact (alias /links).

## Where things live (edit data, not components)
- Bio, interests, journey, "Now": `src/data/profile.ts`
- Social URLs, email, WhatsApp, community/newsletter: `src/data/socials.ts` (empty = hidden everywhere)
- Link-in-bio buttons (order, featured, enabled, start/end dates): `src/data/links.ts`
- Nav, SEO, analytics flag, footer note: `src/data/site.config.ts`
- Theme (colours, fonts, spacing): `src/styles/tokens.css` only
- Blog posts: one `.md` per post in `src/content/writing/` (schema in `src/content.config.ts`)
- Favicons + OG image: `npm run assets` (scripts/generate-assets.mjs)
- Placeholders still to fill are marked `[FILL]` — grep for it.
- Human docs: docs/HOW-TO.md, docs/ARCHITECTURE.md, docs/COMPLIANCE.md

## Commands (Windows / PowerShell)
New shells may not have Node/Git/gh on PATH; refresh first:
`$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")`
- `npm run dev` (localhost:4321) · `npm run build` · `npm run assets`
- Deploy = commit and push to `main`; GitHub Actions builds and publishes. A nightly build (00:05 IST) applies scheduled links.
- Infra scripts: scripts/setup-github.sh, setup-dns.sh, verify.sh. Hostinger token lives only in gitignored `.env`; never print or commit it.

## Rules to keep
- Mobile-first for Instagram's in-app browser: tap targets ≥48px, body ≥16px, no external fonts/scripts, keep pages <100KB and JS tiny, respect reduced motion and dark mode.
- Compliance (Indian CA discussing markets): no solicitation ("hire me", fees, client names, testimonials), no buy/sell calls or tips, keep the disclaimer footer. Content is education and personal opinion only.
- Never invent facts about Shubham (qualifications, employers, numbers, achievements). Ask instead.
- Do not put Shubham's private email or phone on the site unless he gives them for that purpose.
- After any change: `npm run build` must pass with no errors; check /contact at 390px wide.

## Status
- 2026-12-04: deployed. GitHub repo: https://github.com/shubhambhauka/shubhambhauka-site (public, Pages via Actions, custom domain set).
  Hostinger DNS: @ → GitHub's 4 A + 4 AAAA records, www CNAME → shubhambhauka.github.io. This replaced Hostinger Website Builder's "coming soon" placeholder (ALIAS @, CNAME www); backup in backups/ (gitignored). Zone had no MX/TXT records.
- 2026-12-04: HTTPS certificate approved (expires 2027-03-04, GitHub auto-renews) and HTTPS enforced. www redirects to apex. Tip: if a cert ever stalls, remove and re-add the custom domain once via the Pages API (don't re-PUT it repeatedly).
- 2026-12-04: added Instagram/YouTube/X (@shubhambhauka), WhatsApp channel, GoatCounter analytics (code "shubhambhauka").
- 2026-12-04: photos added (profile.jpg = colour smiling headshot; about.jpg = B/W side profile; originals in ../for-website). OG image now includes photo.
- 2026-12-04: bio updated with work areas (profile.expertise); "Now" section removed at user's request (too much upkeep, don't re-add). Added /travel map (data in src/data/travel.ts; user will send past trips + plans over time). Maps are borderless ON PURPOSE (Indian boundary sensitivity).
- Blog posts: user will write later; 2 sample posts still up. Topic ideas offered: why I became a CA; old vs new tax regime; Jamshedpur→Bengaluru money lessons; money habits at 22; everyday economics.
- Pending [FILL]: signature font (user adding ~2026-12-05), LinkedIn, Telegram, WhatsApp number, newsletter, discussion-group link.
- Email ON HOLD by user's choice. Recommended: free ImprovMX forwarding (MX + SPF TXT at Hostinger) to Gmail; upgrade to Zoho Mail Lite if he wants proper sending. Never remove MX/TXT when editing DNS.
- Update this section when status changes.
