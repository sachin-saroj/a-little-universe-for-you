# Changelog

## v1.1 (branch `improve/birthday-v1-1`) — 2026-12-23

Continuation & final polish release branched cleanly from `main` (`3204c55b99ef0267217700909d0321b1448ef5cc` / `v1.0.0`):

### Added
- **Canzone-Inspired Living Twilight Lake Panorama (`src/components/CanzoneLakesideScene.tsx`):**
  - Replaced the static Act V sky stage with a multi-layered faceted SVG + live HTML5 Canvas 2D twilight lake inspired by the *Canzone 2019* (`JOURNEY` / `DOUBTFUL SOUND`) visual style.
  - Grounded angular sunset-lit mountain peaks (coral/amber ridges down to shoreline `y=502`), drifting pastel lavender/coral cloud bands, crescent moon, distant wooden harbour pier with lit cabin windows, gently bobbing wooden rowboat with two anonymous silhouettes (oxblood scarf accent) and swaying golden bow lantern.
  - Crisp color-blocked water ripple slices aligned directly beneath sunset ridges, harbour windows, moon, and bow lantern (kept below the boat hull waterline `y >= 0.846`), plus 5 lazily drifting amber sky lanterns and subtle lens bokeh shimmer.
  - Film-poster editorial kicker/quote in the left sky (tightened on `<=640px` to clear Star 1 and the `Off` sound pill), interactive constellation stars inside the sky, and replayable `"Light up the sky"` golden heart-spark wish rising from the boat lantern with mirrored water ripples (`dpr <= 2`, `IntersectionObserver`, `document.hidden`, and `prefers-reduced-motion` safe).
- **Earlier v1.1 Living Lakeside Canvas (`src/components/LakesideWishCanvas.tsx`):**
  - Retained `WishPhase` type export shared with `CanzoneLakesideScene.tsx` and `Act5Night.tsx`.

### Fixed
- **Candle flame alignment (`Act5Night.tsx` + `theme.css`):** Measured exact wick coordinates in `prop-cake.webp` (`top_wax 49.88%, 38.17%`, `top_wick 50.33%, 35.61%`), locked flame base at `(50.1%, 37.2%)` with `object-fit: cover` inside `aspect-ratio: 1 / 1`, verified mathematically in Playwright (`<= 4px` error).
- **Final letter prematurely visible (`Act5Night.tsx`):** Kept `.closing-signed-letter` genuinely hidden (`hidden`, `aria-hidden="true"`, unfocusable) until `"Blow out the candle"` (with optional unobtrusive `"Read final note"` link). Cake sits centered while lit and smoothly opens into the 2-column closing spread once extinguished.
- **Garden reset leaving reveal message visible (`Act3Meadow.tsx`):** `handleRestart()` now resets `revealedOnce` to `false`, resets `plantCounterRef`, increments `resetCycle` key to cleanly re-sprout starter stems, and clears reveal text.
- **Mobile garden reachability & coordinate mapping (`Act3Meadow.tsx`):** Switched to `onPointerUp`, clamped local `xPercent` to `6–94%`, verified zero clipping & live touch/mouse planting at `390×844`.
- **Real 3D diary page-turn (`Act4Diary.tsx` + `theme.css`):** Added dedicated spine-anchored flipping paper leaf overlay (`transform-origin` at spine, `backface-visibility: hidden`, travelling bending sheen & shadow, `640ms` curve) without duplicating accessible DOM nodes; captured mid-turn screenshot at ~`88°`.
- **Vinyl sleeve alpha cutout leak (`public/media/demo/prop-vinyl-sleeve.webp`):** Re-cut with tighter tolerance + warm-bias rejection so the cream parchment sleeve stays 100% opaque while removing the mint background (`66.6 kB → 16.4 kB`).
- **Mobile & ultrawide opening composition (`theme.css`):** Tightened Act I mobile spacing (`360×800`, `390×844`) and fixed `1920×1080` two-line dedication wrapping (`Someone saved / this for you.`).
- **Regression tests (`tests/e2e/album.spec.ts`):** Expanded to test `360×800`, `390×844`, `430×932`, `768×1024`, `1440×900`, `1920×1080`, wick-to-flame math, garden reset clearing reveal line, mobile garden planting, 3D turning leaf presence, gated final letter, replayable wish animation, print isolation, replay twice, and reduced motion.

## v1.0.0 — 2026-12-22

Initial five-act gouache & editorial redesign released on `main`.
