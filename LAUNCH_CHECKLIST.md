# Launch Checklist — Naksh Design Studio

Production builds (`SITE_ENV=production npm run build`) intentionally fail via `scripts/check-placeholders.mjs` until every placeholder below is resolved.

## 1. Real Studio Details (`src/lib/siteConfig.ts`)
- [ ] Replace `phone.display` and `phone.href` (`isPlaceholder: false`)
- [ ] Replace `whatsapp.number` and `whatsapp.display` (`isPlaceholder: false`)
- [ ] Replace `email.value` and `email.href` (`isPlaceholder: false`)
- [ ] Replace `address.line1` and `address.city` (`isPlaceholder: false`)
- [ ] Replace `hours.value` (`isPlaceholder: false`)
- [ ] Replace `serviceArea.value` (`isPlaceholder: false`)
- [ ] Replace `instagram` URL and handle if linking social (`isPlaceholder: false`)

## 2. Editorial & Team Content (`src/app/about/page.tsx`, `src/components/sections/TeamSection.tsx`)
- [ ] Replace the dev `<Placeholder>` studio background story in `src/app/about/page.tsx` with real founding history and city context.
- [ ] When real team bios and portraits exist, populate `TEAM_MEMBERS` in `src/components/sections/TeamSection.tsx` and set `SHOW_TEAM: true` in `src/lib/siteConfig.ts`.
- [ ] When real client testimonials with permission exist, add a testimonial section gated behind `SHOW_TESTIMONIALS: true` in `src/lib/siteConfig.ts`.

## 3. Concept & Studio Photography (`src/data/assets.ts`)
All concept project renders, construction-stage view, and studio worktable imagery are generated, verified, optimized into AVIF/WebP, and active (`isPlaceholder: false`):
- [x] `project01` (`public/images/projects/01-2bhk-desktop.{avif,webp}` 3:2 and `01-2bhk-mobile.{avif,webp}` 4:5) — 2BHK Apartment concept
- [x] `project03` (`public/images/projects/03-villa-desktop.{avif,webp}` 3:2 and `03-villa-mobile.{avif,webp}` 4:5) — Independent Villa living area
- [x] `project04` (`public/images/projects/04-study-desktop.{avif,webp}` 3:2 and `04-study-mobile.{avif,webp}` 4:5) — Home Office & Study conversion
- [x] `serviceConstruction` (`public/images/services/construction.{avif,webp}` 4:3) — Finishing-stage apartment site view
- [x] `aboutStudio` (`public/images/about/studio.{avif,webp}` 16:9) — Studio desk with timber/stone samples and drawings
- [ ] *(Optional enhancement)* Replace concept visuals with real completed client project photographs as photography becomes available.

## 4. Brand SVG Master Verification (`public/brand/`)
- [ ] Optionally swap vectorized `/public/brand/naksh-wordmark.svg`, `naksh-wordmark-short.svg`, and `naksh-n.svg` (traced from supplied PNGs) with raw Canva SVG exports if master vector files are supplied.

## 5. Environment & Delivery (`.env`)
- [ ] Set `SITE_ENV=production` and `NEXT_PUBLIC_SITE_URL=https://<domain>`
- [ ] Configure `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and either `RESEND_API_KEY` or `SMTP_*` credentials for `/api/contact`
- [ ] Optionally set `NEXT_PUBLIC_GA_MEASUREMENT_ID` for GA4 conversion tracking (`whatsapp_click`, `call_click`, `form_submit`, `walkthrough_complete`)
- [ ] Optionally set `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` for the interactive "Load map" button on `/contact`
