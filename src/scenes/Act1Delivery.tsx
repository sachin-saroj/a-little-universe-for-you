import React, { useEffect, useRef, useState } from 'react';
import type { GiftContent } from '../content/gift';
import { WaxSeal } from '../components/art/Botanicals';
import { ButterflyMotif } from '../components/art/ButterflyMotif';
import { Link003 } from '@/components/ui/skiper-ui/skiper40';
import type { SoundState } from '../audio/soundEngine';

export type DeliveryPhase = 'sealed' | 'depressed' | 'flap-open' | 'insert-rise' | 'opened';

interface Act1DeliveryProps {
  content: GiftContent;
  opened: boolean;
  soundState: SoundState;
  reducedMotion: boolean;
  onToggleSound: () => void;
  onOpenComplete: () => void;
  onSkip: () => void;
  onPaperFoley: () => void;
}

/**
 * Act I — Someone saved this for you.
 * Asymmetric sunlit tabletop still life: expressive two-line dedication on the left,
 * handmade muted-rose envelope resting on two uneven papers, tucked café photo edge,
 * real painted botanical sprig tucked underneath, scalloped butterfly stamp, and wax seal.
 */
export const Act1Delivery: React.FC<Act1DeliveryProps> = ({
  content,
  opened,
  soundState,
  reducedMotion,
  onToggleSound,
  onOpenComplete,
  onSkip,
  onPaperFoley,
}) => {
  const [phase, setPhase] = useState<DeliveryPhase>(opened ? 'opened' : 'sealed');
  const timersRef = useRef<number[]>([]);
  const openingRef = useRef(false);

  useEffect(() => {
    if (!opened) {
      openingRef.current = false;
      setPhase('sealed');
    } else {
      setPhase('opened');
    }
  }, [opened]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const handleOpen = () => {
    if (openingRef.current || phase !== 'sealed') return;
    openingRef.current = true;
    onPaperFoley();

    if (reducedMotion) {
      setPhase('opened');
      onOpenComplete();
      return;
    }

    // 100ms seal press -> 500ms flap hinge -> 680ms insert slide -> settle
    setPhase('depressed');
    timersRef.current.push(
      window.setTimeout(() => setPhase('flap-open'), 100),
      window.setTimeout(() => setPhase('insert-rise'), 600),
      window.setTimeout(() => {
        setPhase('opened');
        onOpenComplete();
      }, 1280),
    );
  };

  const handleSkip = () => {
    clearTimers();
    openingRef.current = true;
    setPhase('opened');
    onSkip();
  };

  const isFlapOpen = phase === 'flap-open' || phase === 'insert-rise' || phase === 'opened';
  const isInsertRising = phase === 'insert-rise' || phase === 'opened';

  return (
    <section
      id="scene-delivery"
      className={`act act-delivery phase-${phase}`}
      aria-label="Birthday parcel delivery"
    >
      {/* Soft diagonal window sunlight falling from upper left */}
      <div className="tabletop-sunbeam" aria-hidden="true" />

      {/* Quiet top bar: subtle postmark + discreet sound switch */}
      <div className="act1-topbar">
        <div className="act1-postmark" aria-label={`Postmark ${content.postmarkDate}`}>
          <span>{content.postmarkCity}</span>
          <span aria-hidden="true">·</span>
          <span>{content.postmarkDate}</span>
        </div>

        <button
          type="button"
          className="quiet-sound-switch"
          aria-pressed={soundState === 'playing'}
          aria-label={
            soundState === 'playing'
              ? 'Mute background music box'
              : 'Play gentle background music box'
          }
          onClick={onToggleSound}
        >
          <span className="sound-dot" aria-hidden="true" />
          <span>{soundState === 'playing' ? 'Sound on' : soundState === 'blocked' ? 'Tap for sound' : 'Sound off'}</span>
        </button>
      </div>

      {/* Asymmetric two-column tabletop composition */}
      <div className="act1-grid">
        <header className="act1-dedication">
          <h1 className="act1-title">
            <span>{content.hero.deliveryLine1}</span>
            <span className="act1-title-accent">{content.hero.deliveryLine2}</span>
          </h1>
          {content.birthdayLabel ? (
            <p className="act1-age-label">{content.birthdayLabel}</p>
          ) : null}

          <div className="act1-secondary-action">
            {phase === 'sealed' ? (
              <button
                type="button"
                className="quiet-text-link"
                onClick={handleSkip}
                data-testid="skip-delivery-btn"
              >
                Skip motion
              </button>
            ) : (
              <Link003 href="#scene-card" className="quiet-text-link skiper-link-plain">
                Unfold the parcel ↓
              </Link003>
            )}
          </div>
        </header>

        <div className="act1-parcel-cluster">
          {/* Painted botanical sprig tucked with stem physically under the envelope */}
          <img
            src="/media/demo/botanical-sprig.webp"
            alt=""
            aria-hidden="true"
            className="act1-sprig"
            width={240}
            height={320}
          />

          {/* Edge of a saved photograph peeking out from behind the lower-left envelope */}
          <div className="act1-peek-photo" aria-hidden="true">
            <img
              src={content.hero.polaroidPhoto ?? '/media/demo/cafe-window.webp'}
              alt=""
              width={220}
              height={165}
            />
          </div>

          {/* Two slightly uneven backing papers beneath the rose envelope */}
          <div className="act1-underpaper act1-underpaper-a" aria-hidden="true" />
          <div className="act1-underpaper act1-underpaper-b" aria-hidden="true" />

          {/* Entire handmade rose envelope is a real semantic button */}
          <button
            type="button"
            className={`rose-envelope-btn ${phase === 'depressed' ? 'is-depressed' : ''}`}
            onClick={handleOpen}
            disabled={phase !== 'sealed'}
            aria-label="Break the wax seal and open your birthday envelope"
            data-testid="open-envelope-btn"
          >
            <span className="rose-env-back" aria-hidden="true" />

            {/* Paper insert rising cleanly from behind front pocket */}
            <span
              className={`rose-env-insert ${isInsertRising ? 'insert-risen' : ''}`}
              aria-hidden="true"
            >
              <span className="insert-for">For {content.recipient}</span>
              <span className="insert-script">{content.hero.cardHeadlineLine1}</span>
            </span>

            {/* Front pocket triangles occlude the rising insert */}
            <span className="rose-env-left" aria-hidden="true" />
            <span className="rose-env-right" aria-hidden="true" />
            <span className="rose-env-bottom" aria-hidden="true" />

            {/* Top physical hinged flap */}
            <span
              className={`rose-env-flap ${isFlapOpen ? 'flap-lifted' : ''}`}
              aria-hidden="true"
            />

            {/* Recipient handwritten name in lower left */}
            <span className="rose-env-address" aria-hidden="true">
              <span className="rose-env-to">For</span>
              <span className="rose-env-name">{content.recipient}</span>
            </span>

            {/* Scalloped butterfly postage stamp + imperfect cancellation lines */}
            <span className="rose-env-stamp" aria-hidden="true">
              <span className="rose-env-stamp-inner">
                <ButterflyMotif
                  variant="stamp"
                  size={44}
                  className={isFlapOpen ? 'stamp-empty' : ''}
                />
              </span>
            </span>
            <svg
              viewBox="0 0 96 42"
              fill="none"
              aria-hidden="true"
              className="rose-env-cancel-ink"
            >
              <path d="M2 10 Q24 4 46 11 T94 10" stroke="rgba(53,39,41,0.44)" strokeWidth="1.2" />
              <path d="M4 21 Q26 15 48 22 T94 21" stroke="rgba(53,39,41,0.38)" strokeWidth="1.1" />
              <path d="M2 32 Q24 26 46 33 T94 31" stroke="rgba(53,39,41,0.34)" strokeWidth="1.0" />
            </svg>

            {/* Embossed oxblood wax seal */}
            <span className="rose-env-seal" aria-hidden="true">
              <WaxSeal pressed={phase === 'depressed'} size={86} />
            </span>

            {/* Single quiet handwritten cue beside the seal */}
            {phase === 'sealed' ? (
              <span className="seal-cue-hand" aria-hidden="true">
                Open me
              </span>
            ) : null}
          </button>

          {/* Blue butterfly unfolding from the stamp into clear sky */}
          <span
            className={`act1-butterfly-flight ${isFlapOpen ? 'butterfly-freed' : ''}`}
            aria-hidden="true"
          >
            <ButterflyMotif variant="alive" size={44} flapping={isFlapOpen && !reducedMotion} />
          </span>
        </div>
      </div>
    </section>
  );
};
