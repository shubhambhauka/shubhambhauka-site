# How to update the site

Every change follows the same loop: edit a file, then commit and push to `main`. GitHub Actions rebuilds and publishes in about a minute.

```bash
npm install        # first time only
npm run dev        # live preview at http://localhost:4321
git add -A && git commit -m "Describe the change" && git push
```

## Fill in my details (do this first)

All placeholders are marked `[FILL]`. Search the repo for `[FILL]`.

| What | Where |
|---|---|
| Instagram, YouTube, LinkedIn, X, Telegram URLs | `src/data/socials.ts` → `socials` |
| Email, WhatsApp number | `src/data/socials.ts` → `contact` |
| Community invite link, newsletter link | `src/data/socials.ts` → `community` |
| Profile photo | Save a square photo as `src/assets/images/profile.jpg`, then set `hasPhoto: true` in `src/data/profile.ts` |
| Employer / practice (optional) | `src/data/profile.ts` → `employer` |
| Analytics (optional) | `src/data/site.config.ts` → `analytics` |

A link with an empty URL is hidden everywhere automatically. Fill it in and it appears on the link page, the social icons, the footer and the vCard.

## Add / edit / reorder / hide / schedule a link-in-bio button

Edit `src/data/links.ts`. Each entry is one button:

```ts
{
  id: 'course-launch',            // unique, kebab-case
  label: 'Join my free webinar',  // button text
  url: 'https://…',               // or '/some-page/' or 'auto:latest-post'
  icon: 'video',                  // any key in src/components/ui/icons.ts
  subtitle: 'Saturday, 7pm IST',  // optional second line
  featured: true,                 // optional: highlighted, pinned to top
  enabled: true,                  // false = hidden
  group: 'content',
  startDate: '2027-01-10',        // optional: show from this day (IST)
  endDate: '2027-01-15',          // optional: hide after this day
}
```

- **Reorder:** move the entry up or down in the list.
- **Hide:** set `enabled: false`.
- **Schedule:** set `startDate` / `endDate`. The site rebuilds every night at 00:05 IST, so scheduled buttons switch on their own.
- **New icon:** add an SVG snippet to `src/components/ui/icons.ts`.

## Add a blog post

Create `src/content/writing/my-post-slug.md`:

```md
---
title: My post title
description: One sentence shown in lists and link previews.
date: 2027-01-15
tags: [tax, markets]
---

Write in Markdown here.
```

- `draft: true` → not published.
- The newest post automatically becomes the "Read my latest article" button on /contact.
- Delete the two `sample: true` posts once you have real ones.

## Add a page

Create `src/pages/my-page.astro`:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import Section from '../components/ui/Section.astro';
---
<BaseLayout title="My page" description="What it's about">
  <Section eyebrow="Label" title="Heading">
    <p>Content…</p>
  </Section>
</BaseLayout>
```

It is live at `/my-page/`. To add it to the menu, add `{ label: 'My page', href: '/my-page/' }` to `nav` in `src/data/site.config.ts`.

## Add a new section to a page

1. Create `src/components/sections/MySection.astro` (keep it small; read data from `src/data/`).
2. Import it in the page and wrap it in `<Section>` for consistent spacing.

## Change colours or fonts

Edit `src/styles/tokens.css` only.

- Accent colour: `--accent` and `--accent-strong` (light) plus the dark-mode equivalents below them.
- Fonts: `--font-serif` (headings) and `--font-sans` (body). These use system fonts, so nothing downloads. To use a custom font, add a subsetted `.woff2` to `public/fonts/`, add an `@font-face` with `font-display: swap` in `tokens.css`, and put its name first in the stack.
- After changing the accent, update `ACCENT` in `scripts/generate-assets.mjs` and run `npm run assets` to regenerate the favicon and share image.

## Update my bio

Edit `src/data/profile.ts`: `tagline`, `shortBio` (Home and link previews), `longBio` (About page paragraphs), `credentials`, `expertise` (work areas on About), `interests`, `journey`.

## Add a place to the travel map

Add one line to `src/data/travel.ts`:

```ts
{ id: 'goa', name: 'Goa', country: 'India', lat: 15.2993, lon: 74.124, status: 'visited', when: '2022', note: 'First solo trip' },
```

`status` is `home`, `visited` or `planned`. Get lat/lon by right-clicking the place in Google Maps.
The maps deliberately show land and coastlines only, with no country borders (map datasets don't match India's official boundaries). Keep it that way.

## Analytics (Microsoft Clarity)

Paste the Project ID into `analytics.clarityProjectId` in `src/data/site.config.ts`. Empty = off.
Clarity loads 1.5s after the page finishes loading. Buttons with `data-track="name"` send a named Clarity event on click (Clarity dashboard → Filters → Custom events).

## Content page (/content)

- YouTube auto-feed is OFF (set `youtubeChannelId` in src/data/socials.ts to turn it on). The WhatsApp channel card is shown first.
- Instagram / X / LinkedIn posts: add one line per post to `src/data/content.ts`. Optional image in `public/content/`.

## Writing (hidden)

The blog is switched off: its pages live in `src/pages/_writing/` (the underscore hides them).
To bring it back: rename the folder to `writing`, add `{ label: 'Writing', href: '/writing/' }` to `nav`, and set `enabled: true` on the `latest-article` link in `src/data/links.ts`.
