# FARZO — Website

Bilingual (Egyptian Arabic / English) marketing and registration-of-interest website for **FARZO**, an equestrian experiences business based in Aswan, Egypt.

- **Arabic (`ar-EG`, RTL)** is the default locale and lives at `/ar-EG/`.
- **English (`en`, LTR)** lives at `/en/`.
- `/` is a static redirect page that sends visitors to `/ar-EG/`.
- The site is a static export deployed to **GitHub Pages** at <https://joe-nasr.github.io/farzo-website/>. Production URLs therefore carry the `/farzo-website/` base path; local development runs at the site root (`http://localhost:3000`).
- Registration of interest is handled by the official FARZO Google Form, which opens in a new tab. The site never claims to take bookings or payments.

> **Before launch:** read [`CONTENT_TODO.md`](./CONTENT_TODO.md). All four experiences are currently marked as part of the initial range with availability to be confirmed, and the legal pages are clearly labelled drafts.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) + React 19 + TypeScript |
| Styling | Tailwind CSS 3.4 with brand tokens as CSS variables |
| i18n & routing | `next-intl` (`localePrefix: 'always'`, explicit static locale routes, language switcher) |
| Fonts | `next/font/google` — Baloo 2 + Inter (English), Baloo Bhaijaan 2 + IBM Plex Sans Arabic (Arabic) |
| Linting | ESLint 9 (flat config) with `eslint-config-next` |
| Hosting target | Static export (`output: 'export'`) on GitHub Pages via GitHub Actions (Vercel optional, not required) |

## Requirements

- Node.js 20.9 or newer (the GitHub Actions workflow builds on Node 22)
- npm (bundled with Node)

## Getting started

```bash
npm install
cp .env.example .env.local   # optional for local development; defaults are built in
npm run dev
```

Open <http://localhost:3000> (redirects to `/ar-EG/`), <http://localhost:3000/ar-EG/> for Arabic, or <http://localhost:3000/en/> for English. The `/farzo-website` base path is applied to production builds only, so local development URLs have no prefix.

### Windows PowerShell note

If PowerShell blocks `npm` with a script execution policy error (`npm.ps1 cannot be loaded`), use the `.cmd` shims:

```powershell
npm.cmd install
npm.cmd run dev
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server on port 3000 (site root, no base path) |
| `npm run build` | Production static export to `out/` with the `/farzo-website` base path |
| `npm run start` | Not used with `output: 'export'` (Next.js does not serve static exports); use `npm run dev` or the deployed GitHub Pages site |
| `npm run lint` | Run ESLint across the project |
| `npm run typecheck` | Run `tsc --noEmit` |

To build exactly like CI, set the production URL and base path first:

```bash
NEXT_PUBLIC_SITE_URL=https://joe-nasr.github.io/farzo-website NEXT_PUBLIC_BASE_PATH=/farzo-website npm run build
```

On Windows PowerShell:

```powershell
$env:NEXT_PUBLIC_SITE_URL='https://joe-nasr.github.io/farzo-website'
$env:NEXT_PUBLIC_BASE_PATH='/farzo-website'
npm.cmd run build
```

## Routes

Routing uses `localePrefix: 'always'` and `trailingSlash: true`: every page has an explicit `/ar-EG/` or `/en/` prefix and ends with `/`. There is no middleware or proxy; every route is pre-rendered at build time with `generateStaticParams` and `dynamicParams = false`.

Production URLs add the GitHub Pages base path: for example `/ar-EG/about/` is served at `https://joe-nasr.github.io/farzo-website/ar-EG/about/`. The table below lists app-relative paths.

| Page | Arabic | English |
| --- | --- | --- |
| Home | `/ar-EG/` | `/en/` |
| Experiences | `/ar-EG/experiences/` | `/en/experiences/` |
| First Ride - Aswan | `/ar-EG/experiences/first-ride-aswan/` | `/en/experiences/first-ride-aswan/` |
| Nile Sunrise / Sunset Experience | `/ar-EG/experiences/nile-sunrise-sunset/` | `/en/experiences/nile-sunrise-sunset/` |
| Desert Explorer | `/ar-EG/experiences/desert-explorer/` | `/en/experiences/desert-explorer/` |
| Nubian Heritage Journey | `/ar-EG/experiences/nubian-heritage-journey/` | `/en/experiences/nubian-heritage-journey/` |
| Our Story | `/ar-EG/our-story/` | `/en/our-story/` |
| Safety & Welfare | `/ar-EG/safety-welfare/` | `/en/safety-welfare/` |
| About | `/ar-EG/about/` | `/en/about/` |
| Partners | `/ar-EG/partners/` | `/en/partners/` |
| Contact & registration | `/ar-EG/contact/` | `/en/contact/` |
| Privacy notice (draft, `noindex`) | `/ar-EG/privacy/` | `/en/privacy/` |
| Terms of use (draft, `noindex`) | `/ar-EG/terms/` | `/en/terms/` |

Other generated files: `/sitemap.xml`, `/robots.txt`, `/404.html`, plus the `/` redirect page (`out/index.html`). In production these are served under `/farzo-website/`.

- **Root redirect (`/`):** `src/app/(root)/page.tsx` is a static page with a `<meta http-equiv="refresh">` to `/farzo-website/ar-EG/` in production (`/ar-EG/` in development), a small client-side `window.location.replace` fallback, a canonical link to the Arabic home URL, and visible Arabic/English fallback links. It lives in a route group with its own root layout because `src/app/[locale]/layout.tsx` is a root layout.
- **404 handling:** the static export writes `out/404.html` from `src/app/global-not-found.tsx` (bilingual Arabic/English content, `noindex`, links to `/ar-EG/`, `/ar-EG/experiences/`, `/en/` and `/en/experiences/` with the base path applied). GitHub Pages serves it for unknown paths. `src/app/[locale]/not-found.tsx` remains for `notFound()` thrown inside a locale layout; the old catch-all route was removed because static export cannot render arbitrary paths.
- The visitor's browser language is **not** used to redirect (`localeDetection: false`). Visitors switch explicitly with the language toggle in the header/footer (and inside the mobile menu), which preserves the current route under the other locale prefix.

## Environment variables

All variables are optional for local development; the published values are built-in defaults in `src/lib/config.ts`. Copy `.env.example` to `.env.local` to override.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public production URL (including the `/farzo-website` base path) used for canonical URLs, `hreflang`, Open Graph/Twitter image URLs, `sitemap.xml`, `robots.txt` and JSON-LD. Set by the GitHub Actions workflow. | `https://joe-nasr.github.io/farzo-website` in production builds; `http://localhost:3000` in development |
| `NEXT_PUBLIC_BASE_PATH` | GitHub Pages project base path applied to production builds. Must match `basePath` in `next.config.ts`. Ignored in local development (`''`). | `/farzo-website` |
| `NEXT_PUBLIC_REGISTRATION_FORM_URL` | Official Google Form used by every “Register your interest” link (opens in a new tab with `rel="noopener noreferrer"`). | Official FARZO Google Form |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Instagram profile link. | `https://www.instagram.com/farzo.eg/` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public email address (`mailto:`). | `joenasr.business@gmail.com` |
| `NEXT_PUBLIC_CONTACT_PHONE` | Public phone number as displayed; the `tel:` link strips spaces and keeps digits/`+` (no country code is added). | `01143773222` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional. When set (digits only, international format), a WhatsApp row is rendered in the contact channel lists and included in JSON-LD `sameAs`. **Left blank = no WhatsApp link anywhere.** | unset |
| `INQUIRY_ENDPOINT` | Reserved for an owner-approved inquiry endpoint. Not used by any feature yet; leave blank. | unset |

**Site URL resolution order** (`src/lib/seo.ts`): `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `VERCEL_URL` → `https://joe-nasr.github.io/farzo-website` in production builds → `http://localhost:3000` in development. The GitHub Actions workflow sets `NEXT_PUBLIC_SITE_URL=https://joe-nasr.github.io/farzo-website` and `NEXT_PUBLIC_BASE_PATH=/farzo-website`.

## Editing content

All copy lives in two typed dictionaries. No UI strings are hard-coded in components.

| File | Role |
| --- | --- |
| `src/content/en.ts` | English copy (source wording). |
| `src/content/ar-EG.ts` | Egyptian Arabic copy. |
| `src/content/types.ts` | `Dictionary` type — both dictionaries must satisfy it exactly (missing/extra keys fail `npm run typecheck`). |
| `src/content/index.ts` | `getDictionary(locale)` server-only accessor. |
| `src/lib/content-keys.ts` | Stable keys and lists: experience slugs, principle/audience/FAQ keys, legal section keys, etc. |

Key places to edit:

- **Page metadata** (browser tab title, meta description, Open Graph text): `meta.pages.*` and `meta.experiences.*` in both dictionaries.
- **Experiences**: `experiences.items[<slug>]` holds `name`, `summary` and `status` (`'initial'` or `'core'`). The six detail blocks (`duration`, `price`, `inclusions`, `meetingPoint`, `requirements`, `availability`) live in `experiences.detail.blocks` and are shared by all four detail pages until per-experience details are confirmed.
- **“Initial range / availability to be confirmed” messaging**: `common.initialRangeStatus`, `common.availabilityToConfirm`, `common.detailsToConfirm`, `experiences.note`, `experiences.detail.initialStatusNote`, the home/experiences intros and the FAQ answer `faq.items.availability`, plus the meta descriptions in both dictionaries. All of these need updating when availability is confirmed.
- **Marking the core launch experience**: change `status: 'initial'` to `status: 'core'` for the chosen slug in **both** dictionaries. The card badge and detail-page status note switch to `common.coreLaunchExperience` / `experiences.detail.coreStatusNote`. No other code change is required.
- **Our Story**: English `brand.story` is the owner's exact wording. The Arabic `brand.story` is a proposed transcreation that is still awaiting approval — see `CONTENT_TODO.md`.
- **Legal drafts**: `src/app/[locale]/privacy/page.tsx` and `src/app/[locale]/terms/page.tsx` pass `noIndex: true` to `buildPageMetadata`, and `src/app/sitemap.ts` is built from `publicPagePaths` in `src/lib/links.ts`, which deliberately omits `/privacy` and `/terms` (they are still generated under both locale prefixes). To publish approved legal text: replace the draft sections in both dictionaries; update the `meta.pages.privacy|terms` titles/descriptions (they currently say “draft”); remove `noIndex: true` from both pages; add `routes.privacy` and `routes.terms` to `publicPagePaths` so they enter the sitemap; and remove the draft badge/notice from `src/components/LegalDraft.tsx` (or replace it with the final page layout).
- **Aswan photo placeholder**: `home.aswan.placeholderLabel`, `placeholderNote`, `artDirectionTitle`, `artDirection` in both dictionaries, rendered by `src/components/PhotoPlaceholder.tsx` on the home page. Replace the component's placeholder block with an approved photo (`next/image`) when one is supplied.

### Language toggle & navigation

- `src/i18n/routing.ts` — supported locales (`ar-EG`, `en`), default locale, `localePrefix: 'always'`, `localeDetection: false`, direction helper.
- `src/i18n/navigation.ts` — locale-aware `Link`, `router`, `usePathname`, `redirect`.
- `next.config.ts` — static export config: `output: 'export'`, `trailingSlash: true`, production `basePath`/`assetPrefix` `/farzo-website`, `images.unoptimized: true`, `next-intl` plugin. There is no `src/middleware.ts` or `src/proxy.ts`.
- `src/lib/base-path.ts` — `BASE_PATH` (matches `next.config.ts`; empty in development) and `withBasePath()` for asset/plain-anchor URLs.
- `src/lib/links.ts` — route table plus `localizedPath()` (locale-prefixed path with trailing slash, no base path), `sitePath()` (relative href including base path, for plain anchors), `pageUrl()` (absolute SEO URL including base path and trailing slash) and `assetUrl()` (absolute `/public` asset URL including base path).
- `src/components/LanguageToggle.tsx` — renders explicit Arabic (`/ar-EG/about/`) and English (`/en/about/`) links, including the production base path, preserving the current route. They are plain anchors on purpose: switching language is a full page load, which avoids client-router prefetching of missing paths on 404 pages.
- `src/components/ButtonLink.tsx` — internal links use the `next-intl` `Link` (which applies the locale prefix, trailing slash and Next.js base path); external links render a plain `<a>` and, when `newTab` is set (every external CTA and the form/contact links pass it), get `target="_blank" rel="noopener noreferrer"` plus a screen-reader note.
- `src/components/RootRedirect.tsx` — tiny client component that redirects `/` with `window.location.replace()` when JavaScript is available.

### RTL & LTR handling

- `<html lang="ar-EG" dir="rtl">` or `<html lang="en" dir="ltr">` is set in `src/app/[locale]/layout.tsx`.
- Layout uses Tailwind logical utilities (`ps-*`, `pe-*`, `ms-*`, `me-*`, `start-*`, `end-*`, `text-start`, `border-s`) so both directions work from one class list.
- `html[dir='rtl'] .flip-x-rtl` mirrors directional arrow icons.
- `.ltr-isolate` (`unicode-bidi: isolate`) and explicit `dir="ltr"` keep the Instagram handle, email, phone number and “Opens in a new tab” note correct inside Arabic text.
- Western digits are used in both languages; Arabic copy is not uppercased or letter-spaced.

## Brand assets

### Logo

- `assets/logo.png` — original supplied file (4000×4000 PNG, white background). **Leave untouched.**
- `public/brand/logo.png` — byte-identical copy served at `/brand/logo.png` in development and `/farzo-website/brand/logo.png` in production (SHA-256 verified). If the logo is ever re-exported, replace this copy and keep the original.
- Rendered by `src/components/Logo.tsx` with `next/image` at explicit display dimensions. Per brand rules it is only placed on white/off-white surfaces, with `object-contain`, no cropping, no filters, no colour changes and no drop shadows. `LOGO_PATH` is in `src/lib/config.ts`; `Logo.tsx` prefixes it with `withBasePath()` because `next/image` requires the base path to be added manually with export/unoptimized images.
- The logo also serves as the favicon/apple-touch icon (`src/app/[locale]/layout.tsx`, via absolute `assetUrl()`) and as the Organization logo in JSON-LD.
- If a transparent-background version is approved later, replace `public/brand/logo.png` and relax the “white surfaces only” rule where appropriate; alt text lives in `brand.logoAlt` in both dictionaries.

### Open Graph image

- `public/brand/og-image.png` — 1200×630 PNG used for `og:image` / `twitter:image` on every page (width/height/alt from `OG_IMAGE_WIDTH`, `OG_IMAGE_HEIGHT` in `src/lib/config.ts`, alt from `meta.ogImageAlt` in each dictionary). The absolute image URL includes `/farzo-website/brand/og-image.png` in production.
- Design: sand background, white card with the FARZO logo, English positioning line, orange swoosh, Arabic tagline, navy “Safety first. Horse welfare always.” pill and a lime “Aswan, Egypt” pill. No gradients, shadows or glass effects, matching the site's visual system.
- To replace it, export a new PNG at exactly 1200×630 to `public/brand/og-image.png`. If the dimensions change, update `OG_IMAGE_WIDTH` / `OG_IMAGE_HEIGHT` as well.
- The favicon remains the square logo, so the OG card is only the social-sharing preview.

## Design system

- Brand tokens are RGB CSS variables in `src/app/globals.css` (`--color-navy`, `--color-forest`, `--color-green`, `--color-orange`, `--color-sand`, `--color-white`, etc.) and are consumed by `tailwind.config.ts` as `navy`, `forest`, `green`, `orange`, `sand`, `white` and friends.
- Palette: white/sand surfaces, navy primary buttons/headings, forest for accents/icons, lime and orange as small accents only (no orange or lime small text on white). No gradients, heavy shadows or glassmorphism.
- Typography: `font-display` = Baloo 2 (English headings) / Baloo Bhaijaan 2 (Arabic headings); `font-sans` = Inter (English body) / IBM Plex Sans Arabic (Arabic body). Fonts are loaded once in `src/app/[locale]/layout.tsx` and `src/app/global-not-found.tsx` and exposed as CSS variables.
- `.eyebrow` = forest text with an orange dot; `.on-dark .eyebrow` switches to green on dark navy surfaces.
- Motion: `.reveal` / `.is-visible` (IntersectionObserver via `src/components/Reveal.tsx`), `.enter` (CSS-only hero entrance), `.horse-path` / `.swoosh-path` (SVG draw-in on the horse line-art and orange swoosh), and `src/components/Parallax.tsx` for a subtle scroll offset. `@media (prefers-reduced-motion: reduce)` disables entrance/reveal animations and shows everything statically; a `<noscript>` style block keeps content visible without JavaScript.
- Shared UI: `src/components/` (`Header`, `Footer`, `PageHero`, `Breadcrumbs`, `SectionHeading`, `RegisterCta`, `ContactChannels`, `ExperienceCard`, `PrinciplesGrid`, `AudienceGrid`, `FaqList`, `BrandBlocks`, `LegalDraft`, `PhotoPlaceholder`, `RootRedirect`, `home/HomeHero`, etc.). Core illustrations are local SVG components (`HorseLineArt`, `Swoosh`, `LeafMotif`, `ExperienceMotif`) — no third-party images are loaded.

## First-visit onboarding overlay

- Implemented in `src/components/OnboardingOverlay.tsx` (client component) with helpers in `src/lib/onboarding.ts`.
- On a visitor's first visit it opens automatically after a short delay (~650 ms) and walks through three steps: **Who we are**, **Safety and horse welfare first**, and **How to start** (which links to the official Google Form in a new tab plus Instagram, email and phone).
- Gated by `localStorage['farzo:onboarding-seen:v1'] = '1'` (`ONBOARDING_STORAGE_KEY`). The key is written when the visitor finishes step 3, clicks **Skip**, closes the dialog, or dismisses it with `Escape`/backdrop. No cookies or server storage are used, so it works on the static export.
- Controls: **Skip**, **Back**, **Next**, close button, `Escape`, backdrop click. Focus is trapped inside the dialog (`src/hooks/useFocusTrap.ts`), background scroll is locked (`src/hooks/useScrollLock.ts`), and focus returns to whatever opened it.
- Visitors can reopen it any time from the footer **“How FARZO works”** button (`OnboardingTrigger.tsx` dispatches the `farzo:open-onboarding` window event).
- To show it again to everyone after a copy change, bump the version suffix in `ONBOARDING_STORAGE_KEY` (e.g. `v2`). Copy lives under `onboarding.*` in both dictionaries.
- If localStorage is unavailable the overlay still works for the current page view and simply cannot remember dismissal.

## SEO

- **Metadata** (`src/lib/metadata.ts` → `buildPageMetadata`): per-page localized title/description, canonical URL, `hreflang` alternates for `ar-EG`, `en` and `x-default` (always the Arabic URL), Open Graph (`og:type`, `site_name`, `locale`, `alternateLocale`, 1200×630 image) and Twitter `summary_large_image` card. All absolute URLs are built with `pageUrl()` / `assetUrl()` from `src/lib/links.ts`, so they include the production base path and trailing slash (for example `https://joe-nasr.github.io/farzo-website/ar-EG/` and `https://joe-nasr.github.io/farzo-website/en/`).
- **Structured data**: Organization JSON-LD injected in `src/app/[locale]/layout.tsx` from `buildOrganizationJsonLd` — only confirmed fields: name, url, logo, description, email, telephone, postal address (locality `Aswan`, country `EG`), `sameAs` (Instagram; WhatsApp only if configured) and a bilingual customer-service `ContactPoint`. URLs include the production base path. No ratings, reviews, prices, opening hours or street address.
- **`/sitemap.xml`** (`src/app/sitemap.ts`, `force-static`): every public page × both locales with `alternates.languages` (including `x-default`), weekly change frequency for home, monthly elsewhere, priority 1 for home and 0.7 for other pages. All URLs include the production base path and trailing slash. Draft legal pages (`/ar-EG/privacy/`, `/ar-EG/terms/`, `/en/privacy/`, `/en/terms/`) are **excluded** until approved.
- **`/robots.txt`** (`src/app/robots.ts`, `force-static`): allows all user agents and points to the sitemap using an absolute URL with the production base path.
- **Draft legal pages** (`src/app/[locale]/privacy/page.tsx`, `terms/page.tsx`): rendered with a draft notice and `robots: { index: false, follow: false, nocache: true }` (no `hreflang` alternates); `dynamicParams = false` and `generateStaticParams` for both locales.
- **404 pages**: `src/app/global-not-found.tsx` is exported as `out/404.html` and served by GitHub Pages for unmatched paths (bilingual, `noindex`); `src/app/[locale]/not-found.tsx` handles `notFound()` inside the locale layouts. Both use base-path-aware links. `experimental.globalNotFound` in `next.config.ts` enables the global fallback because the root layouts live under `[locale]` and `(root)`.
- **`NEXT_PUBLIC_SITE_URL`** is set by the GitHub Actions workflow to `https://joe-nasr.github.io/farzo-website`; if unset, production builds fall back to that same URL, while local development falls back to `http://localhost:3000`.

## Accessibility & UX notes

- Skip-to-content link, single `<h1>` per page, landmark regions (`header`, `nav`, `main`, `footer`), visible focus rings, `aria-current="page"` on active nav links.
- Header: desktop navigation and CTAs appear at `xl` (≥1280 px); below that a hamburger opens a modal menu dialog (`role="dialog"`, focus trap, scroll lock, `Escape`, closes on navigation and on language switch).
- Onboarding overlay and mobile menu share the focus-trap and scroll-lock hooks; both respect `prefers-reduced-motion` through the global stylesheet.
- FAQ lists use native `<details>/<summary>` accordions.
- Inline external links open in a new tab with `rel="noopener noreferrer"` and a screen-reader-only note (`common.opensInNewTab`).
- The `/` redirect page works without JavaScript (meta refresh + visible Arabic/English fallback links).
- Verified with headless Chrome at 320–1440 px in an earlier build: no horizontal overflow, no header overlap at 1280 px, RTL/LTR layouts intact. Automated checks covered onboarding, language toggle, mobile menu, link integrity, motion/reduced-motion, header widths and all internal links resolving.

## Deployment (GitHub Pages)

The site is a fully static export in `out/`, deployed to GitHub Pages by `.github/workflows/deploy.yml`.

1. In GitHub, open the repository **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
2. Push to `main` (or run the workflow manually from the **Actions** tab). The workflow:
   - installs dependencies with Node 22 and `npm ci`;
   - configures Pages with `actions/configure-pages@v5`;
   - builds with `NEXT_PUBLIC_SITE_URL=https://joe-nasr.github.io/farzo-website` and `NEXT_PUBLIC_BASE_PATH=/farzo-website`;
   - runs `touch out/.nojekyll` (also kept as an empty `public/.nojekyll`);
   - uploads `./out` with `actions/upload-pages-artifact@v3` and deploys with `actions/deploy-pages@v4`.
3. Check the **Actions** tab for the build/deploy result, then open <https://joe-nasr.github.io/farzo-website/>. `/` redirects to `/ar-EG/`.
4. After going live, verify `/farzo-website/robots.txt`, `/farzo-website/sitemap.xml`, a page's canonical/hreflang tags (for example `/farzo-website/ar-EG/`), `/farzo-website/brand/og-image.png`, and that unknown paths return GitHub Pages' 404 using `out/404.html` with `noindex`.

Local verification before pushing:

```bash
npm run lint
npm run typecheck
NEXT_PUBLIC_SITE_URL=https://joe-nasr.github.io/farzo-website NEXT_PUBLIC_BASE_PATH=/farzo-website npm run build
```

Check that `out/index.html`, `out/ar-EG/index.html`, `out/en/index.html`, `out/experiences/index.html`, `out/ar-EG/experiences/index.html`, `out/sitemap.xml`, `out/robots.txt`, `out/404.html` and `out/.nojekyll` exist, and that built HTML contains `https://joe-nasr.github.io/farzo-website/...` URLs and `/farzo-website/brand/logo.png`.

### Vercel (optional, not required)

The GitHub Pages workflow above is the current deployment path; Vercel is not required and the site does not depend on it. If Vercel is ever used instead, import the repository as a Next.js project and set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_BASE_PATH` appropriately. Note that the current production build applies `/farzo-website` as a base path; if deploying at a domain root instead, update `basePath`/`assetPrefix` in `next.config.ts` and `NEXT_PUBLIC_BASE_PATH`/`base-path.ts` accordingly. Any static host can serve the contents of `out/` mounted at `/farzo-website/`.

## Project structure

```
assets/logo.png                 Original supplied logo (untouched)
public/.nojekyll                Prevents GitHub Pages from processing files with Jekyll
public/brand/logo.png           Identical public copy at /brand/logo.png (prod: /farzo-website/brand/logo.png)
public/brand/og-image.png       1200×630 social preview image
.github/workflows/deploy.yml    Build static export and deploy to GitHub Pages
src/app/
  (root)/layout.tsx, page.tsx   Static `/` redirect to /ar-EG/ (meta refresh + client redirect + fallback links)
  globals.css                   Tokens, base styles, motion & reduced-motion rules
  global-not-found.tsx          Bilingual fallback 404 exported as out/404.html
  robots.ts, sitemap.ts         Static SEO routes
  [locale]/
    layout.tsx                  Root html/body, fonts, header/footer, onboarding, JSON-LD
    page.tsx                    Home
    experiences/                List + [slug] detail pages
    our-story/, safety-welfare/, about/, partners/, contact/
    privacy/, terms/            Draft legal pages (noindex, excluded from sitemap)
    not-found.tsx               Localized 404 for notFound() calls
src/components/                 UI components (header, footer, cards, overlays, SVGs, RootRedirect…)
src/content/                    Typed dictionaries: en.ts, ar-EG.ts, types.ts, index.ts
src/hooks/                      useFocusTrap, useScrollLock
src/i18n/                       routing, navigation, request config
src/lib/                        base-path, config, links, metadata, seo, onboarding, content keys
CONTENT_TODO.md                 Everything the owner still needs to confirm or supply
```

## Documentation & references

- [`CONTENT_TODO.md`](./CONTENT_TODO.md) — open content, legal, brand and operational items, including the questions still awaiting owner answers.
- [`.env.example`](./.env.example) — environment variable template with comments.
- [`AGENTS.md`](./AGENTS.md) — notes for AI coding agents working in this repo (Next.js 16 conventions).
- Next.js docs for this version: `node_modules/next/dist/docs/` (including `app/guides/static-exports.md`).
