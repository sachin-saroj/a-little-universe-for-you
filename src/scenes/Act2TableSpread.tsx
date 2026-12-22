import React, { useEffect, useRef, useState } from 'react';
import type { FilmFrame, GiftContent } from '../content/gift';
import { ButterflyMotif } from '../components/art/ButterflyMotif';
import { MemoryMedia } from '../components/art/Vignettes';
import type { SoundState } from '../audio/soundEngine';

interface Act2TableSpreadProps {
  content: GiftContent;
  soundState: SoundState;
  unlocked: boolean;
  reducedMotion: boolean;
  resetToken: number;
  onToggleSound: () => void;
  onPaperFoley: () => void;
}

/**
 * Act II — What fell out of the envelope.
 * Faint pale-mint picnic linen tabletop holding real painted props:
 * partially exposed vinyl & sleeve (upper right), vintage instant camera feeding
 * out developing prints (lower left), large taped Polaroid opening into a card,
 * and textured ivory letter stationery with angled film strip & pressed cutting.
 */
export const Act2TableSpread: React.FC<Act2TableSpreadProps> = ({
  content,
  soundState,
  unlocked,
  reducedMotion,
  resetToken,
  onToggleSound,
  onPaperFoley,
}) => {
  const [cardOpen, setCardOpen] = useState(false);
  const [snapIndex, setSnapIndex] = useState(-1);
  const [developing, setDeveloping] = useState(false);
  const [folded, setFolded] = useState(false);
  const [activeFrame, setActiveFrame] = useState<FilmFrame | null>(null);

  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const devTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setCardOpen(false);
    setSnapIndex(-1);
    setDeveloping(false);
    setFolded(false);
    setActiveFrame(null);
  }, [resetToken]);

  useEffect(() => {
    return () => {
      if (devTimerRef.current !== null) window.clearTimeout(devTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!activeFrame && !cardOpen) return;
    if (activeFrame) closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (activeFrame) setActiveFrame(null);
        else if (cardOpen) setCardOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (activeFrame) lastTriggerRef.current?.focus();
    };
  }, [activeFrame, cardOpen]);

  const deck = content.cameraDeck;
  const activeSnap = snapIndex >= 0 && snapIndex < deck.length ? deck[snapIndex] : null;

  const handleShutter = () => {
    if (deck.length === 0) return;
    onPaperFoley();
    setSnapIndex((prev) => (prev + 1) % deck.length);
    if (!reducedMotion) {
      setDeveloping(true);
      if (devTimerRef.current !== null) window.clearTimeout(devTimerRef.current);
      devTimerRef.current = window.setTimeout(() => setDeveloping(false), 650);
    }
  };

  return (
    <section
      id="scene-card"
      className={`act act-spread ${unlocked ? 'spread-unlocked' : ''}`}
      aria-labelledby="act2-dedication"
    >
      {/* Part A: Loose mint-linen tabletop with Polaroid, Vinyl Sleeve & Instant Camera */}
      <div className="spread-table">
        {/* Hand-inked dedication */}
        <header className="spread-header">
          <h2 id="act2-dedication" className="spread-dedication">
            <span>{content.hero.cardHeadlineLine1}</span>{' '}
            <span className="spread-dedication-script">
              {content.hero.cardHeadlineLine2}
              <span className="spread-butterfly" aria-hidden="true">
                <ButterflyMotif
                  variant="alive"
                  size={34}
                  flapping={unlocked && !reducedMotion}
                  rotation={-10}
                />
              </span>
            </span>
          </h2>
        </header>

        {/* Tactile object stage: zero dashboard rows or label boxes */}
        <div className="spread-objects">
          {/* Upper right: partially exposed vinyl sleeve & record */}
          <button
            type="button"
            className={`object-vinyl-btn ${soundState === 'playing' ? 'is-playing' : ''}`}
            onClick={onToggleSound}
            aria-pressed={soundState === 'playing'}
            aria-label={
              soundState === 'playing'
                ? `Pause ${content.audio.musicTitle}`
                : `Play ${content.audio.musicTitle}`
            }
            data-testid="vinyl-toggle-btn"
          >
            <img
              src="/media/demo/prop-vinyl-sleeve.webp"
              alt=""
              className="object-vinyl-img"
              width={440}
              height={330}
              loading="lazy"
            />
            <span className="object-tooltip">
              {soundState === 'playing' ? 'Pause music' : 'Play music'}
            </span>
          </button>

          {/* Center-left hero: large taped Polaroid opening into birthday card */}
          <div className="object-polaroid-zone">
            {!cardOpen ? (
              <button
                type="button"
                className="spread-polaroid-btn"
                onClick={() => {
                  onPaperFoley();
                  setCardOpen(true);
                }}
                aria-expanded={false}
                data-testid="open-card-btn"
              >
                <span className="masking-tape masking-tape-top" aria-hidden="true" />
                <span className="polaroid-sheet">
                  <MemoryMedia
                    artwork={content.hero.polaroidArtwork}
                    photo={content.hero.polaroidPhoto}
                    alt={content.hero.polaroidCaption}
                    className="spread-polaroid-img"
                    eager
                  />
                  <span className="polaroid-hand-caption">{content.hero.polaroidCaption}</span>
                </span>
                <span className="object-hint">{content.hero.cardCoverCaption}</span>
              </button>
            ) : (
              <div
                className="unfolded-note-card"
                role="region"
                aria-label="Birthday card note"
                data-testid="open-card-panel"
              >
                <div className="unfolded-note-photo">
                  <MemoryMedia
                    artwork={content.hero.polaroidArtwork}
                    photo={content.hero.polaroidPhoto}
                    alt={content.hero.polaroidCaption}
                    className="spread-polaroid-img"
                  />
                </div>
                <div className="unfolded-note-prose">
                  <p className="unfolded-greeting">{content.hero.cardInsideGreeting}</p>
                  {content.hero.cardInsideBody.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                  <p className="unfolded-signoff">
                    {content.hero.cardInsideSignOff}{' '}
                    <span className="script-accent">{content.sender}</span>
                  </p>
                  <button
                    type="button"
                    className="quiet-text-link"
                    onClick={() => {
                      onPaperFoley();
                      setCardOpen(false);
                    }}
                    data-testid="close-card-btn"
                  >
                    Fold card
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Lower edge: painted vintage instant camera feeding out developing prints */}
          <div className="object-camera-zone">
            <button
              type="button"
              className="object-camera-btn"
              onClick={handleShutter}
              aria-label={
                activeSnap
                  ? `Take another print (${snapIndex + 1} of ${deck.length})`
                  : 'Press camera shutter to print a memory'
              }
              data-testid="camera-shutter-btn"
            >
              <img
                src="/media/demo/prop-camera.webp"
                alt=""
                className="object-camera-img"
                width={320}
                height={320}
                loading="lazy"
              />
              <span className="object-hint">Take a print</span>
            </button>

            {activeSnap ? (
              <figure
                className={`camera-eject-print ${developing ? 'is-developing' : ''}`}
                aria-live="polite"
                data-testid="printed-snapshot"
              >
                <MemoryMedia
                  artwork={activeSnap.artwork}
                  photo={activeSnap.photo}
                  alt={activeSnap.alt}
                  className="eject-print-img"
                />
                <figcaption className="eject-print-caption">{activeSnap.caption}</figcaption>
              </figure>
            ) : null}
          </div>
        </div>
      </div>

      {/* Part B: Textured ivory letter stationery, angled film strip & pressed botanical cutting */}
      <div id="scene-letter" className="letter-stationery-zone">
        <div className="letter-sheet-grid">
          <div className="letter-primary-col">
            {!folded ? (
              <article className="torn-letter-paper" data-testid="letter-paper">
                <div className="letter-fold-crease" aria-hidden="true" />
                <div className="letter-head-row">
                  <p className="letter-salutation">{content.letter.salutation}</p>
                  <span className="letter-stamp-date">{content.postmarkDate}</span>
                </div>

                <div className="letter-prose">
                  {content.letter.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <footer className="letter-sign-area">
                  <p className="letter-closing-line">{content.letter.closing}</p>
                  <p className="letter-sign-script script-accent">{content.letter.signature}</p>
                  {content.letter.postscript ? (
                    <p className="letter-ps-note">{content.letter.postscript}</p>
                  ) : null}
                </footer>

                <button
                  type="button"
                  className="quiet-text-link letter-fold-action"
                  onClick={() => {
                    onPaperFoley();
                    setFolded(true);
                  }}
                  data-testid="fold-letter-btn"
                >
                  Fold this letter
                </button>
              </article>
            ) : (
              <div className="folded-letter-tab" data-testid="letter-pocket">
                <ButterflyMotif variant="stamp" size={32} />
                <p>Folded gently inside the parcel.</p>
                <button
                  type="button"
                  className="quiet-text-link"
                  onClick={() => {
                    onPaperFoley();
                    setFolded(false);
                  }}
                  data-testid="reopen-letter-btn"
                >
                  Open again
                </button>
              </div>
            )}
          </div>

          {/* Taped angled 35mm film strip + painted botanical cutting crossing margin */}
          <aside className="film-cluster" aria-label="Contact strip from the same evening">
            <span className="masking-tape masking-tape-film" aria-hidden="true" />
            <div className="angled-film-strip" role="list">
              {content.letter.filmFrames.map((frame) => (
                <button
                  key={frame.id}
                  type="button"
                  role="listitem"
                  className="film-cut-btn"
                  onClick={(event) => {
                    lastTriggerRef.current = event.currentTarget;
                    onPaperFoley();
                    setActiveFrame(frame);
                  }}
                  aria-label={`Inspect frame ${frame.label}: ${frame.caption}`}
                >
                  <MemoryMedia
                    artwork={frame.artwork}
                    photo={frame.photo}
                    alt={frame.alt}
                    className="film-cut-media"
                  />
                  <span className="film-cut-num" aria-hidden="true">
                    {frame.label}
                  </span>
                </button>
              ))}
            </div>
            <img
              src="/media/demo/botanical-sprig.webp"
              alt=""
              aria-hidden="true"
              className="film-pressed-sprig"
              width={160}
              height={213}
              loading="lazy"
            />
          </aside>
        </div>
      </div>

      {/* Film frame modal with Escape + focus return */}
      {activeFrame ? (
        <div
          className="modal-scrim"
          role="dialog"
          aria-modal="true"
          aria-labelledby="film-dialog-heading"
          onClick={() => setActiveFrame(null)}
          data-testid="film-dialog"
        >
          <div className="modal-print-sheet" onClick={(e) => e.stopPropagation()}>
            <MemoryMedia
              artwork={activeFrame.artwork}
              photo={activeFrame.photo}
              alt={activeFrame.alt}
              className="modal-print-img"
            />
            <div className="modal-print-text">
              <p id="film-dialog-heading" className="modal-print-date">
                Frame {activeFrame.label}
                {activeFrame.date ? ` · ${activeFrame.date}` : ''}
              </p>
              <p>{activeFrame.caption}</p>
              <button
                ref={closeBtnRef}
                type="button"
                className="quiet-text-link"
                onClick={() => setActiveFrame(null)}
                data-testid="close-film-dialog-btn"
              >
                Close print
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Deckled torn-paper lower edge leading seamlessly into Act III Meadow */}
      <div className="torn-edge-bottom" aria-hidden="true" />
    </section>
  );
};
