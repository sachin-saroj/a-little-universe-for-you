# Asset Credits & Provenance

All assets in this repository are **locally bundled**, free of remote hotlinks, free of scraped social media, and free of reference video frames.

## Generated Editorial Artwork (`public/media/demo/*.webp`)

Generated specifically for this project via Antigravity `image-generator` (`gemini-nano-banana-3`) using a shared tactile gouache & coloured-pencil art brief, then resized/optimized to WebP (`ffmpeg` + Pillow alpha flood-fill cutouts for spot props):

| File | Description | Processing | Usage |
| --- | --- | --- | --- |
| `botanical-sprig.webp` | Cornflower, cosmos, oxblood poppy bud & sage leaves tied with oxblood thread | Corner flood-fill alpha cutout (`680px`, WebP q86) | Act I tucked under envelope & Act II below filmstrip |
| `meadow-horizon.webp` | Cotton-paper misty horizon wash with sage grasses & golden ochre seed heads | Scaled `1440px`, WebP q82 | Act III edge-to-edge meadow backdrop |
| `cafe-window.webp` | Two ceramic coffee cups beside rain-flecked coastal window w/ red spoon thread | Scaled `1000px`, WebP q82 | Act I peek photo, Act II Polaroid/card, camera deck, filmstrip, Act IV memory 1 |
| `train-book.webp` | Open clothbound book on train ledge w/ folded café receipt & red ribbon | Scaled `1000px`, WebP q82 | Act II camera deck, filmstrip, Act IV memory 2 |
| `promenade-dusk.webp` | Blue-hour seaside promenade bench w/ two paper cups, red ribbon & crescent moon | Scaled `1440px`, WebP q82 | Act II camera deck, filmstrip, Act IV memory 3, Act V sky backdrop |
| `meadow-keepsake.webp` | Coastal wildflower footpath w/ red ribbon on wooden fence post | Scaled `820px`, WebP q82 | Act III leaning Polaroid |
| `prop-camera.webp` | Cream/oxblood vintage instant camera spot illustration | Corner flood-fill alpha cutout (`720px`, WebP q86) | Act II interactive shutter prop |
| `prop-vinyl-sleeve.webp` | Rag-paper sleeve w/ cornflower print & charcoal vinyl record | Corner flood-fill alpha cutout (`800px`, WebP q86) | Act II interactive music toggle |
| `prop-cake.webp` | Imperfect buttercream cake w/ oxblood berries & unlit candle on midnight `#1A1728` | Scaled `820px`, WebP q82 + CSS radial fade mask | Act V candlelit still life |

## Original Code / SVG Artwork

- **Cornflower butterfly motif** (`src/components/art/ButterflyMotif.tsx`) — original SVG with separate flapping wings
- **Wax seal & 6 meadow flower species** (`src/components/art/Botanicals.tsx`) — original seeded SVG botanical renderer
- **Fallback illustrated vignettes** (`src/components/art/Vignettes.tsx`) — original SVG fallbacks used if any configured photo path fails to load
- **Paper grain texture** — inline SVG `feTurbulence` data URI in `src/styles/theme.css`

## Audio

- **`Paper Waltz`** (`src/audio/soundEngine.ts`) — original 3/4 D-major music-box motif synthesized locally via Web Audio API. Zero downloaded or copyrighted audio tracks.

## Third-Party Open-Source Libraries & Fonts

| Resource | Author / Source | License |
| --- | --- | --- |
| `skiper40` animated link component | Skiper UI by `@gurvinder-singh02` (https://skiper-ui.com), adapted for Vite + React in `src/components/ui/skiper-ui/skiper40.tsx` | Free to use & modify with attribution to Skiper UI |
| `Cormorant Garamond` (Latin 400, 500, 500i) | `@fontsource/cormorant-garamond` | SIL Open Font License 1.1 |
| `Source Serif 4` (Latin 400, 400i, 500) | `@fontsource/source-serif-4` | SIL Open Font License 1.1 |
| `Pinyon Script` (Latin 400) | `@fontsource/pinyon-script` | SIL Open Font License 1.1 |
| React 19, Vite 6, Tailwind CSS v4, TypeScript 5.8, Vitest, Playwright, ESLint | Respective open-source authors | MIT / Apache-2.0 |
