# Personalizing Your Birthday Album

Every personal name, date, letter paragraph, photo path, and audio file lives in **one file**:

```text
src/content/gift.ts
```

You do not need to edit any component code to personalize the entire site.

## 1. Replace text & set `demoMode: false`

Edit:
- `recipient`, `nickname`, `sender`, `birthdayLabel`, `postmarkCity`, `postmarkDate`
- `hero` (delivery title, card headline, inside greeting/message, Polaroid caption)
- `letter` (salutation, paragraphs, closing, signature, postscript, film frame captions)
- `garden` (`heading`, `prompt`, `revealLine`, keepsake caption)
- `diary.memories` (any number of memories — 1, 3, 4, odd or even counts work cleanly; `date` and `note` are optional)
- `littleThings.slips` (specific personal details)
- `quietPhoto.stars` (3 constellation notes)
- `message.writtenNote` + optional `message.voice`
- `closing`

Once sample copy is replaced, set:

```ts
demoMode: false,
```

Then run the release gate:

```bash
npm run check:content -- --strict
```

## 2. Adding real photos safely

- Keep **raw private originals** outside git in `private-originals/` (already ignored in `.gitignore`).
- Export resized, optimized JPEGs/WebPs into `public/media/` (for example `public/media/cafe.jpg`).
- **Strip EXIF/location metadata** before committing or deploying!
  - Example using `exiftool`:
    ```bash
    exiftool -all= -overwrite_original public/media/*.jpg
    ```
  - Or re-export in your image editor with "Save for web / Strip metadata".
- Recommended crop ratios:
  - Polaroid, camera snapshots, film frames, diary memories, keepsake: **`4:3`** (e.g. `1200×900` px, target `< 180 KB` each)
  - Quiet dusk photograph: **`16:9`** wide desktop (`1600×900` px) + optional **`4:3`** `mobilePhoto` (`900×675` px)
- Always provide `focalPoint: { x: 50, y: 40 }` (0–100 percentages) so faces stay framed cleanly.
- If any photo path is omitted or fails to load, the album automatically restores its matching **original SVG illustrated vignette** with zero broken-image icons.

## 3. Optional music & voice note

- Place a licensed local audio file in `public/media/` (e.g. `public/media/song.mp3`) and set:
  ```ts
  audio: {
    musicPath: '/media/song.mp3',
    musicTitle: 'Song Title',
    musicArtist: 'Artist Name',
  }
  ```
- For a personal voice message, set `message.voice.audioPath = '/media/voice-note.m4a'` and update `transcript`. Background music automatically ducks softly while the voice note plays.

## 4. Privacy note for real hosting

A `<meta name="robots" content="noindex, nofollow">` tag or a client-side PIN **does not protect photos**. Anyone with the URL to an asset inside `public/media/` can still download it. If you want true privacy when deploying online, host behind **server-side authentication / signed access control** that protects both the HTML and every media file.
