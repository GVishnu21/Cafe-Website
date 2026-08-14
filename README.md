# Cafe Folha

A production-ready website for Cafe Folha, a multi-cuisine cafe in Nagole, Hyderabad, serving
Continental and Indian dishes alongside coffee and desserts. Built with Next.js (App Router),
TypeScript, and Tailwind CSS.

## Stack

- **Next.js 16** (App Router, Server Components) + **TypeScript**
- **Tailwind CSS v4** (CSS-first theme in `src/app/globals.css`)
- **Framer Motion** for scroll-in and interaction animations
- **Zod** for form validation (client + server)
- Deploys as-is to **Vercel**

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
    api/
      reservation/route.ts   Reservation form handler (validates, logs — wire up email/CRM here)
      newsletter/route.ts     Newsletter signup handler (same pattern)
    sitemap.ts / robots.ts
  components/
    layout/              Header, Footer
    sections/             Hero, About, Menu, Gallery, Testimonials, LocationHours, Reservation, Newsletter
    ui/                   Button, Card, Container, Section, SectionHeading, Field, Badge, StarRating, FadeIn, ThemeToggle
  lib/
    data.ts               Site content: menu, gallery, testimonials, hours, order links
    validation.ts          Zod schemas shared by client forms and API routes
    utils.ts               `cn()` class-merging helper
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

The reservation and newsletter forms validate on the client with Zod, then POST JSON to their
API routes, which re-validate server-side and reject anything that fills the hidden honeypot
field. Both routes currently `console.log` the submission — replace that with a real integration
(transactional email, a booking system, an ESP like Mailchimp) before going live.

## Dark mode

Toggled via the sun/moon button in the header. The choice is persisted to `localStorage` and
applied before paint by an inline script in `src/app/layout.tsx`, so there's no flash of the
wrong theme on reload.

## Deploying to Vercel

```bash
npm install -g vercel
vercel
```

Or connect the repository directly in the Vercel dashboard — no extra configuration is required.
