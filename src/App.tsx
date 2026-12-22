import { useCallback, useEffect, useRef, useState } from 'react';
import { giftContent } from './content/gift';
import { SoundEngine, type SoundState } from './audio/soundEngine';
import { INITIAL_MEADOW_PLANTS, type PlantSpec } from './lib/botanicalSpecs';
import { Act1Delivery } from './scenes/Act1Delivery';
import { Act2TableSpread } from './scenes/Act2TableSpread';
import { Act3Meadow } from './scenes/Act3Meadow';
import { Act4Diary } from './scenes/Act4Diary';
import { Act5Night } from './scenes/Act5Night';

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [soundState, setSoundState] = useState<SoundState>('off');
  const [resetToken, setResetToken] = useState(0);
  const [plantedFlowers, setPlantedFlowers] = useState<PlantSpec[]>(INITIAL_MEADOW_PLANTS);
  const [showFloatingSound, setShowFloatingSound] = useState(false);
  const soundEngineRef = useRef<SoundEngine | null>(null);

  useEffect(() => {
    const engine = new SoundEngine(giftContent.audio.musicPath, setSoundState);
    soundEngineRef.current = engine;

    const handleVisibility = () => {
      engine.handleVisibilityChange(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      engine.dispose();
      soundEngineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const target = document.getElementById('scene-delivery');
    if (!target || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setShowFloatingSound(entry ? !entry.isIntersecting : false),
      { threshold: 0.12 },
    );
    obs.observe(target);
    return () => obs.disconnect();
  }, []);

  const handleToggleSound = useCallback(() => {
    void soundEngineRef.current?.toggle();
  }, []);

  const handlePaperFoley = useCallback(() => {
    soundEngineRef.current?.playPaperFoley();
  }, []);

  const handleChime = useCallback((freq: number) => {
    soundEngineRef.current?.playChime(freq);
  }, []);

  const handleVoicePlayingChange = useCallback((playing: boolean) => {
    soundEngineRef.current?.setDucked(playing);
  }, []);

  const scrollToScene = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [reducedMotion],
  );

  const handleOpenComplete = useCallback(() => {
    setEnvelopeOpened(true);
  }, []);

  const handleSkipDelivery = useCallback(() => {
    setEnvelopeOpened(true);
    scrollToScene('scene-card');
  }, [scrollToScene]);

  const handleReplay = useCallback(() => {
    setEnvelopeOpened(false);
    setPlantedFlowers(INITIAL_MEADOW_PLANTS);
    setResetToken((prev) => prev + 1);
    soundEngineRef.current?.setDucked(false);
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [reducedMotion]);

  const handleKeepLetterPrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="parcel-shell">
      <a href="#scene-card" className="skip-link">
        Skip to parcel contents
      </a>

      {showFloatingSound ? (
        <button
          type="button"
          className="floating-sound-pill"
          aria-pressed={soundState === 'playing'}
          aria-label={soundState === 'playing' ? 'Mute music box' : 'Play music box'}
          onClick={handleToggleSound}
        >
          <span className="sound-dot" aria-hidden="true" />
          <span>{soundState === 'playing' ? 'On' : 'Off'}</span>
        </button>
      ) : null}

      <main className="parcel-main">
        <Act1Delivery
          content={giftContent}
          opened={envelopeOpened}
          soundState={soundState}
          reducedMotion={reducedMotion}
          onToggleSound={handleToggleSound}
          onOpenComplete={handleOpenComplete}
          onSkip={handleSkipDelivery}
          onPaperFoley={handlePaperFoley}
        />

        <Act2TableSpread
          content={giftContent}
          soundState={soundState}
          unlocked={envelopeOpened}
          reducedMotion={reducedMotion}
          resetToken={resetToken}
          onToggleSound={handleToggleSound}
          onPaperFoley={handlePaperFoley}
        />

        <Act3Meadow
          content={giftContent}
          reducedMotion={reducedMotion}
          resetToken={resetToken}
          plants={plantedFlowers}
          onPlantsChange={setPlantedFlowers}
          onPaperFoley={handlePaperFoley}
        />

        <Act4Diary
          content={giftContent}
          reducedMotion={reducedMotion}
          resetToken={resetToken}
          onPaperFoley={handlePaperFoley}
        />

        <Act5Night
          content={giftContent}
          plantedFlowers={plantedFlowers}
          reducedMotion={reducedMotion}
          resetToken={resetToken}
          onStarChime={handleChime}
          onBlowChime={() => handleChime(440)}
          onVoicePlayingChange={handleVoicePlayingChange}
          onReplay={handleReplay}
          onKeepLetterPrint={handleKeepLetterPrint}
        />
      </main>

      {/* Dedicated clean print-only letter copy */}
      <article className="print-letter-only" aria-hidden="true">
        <p className="print-date">{giftContent.postmarkDate}</p>
        <h1>
          {giftContent.hero.cardHeadlineLine1} {giftContent.hero.cardHeadlineLine2}
        </h1>
        <p className="print-salutation">{giftContent.letter.salutation}</p>
        {giftContent.letter.paragraphs.map((para, idx) => (
          <p key={idx} className="print-paragraph">
            {para}
          </p>
        ))}
        <p className="print-closing">{giftContent.letter.closing}</p>
        <p className="print-signature">{giftContent.letter.signature}</p>
        {giftContent.letter.postscript ? (
          <p className="print-ps">{giftContent.letter.postscript}</p>
        ) : null}
      </article>
    </div>
  );
}
