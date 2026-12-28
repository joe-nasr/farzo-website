# FARZO — Website

Bilingual (Egyptian Arabic / English) marketing and registration-of-interest website for **FARZO**, an equestrian experiences business based in Aswan, Egypt.

- **Arabic (`ar-EG`, RTL)** is the default locale and lives at `/`.
- **English (`en`, LTR)** lives under `/en`.
- Registration of interest is handled by the official FARZO Google Form, which opens in a new tab. The site never claims to take bookings or payments.

> **Before launch:** read [`CONTENT_TODO.md`](./CONTENT_TODO.md). All four experiences are currently marked as part of the initial range with availability to be confirmed, and the legal pages are clearly labelled drafts.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) + React 19 + TypeScript |
| Styling | Tailwind CSS 3.4 with brand tokens as CSS variables |
| i18n & routing | `next-intl` (routes, locale metadata, language switcher) |
| Fonts | `next/font/google` — Baloo 2 + Inter (English), Baloo Bhaijaan 2 + IBM Plex Sans Arabic (Arabic) |
| Linting | ESLint 9 (flat config) with `eslint-config-next` |
| Hosting target | Any Node.js host; Vercel-ready (zero-config) |

## Requirements

- Node.js 20.9 or newer (built and tested on Node 26)
- npm (bundled with Node)

## Getting started

```bash
npm install
cp .env.example .env.local   # optional for local development; defaults are built in
npm run dev
```

Open <http://localhost:3000> for Arabic and <http://localhost:3000/en> for English.

### Windows PowerShell note

If PowerShell blocks `npm` with a script execution policy error (`npm.ps1 cannot be loaded`), use the `.cmd` shims:

```powershell
npm.cmd install
npm.cmd run dev
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server on port 3000 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build (`npm run build` first) |
| `npm run lint` | Run ESLint across the project |
| `npm run typecheck` | Run `tsc --noEmit` |

## Routes

Arabic routes are unprefixed (`localePrefix: 'as-needed'`); the same paths are prefixed with `/en` in English. `/ar-EG/...` always redirects (307) to the unprefixed path.

| Page | Arabic | English |
| --- | --- | --- |
| Home | `/` | `/en` |
| Experiences | `/experiences` | `/en/experiences` |
| First Ride - Aswan | `/experiences/first-ride-aswan` | `/en/experiences/first-ride-aswan` |
| Nile Sunrise / Sunset Experience | `/experiences/nile-sunrise-sunset` | `/en/experiences/nile-sunrise-sunset` |
| Desert Explorer | `/experiences/desert-explorer` | `/en/experiences/desert-explorer` |
| Nubian Heritage Journey | `/experiences/nubian-heritage-journey` | `/en/experiences/nubian-heritage-journey` |
| Our Story | `/our-story` | `/en/our-story` |
| Safety & Welfare | `/safety-welfare` | `/en/safety-welfare` |
| About | `/about` | `/en/about` |
| Partners | `/partners` | `/en/partners` |
| Contact & registration | `/contact` | `/en/contact` |
| Privacy notice (draft, `noindex`) | `/privacy` | `/en/privacy` |
| Terms of use (draft, `noindex`) | `/terms` | `/en/terms` |

Other generated routes: `/sitemap.xml`, `/robots.txt`. Unknown paths render a bilingual 404 with status `404`, `noindex`, and the normal localized header/footer (Arabic layout under `/`, English layout under `/en`; any unknown path without a locale prefix falls back to the Arabic layout). A standalone bilingual fallback (`src/app/global-not-found.tsx`) also exists for URLs that never reach a locale route at all.

The visitor's browser language is **not** used to redirect (`localeDetection: false`): `/` is always Arabic and `/en` is always English. Visitors switch explicitly with the language toggle in the header/footer (and inside the mobile menu), which preserves the current route.

## Environment variables

All variables are optional for local development; the published values are built-in defaults in `src/lib/config.ts`. Copy `.env.example` to `.env.local` to override.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public production origin used for canonical URLs, `hreflang`, Open Graph/Twitter image URLs, `sitemap.xml` and JSON-LD. **Set this to the real domain before launch.** | Vercel production URL → Vercel deployment URL → `http://localhost:3000` |
| `NEXT_PUBLIC_REGISTRATION_FORM_URL` | Official Google Form used by every “Register your interest” link (opens in a new tab with `rel="noopener noreferrer"`). | Official FARZO Google Form |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Instagram profile link. | `https://www.instagram.com/farzo.eg/` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public email address (`mailto:`). | `joenasr.business@gmail.com` |
| `NEXT_PUBLIC_CONTACT_PHONE` | Public phone number as displayed; the `tel:` link strips spaces and keeps digits/`+` (no country code is added). | `01143773222` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional. When set (digits only, international format), a WhatsApp row is rendered in the contact channel lists and included in JSON-LD `sameAs`. **Left blank = no WhatsApp link anywhere.** | unset |
| `INQUIRY_ENDPOINT` | Reserved for an owner-approved inquiry endpoint. Not used by any feature yet; leave blank. | unset |

**Site URL resolution order** (`src/lib/seo.ts`): `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `VERCEL_URL` → `http://localhost:3000`. No domain has been invented; set `NEXT_PUBLIC_SITE_URL` when the domain is confirmed.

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
- **Legal drafts**: `src/app/[locale]/privacy/page.tsx` and `src/app/[locale]/terms/page.tsx` pass `noIndex: true` to `buildPageMetadata`, and `src/app/sitemap.ts` is built from `publicPagePaths` in `src/lib/links.ts`, which deliberately omits `/privacy` and `/terms`. To publish approved legal text: replace the draft sections in both dictionaries; update the `meta.pages.privacy|terms` titles/descriptions (they currently say “draft”); remove `noIndex: true` from both pages; add `routes.privacy` and `routes.terms` to `publicPagePaths` so they enter the sitemap; and remove the draft badge/notice from `src/components/LegalDraft.tsx` (or replace it with the final page layout).
- **Aswan photo placeholder**: `home.aswan.placeholderLabel`, `placeholderNote`, `artDirectionTitle`, `artDirection` in both dictionaries, rendered by `src/components/PhotoPlaceholder.tsx` on the home page. Replace the component's placeholder block with an approved photo (`next/image`) when one is supplied.

### Language toggle & navigation

- `src/i18n/routing.ts` — supported locales (`ar-EG`, `en`), default locale, `localePrefix: 'as-needed'`, `localeDetection: false`, direction helper.
- `src/i18n/navigation.ts` — locale-aware `Link`, `router`, `usePathname`, `redirect`.
- `src/proxy.ts` — `next-intl` middleware matcher. Only `api`, `trpc`, `_next`, `_vercel`, real static assets (`brand/`, `favicon.ico`, `robots.txt`, `sitemap.xml`) bypass it; every other path, including unknown paths with dots such as `/foo.bar`, is handled by the locale middleware so it renders the localized 404 page.
- `src/components/LanguageToggle.tsx` — renders explicit Arabic links (unprefixed, e.g. `/about`) and English links (`/en/about`), so Arabic never appears with an `/ar-EG` prefix in page markup. They are plain anchors on purpose: switching language is a full page load, which avoids client-router prefetching of missing paths on 404 pages.
- `src/components/ButtonLink.tsx` — internal links use the `next-intl` `Link`; external links render a plain `<a>` and, when `newTab` is set (every external CTA and the form/contact links pass it), get `target="_blank" rel="noopener noreferrer"` plus a screen-reader note.

### RTL & LTR handling

- `<html lang="ar-EG" dir="rtl">` or `<html lang="en" dir="ltr">` is set in `src/app/[locale]/layout.tsx`.
- Layout uses Tailwind logical utilities (`ps-*`, `pe-*`, `ms-*`, `me-*`, `start-*`, `end-*`, `text-start`, `border-s`) so both directions work from one class list.
- `html[dir='rtl'] .flip-x-rtl` mirrors directional arrow icons.
- `.ltr-isolate` (`unicode-bidi: isolate`) and explicit `dir="ltr"` keep the Instagram handle, email, phone number and “Opens in a new tab” note correct inside Arabic text.
- Western digits are used in both languages; Arabic copy is not uppercased or letter-spaced.

## Brand assets

### Logo

- `assets/logo.png` — original supplied file (4000×4000 PNG, white background). **Leave untouched.**
- `public/brand/logo.png` — byte-identical copy served at `/brand/logo.png` (SHA-256 verified). If the logo is ever re-exported, replace this copy and keep the original.
- Rendered by `src/components/Logo.tsx` with `next/image` at explicit display dimensions. Per brand rules it is only placed on white/off-white surfaces, with `object-contain`, no cropping, no filters, no colour changes and no drop shadows. `LOGO_PATH` is in `src/lib/config.ts`.
- The logo also serves as the favicon/apple-touch icon (`src/app/[locale]/layout.tsx`) and as the Organization logo in JSON-LD.
- If a transparent-background version is approved later, replace `public/brand/logo.png` and relax the “white surfaces only” rule where appropriate; alt text lives in `brand.logoAlt` in both dictionaries.

### Open Graph image

- `public/brand/og-image.png` — 1200×630 PNG used for `og:image` / `twitter:image` on every page (width/height/alt from `OG_IMAGE_WIDTH`, `OG_IMAGE_HEIGHT` in `src/lib/config.ts`, alt from `meta.ogImageAlt` in each dictionary).
- Design: sand background, white card with the FARZO logo, English positioning line, orange swoosh, Arabic tagline, navy “Safety first. Horse welfare always.” pill and a lime “Aswan, Egypt” pill. No gradients, shadows or glass effects, matching the site's visual system.
- To replace it, export a new PNG at exactly 1200×630 to `public/brand/og-image.png`. If the dimensions change, update `OG_IMAGE_WIDTH` / `OG_IMAGE_HEIGHT` as well.
- The favicon remains the square logo, so the OG card is only the social-sharing preview.

## Design system

- Brand tokens are RGB CSS variables in `src/app/globals.css` (`--color-navy`, `--color-forest`, `--color-green`, `--color-orange`, `--color-sand`, `--color-white`, etc.) and are consumed by `tailwind.config.ts` as `navy`, `forest`, `green`, `orange`, `sand`, `white` and friends.
- Palette: white/sand surfaces, navy primary buttons/headings, forest for accents/icons, lime and orange as small accents only (no orange or lime small text on white). No gradients, heavy shadows or glassmorphism.
- Typography: `font-display` = Baloo 2 (English headings) / Baloo Bhaijaan 2 (Arabic headings); `font-sans` = Inter (English body) / IBM Plex Sans Arabic (Arabic body). Fonts are loaded once in `src/app/[locale]/layout.tsx` and `src/app/global-not-found.tsx` and exposed as CSS variables.
- `.eyebrow` = forest text with an orange dot; `.on-dark .eyebrow` switches to green on dark navy surfaces.
- Motion: `.reveal` / `.is-visible` (IntersectionObserver via `src/components/Reveal.tsx`), `.enter` (CSS-only hero entrance), `.horse-path` / `.swoosh-path` (SVG draw-in on the horse line-art and orange swoosh), and `src/components/Parallax.tsx` for a subtle scroll offset. `@media (prefers-reduced-motion: reduce)` disables entrance/reveal animations and shows everything statically; a `<noscript>` style block keeps content visible without JavaScript.
- Shared UI: `src/components/` (`Header`, `Footer`, `PageHero`, `Breadcrumbs`, `SectionHeading`, `RegisterCta`, `ContactChannels`, `ExperienceCard`, `PrinciplesGrid`, `AudienceGrid`, `FaqList`, `BrandBlocks`, `LegalDraft`, `PhotoPlaceholder`, `home/HomeHero`, etc.). Core illustrations are local SVG components (`HorseLineArt`, `Swoosh`, `LeafMotif`, `ExperienceMotif`) — no third-party images are loaded.

## First-visit onboarding overlay

- Implemented in `src/components/OnboardingOverlay.tsx` (client component) with helpers in `src/lib/onboarding.ts`.
- On a visitor's first visit it opens automatically after a short delay (~650 ms) and walks through three steps: **Who we are**, **Safety and horse welfare first**, and **How to start** (which links to the official Google Form in a new tab plus Instagram, email and phone).
- Gated by `localStorage['farzo:onboarding-seen:v1'] = '1'` (`ONBOARDING_STORAGE_KEY`). The key is written when the visitor finishes step 3, clicks **Skip**, closes the dialog, or dismisses it with `Escape`/backdrop.
- Controls: **Skip**, **Back**, **Next**, close button, `Escape`, backdrop click. Focus is trapped inside the dialog (`src/hooks/useFocusTrap.ts`), background scroll is locked (`src/hooks/useScrollLock.ts`), and focus returns to whatever opened it.
- Visitors can reopen it any time from the footer **“How FARZO works”** button (`OnboardingTrigger.tsx` dispatches the `farzo:open-onboarding` window event).
- To show it again to everyone after a copy change, bump the version suffix in `ONBOARDING_STORAGE_KEY` (e.g. `v2`). Copy lives under `onboarding.*` in both dictionaries.
- If localStorage is unavailable the overlay still works for the current page view and simply cannot remember dismissal.

## SEO

- **Metadata** (`src/lib/metadata.ts` → `buildPageMetadata`): per-page localized title/description, canonical URL, `hreflang` alternates for `ar-EG`, `en` and `x-default` (always the Arabic URL), Open Graph (`og:type`, `site_name`, `locale`, `alternateLocale`, 1200×630 image) and Twitter `summary_large_image` card.
- **Structured data**: Organization JSON-LD injected in `src/app/[locale]/layout.tsx` from `buildOrganizationJsonLd` — only confirmed fields: name, url, logo, description, email, telephone, postal address (locality `Aswan`, country `EG`), `sameAs` (Instagram; WhatsApp only if configured) and a bilingual customer-service `ContactPoint`. No ratings, reviews, prices, opening hours or street address.
- **`/sitemap.xml`** (`src/app/sitemap.ts`): every public page × both locales with `alternates.languages` (including `x-default`), weekly change frequency for home, monthly elsewhere, priority 1 for home and 0.7 for other pages. Draft legal pages (`/privacy`, `/terms`) are **excluded** until approved.
- **`/robots.txt`** (`src/app/robots.ts`): allows all user agents and points to the sitemap.
- **Draft legal pages** (`src/app/[locale]/privacy/page.tsx`, `terms/page.tsx`): rendered with a draft notice and `robots: { index: false, follow: false, nocache: true }`; `dynamicParams = false` and `generateStaticParams` for both locales.
- **404 pages**: localized `src/app/[locale]/not-found.tsx` (bilingual content inside the normal header/footer layout, used for unknown paths and unknown experience slugs) plus `src/app/global-not-found.tsx` as a final standalone fallback for URLs that never reach a locale route. Both are `noindex`. `experimental.globalNotFound` in `next.config.ts` enables the global fallback because the root layout lives under `[locale]`.
- **Set `NEXT_PUBLIC_SITE_URL` in production** so canonical, `hreflang`, Open Graph, sitemap and JSON-LD URLs point at the real domain.

## Accessibility & UX notes

- Skip-to-content link, single `<h1>` per page, landmark regions (`header`, `nav`, `main`, `footer`), visible focus rings, `aria-current="page"` on active nav links.
- Header: desktop navigation and CTAs appear at `xl` (≥1280 px); below that a hamburger opens a modal menu dialog (`role="dialog"`, focus trap, scroll lock, `Escape`, closes on navigation and on language switch).
- Onboarding overlay and mobile menu share the focus-trap and scroll-lock hooks; both respect `prefers-reduced-motion` through the global stylesheet.
- FAQ lists use native `<details>/<summary>` accordions.
- Inline external links open in a new tab with `rel="noopener noreferrer"` and a screen-reader-only note (`common.opensInNewTab`).
- Verified with headless Chrome at 320–1440 px: no horizontal overflow, no header overlap at 1280 px, RTL/LTR layouts intact. Automated checks covered onboarding, language toggle, mobile menu, link integrity, motion/reduced-motion, header widths and all internal links resolving.

## Deployment (Vercel)

1. Push the repository to your Git provider and import it into Vercel (framework preset: Next.js; no custom build settings needed).
2. Add environment variables in **Project → Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` = the production origin (e.g. `https://your-domain.example`) — required for correct canonical/OG/sitemap URLs.
   - Optionally override the form/contact variables from `.env.example`; add `NEXT_PUBLIC_WHATSAPP_NUMBER` only when an approved number exists.
3. Deploy. The build produces static/SSG output for all localized routes, `sitemap.xml` and `robots.txt`.
4. After going live, verify `/robots.txt`, `/sitemap.xml`, a page's canonical/hreflang tags, `/brand/og-image.png`, and that unknown paths return 404 with `noindex`.

Any Node.js host can run the site with `npm run build && npm run start` behind a reverse proxy instead of Vercel.

## Project structure

```
assets/logo.png                 Original supplied logo (untouched)
public/brand/logo.png           Identical public copy at /brand/logo.png
public/brand/og-image.png       1200×630 social preview image
src/app/
  globals.css                   Tokens, base styles, motion & reduced-motion rules
  global-not-found.tsx          Bilingual fallback 404 for non-locale URLs
  robots.ts, sitemap.ts         SEO routes
  [locale]/
    layout.tsx                  Root html/body, fonts, header/footer, onboarding, JSON-LD
    page.tsx                    Home
    experiences/                List + [slug] detail pages
    our-story/, safety-welfare/, about/, partners/, contact/
    privacy/, terms/            Draft legal pages (noindex, excluded from sitemap)
    not-found.tsx, [...rest]/   Bilingual 404 handling
src/components/                 UI components (header, footer, cards, overlays, SVGs…)
src/content/                    Typed dictionaries: en.ts, ar-EG.ts, types.ts, index.ts
src/hooks/                      useFocusTrap, useScrollLock
src/i18n/                       routing, navigation, request config
src/lib/                        config, links, metadata, seo, onboarding, content keys
src/proxy.ts                    next-intl middleware
CONTENT_TODO.md                 Everything the owner still needs to confirm or supply
```

## Documentation & references

- [`CONTENT_TODO.md`](./CONTENT_TODO.md) — open content, legal, brand and operational items, including the questions still awaiting owner answers.
- [`.env.example`](./.env.example) — environment variable template with comments.
- [`AGENTS.md`](./AGENTS.md) — notes for AI coding agents working in this repo (Next.js 16 conventions).
- Next.js docs for this version: `node_modules/next/dist/docs/`.
