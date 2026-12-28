# FARZO Website — Content & Launch TODO

This file lists everything that is **not yet confirmed or supplied** and therefore appears on the site as an honest placeholder, a “to be confirmed” label, a draft, or is deliberately omitted. Nothing here has been invented: every item needs an owner decision or source material before launch.

**How to use this file:** each section says what is missing, where it appears in the code, and what to change once the owner confirms it. Copy lives in `src/content/en.ts` and `src/content/ar-EG.ts` (both typed by `src/content/types.ts`); design tokens, contact details and paths live in `src/lib/config.ts` and `src/app/globals.css`.

**Status legend:** `[ ]` open · `[~]` partially prepared (placeholder in place) · `[x]` done when checked by the owner.

---

## 1. Launch-critical owner decisions

### 1.1 Core launch experience
- [ ] **Which experience is the core launch experience?** The source material says FARZO's launch approach is to concentrate on **one tightly controlled core experience** before expanding, but does not name it. All four experiences currently have `status: 'initial'` and display “Part of the initial range — availability to be confirmed”.
  - Where: `experiences.items.<slug>.status` in **both** `src/content/en.ts` and `src/content/ar-EG.ts` (lines ~371–392 in both).
  - Action: change `'initial'` → `'core'` for the chosen slug in both files. Badges and the detail status note switch automatically to `common.coreLaunchExperience` (“Core launch experience”) and `experiences.detail.coreStatusNote`.
  - Also review: `experiences.intro`, `experiences.note`, `experiences.detail.initialStatusNote`, `home.experiences.intro`, `meta.pages.experiences.description`, `meta.experiences.*.description` and the FAQ answer `faq.items.availability` — they all currently state that availability and details are to be confirmed.
- [ ] **Which of the four experiences are actually available now, and which are future plans?** All four are presented as part of the initial range with the same status. Remove, re-label or hide any that are not planned for launch.
- [ ] **Confirm the English and Arabic product names.** English names are taken from the supplied material: `First Ride - Aswan`, `Nile Sunrise / Sunset Experience`, `Desert Explorer`, `Nubian Heritage Journey`. The Arabic names are proposed translations and need owner approval:
  - `أول ركوبة – أسوان`
  - `تجربة النيل وقت الشروق / الغروب`
  - `مستكشف الصحراء`
  - `رحلة التراث النوبي`
  - Where: `experiences.items.<slug>.name` (+ `summary`) in both dictionaries.

### 1.2 Per-experience details (currently marked “Details to be confirmed”)
For **each** published experience, the following fields are empty pending confirmation. They are rendered as six labelled rows on every detail page from the shared `experiences.detail.blocks` object (one text per field shared across all four experiences today):

- [ ] `duration` — Duration
- [ ] `price` — Price and currency
- [ ] `inclusions` — What is included (and excluded)
- [ ] `meetingPoint` — Meeting point
- [ ] `requirements` — Requirements (age, weight, experience level, what to wear/bring, languages spoken)
- [ ] `availability` — Availability (days, times, season, how far ahead to book, group sizes)

Where: `experiences.detail.blocks` in both dictionaries, plus the FAQ answer `faq.items.details` and `experiences.detail.detailsIntro`.
Action: once details differ per experience, extend `experiences.items.<slug>` (and `types.ts`) with its own details block instead of the shared one. No prices, durations or inclusions have been invented.

### 1.3 Production domain & site URL
- [ ] **Custom production domain name** (optional; e.g. `farzo.eg` or another). No custom domain has been guessed; the current deployment target is GitHub Pages at `https://joe-nasr.github.io/farzo-website`.
- [ ] The GitHub Actions workflow `.github/workflows/deploy.yml` sets `NEXT_PUBLIC_SITE_URL=https://joe-nasr.github.io/farzo-website` and `NEXT_PUBLIC_BASE_PATH=/farzo-website` for production builds. If a custom domain is later confirmed, update those values (and `basePath`/`assetPrefix` in `next.config.ts` if the site is no longer served under `/farzo-website`) so canonical, `hreflang`, Open Graph image URLs, `sitemap.xml`, `robots.txt` and JSON-LD point at the real domain. Without the env vars, production builds fall back to `https://joe-nasr.github.io/farzo-website`; local development uses `http://localhost:3000`.

---

## 2. Content awaiting owner supply or approval

### 2.1 Our Story & brand wording
- [~] **Our Story — Arabic transcreation approval.** English `brand.story` is the owner's exact wording. The Arabic `brand.story` and related Arabic headings are a proposed Egyptian-Arabic transcreation pending approval.
- [ ] **Review all Arabic copy** (marketing tone, terminology for “equestrian experiences”, “registration of interest”, experience names, CTA verbs). Nothing in `ar-EG.ts` is confirmed by the owner yet.
- [ ] **Confirm brand boilerplate fields** in both dictionaries: `brand.positioningLine`, `brand.description`, `brand.safetyLine`, `brand.beginnerLine`, `brand.aswanLine`, `brand.partnersLine`, `brand.clarification`, `brand.mission`, `brand.vision`, `brand.purpose`, `brand.whatWeSell`, `brand.whatWeDoNotSell`, `brand.storyTitle`.
- [ ] **Confirm the five principles wording** (`principles.items.*`), the six audience segments (`audiences.items.*`), the eight FAQ answers (`faq.items.*`) and the eight positioning points (`pages.about.positioning.items.*`).

### 2.2 Contacts & registration
- [~] **Google Form** — the official form URL is wired into every “Register your interest” CTA (new tab, `rel="noopener noreferrer"`). It can be overridden with `NEXT_PUBLIC_REGISTRATION_FORM_URL`. Confirm the form remains the official registration route and doesn't promise a booking or payment.
- [~] **Phone** — `01143773222` is published as supplied, without a country code added (`tel:01143773222`). Confirm this is correct for international visitors and whether `+20 114 377 3222` should be shown instead (change `NEXT_PUBLIC_CONTACT_PHONE`; the `tel:` link keeps digits/`+`).
- [~] **Email** — `joenasr.business@gmail.com` published as supplied. Confirm whether a branded address (e.g. on the domain) should replace it.
- [~] **Instagram** — `https://www.instagram.com/farzo.eg/` published as supplied.
- [ ] **WhatsApp** — deliberately omitted. Supply an approved WhatsApp number (international format, digits only) in `NEXT_PUBLIC_WHATSAPP_NUMBER` to render a WhatsApp channel in contact lists and JSON-LD. Do not add it without approval.
- [ ] **Street address, meeting point, opening hours** — omitted (`pages.contact.location.pending` states they are to be confirmed). Supply real details before publishing.

### 2.3 Photos & art direction
- [~] **Authentic FARZO photograph(s)** — the home page “Aswan identity” block shows a labelled `PhotoPlaceholder` (“Authentic FARZO photograph to be supplied.”) with the art direction: *“Golden-hour wide view of the Nile at Aswan, with a horse and rider small in the frame. Natural light, a real FARZO setting and no visible third-party logos.”*
  - Where: `src/components/PhotoPlaceholder.tsx` used by `src/app/[locale]/page.tsx`; copy in `home.aswan.placeholderLabel`, `placeholderNote`, `artDirectionTitle`, `artDirection` in both dictionaries.
  - Action: replace the placeholder with an approved, licensed photo (`next/image`, explicit dimensions, descriptive alt text) and remove the placeholder/art-direction copy.
- [ ] Additional photography for experiences, horses and the team (none are shown today; experience pages use decorative SVG motifs, which are not photos of real places/animals).

### 2.4 Partners, horses, facilities, team
- [ ] **Named partners** — intentionally none are named (`pages.partners.b2b.note`: “No partners are named on this website.”). Add only with written partner permission.
- [ ] **Horses and facilities** — no horse names, counts, breeds, stabling or facility details are claimed.
- [ ] **Team and qualifications** — no team members, instructor certifications or years of experience are claimed. The source material mentions “qualified adult supervision” as a principle; no supporting credentials are published. Supply names/roles/qualifications if they should be shown.
- [ ] **Safety & welfare documentation** (`pages.safety.docs.items.*`): all four cards read “To be supplied and approved before publication” / “not been supplied”:
  - Operating procedures & incident policy
  - Horse welfare standards
  - Insurance & supervision (no insurance cover is claimed)
  - Team qualifications

### 2.5 Business, pricing & operations
- [ ] **Prices, costs, margins** — not published (and the site does not compete on lowest price). Needed only for internal planning; if prices are published later, use `experiences.detail.blocks.price`.
- [ ] **Launch dates and seasonality** — not stated anywhere. Add only when confirmed (e.g. in experience availability).
- [ ] **Revenue model / future opportunities** — deliberately withheld. The source material's revenue sentence is incomplete (“The business should generate revenue by building d…”), and future revenue opportunities were intentionally omitted from the site. Supply a complete, approved description if it should appear; otherwise leave as is.
- [ ] **Bookings, payments and cancellations policy** — no booking, payment or cancellation claims are made. The site consistently says registration of interest is *not* a confirmed booking or payment. Needed for the legal pages (see §3).

---

## 3. Legal pages & policies (currently drafts, `noindex`, excluded from sitemap)

Both pages display a “Draft — not legally approved” badge and placeholder body text (“To be confirmed.”). They are `noindex, nofollow, nocache` and excluded from `sitemap.xml`.

### 3.1 Privacy notice (`/privacy`, `/en/privacy`)
- [ ] Controller / legal entity responsible for personal data (name, registration number, address, contact).
- [ ] What information is collected (website analytics? form responses via Google Forms? email/phone/Instagram messages?).
- [ ] How information is used; legal basis.
- [ ] Sharing, processors (e.g. Google Forms, hosting provider) and retention.
- [ ] Your choices and rights (access, correction, deletion, complaints) and how to exercise them.
- [ ] Privacy contact and complaints route (e.g. Egyptian Personal Data Protection Centre if applicable).
- [ ] Confirm whether cookies/analytics are used at all; the site currently sets no cookies of its own (only `localStorage` for onboarding dismissal — see `src/lib/onboarding.ts`). If analytics are added, the privacy notice must cover them.

### 3.2 Terms of use (`/terms`, `/en/terms`)
- [ ] Legal entity name, form, registration and governing law/jurisdiction.
- [ ] Use of the website, acceptable use, intellectual property.
- [ ] Registering interest (explicitly not a booking, no payment taken by the site).
- [ ] Bookings, payments and cancellations policy (if applicable).
- [ ] Liability, health & safety acknowledgements / waivers (as legally appropriate).
- [ ] Contact for questions about the terms.

### 3.3 Booking, complaint & incident policies
- [ ] Cancellation/refund/weather policy, if bookings will be accepted (via the form or another channel).
- [ ] Complaint and incident reporting procedure; insurance details if any.
- [ ] Child/minor participation and guardian consent policy.
- [ ] Animal welfare policy reference and any relevant permits/authorisations.

### 3.4 Publishing the legal pages (when approved)
1. Replace the placeholder sections in `pages.privacy.sections` / `pages.terms.sections` and `legal.*` in both dictionaries.
2. Update `meta.pages.privacy` and `meta.pages.terms` (titles/descriptions currently say “(draft)”).
3. Remove `noIndex: true` from the `buildPageMetadata` calls in `src/app/[locale]/privacy/page.tsx` and `src/app/[locale]/terms/page.tsx`.
4. Add `routes.privacy` and `routes.terms` to `publicPagePaths` in `src/lib/links.ts` — `src/app/sitemap.ts` is generated from that list, which currently omits both pages. (`legalDraftPaths` in the same file is a leftover helper no longer referenced by the sitemap.)
5. Remove the draft badge/notice from `src/components/LegalDraft.tsx` (or replace it with the final legal page layout).
6. Have the final text reviewed by a qualified Egyptian lawyer.

---

## 4. Assets & brand identity

- [~] **Logo** — `assets/logo.png` (untouched original, 4000×4000 PNG, **white background**) and byte-identical `public/brand/logo.png` served at `/brand/logo.png` locally and `/farzo-website/brand/logo.png` in production. Constrained to white/off-white surfaces only, no crop/filter/shadow. If a transparent or vector (SVG) version is supplied, replace `public/brand/logo.png` (and update alt text if the wording changes). Confirm the brand fonts (Baloo 2 + Inter for English; Baloo Bhaijaan 2 + IBM Plex Sans Arabic for Arabic) and palette tokens in `globals.css` are the official ones.
- [~] **Open Graph image** — `public/brand/og-image.png` (1200×630) was generated as a faithful on-brand composition (logo card, positioning line, Arabic tagline, navy safety pill, lime location pill). Replace it if the owner prefers real photography or different wording; update `OG_IMAGE_WIDTH`/`OG_IMAGE_HEIGHT` only if dimensions change. `meta.ogImageAlt` in both dictionaries describes the logo/positioning card.
- [ ] **Favicon** — currently uses `/brand/logo.png` (4000×4000) as icon. Optionally add a dedicated small favicon/apple-touch icon if supplied (update `icons` in `src/app/[locale]/layout.tsx` and `src/app/global-not-found.tsx`).

---

## 5. Questions sent to the owner (still unanswered)

The build proceeded with honest placeholders because answers to the initial clarification questions were not provided. These are the decisions needed to replace placeholders:

1. Which single experience is the **core launch experience**, and which of the four are available at launch vs future plans?
2. For each experience: **duration, price and currency, inclusions/exclusions, meeting point, requirements (age, weight, level, languages), availability/schedule**.
3. Are the proposed **Arabic experience names** and the **Arabic transcreation of Our Story** approved? Who is the Arabic reviewer?
4. Is `01143773222` the correct public phone number (with/without country code), and should **WhatsApp** or a branded email/domain address be added?
5. Which **partner organisations** (if any) may be named, and where are the **horses/facilities** and **team qualifications** documented?
6. What **safety, insurance, supervision, incident and welfare documents** can be published, and have they been approved?
7. What is the **legal entity** name and registration, and who is preparing the **privacy notice, terms, cancellation/refund and complaint policies**?
8. Which of the four experiences' details should be published now versus left as “to be confirmed”? What is the **launch date / season**?
9. What is the **production domain**, and should **authentic photos** be shot to the supplied art direction (or will the owner supply existing photos)?
10. Should the **revenue model / future opportunities** (incomplete in the source material) be described publicly, or remain internal? Should the draft legal pages stay `noindex` until approved?

---

## 6. Deliberately omitted (do not add without confirmed facts)

- Prices, durations, inclusions, meeting points, schedules or “book now” claims.
- Insurance, certification, licence or “certified instructor” claims.
- Named partners, sponsors or clients.
- Horse names/counts, facility descriptions, team bios, years of experience.
- Statistics, review counts, testimonials, ratings or superlatives.
- Street address, opening hours or maps.
- WhatsApp link (only shown when `NEXT_PUBLIC_WHATSAPP_NUMBER` is set).
- Revenue and future-opportunity descriptions (source sentence incomplete).
- Custom inquiry form / email submission (the Google Form is the only registration channel; `INQUIRY_ENDPOINT` is reserved and unused).

---

## 7. Launch checklist

- [ ] Owner decisions in §1 and §5 answered and applied to both dictionaries.
- [ ] Core launch experience marked (`status: 'core'`).
- [ ] Availability/“to be confirmed” copy removed or narrowed to match reality, including meta descriptions, FAQ `availability`/`details`, home & experiences intros, card summaries and `experiences.note`.
- [ ] Arabic copy and experience names approved.
- [ ] Authentic photo(s) replace `PhotoPlaceholder`; art-direction placeholder copy removed.
- [ ] Legal pages approved, `noindex` removed, added to sitemap, draft badge removed.
- [ ] Safety/welfare documentation supplied or the “to be published” cards kept honest.
- [ ] `NEXT_PUBLIC_SITE_URL` (and `NEXT_PUBLIC_BASE_PATH` for GitHub Pages) set for the production build — the deploy workflow sets both for `https://joe-nasr.github.io/farzo-website`.
- [ ] Optional: WhatsApp number, new logo/OG image/favicon.
- [ ] Post-deploy verification (GitHub Pages paths): `/farzo-website/robots.txt`, `/farzo-website/sitemap.xml`, canonical + `hreflang` tags, `/farzo-website/brand/og-image.png`, `/farzo-website/` → `/farzo-website/ar-EG/` redirect, 404 handling via `out/404.html`, share previews (Open Graph/Twitter), Arabic RTL and English LTR pages on mobile.
- [ ] Run `npm run lint`, `npm run typecheck`, `npm run build` after all content edits.
