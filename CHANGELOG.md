# Changelog

## v1.0.0 — 2026-12-22

Initial complete release of **A Little Universe Called You** (5-act gouache & editorial redesign):

### Added
- **5-Act Editorial Architecture** replacing the initial 10-card prototype layout:
  - Act I (`Act1Delivery.tsx`): Asymmetric sunlit tabletop with diagonal window light, tilted handmade rose envelope, uneven backing papers, tucked café photograph, alpha-cutout botanical sprig, butterfly stamp, cancellation ink, and embossed wax seal.
  - Act II (`Act2TableSpread.tsx`): Faint woven mint linen spread with alpha-cutout vinyl sleeve/record, alpha-cutout instant camera ejecting developing prints, large taped Polaroid card, torn ivory letter stationery with fold crease, angled 3-frame cohesive filmstrip, and accessible modal dialog (`Escape` + focus return).
  - Act III (`Act3Meadow.tsx`): Seamless torn-paper transition into full-width painted meadow horizon, leaning Polaroid, 6 balanced wildflower species, tap-to-plant stems, keyboard `Grow them all` / `Start fresh`, and one-time reveal message.
  - Act IV (`Act4Diary.tsx`): Clothbound sage hardcover diary with stitched border, ribbon tail, page block stack, distinct per-memory editorial layouts (tucked café receipt on memory 2), CSS 3D spine turn, single clean navigation bar, resize-safe logical index, and integrated back-cover notes pocket with visible peeking slips.
  - Act V (`Act5Night.tsx`): Painted blue-hour promenade with 3 irregular interactive stars living directly inside the sky, single accessible text-list toggle, painted candlelit cake with separate live flame/halo/smoke layers, unified signed closing spread, optional real `<audio>` voice player, and asymmetric midnight botanical islands.
- **9 Cohesive Gouache & Coloured-Pencil WebP Paintings** (`public/media/demo/*.webp`), including true alpha-transparent cutouts for the botanical sprig, camera, and vinyl sleeve.
- **Skiper UI `@skiper-ui/skiper40`** adapted cleanly for Vite + React with Tailwind v4 utilities layer (`src/components/ui/skiper-ui/skiper40.tsx`) and attribution.
- **Original Web Audio Music Box (`Paper Waltz`)** with default-silent toggle, visibility pause/resume, voice ducking, paper foley, and chime effects.
- **Single-source personalization** (`src/content/gift.ts`) + validation (`src/content/validate.ts`) + `npm run check:content -- --strict`.
- **Clean print stylesheet** (`src/styles/print.css`) isolating strictly the letter and signature.
- **Automated test suite** (Vitest unit tests + Playwright 6-viewport E2E & screenshot QA).
