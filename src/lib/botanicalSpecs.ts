import { createSeededRandom } from './random';

export type FlowerSpecies =
  | 'cornflower'
  | 'cosmos'
  | 'poppy'
  | 'daisy'
  | 'bellflower'
  | 'lavender';

export interface PlantSpec {
  id: string;
  species: FlowerSpecies;
  xPercent: number;
  height: number;
  lean: number;
  scale: number;
  delayMs: number;
  seed: number;
}

export const BALANCED_SPECIES: FlowerSpecies[] = [
  'cornflower',
  'cosmos',
  'poppy',
  'daisy',
  'lavender',
  'bellflower',
];

export function createPlantSpec(
  id: string,
  xPercent: number,
  seed: number,
  delayMs = 0,
  forcedSpecies?: FlowerSpecies,
): PlantSpec {
  const rng = createSeededRandom(seed);
  const species =
    forcedSpecies ?? BALANCED_SPECIES[Math.floor(rng() * BALANCED_SPECIES.length)] ?? 'cornflower';
  return {
    id,
    species,
    xPercent: Math.max(5, Math.min(95, xPercent)),
    height: 92 + rng() * 96,
    lean: (rng() - 0.5) * 24,
    scale: 0.8 + rng() * 0.4,
    delayMs,
    seed,
  };
}

export const INITIAL_MEADOW_PLANTS: PlantSpec[] = [
  createPlantSpec('init-1', 26, 108, 0, 'cornflower'),
  createPlantSpec('init-2', 33, 219, 120, 'cosmos'),
  createPlantSpec('init-3', 40, 341, 210, 'lavender'),
  createPlantSpec('init-4', 69, 412, 80, 'poppy'),
  createPlantSpec('init-5', 79, 533, 190, 'daisy'),
  createPlantSpec('init-6', 86, 614, 280, 'bellflower'),
];
