import React, { useEffect, useRef, useState } from 'react';
import type { GiftContent } from '../content/gift';
import { FlowerHead } from '../components/art/Botanicals';
import type { PlantSpec } from '../lib/botanicalSpecs';
import { ButterflyMotif } from '../components/art/ButterflyMotif';
import { LakesideWishCanvas, type WishPhase } from '../components/LakesideWishCanvas';
import { Link000, Link003 } from '@/components/ui/skiper-ui/skiper40';

interface Act5NightProps {
  content: GiftContent;
  plantedFlowers: PlantSpec[];
  reducedMotion: boolean;
  resetToken: number;
  onStarChime: (freq: number) => void;
  onBlowChime: () => void;
  onVoicePlayingChange: (playing: boolean) => void;
  onReplay: () => void;
  onKeepLetterPrint: () => void;
}

const STAR_FREQS = [523.25, 659.25, 783.99];

/**
 * Act V — The night in the last photo.
 * 1. Living lakeside evening canvas (water reflections synced to moon & harbour lights,
 *    drifting ripples, motes, and replayable "Light up the sky" heart spark bloom).
 * 2. Three interactive stars living directly inside the actual sky.
 * 3. Candlelit cake with flame base pixel-locked to measured wick (50.1%, 37.2%).
 * 4. Final signed closing letter genuinely HIDDEN (unfocusable & aria-hidden) until the
 *    candle is blown out — preventing premature disclosure!
 */
export const Act5Night: React.FC<Act5NightProps> = ({
  content,
  plantedFlowers,
  reducedMotion,
  resetToken,
  onStarChime,
  onBlowChime,
  onVoicePlayingChange,
  onReplay,
  onKeepLetterPrint,
}) => {
  const [activeStarId, setActiveStarId] = useState<string | null>(null);
  const [showAllStarText, setShowAllStarText] = useState(false);
  const [lit, setLit] = useState(true);
  const [letterRevealed, setLetterRevealed] = useState(false);
  const [wishTrigger, setWishTrigger] = useState(0);
  const [wishPhase, setWishPhase] = useState<WishPhase>('idle');

  const audioPath = content.message.voice.audioPath;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [voiceTime, setVoiceTime] = useState(0);
  const [voiceDuration, setVoiceDuration] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [audioError, setAudioError] = useState(false);

  useEffect(() => {
    setActiveStarId(null);
    setShowAllStarText(false);
    setLit(true);
    setLetterRevealed(false);
    setWishTrigger(0);
    setWishPhase('idle');
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setVoicePlaying(false);
    setVoiceTime(0);
    setShowTranscript(false);
    setAudioError(false);
    onVoicePlayingChange(false);
  }, [resetToken, onVoicePlayingChange]);

  const stars = content.quietPhoto.stars;
  const activeStar = stars.find((s) => s.id === activeStarId) ?? null;

  const handleToggleCandle = () => {
    if (lit) {
      setLit(false);
      setLetterRevealed(true);
      onBlowChime();
    } else {
      setLit(true);
    }
  };

  const handleLightSky = () => {
    setWishTrigger((n) => n + 1);
    onStarChime(659.25);
  };

  const handleToggleVoice = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (voicePlaying) {
      audio.pause();
      setVoicePlaying(false);
      onVoicePlayingChange(false);
      return;
    }
    try {
      await audio.play();
      setVoicePlaying(true);
      onVoicePlayingChange(true);
    } catch {
      setAudioError(true);
      setVoicePlaying(false);
      onVoicePlayingChange(false);
    }
  };

  const leftIsland = plantedFlowers.slice(0, 5);
  const rightIsland = plantedFlowers.slice(Math.max(1, plantedFlowers.length - 5));

  return (
    <section
      id="scene-dusk"
      className={`act act-night ${lit ? 'candle-is-lit' : 'candle-is-out'} ${
        letterRevealed ? 'letter-is-revealed' : 'letter-is-sealed'
      }`}
      aria-label="Living evening lake, birthday wish and closing letter"
    >
      {/* Part A: Continuously living lakeside scene with Canvas reflections & "Light up the sky" */}
      <div className="promenade-sky-stage">
        <img
          src={content.quietPhoto.photo ?? '/media/demo/promenade-dusk.webp'}
          alt={content.quietPhoto.alt}
          className="promenade-backdrop-img"
          loading="lazy"
          width={1440}
          height={810}
        />

        <LakesideWishCanvas
          wishTrigger={wishTrigger}
          candleOut={!lit}
          reducedMotion={reducedMotion}
          onWishPhaseChange={setWishPhase}
        />

        <p className="promenade-sky-quote">{content.quietPhoto.caption}</p>

        {/* Subtle constellation lines connecting the 3 sky stars */}
        <svg
          viewBox="0 0 100 50"
          preserveAspectRatio="none"
          className="promenade-constellation-svg"
          aria-hidden="true"
          focusable="false"
        >
          {stars.slice(0, -1).map((star, idx) => {
            const next = stars[idx + 1];
            if (!next) return null;
            return (
              <line
                key={`${star.id}-${next.id}`}
                x1={star.xPercent}
                y1={star.yPercent * 0.5}
                x2={next.xPercent}
                y2={next.yPercent * 0.5}
                stroke="rgba(255,215,177,0.34)"
                strokeWidth="0.18"
                strokeDasharray="0.9 1.1"
              />
            );
          })}
        </svg>

        {stars.map((star, idx) => {
          const isSelected = star.id === activeStarId;
          return (
            <button
              key={star.id}
              type="button"
              className={`sky-star-btn ${star.magnitude === 'bright' ? 'is-bright' : ''} ${
                isSelected ? 'is-selected' : ''
              }`}
              style={{ left: `${star.xPercent}%`, top: `${star.yPercent}%` }}
              aria-pressed={isSelected}
              aria-label={`${star.label}: ${star.title}`}
              onClick={() => {
                setActiveStarId((prev) => (prev === star.id ? null : star.id));
                onStarChime(STAR_FREQS[idx % STAR_FREQS.length] ?? 587.33);
              }}
              data-testid={`star-btn-${idx + 1}`}
            >
              <span className="sky-star-dot" aria-hidden="true" />
            </button>
          );
        })}

        {activeStar ? (
          <article className="sky-star-note" aria-live="polite" data-testid="star-note-card">
            <h3>{activeStar.title}</h3>
            <p>{activeStar.body}</p>
            <button
              type="button"
              className="night-inline-link"
              onClick={() => setActiveStarId(null)}
            >
              Close
            </button>
          </article>
        ) : null}
      </div>

      {/* Quiet controls strip beneath lake horizon: "Light up the sky" + accessible text alternative */}
      <div className="lake-wish-bar">
        <button
          type="button"
          className="lake-sky-btn"
          onClick={handleLightSky}
          data-testid="light-sky-btn"
        >
          {wishPhase === 'rising' || wishPhase === 'blooming'
            ? 'Make a quiet wish…'
            : 'Light up the sky'}
        </button>

        <button
          type="button"
          className="night-inline-link"
          aria-expanded={showAllStarText}
          onClick={() => setShowAllStarText((p) => !p)}
        >
          {showAllStarText ? 'Hide star notes' : 'Read the three star notes'}
        </button>
      </div>

      {showAllStarText ? (
        <ul className="star-notes-list">
          {stars.map((s) => (
            <li key={s.id}>
              <strong>{s.title} —</strong> {s.body}
            </li>
          ))}
        </ul>
      ) : null}

      {/* Part B: Candlelit cake still life -> reveals signed closing letter ONLY after candle blows out */}
      <div id="scene-wish" className={`night-cake-closing ${letterRevealed ? 'split-revealed' : 'centered-candle'}`}>
        <div className="cake-still-life-stage">
          <div className="cake-art-wrap" data-testid="cake-wrap">
            <img
              src="/media/demo/prop-cake.webp"
              alt="Handmade cream-frosted birthday cake with oxblood berries and a single taper candle on a blue-rimmed porcelain plate"
              className="painted-cake-img"
              loading="lazy"
              width={820}
              height={820}
            />

            {/* Flame anchor mathematically pinned to measured wick top (50.1%, 37.2%) */}
            <div
              className="cake-live-flame-layer"
              data-testid="cake-flame-layer"
              aria-hidden="true"
            >
              <div className="cake-candle-halo" />
              <svg viewBox="0 0 60 100" className="cake-flame-svg" fill="none">
                <g className="live-flame-group">
                  <path
                    d="M30 28 C41 52 39 88 30 96 C21 88 19 52 30 28 Z"
                    fill="#F4A84E"
                  />
                  <path
                    d="M30 48 C35 64 34 86 30 92 C26 86 25 64 30 48 Z"
                    fill="#FFF3D2"
                  />
                </g>
                <path
                  d="M30 94 C24 76 38 62 31 44 C25 28 36 16 33 4"
                  stroke="#FFD7B1"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  className="live-smoke-path"
                />
              </svg>
            </div>
          </div>

          <p className="cake-prompt-line">
            {lit ? content.wish.prompt : content.wish.afterBlowLine}
          </p>

          <div className="cake-btn-row">
            <button
              type="button"
              className="night-wax-btn"
              onClick={handleToggleCandle}
              aria-pressed={!lit}
              data-testid="blow-candle-btn"
            >
              {lit ? 'Blow out the candle' : 'Light it again'}
            </button>
            {!letterRevealed ? (
              <button
                type="button"
                className="night-inline-link"
                onClick={() => setLetterRevealed(true)}
                data-testid="reveal-letter-skip-btn"
              >
                Read final note
              </button>
            ) : null}
          </div>
        </div>

        {/* Final signed closing letter — genuinely hidden & unfocusable until candle is blown out! */}
        <div
          id="scene-closing"
          className="closing-signed-letter"
          hidden={!letterRevealed}
          aria-hidden={!letterRevealed}
          data-testid="final-letter"
        >
          <h2 className="closing-dedication">
            <span>{content.hero.cardHeadlineLine1}</span>
            <span>{content.hero.cardHeadlineLine2}</span>
          </h2>

          <div className="closing-prose">
            {content.message.writtenNote.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {audioPath && !audioError ? (
            <div className="night-voice-player" aria-label="Voice note">
              <audio
                ref={audioRef}
                src={audioPath}
                preload="none"
                onLoadedMetadata={(e) => setVoiceDuration(e.currentTarget.duration)}
                onTimeUpdate={(e) => setVoiceTime(e.currentTarget.currentTime)}
                onEnded={() => {
                  setVoicePlaying(false);
                  onVoicePlayingChange(false);
                }}
                onError={() => {
                  setAudioError(true);
                  setVoicePlaying(false);
                  onVoicePlayingChange(false);
                }}
              />
              <button type="button" className="night-inline-link" onClick={handleToggleVoice}>
                {voicePlaying ? 'Pause voice note' : 'Play voice note'}
              </button>
              <input
                type="range"
                min={0}
                max={voiceDuration > 0 ? voiceDuration : 1}
                step={0.1}
                value={voiceTime}
                aria-label="Voice note progress"
                onChange={(e) => {
                  if (audioRef.current) {
                    const v = Number(e.target.value);
                    audioRef.current.currentTime = v;
                    setVoiceTime(v);
                  }
                }}
              />
              <button
                type="button"
                className="night-inline-link"
                aria-expanded={showTranscript}
                onClick={() => setShowTranscript((v) => !v)}
              >
                {showTranscript ? 'Hide transcript' : 'Read transcript'}
              </button>
              {showTranscript ? (
                <p className="voice-transcript-night">{content.message.voice.transcript}</p>
              ) : null}
            </div>
          ) : null}

          <div className="closing-butterfly-sign">
            <ButterflyMotif variant="night" size={38} flapping={!reducedMotion} rotation={-8} />
            <p className="closing-sign-name script-accent">{content.closing.signature}</p>
          </div>

          <div className="closing-quiet-actions">
            <button
              type="button"
              className="night-inline-link"
              onClick={onReplay}
              data-testid="replay-btn"
            >
              Read it again
            </button>
            <button
              type="button"
              className="night-inline-link"
              onClick={onKeepLetterPrint}
              data-testid="print-letter-btn"
            >
              Keep the letter (Print)
            </button>
            <Link000 href="#scene-card" className="night-inline-link skiper-link-plain">
              Card
            </Link000>
            <Link003 href="#scene-diary" className="night-inline-link skiper-link-plain">
              Album
            </Link003>
          </div>
        </div>
      </div>

      {/* Asymmetric botanical islands grown from the user's planted meadow */}
      <div className="closing-islands-wrap" aria-hidden="true">
        <svg viewBox="0 0 1200 280" preserveAspectRatio="xMidYMax meet" className="closing-islands-svg">
          {leftIsland.map((p, idx) => {
            const x = 44 + idx * 72 + (idx % 2 === 0 ? -8 : 10);
            const h = 110 + (idx % 3) * 34;
            const topY = 278 - h;
            const topX = x + (idx - 2) * 8;
            return (
              <g key={`left-${p.id}`}>
                <path
                  d={`M ${x} 282 Q ${x + (topX - x) * 0.4} ${282 - h * 0.5} ${topX} ${topY}`}
                  stroke="#6D7E5A"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={`M ${x} ${282 - h * 0.35} C ${x - 20} ${282 - h * 0.4} ${x - 28} ${282 - h * 0.52} ${x - 22} ${282 - h * 0.6} C ${x - 10} ${282 - h * 0.52} ${x - 2} ${282 - h * 0.42} ${x} ${282 - h * 0.38} Z`}
                  fill="#667653"
                  opacity="0.9"
                />
                <FlowerHead species={p.species} seed={p.seed + 11} night cx={topX} cy={topY} scale={1.18} />
              </g>
            );
          })}

          {rightIsland.map((p, idx) => {
            const x = 835 + idx * 74 + (idx % 2 === 0 ? 10 : -8);
            const h = 122 + ((idx + 1) % 3) * 32;
            const topY = 278 - h;
            const topX = x + (2 - idx) * 9;
            return (
              <g key={`right-${p.id}`}>
                <path
                  d={`M ${x} 282 Q ${x + (topX - x) * 0.4} ${282 - h * 0.5} ${topX} ${topY}`}
                  stroke="#6D7E5A"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={`M ${x} ${282 - h * 0.38} C ${x + 20} ${282 - h * 0.44} ${x + 28} ${282 - h * 0.56} ${x + 22} ${282 - h * 0.62} C ${x + 10} ${282 - h * 0.54} ${x + 2} ${282 - h * 0.44} ${x} ${282 - h * 0.4} Z`}
                  fill="#71815D"
                  opacity="0.9"
                />
                <FlowerHead species={p.species} seed={p.seed + 29} night cx={topX} cy={topY} scale={1.18} />
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
};
