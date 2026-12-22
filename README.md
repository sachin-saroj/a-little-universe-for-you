# A Little Universe Called You

An interactive, handcrafted birthday parcel website designed to unfold from a sunlit afternoon table to a quiet blue-hour midnight — built with **React 19, Vite 6, strict TypeScript, Tailwind CSS v4 (utilities layer), self-hosted editorial typography, cohesive gouache & coloured-pencil artwork, procedural Web Audio music box, and Playwright E2E QA**.

## Before & After Preview

| Opening Delivery (v2 Redesign — Desktop 1440×900) | Opening Delivery (v2 Redesign — Mobile 390×844) |
| --- | --- |
| ![Act I Desktop](qa/after/act1-delivery-1440x900.png) | ![Act I Mobile](qa/after/act1-delivery-390x844.png) |

| Act II Tabletop Spread & Painted Props | Act III Full-Width Meadow |
| --- | --- |
| ![Act II Tabletop](qa/after/act2-table-rest-1440.png) | ![Act III Meadow](qa/after/act3-meadow-grown-1440.png) |

| Act IV Clothbound Diary | Act V Blue-Hour Promenade & Cake |
| --- | --- |
| ![Act IV Diary](qa/after/act4-diary-spread-1440.png) | ![Act V Cake](qa/after/act5-cake-lit-1440.png) |

Baseline screenshots before the redesign are preserved in [`qa/before/`](qa/before/), and the full art contact sheet is at [`qa/art-contact-sheet.jpg`](qa/art-contact-sheet.jpg).

## Creative Concept & Five Connected Acts

A single fictional coastal evening connects every illustration with a recurring **oxblood red thread/ribbon** and a **cornflower-blue butterfly**:

1. **Act I · Someone saved this for you** — Sunlit parchment tabletop with diagonal upper-left light, oversized two-line dedication, tilted handmade rose envelope resting over uneven papers, tucked café print, alpha-cutout botanical sprig, butterfly stamp, cancellation ink, and embossed crimson wax seal (`100ms` depress → `500ms` flap hinge → `680ms` insert slide → stamp butterfly lifts).
2. **Act II · What fell out of the envelope** — Faint woven mint linen spread holding a taped Polaroid card, alpha-cutout vinyl sleeve & shellac record (real audio toggle), alpha-cutout instant camera ejecting developing prints, textured ivory letter with fold crease, angled 3-frame filmstrip (`Escape` + focus return modal), and pressed wildflower cutting.
3. **Act III · The world grows around the print** — Seamless deckled torn-paper edge opening straight into a full-width painted meadow (no box, no counter). Small Polaroid leaning into sage grasses, 6 balanced botanical species (`cornflower`, `cosmos`, `poppy`, `daisy`, `lavender`, `bellflower`), tap-to-plant stems, keyboard `Grow them all` / `Start fresh`, and one-time reveal of *"This is what you did to my world."*
4. **Act IV · A book someone actually handled** — Sage clothbound hardcover diary with stitched border, ribbon tail, page block thickness, distinct editorial spread layouts (landscape print, tucked café receipt, wide promenade), CSS 3D spine turn, single clean navigation bar, resize-safe logical memory index, and **back-cover notes pocket** with visible peeking slips.
5. **Act V · The night in the last photo** — Blue-hour seaside promenade with **three irregular interactive stars living inside the actual sky** (plus single accessible text-list toggle), foreground painted buttercream cake with separate live flame/halo/smoke layers pinned to the wick, single signed closing spread, optional real `<audio>` voice player (rendered only when configured), and asymmetric midnight botanical islands grown from the planted meadow.

## Tech Stack

- **UI & Build:** React `19.1`, Vite `6.4`, TypeScript `5.8` (strict mode)
- **Styling:** Custom editorial CSS ([`src/styles/theme.css`](src/styles/theme.css), [`src/styles/print.css`](src/styles/print.css)) + Tailwind CSS `v4` (`theme` + `utilities` layers only — no Preflight clash)
- **UI Utility:** `clsx`, `tailwind-merge`, `components.json` configured with `@skiper-ui` registry; adapted [`skiper40`](src/components/ui/skiper-ui/skiper40.tsx) animated links (credited in [`ASSET-CREDITS.md`](ASSET-CREDITS.md))
- **Typography (self-hosted Latin WOFF2):** `@fontsource/cormorant-garamond`, `@fontsource/source-serif-4`, `@fontsource/pinyon-script` with Devanagari system fallback
- **Audio:** Zero-dependency Web Audio API synthesizer (`Paper Waltz` music-box motif in [`src/audio/soundEngine.ts`](src/audio/soundEngine.ts))
- **Testing:** Vitest `3` (unit tests), Playwright `1.52` (E2E + 6-viewport visual QA + print isolation + reduced motion), ESLint `9`

## Directory Structure

```text
birthday-gift/
├── public/media/demo/        # Optimized WebP gouache paintings (703 KB original, ~770 KB w/ alpha cutouts)
├── qa/
│   ├── before/               # Pre-redesign baseline screenshots
│   ├── after/                # Final 5-act desktop & mobile screenshots
│   └── art-contact-sheet.jpg # Side-by-side artwork palette/style check
├── docs/ARCHITECTURE.md      # Technical architecture & design rationale
├── scripts/check-content.mjs # Release guard verifying demoMode & remote URLs
├── src/
│   ├── audio/soundEngine.ts  # Procedural music-box + foley + ducking + visibility lifecycle
│   ├── components/
│   │   ├── art/              # Botanicals, ButterflyMotif, PostalProps, Vignettes (fallback SVGs)
│   │   └── ui/skiper-ui/     # Adapted @skiper-ui/skiper40 animated link components
│   ├── content/              # gift.ts (single editable config) + validate.ts + tests
│   ├── lib/                  # random.ts, botanicalSpecs.ts, utils.ts
│   ├── scenes/               # Act1Delivery, Act2TableSpread, Act3Meadow, Act4Diary, Act5Night
│   └── styles/               # tailwind.css, theme.css, print.css
└── tests/e2e/album.spec.ts   # Full 5-act Playwright QA suite
```

## Commands

```bash
npm install
npm run dev                        # Local dev server with hot reload
npm run typecheck                  # Strict TypeScript check
npm run lint                       # ESLint check
npm run test                       # Vitest unit tests
npm run check:content              # Warns while demoMode/sample names remain
npm run check:content -- --strict  # Release gate: fails if sample content remains
npm run build                      # Production build to dist/
npm run preview                    # Local preview on http://127.0.0.1:4173
npm run test:e2e                   # Playwright E2E + screenshot capture
```

## Personalization & Privacy

Edit **one file**: [`src/content/gift.ts`](src/content/gift.ts). See [`PERSONALIZE.md`](PERSONALIZE.md) for photo crop ratios, EXIF stripping, voice notes, and server-side privacy guidance (note: `<meta name="robots" content="noindex">` does not protect static assets in `public/media/`).
