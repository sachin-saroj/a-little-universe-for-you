import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const giftPath = resolve(process.cwd(), 'src/content/gift.ts');
const raw = readFileSync(giftPath, 'utf8');

const demoModeMatch = raw.match(/^\s*demoMode:\s*(true|false),?$/m);
const isDemo = demoModeMatch?.[1] === 'true';

const remoteLinks = [...raw.matchAll(/https?:\/\/[^\s'"]+/g)].map((m) => m[0]);
const sampleNames = ['Mira', 'Aarav', 'save the crunchiest fry'].filter((token) =>
  raw.includes(token),
);

console.log('Content release check:');
if (remoteLinks.length > 0) {
  console.error('  ERROR: Found remote URLs in gift.ts (no hotlinks allowed):', remoteLinks);
  process.exit(1);
}

if (isDemo || sampleNames.length > 0) {
  console.warn(`  demoMode: ${isDemo}`);
  if (sampleNames.length > 0) {
    console.warn(`  Sample tokens still present: ${sampleNames.join(', ')}`);
  }
  if (process.argv.includes('--strict')) {
    console.error('  ERROR: Refusing strict release check while sample content remains.');
    process.exit(1);
  }
  console.warn('  Run with `npm run check:content -- --strict` before sending to the real recipient.');
} else {
  console.log('  OK: No demo flag, no sample tokens, no remote hotlinks.');
}
