# QA Report — A Little Universe Called You (`improve/birthday-v1-1`)

Date: 2026-12-23
Branch: `improve/birthday-v1-1` (branched from `main` / `v1.0.0` at `3204c55b99ef0267217700909d0321b1448ef5cc`)
Environment: Windows 11, Node `v24.15.0`, Chromium `1234` (Playwright emulated viewports)

## Automated Checks (Actual Runs)

| Check | Command | Result |
| --- | --- | --- |
| TypeScript strict check | `npm run typecheck` | **Pass — 0 errors** |
| ESLint | `npm run lint` | **Pass — 0 errors, 0 warnings** |
| Unit tests | `npm run test` (Vitest) | **Pass — 2 files, 6/6 tests (2.25s)** |
| Notslop visual/comment gate | `visual-quality-check.mjs --dir src` | **Pass — 0 FAIL, 0 WARN** (after removing 3 `"seamlessly"` comment buzzwords) |
| Content safety check | `npm run check:content` | **Pass — flags `demoMode: true`, 0 remote URLs** |
| Production build | `npm run build` (Vite 6.4.6) | **Pass — 2.08s** |
| E2E & regression tests | `npm run test:e2e` (Playwright Chromium) | **Pass — 3/3 tests (30.6s)** |

## Measured Bundle & Asset Sizes

- `dist/index.html`: `0.77 kB` (`0.42 kB` gzip)
- `dist/assets/index-nJIMZDC4.js`: `323.99 kB` (`101.29 kB` gzip)
- `dist/assets/react-BpaniaUk.js`: `12.35 kB` (`4.34 kB` gzip)
- **Total JS gzipped:** `105.63 kB`
- `dist/assets/index-Cuiab4lM.css`: `49.98 kB` (`11.66 kB` gzip)
- Self-hosted Latin WOFF2 fonts: `170.86 kB`
- **Total initial code + fonts (excl. lazy WebP images):** `~288 kB`
- `prop-vinyl-sleeve.webp` (tightened warm-bias alpha cutout): `66.6 kB → 16.4 kB` (**75% smaller + 0 cream interior bleed!**)

## v1.1 Defect Fixes Verified in Real Browser

1. **Candle flame alignment:** Measured wick inside `prop-cake.webp` (`top_wax 49.88%, 38.17%`, `top_wick 50.33%, 35.61%`). Locked flame base at `(50.1%, 37.2%)` inside `aspect-ratio: 1 / 1` with `object-fit: cover`. Playwright bounding-box check passed (`<= 4px`).
2. **Final letter prematurely visible:** Verified `final-letter` is `hidden`, `aria-hidden="true"`, and unfocusable while candle is lit, then revealed cleanly when `"Blow out the candle"` is activated.
3. **Garden reset leaving reveal message visible:** Verified clicking `Start fresh` clears `garden-reveal-line` text to empty string and cleanly re-sprouts starter stems.
4. **Mobile garden planting & clipping:** Verified at `390×844` that bed fits inside viewport (`x >= -1 && x + width <= 391`) and tapping inside the bed adds a new stem cleanly.
5. **Real 3D diary page turn:** Verified dedicated flipping leaf overlay (`turning-leaf`) renders mid-turn at ~`88°` with spine `transform-origin`, `backface-visibility: hidden`, and travelling sheen/shadow (`qa/v1-1/act4-diary-leaf-midturn-1440.png`).
6. **Canzone-inspired living twilight lake & `"Light up the sky"` wish:** Replaced the static Act V backdrop with `CanzoneLakesideScene.tsx` (faceted grounded sunset peaks, drifting clouds, bobbing rowboat & swaying lantern, harbour & moon water ripples, 5 rising sky lanterns, film-poster kicker/quote). Verified `data-wish-state` transitions `idle → rising → blooming`, isotropic heart-shaped golden spark burst renders proportionally on both `1440×900` and `390×844` with mirrored water ripples directly beneath and boat reflections strictly below the hull waterline, replay triggers cleanly without stacked loops, and reduced motion shows a calm static bloom frame.
7. **Vinyl sleeve alpha cutout & opening spacing:** Verified warm parchment sleeve is fully opaque (`qa/v1-1/act2-table-vinyl-fixed-1440.png`), `360×800` opening fits balanced above the fold (`qa/v1-1/opening-360x800.png`), and `1920×1080` keeps crisp 2-line dedication (`qa/v1-1/opening-1920x1080.png`).

## Remaining Limitations & Untested Platforms

- Verified in **emulated Chromium** only — **not** tested on physical iOS Safari, Android Chrome, WebKit rendering, or real hardware speaker/mute-switch policies.
- Core Web Vitals (`LCP`, `CLS`, `INP`), real FPS profiling, and Lighthouse scores were **not** field-measured on throttled hardware devices.
- Fictional seaside-café demo content (`demoMode: true`) remains active until real names, photos, dates, and optional audio are inserted into `src/content/gift.ts`.
- Minor visual note: on narrow mobile (`390×844`) Star 1 now clears the poster quote completely, while Star 2 (`48%, 14%`) sits near the word `"found"` and the fixed top-right `Off` sound pill hovers near the crescent moon.
- Image generation returned `HTTP 429 RESOURCE_EXHAUSTED` during the Canzone panorama pass, so `CanzoneLakesideScene.tsx` uses bespoke layered SVG + HTML5 Canvas 2D (crisper edges, independent per-layer motion, zero extra image weight).
- Live SVG meadow stems remain slightly cleaner/crisper than the textured gouache backdrop painting (`meadow-horizon.webp`).
