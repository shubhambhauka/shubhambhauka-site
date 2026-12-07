# Architecture

Static site built with **Astro**, hosted on **GitHub Pages**, domain at **Hostinger**.
No backend, no framework JS, no external fonts or scripts.

## Folder map

```
src/
  components/
    layout/    Head, Header, Footer, MobileMenu
    ui/        Button, Card, Tag, Icon (+ icons.ts), Section, Avatar, ThemeToggle
    sections/  Hero, CredentialsStrip, InterestsGrid, NowSection, PostList
    links/     LinkHub, LinkButton, SocialRow, SaveContactButton, ShareButton
  layouts/     BaseLayout (full site), LinksLayout (link-in-bio, no chrome)
  pages/       index, about, community, contact, links (alias), disclaimer,
               writing/index, writing/[slug], 404, shubham-bhauka.vcf.ts
  content/     writing/*.md  (schema in src/content.config.ts)
  data/        site.config.ts · profile.ts · socials.ts · links.ts
  lib/         posts.ts (collection helpers) · links.ts (filters/schedules links)
  styles/      tokens.css (theme) · base.css · utilities.css
  assets/      images/ (put profile.jpg here)
public/        CNAME, favicons, og.png, manifest, robots.txt
scripts/       generate-assets.mjs, setup-github.sh, setup-dns.sh, verify.sh
.github/workflows/deploy.yml
```

## Principles

- **Data-driven.** Nav, SEO defaults, socials, links and bio live in `src/data/`. Components never hard-code them.
- **Mobile-first.** Designed at 360–430px. Tap targets ≥48px, body text 17px, inputs ≥16px, safe-area insets, `100vh` with a `100dvh` override.
- **Fast in in-app browsers.** CSS is inlined into each page (one request). Total JS is a few tiny inline scripts (theme, menu, share). System font stacks. Pages are about 20–35 KB.
- **Works without JS.** The menu is a `<details>` element; links are plain anchors. The theme follows the OS if JS is off.
- **Theming.** `tokens.css` holds all colours/type/spacing for light + dark. `data-theme` on `<html>` overrides the OS preference.

## Link-in-bio

`/links` renders `LinkHub` (`/contact` is a redirect to it, kept so old links work). Buttons come from `data/links.ts`, filtered by `lib/links.ts`:
`enabled` → date window (IST) → resolve `auto:latest-post` → drop empty URLs. The build log lists which links are hidden for lack of a URL. A nightly scheduled build keeps date windows accurate.

`/shubham-bhauka.vcf` is generated at build time from `profile.ts` + `socials.ts`.

## Deployment

1. Push to `main` → `.github/workflows/deploy.yml` builds and deploys with the official Pages actions.
2. `scripts/setup-github.sh` creates the repo, enables Pages (Actions source) and sets the custom domain **before** DNS changes (prevents domain takeover).
3. `scripts/setup-dns.sh` backs up the Hostinger zone to `backups/` (gitignored), deletes only `@`/`www` A/AAAA/CNAME records, adds GitHub's four A + four AAAA records and `www` CNAME → `<user>.github.io`. MX/TXT and everything else are untouched.
4. `scripts/verify.sh` checks DNS, the Pages certificate, the deploy run and HTTP status; `ENFORCE_HTTPS=1` turns on HTTPS enforcement once the certificate is issued.

Secrets: `HOSTINGER_API_TOKEN` only ever lives in your shell or a gitignored `.env`. It is never committed or printed.

## Assets

`npm run assets` regenerates the favicon set, app icons and the 1200×630 Open Graph image (`public/og.png`) from SVG with sharp.
