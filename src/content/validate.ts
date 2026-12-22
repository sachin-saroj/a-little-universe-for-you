import type { GiftContent } from './gift';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export function validateGiftContent(content: GiftContent): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!content.recipient.trim()) errors.push('recipient is required.');
  if (!content.sender.trim()) errors.push('sender is required.');
  if (!content.title.trim()) errors.push('title is required.');
  if (!content.hero.deliveryLine1.trim() || !content.hero.deliveryLine2.trim()) {
    errors.push('hero delivery lines are required.');
  }
  if (!content.hero.cardHeadlineLine1.trim()) {
    errors.push('hero cardHeadlineLine1 is required.');
  }
  if (content.letter.paragraphs.length === 0) {
    errors.push('letter.paragraphs must contain at least one paragraph.');
  }
  if (content.diary.memories.length === 0) {
    errors.push('diary.memories must contain at least one memory.');
  }

  const seenMemoryIds = new Set<string>();
  for (const memory of content.diary.memories) {
    if (!memory.id.trim()) errors.push('Every memory must have a stable non-empty id.');
    if (seenMemoryIds.has(memory.id)) errors.push(`Duplicate memory id: ${memory.id}`);
    seenMemoryIds.add(memory.id);
    if (!memory.title.trim()) errors.push(`Memory ${memory.id} is missing a title.`);
    if (!memory.alt.trim()) errors.push(`Memory ${memory.id} is missing alt text.`);
    if (!memory.story.trim()) errors.push(`Memory ${memory.id} is missing story copy.`);
  }

  if (content.littleThings.slips.length === 0) {
    errors.push('littleThings.slips must contain at least one slip.');
  }
  if (content.quietPhoto.stars.length < 3) {
    warnings.push('quietPhoto.stars has fewer than 3 stars; constellation is designed for 3.');
  }
  if (content.demoMode) {
    warnings.push('demoMode is still true — replace sample copy and media before real gifting.');
  }

  const checkLocalPath = (path: string | undefined, field: string) => {
    if (!path) return;
    if (/^https?:\/\//i.test(path)) {
      errors.push(`${field} must be a local path inside public/, not a remote hotlink: ${path}`);
    }
  };

  checkLocalPath(content.hero.polaroidPhoto, 'hero.polaroidPhoto');
  checkLocalPath(content.garden.keepsakePhoto, 'garden.keepsakePhoto');
  checkLocalPath(content.quietPhoto.photo, 'quietPhoto.photo');
  checkLocalPath(content.quietPhoto.mobilePhoto, 'quietPhoto.mobilePhoto');
  checkLocalPath(content.audio.musicPath, 'audio.musicPath');
  checkLocalPath(content.message.voice.audioPath, 'message.voice.audioPath');

  for (const mem of content.diary.memories) {
    checkLocalPath(mem.photo, `diary.memories[${mem.id}].photo`);
    checkLocalPath(mem.mobilePhoto, `diary.memories[${mem.id}].mobilePhoto`);
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
