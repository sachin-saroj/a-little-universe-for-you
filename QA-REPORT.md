# QA Report — A Little Universe Called You (v1.0.0)

Date: 2026-12-22
Environment: Windows 11, Node `v24.15.0`, Chromium `1234` (Playwright emulated viewports)

## Automated Checks (Actual Runs)

| Check | Command | Result |
| --- | --- | --- |
| TypeScript strict check | `npm run typecheck` | **Pass — 0 errors** |
| ESLint | `npm run lint` | **Pass — 0 errors, 0 warnings** |
| Unit tests | `npm run test` (Vitest) | **Pass — 2 files, 6/6 tests (16ms)** |
| Content safety check | `npm run check:content` | **Pass — correctly reports `demoMode: true`, sample tokens, 0 remote URLs** |
| Production build | `npm run build` (Vite 6.4.6) | **Pass — 1.65s** |
| E2E & visual verification | `npm run test:e2e` (Playwright Chromium) | **Pass — 3/3 tests (26.6s)** |

## Measured Bundle & Asset Sizes (Unclaimed Field Metrics Disclosed)

- `dist/index.html`: `0.77 kB` (`0.43 kB` gzip)
- `dist/assets/index-*.js`: `308.97 kB` (`95.98 kB` gzip)
- `dist/assets/react-*.js`: `12.35 kB` (`4.34 kB` gzip)
- **Total JS gzipped:** `100.32 kB` (well below 200 kB target)
- `dist/assets/index-*.css`: `45.24 kB` (`10.62 kB` gzip)
- Self-hosted Latin WOFF2 fonts: `170.86 kB` total
- **Total JS + CSS + WOFF2 + HTML:** `~282 kB` (well below 1 MB target before images/audio)
- `public/media/demo/*.webp` (9 painted assets, lower scenes lazy-loaded):
  - `promenade-dusk.webp`: `147.0 kB`
  - `cafe-window.webp`: `129.3 kB`
  - `meadow-keepsake.webp`: `121.9 kB`
  - `train-book.webp`: `116.0 kB`
  - `meadow-horizon.webp`: `110.0 kB`
  - `prop-vinyl-sleeve.webp` (alpha WebP): `66.6 kB`
  - `botanical-sprig.webp` (alpha WebP): `32.4 kB`
  - `prop-camera.webp` (alpha WebP): `31.5 kB`
  - `prop-cake.webp`: `27.3 kB`

**Important:** Core Web Vitals (`LCP`, `CLS`, `INP`) and Lighthouse scores were **not** field-measured on real devices or throttled mobile networks in this run. No fabricated scores are claimed.

## Responsive & Interactive Checks Passed

- Zero horizontal document overflow at `320×650`, `390×844`, `430×932`, `768×1024`, `1366×768`, `1440×900`
- Zero console errors, zero uncaught page errors, zero failed network requests, zero broken images
- Act I seal opening animation & non-overlapping headline mid-flip
- Act II Polaroid card open/close, instant camera developing print, letter fold/reopen, filmstrip modal `Escape` + focus return
- Act III edge-to-edge meadow initial render & `Grow them all` reveal (`"This is what you did to my world."`)
- Act IV clothbound diary cover, mid-turn capture, spread layout, mobile single-page resize preserving logical memory (`mem-cafe-window`), back-cover pocket slip pull
- Act V promenade sky star note card, cake candle blow-out transition (lit → smoke + dimmed cake + brighter stars), asymmetric midnight botanical islands (no clipped blooms)
- Replay twice cleanly resets envelope, candle, meadow, diary, and slips
- `@media print` hides `.parcel-main` and displays only `.print-letter-only`
- `prefers-reduced-motion: reduce` completes all state changes cleanly

## Issues Caught & Fixed During Redesign QA

1. **`print.css` stale selector:** `.album-main` updated to `.parcel-main` after Act refactor (caught by Playwright!).
2. **CSS `filter` breaking `mix-blend-mode: multiply`:** Caused visible white boxes around `botanical-sprig`, `prop-camera`, and `prop-vinyl-sleeve`. Resolved permanently by generating true alpha-transparent WebP cutouts with Pillow flood-fill.
3. **Cake bottom seam:** Replaced circular radial mask with wider elliptical mask matching `#1A1728` background.
4. **Orphan `"love"` in closing script:** Split `Happy birthday,` / `my love` into balanced lines.
5. **Meadow Polaroid overlap:** Shifted initial left flower cluster right (`26%`, `33%`, `40%`) so the Polaroid face stays completely clear.
6. **ESLint Fast Refresh warning:** Extracted `BALANCED_SPECIES` and `INITIAL_MEADOW_PLANTS` to `src/lib/botanicalSpecs.ts`.

## Honest Remaining Weaknesses & Unverified Areas

- **Alpha cutout edge on `prop-vinyl-sleeve.webp`:** Because the cream sleeve edges are very close in luminance to the `#E6EDE5` background, the corner flood-fill leaked slightly into the center of the parchment sleeve (reads faintly cool/aged). Needs a tighter mask or clean PNG alpha matte in a future polish pass.
- **Emulated Chromium only:** Not tested on physical iOS Safari, Android Chrome, WebKit/Safari rendering engines, or hardware speaker/iOS mute-switch autoplay policies.
- **Real photos & voice note:** Currently uses `demoMode: true` fictional seaside-café paintings; real recipient photos/voice recordings have not yet been supplied or tested for focal-point framing.
- **No automated Lighthouse/axe audit run:** Accessibility checks were structural/Playwright keyboard+focus+ARIA assertions rather than a full axe-core CI scan.
