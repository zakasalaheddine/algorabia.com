# Algorabia — marketing site

Single-page marketing site for **Algorabia LLC**, a web development & AI studio
specializing in ecommerce and media buying.

Built with **Astro 6 + TypeScript + Tailwind CSS** (`@astrojs/tailwind`).
Static output, deploy-ready for Vercel. Ships ~zero JS except a tiny mobile-nav
toggle and a scroll-reveal observer.

> **Note on `.npmrc`:** `@astrojs/tailwind@6` declares a conservative peer range
> (`astro ^3||^4||^5`) but works correctly on Astro 6. The repo's `.npmrc` sets
> `legacy-peer-deps=true` so `npm install` resolves cleanly on fresh checkouts
> (including Vercel) instead of erroring on the stale peer range.

## Stack

| Concern        | Choice                                             |
| :------------- | :------------------------------------------------- |
| Framework      | Astro 6 (`output: 'static'`)                       |
| Styling        | Tailwind v3 via `@astrojs/tailwind`                |
| Fonts (Google) | Bricolage Grotesque · Hanken Grotesk · JetBrains Mono |
| Theme          | Warm near-black, single amber/gold accent          |

## Project structure

```text
src/
├── consts.ts              ← edit copy/links here first (email, booking URL, nav, SEO)
├── layouts/Layout.astro   ← <head>, SEO/OG tags, fonts, reveal + JSON-LD scripts
├── pages/index.astro      ← composes the single page from section components
├── styles/global.css      ← design tokens, buttons/cards, grid + grain, reveal CSS
└── components/
    ├── Header.astro        Hero.astro       Services.astro
    ├── Process.astro       BuiltByUs.astro  WhyAlgorabia.astro
    ├── Contact.astro       Footer.astro     Logo.astro
tailwind.config.mjs        ← colors, fonts, animations
```

## Editing

- **Links & contact info** — `src/consts.ts` (`CONTACT.email`, `CONTACT.calLink`,
  `CONTACT.bookingUrl`). "Book a Call" opens a **Cal.com popup** for `calLink`
  (the slug after `cal.com/`); `bookingUrl` is the no-JS fallback link. "Email us"
  uses a prefilled `mailto:`. The popup is themed/branded in `src/layouts/Layout.astro`.
- **SEO / Open Graph** — `src/consts.ts` (`SITE` block). Drop a 1200×630 image at
  `public/og.png` to set the social preview (referenced by `SITE.ogImage`).
- **Copy** — each section's text lives at the top of its `.astro` component.
- **Colors / fonts** — `tailwind.config.mjs` + `src/styles/global.css`.

## Commands

| Command           | Action                                  |
| :---------------- | :-------------------------------------- |
| `npm run dev`     | Dev server at `localhost:4321`          |
| `npm run build`   | Build static site to `./dist/`          |
| `npm run preview` | Preview the production build locally    |

## Deploy to Vercel

Import the repo — Vercel auto-detects Astro (build `astro build`, output `dist/`).
No adapter or extra config required for static output.
