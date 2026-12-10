# Architecture & Design Decisions — Naksh Design Studio (v2)

## 1. Brand Wordmark Vectorization (`public/brand/*.svg`)
- The client supplied three transparent black PNG assets (`300x92` full lockup, `300x71` short NAKSH mark, and `124x150` letter N).
- Rather than substituting a web font or retyping `Brown Sugar` / `Text Me One`, `scripts/vectorize-brand.mjs` traced all three PNG alpha channels into single-path `currentColor` SVGs (`/public/brand/naksh-wordmark.svg`, `/public/brand/naksh-wordmark-short.svg`, `/public/brand/naksh-n.svg`) and generated padded favicons (`32px`, `180px`, `512px`) using `ink` (`#161513`) on `paper` (`#F4F2EE`).
- `Wordmark.tsx` runs as a Server Component that reads the SVG from `/public/brand/` at render time and passes it as React children to `Header.tsx`, keeping `0 KB` of SVG path data in client JS bundles.

## 2. Mobile-First Architecture & Bundle Restraint
- Tailwind v3.4 (`tailwind.config.ts`) holds the exact 7 color tokens (`paper`, `paper-2`, `ink`, `ink-2`, `line`, `laterite`, `wa`), fluid `clamp()` typography scale for `Hanken Grotesk`, and strict square/4px border radii (`none` and `control`).
- Contrast check: `ink-2` (`#5E5B54`) on `ink` (`#161513`) yields `2.69:1` (fails AA), so dark `ink` sections (`ClosingCta` and `Footer`) exclusively use `paper` (`16.32:1`) and `line` (`#D5D1C7`, `11.97:1`) for copy and labels.
- `LenisDesktopProvider` dynamically imports `lenis` and `gsap` only when `(pointer: fine)` and `innerWidth >= 1024` and `prefers-reduced-motion` is off. Touch devices and mobile viewports download zero Lenis or Three.js JS.
- Hero header over image: on `/` before `80px` scroll, the header bar stays transparent (`bg-ink/0`) while the `Wordmark` link and `Menu` / desktop nav sit on solid `ink` plates (`bg-ink text-paper`), fulfilling both Section 3.5 (wordmark always on solid `paper` or `ink` plate) and Section 5.3 (solid `ink` at 0.0 opacity becoming solid `paper` after `80px` scroll) with guaranteed WCAG AAA text contrast.

## 3. Scroll-Driven Walkthrough (`src/components/walkthrough/`)
- **Mobile (`< 1024px`) / Reduced Motion / Save-Data / No WebGL:** Renders `WalkthroughMobile` using CSS `position: sticky` inside a `300svh` scroll track, displaying art-directed `4:5` room stills, a 6-segment tap-to-jump progress bar (`44px+` tap height), and an inline SVG `96px` floor plan minimap highlighting the active room in `laterite`. With `prefers-reduced-motion: reduce`, renders a static vertical sequence with no pinning.
- **Desktop (`>= 1024px`):** Dynamically imports `WalkthroughDollhouse` (`@react-three/fiber` + `@react-three/drei`) with `ssr: false`. Uses matte off-white and pale timber architectural maquette blocks with dark `<Edges />`, `CatmullRomCurve3` camera position & look-at trajectories damped in `useFrame`, GSAP ScrollTrigger `pin: true` + `scrub: 1` (`600vh`), `dpr={[1, 1.5]}`, `AdaptiveDpr`, `IntersectionObserver` pausing `frameloop` off-screen, and scene geometry/material disposal on unmount.

## 4. Imagery Status
- `heroLiving` (`16:9` desktop + `4:5` mobile), all six walkthrough rooms (`walkthrough01..06`), all four concept project sets (`project01..04`, with native 3:2 desktop and 4:5 mobile crops), `service3d` (`3d-view`), `serviceConstruction` (`4:3`), and `aboutStudio` (`16:9`) are generated matching the locked Indian 3BHK style bible and processed into AVIF (`< 75 KB`) and WebP (`< 95 KB`) with base64 `blurDataURL`.
- `services/2d-plan` was generated directly as a clean technical architectural CAD line drawing matching the exact 3BHK apartment layout (`#F4F2EE` paper, `#161513` technical lines, zero gibberish text).
- `og/og-image.png` (`1200x630`) composites the exact `40%`-width `naksh-wordmark.svg` on `paper` beside the living room photo.

## 5. Performance & Verification Notes
- Moved `ProjectsSection` art-directed `<picture>` rendering into a Server Component ([ProjectsSection.tsx](src/components/sections/ProjectsSection.tsx)), dynamically loaded `ProjectViewerModal` and `WalkthroughDesktop` on demand, used native `<details>` for mobile service scope expanders, and replaced `lucide-react` in the initial Home shell with lightweight inline SVGs, bringing modern initial JS gzip on `/` to `151.9 KB` (`~128 KB` Next.js 16 + React 19.3 baseline runtime, `~23.9 KB` app chunks, `0` Three.js/Lenis/GSAP chunks on mobile).
- Mobile Lighthouse audit on `next start`: Performance `97` (`FCP 1.4 s`, `LCP 2.2 s`, `TBT 140 ms`, `CLS 0`, total payload `548 KiB`), Accessibility `100`, Best Practices `100`, SEO `100`.
