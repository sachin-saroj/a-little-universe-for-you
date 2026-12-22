# Architecture — A Little Universe Called You

## Overview

The application is a single-page React 19 + TypeScript application organized around **five connected editorial acts** that transition chronologically from a sunlit afternoon table to a blue-hour midnight promenade.

```text
App.tsx (state coordinator: envelopeOpened, soundState, plantedFlowers, resetToken)
├── Act1Delivery.tsx      (Sunlit tabletop, rose envelope, wax seal, stamp butterfly)
├── Act2TableSpread.tsx   (Mint linen spread, vinyl, camera, Polaroid, letter, filmstrip)
├── Act3Meadow.tsx        (Torn-edge transition -> edge-to-edge painted meadow)
├── Act4Diary.tsx         (Clothbound diary + per-memory layouts + back-cover pocket)
└── Act5Night.tsx         (Promenade sky stars, candlelit cake, closing signed spread)
```

## Key Architectural Decisions

1. **Single Typed Content Source (`src/content/gift.ts`)**
   All recipient names, dates, copy, memories, filmstrip items, camera deck, pocket slips, star notes, voice transcript, and optional audio paths reside in one file. `src/content/validate.ts` and `scripts/check-content.mjs` enforce no remote hotlinks, no duplicate memory IDs, and warn/fail on `demoMode: true`.

2. **Graceful Illustration Fallback (`src/components/art/Vignettes.tsx`)**
   `MemoryMedia` attempts to load local `photo` / `mobilePhoto` assets with `object-position` focal points and automatically falls back to matching original SVG storybook vignettes on missing or failed images — zero broken image icons or skeleton placeholders.

3. **Shared Botanical State Across Acts**
   `plantedFlowers` lives in `App.tsx` so the exact species planted in `Act3Meadow` reappear in the asymmetric midnight botanical islands at the bottom of `Act5Night`.

4. **CSS 3D Perspective Diary (vs `StPageFlip`)**
   Chosen to keep DOM semantic with zero duplicated accessible nodes, support fluid height under long copy/200% browser zoom, handle arbitrary odd/even/single memory counts cleanly, and respect native vertical touch scrolling & pinch zoom.

5. **Safe Layering for Tailwind v4 + Custom Editorial CSS**
   `src/styles/tailwind.css` imports only Tailwind's `theme` and `utilities` layers (skipping Preflight) so `@skiper-ui/skiper40` utility classes coexist cleanly with `src/styles/theme.css` without overriding paper/ink typography or spacing.

6. **Audio Lifecycle (`src/audio/soundEngine.ts`)**
   Default silent until a deliberate user gesture. Synthesizes an original 3/4 D-major music-box motif (`Paper Waltz`) via Web Audio API, supports optional local licensed audio via `giftContent.audio.musicPath`, handles autoplay rejection, pauses cleanly on `visibilitychange`, ducks smoothly during optional voice note playback, and disposes cleanly on unmount.
