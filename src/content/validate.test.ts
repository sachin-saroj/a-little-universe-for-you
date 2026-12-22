import { describe, expect, it } from 'vitest';
import { giftContent } from './gift';
import { validateGiftContent } from './validate';

describe('gift content validation', () => {
  it('validates the bundled demo content cleanly with demo warning', () => {
    const result = validateGiftContent(giftContent);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
    expect(result.warnings.some((w) => w.includes('demoMode'))).toBe(true);
  });

  it('rejects remote image hotlinks', () => {
    const bad = {
      ...giftContent,
      hero: {
        ...giftContent.hero,
        polaroidPhoto: 'https://example.com/photo.jpg',
      },
    };
    const result = validateGiftContent(bad);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('remote hotlink'))).toBe(true);
  });

  it('rejects duplicate memory ids', () => {
    const first = giftContent.diary.memories[0]!;
    const bad = {
      ...giftContent,
      diary: {
        ...giftContent.diary,
        memories: [first, { ...first, title: 'Another' }],
      },
    };
    const result = validateGiftContent(bad);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('Duplicate memory id'))).toBe(true);
  });

  it('allows single memory and missing optional dates', () => {
    const only = giftContent.diary.memories[0]!;
    const minimal = {
      ...giftContent,
      demoMode: false,
      diary: {
        ...giftContent.diary,
        memories: [{ ...only, date: undefined }],
      },
    };
    const result = validateGiftContent(minimal);
    expect(result.valid).toBe(true);
  });
});
