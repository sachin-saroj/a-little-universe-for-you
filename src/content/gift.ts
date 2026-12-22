export type ArtworkId =
  | 'meadow-walk'
  | 'rainy-cafe'
  | 'evening-train'
  | 'kitchen-pancakes'
  | 'terrace-tea'
  | 'bookshop-corner'
  | 'dusk-horizon'
  | 'polaroid-sunset';

export interface FocalPoint {
  /** Percentage 0–100 */
  x: number;
  /** Percentage 0–100 */
  y: number;
}

export interface MemoryItem {
  id: string;
  title: string;
  date?: string;
  /** Local relative path inside public/, e.g. /media/demo/cafe-window.webp */
  photo?: string;
  mobilePhoto?: string;
  /** Fallback illustrated SVG vignette if photo is omitted or fails to load */
  artwork: ArtworkId;
  alt: string;
  focalPoint?: FocalPoint;
  caption: string;
  story: string;
  note?: string;
  /** Optional editorial spread layout hint */
  layout?: 'landscape-left' | 'receipt-tucked' | 'wide-horizon';
}

export interface FilmFrame {
  id: string;
  label: string;
  photo?: string;
  artwork: ArtworkId;
  alt: string;
  caption: string;
  date?: string;
}

export interface CameraSnapshot {
  id: string;
  artwork: ArtworkId;
  photo?: string;
  alt: string;
  caption: string;
  stamp: string;
}

export interface LittleThingSlip {
  id: string;
  number: string;
  text: string;
  footnote?: string;
}

export interface StarNote {
  id: string;
  label: string;
  /** Placed directly inside the painted promenade sky (0–100%) */
  xPercent: number;
  yPercent: number;
  magnitude: 'bright' | 'medium';
  title: string;
  body: string;
}

export interface VoiceMessageConfig {
  audioPath?: string;
  durationLabel?: string;
  transcript: string;
}

export interface GiftContent {
  /** Keep true while sample copy/art is present. Checked by `npm run check:content`. */
  demoMode: boolean;
  locale: string;
  title: string;
  recipient: string;
  nickname: string;
  sender: string;
  /** Leave undefined unless an age should actually be printed */
  birthdayLabel?: string;
  postmarkCity: string;
  postmarkDate: string;
  hero: {
    deliveryLine1: string;
    deliveryLine2: string;
    cardHeadlineLine1: string;
    cardHeadlineLine2: string;
    cardCoverCaption: string;
    cardInsideGreeting: string;
    cardInsideBody: string[];
    cardInsideSignOff: string;
    polaroidCaption: string;
    polaroidArtwork: ArtworkId;
    polaroidPhoto?: string;
  };
  letter: {
    salutation: string;
    paragraphs: string[];
    closing: string;
    signature: string;
    postscript?: string;
    filmFrames: FilmFrame[];
  };
  cameraDeck: CameraSnapshot[];
  garden: {
    heading: string;
    prompt: string;
    revealLine: string;
    keepsakeCaption: string;
    keepsakeArtwork: ArtworkId;
    keepsakePhoto?: string;
  };
  diary: {
    coverTitle: string;
    coverSubtitle: string;
    coverYear?: string;
    bookmarkText: string;
    memories: MemoryItem[];
  };
  littleThings: {
    heading: string;
    subheading: string;
    pocketLabel: string;
    slips: LittleThingSlip[];
  };
  quietPhoto: {
    photo?: string;
    mobilePhoto?: string;
    artwork: ArtworkId;
    alt: string;
    focalPoint: FocalPoint;
    caption: string;
    captionPlacement: 'overlay-safe' | 'below';
    constellationHeading: string;
    stars: StarNote[];
  };
  wish: {
    heading: string;
    prompt: string;
    afterBlowLine: string;
  };
  message: {
    heading: string;
    writtenNote: string[];
    signature: string;
    voice: VoiceMessageConfig;
  };
  closing: {
    headline: string;
    wishLine: string;
    subline: string;
    signature: string;
  };
  audio: {
    musicPath?: string;
    musicTitle: string;
    musicArtist: string;
  };
}

/**
 * SINGLE EDITABLE PERSONALIZATION FILE
 * Demo story: one cohesive seaside evening linked by a small oxblood red thread/ribbon.
 * Replace every field with real details and set `demoMode: false` before gifting.
 */
export const giftContent: GiftContent = {
  demoMode: true,
  locale: 'en-IN',
  title: 'A Little Universe Called You',
  recipient: 'Mira',
  nickname: 'my love',
  sender: 'Aarav',
  postmarkCity: 'BY POST',
  postmarkDate: '22 DEC 2026',
  hero: {
    deliveryLine1: 'Someone saved',
    deliveryLine2: 'this for you.',
    cardHeadlineLine1: 'Happy birthday,',
    cardHeadlineLine2: 'my love',
    cardCoverCaption: 'Open the card',
    cardInsideGreeting: 'Dearest Mira,',
    cardInsideBody: [
      'I still remember you moving both cups away from the edge of the table before you started telling me that story.',
      'I forgot the story. I remember the cups.',
    ],
    cardInsideSignOff: 'Always yours,',
    polaroidCaption: 'by the rain-flecked window',
    polaroidArtwork: 'rainy-cafe',
    polaroidPhoto: '/media/demo/cafe-window.webp',
  },
  letter: {
    salutation: 'Dearest,',
    paragraphs: [
      'I still remember you moving both cups away from the edge of the table before you started telling me that story. I forgot the story. I remember the cups.',
      'That is what I keep saving from our days together — never the grand gestures, just the careful way you notice corners, loose buttons, chilly hands, and quiet people standing near the doorway.',
      'On the train back that evening, I folded the café receipt inside the book you were reading so I would remember the exact smell of rain on wooden windowsills. You never asked me to keep it. I kept it anyway.',
      'So here is a small parcel laid out on the table for you — take it slowly, press a flower into the grass, turn the pages when you feel like it, and blow out one quiet candle when the sky turns dark.',
    ],
    closing: 'With every quiet thing in me,',
    signature: 'Aarav',
    postscript: 'P.S. You can fold this page away whenever you like — it stays tucked here waiting.',
    filmFrames: [
      {
        id: 'film-1',
        label: '01',
        photo: '/media/demo/cafe-window.webp',
        artwork: 'rainy-cafe',
        alt: 'Two ceramic coffee cups on a wooden table beside a rain-flecked coastal café window with an oxblood thread tied to a spoon',
        caption: 'Two cups moved back from the edge while the harbour rain blurred the glass.',
        date: 'Afternoon',
      },
      {
        id: 'film-2',
        label: '02',
        photo: '/media/demo/train-book.webp',
        artwork: 'evening-train',
        alt: 'Open clothbound book on a train window ledge with a folded cream café receipt and oxblood ribbon bookmark',
        caption: 'The folded receipt tucked inside your chapter on the slow ride back.',
        date: 'Dusk',
      },
      {
        id: 'film-3',
        label: '03',
        photo: '/media/demo/promenade-dusk.webp',
        artwork: 'dusk-horizon',
        alt: 'Blue-hour seaside promenade bench with two paper cups and a red ribbon overlooking distant harbour lights',
        caption: 'Two paper cups on the bench after the tide settled under a thin moon.',
        date: 'Evening',
      },
    ],
  },
  cameraDeck: [
    {
      id: 'snap-1',
      photo: '/media/demo/cafe-window.webp',
      artwork: 'rainy-cafe',
      alt: 'Two ceramic cups by a rainy coastal window',
      caption: 'That window table',
      stamp: '01',
    },
    {
      id: 'snap-2',
      photo: '/media/demo/train-book.webp',
      artwork: 'evening-train',
      alt: 'Open book with a folded receipt on a train ledge',
      caption: 'Receipt saved in Chapter Four',
      stamp: '02',
    },
    {
      id: 'snap-3',
      photo: '/media/demo/promenade-dusk.webp',
      artwork: 'dusk-horizon',
      alt: 'Quiet twilight seaside promenade bench',
      caption: 'Before the harbour lights faded',
      stamp: '03',
    },
  ],
  garden: {
    heading: 'Then you came along.',
    prompt: 'Touch anywhere along the grass to plant another stem.',
    revealLine: 'This is what you did to my world.',
    keepsakeCaption: 'The path down toward the sea',
    keepsakeArtwork: 'meadow-walk',
    keepsakePhoto: '/media/demo/meadow-keepsake.webp',
  },
  diary: {
    coverTitle: 'Saved From That Evening',
    coverSubtitle: 'Three prints, a folded receipt & small things worth keeping',
    bookmarkText: 'Open the book',
    memories: [
      {
        id: 'mem-cafe-window',
        title: 'Both Cups Away From the Edge',
        date: 'Afternoon',
        photo: '/media/demo/cafe-window.webp',
        artwork: 'rainy-cafe',
        alt: 'Two ceramic cups set carefully back from the edge of a weathered wooden café table beside a rainy coastal window',
        caption: 'By the window facing the breakwater',
        story:
          'We stepped inside only to wait out a light shower and stayed until the fogged panes turned blue. I tied the red thread from the pastry box around my spoon just to stop fidgeting while I listened.',
        note: 'Order the warm ginger cake again next monsoon.',
        layout: 'landscape-left',
      },
      {
        id: 'mem-train-book',
        title: 'A Receipt Inside the Chapter',
        date: 'Late Afternoon',
        photo: '/media/demo/train-book.webp',
        artwork: 'evening-train',
        alt: 'Open clothbound paperback resting on a wooden train ledge with a folded café receipt and oxblood ribbon bookmark',
        caption: 'Tucked flat between pages 84 and 85',
        story:
          'You read me one underlined sentence while the hills drifted past outside the window. The ink on the café receipt has already started fading, which somehow makes it even dearer to keep.',
        note: 'Ticket stub still tucked inside the jacket pocket.',
        layout: 'receipt-tucked',
      },
      {
        id: 'mem-promenade-dusk',
        title: 'Two Paper Cups at Blue Hour',
        date: 'Evening',
        photo: '/media/demo/promenade-dusk.webp',
        artwork: 'dusk-horizon',
        alt: 'Weathered wooden bench along a dark coastal railing with two paper cups and a red ribbon under a crescent moon',
        caption: 'Harbour lights coming on across the bay',
        story:
          'Nobody else was out on the promenade yet. We watched the first pale crescent hold steady over the water, finished the last warm sip, and left nothing behind except how quiet the whole week suddenly felt.',
        layout: 'wide-horizon',
      },
    ],
  },
  littleThings: {
    heading: 'Saved in the back pocket',
    subheading: 'Three small things worth unfolding.',
    pocketLabel: 'Pull a note',
    slips: [
      {
        id: 'slip-1',
        number: '01 / 03',
        text: 'You always save the crunchiest fry for last.',
        footnote: 'Every single time.',
      },
      {
        id: 'slip-2',
        number: '02 / 03',
        text: 'You pause mid-sentence just to watch a dog sleeping in the afternoon sun.',
      },
      {
        id: 'slip-3',
        number: '03 / 03',
        text: 'You remember how everyone takes their tea after hearing it exactly once.',
        footnote: 'Less sugar, crushed ginger.',
      },
    ],
  },
  quietPhoto: {
    photo: '/media/demo/promenade-dusk.webp',
    artwork: 'dusk-horizon',
    alt: 'Quiet blue-hour seaside promenade seen from a weathered bench with two paper cups and an oxblood ribbon under a pale crescent moon',
    focalPoint: { x: 50, y: 62 },
    caption: 'In the quiet timing of your life, I found my favourite light.',
    captionPlacement: 'overlay-safe',
    constellationHeading: 'Three small stars above the bay',
    stars: [
      {
        id: 'star-1',
        label: 'Star 1 — Warmth',
        xPercent: 21,
        yPercent: 22,
        magnitude: 'medium',
        title: 'The way you soften a room',
        body: 'People exhale a little easier when you sit down. You listen with your whole attention, never just waiting for your turn to speak.',
      },
      {
        id: 'star-2',
        label: 'Star 2 — Wonder',
        xPercent: 48,
        yPercent: 14,
        magnitude: 'bright',
        title: 'How easily you spot beauty',
        body: 'Clean cotton after rain, the tilt of a crescent moon, cardamom warming on the stove — you notice everything others rush past.',
      },
      {
        id: 'star-3',
        label: 'Star 3 — Home',
        xPercent: 68,
        yPercent: 25,
        magnitude: 'medium',
        title: 'Where the noise settles down',
        body: 'No matter how tangled the week feels, ten quiet minutes beside you makes the whole map readable again.',
      },
    ],
  },
  wish: {
    heading: 'Make a wish',
    prompt: 'When you are ready, blow out the candle.',
    afterBlowLine: 'Here’s to another year of you.',
  },
  message: {
    heading: 'Happy birthday, my love',
    writtenNote: [
      'Thank you for being gentler with the world than it remembers to be with itself — and for making ordinary evenings feel worth saving on film.',
      'I hope this year gives back every small kindness you keep tucking quietly into other people’s days.',
    ],
    signature: 'Yours always, Aarav',
    voice: {
      transcript:
        'Happy birthday, my love. Take a slow breath tonight, keep whatever page feels warm, and remember how deeply you are loved.',
    },
  },
  closing: {
    headline: 'Here’s to another year of you.',
    wishLine: 'Every flower below grew from the meadow you planted.',
    subline: 'Saved slowly, kept close.',
    signature: 'Yours always, Aarav',
  },
  audio: {
    musicTitle: 'Paper Waltz (Music Box)',
    musicArtist: 'Original synthesized motif',
  },
};
