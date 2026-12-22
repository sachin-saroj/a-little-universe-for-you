import { describe, expect, it } from 'vitest';
import { createSeededRandom, hashString } from './random';
import { createPlantSpec } from './botanicalSpecs';

describe('deterministic seeding', () => {
  it('produces identical sequence for same seed', () => {
    const a = createSeededRandom(12345);
    const b = createSeededRandom(12345);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it('builds stable plant specs with clamped coordinates', () => {
    const p1 = createPlantSpec('x', 200, hashString('flower-a'), 0);
    const p2 = createPlantSpec('x', 200, hashString('flower-a'), 0);
    expect(p1).toEqual(p2);
    expect(p1.xPercent).toBeLessThanOrEqual(95);
    expect(p1.xPercent).toBeGreaterThanOrEqual(5);
  });
});
