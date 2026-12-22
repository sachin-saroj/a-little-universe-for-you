import React, { useEffect, useRef, useState } from 'react';
import type { GiftContent } from '../content/gift';
import { FlowerHead } from '../components/art/Botanicals';
import {
  BALANCED_SPECIES,
  createPlantSpec,
  type PlantSpec,
} from '../lib/botanicalSpecs';
import { INITIAL_MEADOW_PLANTS } from '../lib/botanicalSpecs';
import { ButterflyMotif } from '../components/art/ButterflyMotif';
import { MemoryMedia } from '../components/art/Vignettes';
import { hashString } from '../lib/random';

interface Act3MeadowProps {
  content: GiftContent;
  reducedMotion: boolean;
  resetToken: number;
  plants: PlantSpec[];
  onPlantsChange: (plants: PlantSpec[]) => void;
  onPaperFoley: () => void;
}

const MAX_PLANTS = 18;
const REVEAL_THRESHOLD = 8;

/**
 * Act III — The world grows around the print.
 * Full-width edge-to-edge painted meadow (NO rectangular box, NO 2/18 counter!).
 * A small Polaroid leans directly into painted sage grasses on the left;
 * interactive wildflower stems rise from local ground coordinates beneath the open sky copy.
 */
export const Act3Meadow: React.FC<Act3MeadowProps> = ({
  content,
  reducedMotion,
  resetToken,
  plants,
  onPlantsChange,
  onPaperFoley,
}) => {
  const [revealedOnce, setRevealedOnce] = useState(false);
  const plantCounterRef = useRef(0);
  const bedRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRevealedOnce(false);
    plantCounterRef.current = 0;
  }, [resetToken]);

  useEffect(() => {
    if (!revealedOnce && plants.length >= REVEAL_THRESHOLD) {
      setRevealedOnce(true);
    }
  }, [plants.length, revealedOnce]);

  const handlePlantAt = (event: React.MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;
    if (plants.length >= MAX_PLANTS) return;

    const rect = bedRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;

    const xPercent = ((event.clientX - rect.left) / rect.width) * 100;
    plantCounterRef.current += 1;
    const id = `planted-${plantCounterRef.current}`;
    const species = BALANCED_SPECIES[(plants.length + plantCounterRef.current) % BALANCED_SPECIES.length];
    onPaperFoley();
    onPlantsChange([
      ...plants,
      createPlantSpec(id, xPercent, hashString(`${id}-${Math.round(xPercent)}`), 0, species),
    ]);
  };

  const handleGrowAll = () => {
    onPaperFoley();
    const slots = [7, 13, 20, 27, 34, 41, 48, 55, 62, 69, 76, 83, 89, 94];
    const full = slots.map((x, idx) =>
      createPlantSpec(
        `full-${idx}`,
        x,
        hashString(`meadow-grow-${idx}`),
        reducedMotion ? 0 : idx * 45,
        BALANCED_SPECIES[idx % BALANCED_SPECIES.length],
      ),
    );
    onPlantsChange(full);
  };

  const handleRestart = () => {
    plantCounterRef.current = 0;
    onPlantsChange(INITIAL_MEADOW_PLANTS);
  };

  const butterflyTarget = plants[Math.min(1, plants.length - 1)] ?? INITIAL_MEADOW_PLANTS[0]!;

  return (
    <section
      id="scene-garden"
      className="act act-meadow"
      aria-labelledby="garden-heading"
    >
      {/* Full-bleed painted cotton-paper meadow horizon */}
      <img
        src="/media/demo/meadow-horizon.webp"
        alt=""
        aria-hidden="true"
        className="meadow-horizon-backdrop"
        loading="lazy"
        width={1440}
        height={810}
      />

      {/* Quiet upper parchment sky area strictly isolated above stems & keepsake */}
      <header className="meadow-sky-header">
        <h2 id="garden-heading" className="meadow-heading">
          {content.garden.heading}
        </h2>
        <p className="meadow-prompt">{content.garden.prompt}</p>
        <div className="meadow-actions">
          <button
            type="button"
            className="quiet-text-link"
            onClick={handleGrowAll}
            data-testid="grow-garden-btn"
          >
            Grow them all
          </button>
          <button
            type="button"
            className="quiet-text-link"
            onClick={handleRestart}
            data-testid="replant-garden-btn"
          >
            Start fresh
          </button>
        </div>
        <p
          className={`meadow-reveal-line ${revealedOnce ? 'is-visible' : ''}`}
          aria-live="polite"
          data-testid="garden-reveal-line"
        >
          {revealedOnce ? content.garden.revealLine : ''}
        </p>
      </header>

      {/* Edge-to-edge planting ground with leaning Polaroid */}
      <div
        ref={bedRef}
        className="meadow-ground-stage"
        onClick={handlePlantAt}
        role="group"
        aria-label="Interactive wildflower meadow. Click anywhere along the grass to plant flowers, or use the Grow them all button."
        data-testid="garden-bed"
      >
        <figure className="meadow-leaning-polaroid">
          <MemoryMedia
            artwork={content.garden.keepsakeArtwork}
            photo={content.garden.keepsakePhoto}
            alt={content.garden.keepsakeCaption}
            className="meadow-polaroid-media"
          />
          <figcaption className="meadow-polaroid-caption">
            {content.garden.keepsakeCaption}
          </figcaption>
        </figure>

        <svg
          viewBox="0 0 1200 320"
          preserveAspectRatio="xMidYMax slice"
          className="meadow-flowers-svg"
          aria-hidden="true"
          focusable="false"
        >
          {plants.map((plant) => {
            const baseX = (plant.xPercent / 100) * 1200;
            const baseY = 324;
            const h = plant.height * 1.18;
            const topY = baseY - h;
            const topX = baseX + plant.lean * 1.4;
            const ctrlX = baseX + plant.lean * 0.4;
            const ctrlY = baseY - h * 0.52;
            const leafY = baseY - h * 0.4;
            const leafX = baseX + plant.lean * 0.25;

            return (
              <g
                key={plant.id}
                className="meadow-stem-group"
                style={{ animationDelay: reducedMotion ? '0ms' : `${plant.delayMs}ms` }}
              >
                <path
                  d={`M ${baseX} ${baseY} Q ${ctrlX} ${ctrlY} ${topX} ${topY}`}
                  stroke="#5B6D4B"
                  strokeWidth="3.1"
                  strokeLinecap="round"
                  fill="none"
                  pathLength={1}
                  className="stem-draw"
                />
                <path
                  d={`M ${leafX} ${leafY + 4} C ${leafX - 20} ${leafY + 2} ${leafX - 32} ${leafY - 16} ${leafX - 26} ${leafY - 26} C ${leafX - 14} ${leafY - 20} ${leafX - 4} ${leafY - 6} ${leafX} ${leafY - 2} Z`}
                  fill="#71815D"
                  stroke="rgba(53,39,41,0.34)"
                  strokeWidth="0.7"
                  className="leaf-unfold"
                />
                <path
                  d={`M ${leafX} ${leafY - 10} C ${leafX + 18} ${leafY - 12} ${leafX + 30} ${leafY - 28} ${leafX + 24} ${leafY - 36} C ${leafX + 12} ${leafY - 28} ${leafX + 4} ${leafY - 18} ${leafX} ${leafY - 14} Z`}
                  fill="#83946E"
                  stroke="rgba(53,39,41,0.34)"
                  strokeWidth="0.7"
                  className="leaf-unfold"
                />
                <g
                  className="bloom-pop"
                  style={{
                    transformOrigin: `${topX}px ${topY}px`,
                    animationDelay: reducedMotion ? '0ms' : `${plant.delayMs + 220}ms`,
                  }}
                >
                  <FlowerHead
                    species={plant.species}
                    seed={plant.seed}
                    cx={topX}
                    cy={topY}
                    scale={plant.scale * 1.48}
                  />
                </g>
              </g>
            );
          })}
        </svg>

        <span
          className="meadow-butterfly"
          style={{
            left: `${Math.min(86, Math.max(12, butterflyTarget.xPercent + 2))}%`,
            bottom: `${Math.min(72, Math.round((butterflyTarget.height / 240) * 60) + 12)}%`,
          }}
          aria-hidden="true"
        >
          <ButterflyMotif variant="alive" size={34} flapping={!reducedMotion} rotation={8} />
        </span>
      </div>
    </section>
  );
};
