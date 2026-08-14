# Cafe Folha

A production-ready website for Cafe Folha, a multi-cuisine cafe in Nagole, Hyderabad, serving
Continental and Indian dishes alongside coffee and desserts. Built with Next.js (App Router),
TypeScript, and Tailwind CSS.

## Stack

- **Next.js 16** (App Router, static export) + **TypeScript**
- **Tailwind CSS v4** (CSS-first theme in `src/app/globals.css`)
- **Framer Motion** for scroll-in and interaction animations
- **Zod** for client-side form validation
- **Formspree** handles form submissions (see [Forms](#forms) — there's no server, so this is a static export)
- Deploys to **GitHub Pages** via GitHub Actions (`.github/workflows/deploy.yml`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command                     | Description                                          |
| ---------------------------- | ----------------------------------------------------- |
| `npm run dev`                | Start the dev server                                  |
| `npm run build`               | Production build                                      |
| `npm run start`               | Serve the production build                            |
| `npm run lint`                 | ESLint                                                |
| `npm run format`               | Format the codebase with Prettier                     |
| `npm run format:check`         | Check formatting without writing                      |
| `npm run generate:placeholders`| Regenerate the placeholder SVG art in `public/images` |

## Project structure

```
src/
  app/
    layout.tsx          Root layout: fonts, metadata, JSON-LD, dark-mode init
    page.tsx             Assembles the one-page site from section components
    globals.css           Tailwind v4 theme tokens (colors, fonts, radii)
    sitemap.ts / robots.ts   Marked force-static — required for static export
  components/
    layout/              Header, Footer
    sections/             Hero, About, Menu, Gallery, Testimonials, LocationHours, Reservation, Newsletter
    ui/                   Button, Card, Container, Section, SectionHeading, Field, Badge, StarRating, FadeIn, ThemeToggle
  lib/
    data.ts               Site content: menu, gallery, testimonials, hours, order/Formspree links
    validation.ts          Zod schemas used by the client-side forms
    utils.ts               `cn()` class-merging helper, `withVersion()` cache-busting helper
  types/                  Shared TypeScript types
scripts/
  generate-placeholders.mjs   Generates the on-brand SVG placeholder art
legacy/                  The original static prototype, kept for reference
```

## Content & branding

All copy, prices, hours, and links live in `src/lib/data.ts` — update that one file to rebrand
the site or change the menu. `site.address`, `site.phone`, and `site.email` also feed the
`LocalBusiness` structured data and the embedded map in `src/app/layout.tsx` and
`src/components/sections/LocationHours.tsx`.

## Placeholder images

Every photo on the site (`public/images/*.svg`) is a generated placeholder — warm gradient,
on-brand icon, and a caption naming the real photo it should be replaced with (e.g. "barista
pouring latte art"). To swap in real photography:

1. Export/crop your photo to roughly the same aspect ratio as the file it replaces (see the
   dimensions in `scripts/generate-placeholders.mjs`).
2. Save it under `public/images/` **with the same filename** but a raster extension (e.g.
   `hero-bg.jpg` instead of `hero-bg.svg`).
3. Update the corresponding `src` in `src/lib/data.ts` or the section component that references it.

Re-run `npm run generate:placeholders` any time to regenerate fresh placeholder art (e.g. after
adding a new image slot).

## Forms

This is a static export — there's no server to run API routes, so the reservation and newsletter
forms validate on the client with Zod (including a hidden honeypot field), then POST straight to
[Formspree](https://formspree.io).

**One-time setup required:** the endpoints in `src/lib/data.ts` (`formEndpoints`) are placeholders.
To make the forms actually deliver submissions:

1. Create a free account at [formspree.io](https://formspree.io) and add two forms (one for
   reservations, one for the newsletter).
2. Copy each form's endpoint URL (`https://formspree.io/f/xxxxxxxx`) into `formEndpoints` in
   `src/lib/data.ts`.
3. Redeploy — no other code changes needed.

Until that's done, both forms will show the "something went wrong" error state on submit.

## Dark mode

Toggled via the sun/moon button in the header. The choice is persisted to `localStorage` and
applied before paint by an inline script in `src/app/layout.tsx`, so there's no flash of the
wrong theme on reload.

## Deploying to GitHub Pages

Pushing to `main` automatically builds and deploys via `.github/workflows/deploy.yml`. The only
manual, one-time step is enabling Pages itself:

1. In the repo, go to **Settings → Pages**.
2. Under **Source**, select **GitHub Actions** (not "Deploy from a branch").
3. Push to `main` (or re-run the workflow from the **Actions** tab) — the site publishes to
   `https://<username>.github.io/<repo-name>/`.

This repo is a **project page** (not a `<username>.github.io` repo), so it's served under a
subpath rather than the domain root. `next.config.ts` sets `basePath`/`assetPrefix` to
`/Cafe-Website` to match — if you ever rename the repo, update both that and the `siteUrl`
constants in `src/app/layout.tsx`, `src/app/sitemap.ts`, and `src/app/robots.ts` to match.

Since there's no server, `next/image` optimization is disabled (`images.unoptimized: true`) and
the reservation/newsletter API routes were replaced with direct Formspree submissions — see
[Forms](#forms).
