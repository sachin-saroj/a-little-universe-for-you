import { expect, test } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const SHOTS = resolve(process.cwd(), 'qa/v1-1');
mkdirSync(SHOTS, { recursive: true });

const VIEWPORTS = [
  { name: '360x800', width: 360, height: 800 },
  { name: '390x844', width: 390, height: 844 },
  { name: '430x932', width: 430, height: 932 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1920x1080', width: 1920, height: 1080 },
];

test('all six target viewports render with zero overflow or runtime errors', async ({ page }) => {
  const errors: string[] = [];
  const failedRequests: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('requestfailed', (req) => failedRequests.push(`${req.url()} (${req.failure()?.errorText})`));

  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('/', { waitUntil: 'networkidle' });

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, `Horizontal overflow at ${vp.name}`).toBeLessThanOrEqual(1);

    if (vp.name === '360x800' || vp.name === '390x844' || vp.name === '1440x900' || vp.name === '1920x1080') {
      await page.screenshot({ path: resolve(SHOTS, `opening-${vp.name}.png`) });
      const envBox = await page.getByTestId('open-envelope-btn').boundingBox();
      expect(envBox, `Envelope visible at ${vp.name}`).not.toBeNull();
      expect(envBox!.y + envBox!.height, `Envelope fits cleanly at ${vp.name}`).toBeLessThanOrEqual(vp.height);
    }
  }

  expect(errors, 'Console/page errors').toEqual([]);
  expect(failedRequests, 'Failed network requests').toEqual([]);
});

test('v1.1 regression suite: lakeside wish, flame alignment, meadow reset, 3D diary, gated letter', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'networkidle' });

  // Act I — open seal & capture mid-flip
  await page.getByTestId('open-envelope-btn').click();
  await page.waitForTimeout(350);
  await page.screenshot({ path: resolve(SHOTS, 'act1-seal-mid-1440.png') });
  await page.waitForTimeout(1150);

  // Act II — verify fixed vinyl sleeve alpha cutout cleanly rendered
  const vinyl = page.getByTestId('vinyl-toggle-btn');
  await vinyl.scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.screenshot({ path: resolve(SHOTS, 'act2-table-vinyl-fixed-1440.png') });

  // Act II — Polaroid card + film dialog Esc + focus return + letter fold
  await page.getByTestId('camera-shutter-btn').click();
  await expect(page.getByTestId('printed-snapshot')).toBeVisible();
  const firstFrame = page.locator('.film-cut-btn').first();
  await firstFrame.scrollIntoViewIfNeeded();
  await firstFrame.click();
  await expect(page.getByTestId('film-dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('film-dialog')).toBeHidden();
  await expect(firstFrame).toBeFocused();

  // Act III — Grow meadow -> verify reveal -> RESET -> verify reveal is CLEARED!
  const growBtn = page.getByTestId('grow-garden-btn');
  await growBtn.scrollIntoViewIfNeeded();
  await growBtn.click();
  await page.waitForTimeout(1100);
  await expect(page.getByTestId('garden-reveal-line')).toContainText('This is what you did to my world.');
  await page.screenshot({ path: resolve(SHOTS, 'act3-meadow-grown-1440.png') });

  await page.getByTestId('replant-garden-btn').click();
  await page.waitForTimeout(200);
  await expect(page.getByTestId('garden-reveal-line')).toHaveText('');
  await page.screenshot({ path: resolve(SHOTS, 'act3-meadow-reset-1440.png') });

  // Mobile garden reachability & planting test at 390x844
  await page.setViewportSize({ width: 390, height: 844 });
  const bed = page.getByTestId('garden-bed');
  await bed.scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  const bedBox = await bed.boundingBox();
  expect(bedBox!.x).toBeGreaterThanOrEqual(-1);
  expect(bedBox!.x + bedBox!.width).toBeLessThanOrEqual(391);
  const initialCount = await page.locator('.meadow-stem-group').count();
  await page.mouse.click(bedBox!.x + bedBox!.width * 0.52, bedBox!.y + bedBox!.height * 0.65);
  await page.waitForTimeout(250);
  expect(await page.locator('.meadow-stem-group').count()).toBeGreaterThan(initialCount);
  await page.screenshot({ path: resolve(SHOTS, 'act3-meadow-mobile-390.png') });
  await page.setViewportSize({ width: 1440, height: 900 });

  // Act IV — Real 3D flipping leaf overlay mid-animation capture + back-cover pocket
  const diary = page.locator('#scene-diary');
  await diary.scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  await page.getByTestId('open-diary-btn').click();
  await page.waitForTimeout(260);
  await expect(page.getByTestId('turning-leaf')).toBeVisible();
  await page.screenshot({ path: resolve(SHOTS, 'act4-diary-leaf-midturn-1440.png') });
  await page.waitForTimeout(480);
  await expect(page.getByTestId('diary-memory-mem-cafe-window')).toBeVisible();

  // Act V — Living lakeside scene & replayable "Light up the sky" wish
  const dusk = page.locator('#scene-dusk');
  await dusk.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: resolve(SHOTS, 'act5-lake-idle-1440.png') });

  const canvasWrap = page.locator('.lakeside-canvas-wrap');
  await page.getByTestId('light-sky-btn').click();
  // Scroll back to top of lake sky so full arc & heart bloom are framed cleanly in capture!
  await page.locator('.promenade-sky-stage').scrollIntoViewIfNeeded();
  await page.waitForTimeout(650);
  await expect(canvasWrap).toHaveAttribute('data-wish-state', 'rising');
  await page.screenshot({ path: resolve(SHOTS, 'act5-lake-wish-rising-1440.png') });

  await page.waitForTimeout(1600);
  await expect(canvasWrap).toHaveAttribute('data-wish-state', 'blooming');
  await page.screenshot({ path: resolve(SHOTS, 'act5-lake-wish-bloom-1440.png') });

  // Replay wish cleanly while still open
  await page.getByTestId('light-sky-btn').click();
  await page.waitForTimeout(300);
  await expect(canvasWrap).toHaveAttribute('data-wish-state', 'rising');

  // Candlelit cake: verify FINAL LETTER IS HIDDEN & UNFOCUSABLE until blown out!
  const cakeArea = page.locator('#scene-wish');
  await cakeArea.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await expect(page.getByTestId('final-letter')).toBeHidden();

  // Mathematical wick-to-flame alignment assertion (within 4px)
  const cakeBox = await page.getByTestId('cake-wrap').boundingBox();
  const flameBox = await page.getByTestId('cake-flame-layer').boundingBox();
  expect(cakeBox).not.toBeNull();
  expect(flameBox).not.toBeNull();
  const expectedWickX = cakeBox!.x + cakeBox!.width * 0.501;
  const expectedWickY = cakeBox!.y + cakeBox!.height * 0.372;
  const actualFlameBaseX = flameBox!.x + flameBox!.width * 0.5;
  const actualFlameBaseY = flameBox!.y + flameBox!.height;
  expect(Math.abs(actualFlameBaseX - expectedWickX)).toBeLessThanOrEqual(4);
  expect(Math.abs(actualFlameBaseY - expectedWickY)).toBeLessThanOrEqual(4);

  await page.screenshot({ path: resolve(SHOTS, 'act5-candle-lit-centered-1440.png') });

  // Blow out candle -> final letter unlocks & displays cleanly!
  await page.getByTestId('blow-candle-btn').click();
  await page.waitForTimeout(550);
  await expect(page.getByTestId('final-letter')).toBeVisible();
  await page.screenshot({ path: resolve(SHOTS, 'act5-candle-blown-revealed-1440.png') });

  // Mobile lake & revealed closing view
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#scene-dusk').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: resolve(SHOTS, 'act5-lake-mobile-390.png') });

  // Replay resets EVERYTHING (including final letter hidden & candle lit!)
  await page.getByTestId('replay-btn').click();
  await page.waitForTimeout(450);
  await expect(page.getByTestId('open-envelope-btn')).toBeEnabled();
  await expect(page.getByTestId('final-letter')).toBeHidden();
  await expect(page.getByTestId('blow-candle-btn')).toHaveAttribute('aria-pressed', 'false');

  // Print media isolates strictly the letter
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.print-letter-only')).toBeVisible();
  await expect(page.locator('.parcel-main')).toBeHidden();
  await page.emulateMedia({ media: 'screen' });

  expect(errors, 'Runtime errors').toEqual([]);
});

test('reduced motion shows calm static heart wish bloom and completes states cleanly', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'networkidle' });

  await page.getByTestId('open-envelope-btn').click();
  await expect(page.getByTestId('open-card-btn')).toBeVisible();
  await page.getByTestId('light-sky-btn').scrollIntoViewIfNeeded();
  await page.getByTestId('light-sky-btn').click();
  await expect(page.locator('.lakeside-canvas-wrap')).toHaveAttribute('data-wish-state', 'blooming');
});
