import { expect, test } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const AFTER_SHOTS = resolve(process.cwd(), 'qa/after');
mkdirSync(AFTER_SHOTS, { recursive: true });

const VIEWPORTS = [
  { name: '320x650', width: 320, height: 650 },
  { name: '390x844', width: 390, height: 844 },
  { name: '430x932', width: 430, height: 932 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1366x768', width: 1366, height: 768 },
  { name: '1440x900', width: 1440, height: 900 },
];

test('all six viewports render without overflow, broken images, or console errors', async ({ page }) => {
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

    if (vp.name === '1440x900' || vp.name === '390x844') {
      await page.screenshot({ path: resolve(AFTER_SHOTS, `act1-delivery-${vp.name}.png`) });
      const btnBox = await page.getByTestId('open-envelope-btn').boundingBox();
      expect(btnBox, `Envelope visible at ${vp.name}`).not.toBeNull();
      expect(btnBox!.y).toBeGreaterThanOrEqual(0);
    }
  }

  expect(errors, 'Console/page errors').toEqual([]);
  expect(failedRequests, 'Failed requests').toEqual([]);
});

test('full five-act interactive journey and screenshot evidence', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'networkidle' });

  // Act I — break wax seal (mid-animation capture)
  await page.getByTestId('open-envelope-btn').click();
  await page.waitForTimeout(360);
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act1-seal-mid.png') });
  await page.waitForTimeout(1150);

  // Act II — Tabletop spread, open Polaroid card, take instant camera print, letter & film dialog
  const openCard = page.getByTestId('open-card-btn');
  await openCard.scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act2-table-rest-1440.png') });
  await page.getByTestId('camera-shutter-btn').click();
  await expect(page.getByTestId('printed-snapshot')).toBeVisible();
  await openCard.click();
  await expect(page.getByTestId('open-card-panel')).toBeVisible();
  await page.waitForTimeout(350);
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act2-table-open-1440.png') });

  const letter = page.getByTestId('letter-paper');
  await letter.scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act2-letter-1440.png') });

  const firstFrame = page.locator('.film-cut-btn').first();
  await firstFrame.click();
  await expect(page.getByTestId('film-dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('film-dialog')).toBeHidden();
  await expect(firstFrame).toBeFocused();

  await page.getByTestId('fold-letter-btn').click();
  await expect(page.getByTestId('letter-pocket')).toBeVisible();
  await page.getByTestId('reopen-letter-btn').click();
  await expect(page.getByTestId('letter-paper')).toBeVisible();

  // Act III — Edge-to-edge painted meadow (initial & grown)
  const meadow = page.locator('#scene-garden');
  await meadow.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act3-meadow-initial-1440.png') });
  await page.getByTestId('grow-garden-btn').click();
  await page.waitForTimeout(1200);
  await expect(page.getByTestId('garden-reveal-line')).toContainText('This is what you did to my world.');
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act3-meadow-grown-1440.png') });

  // Act IV — Clothbound diary (cover, mid-turn, spread, resize preservation, back-cover pocket)
  const diary = page.locator('#scene-diary');
  await diary.scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act4-diary-cover-1440.png') });
  await page.getByTestId('open-diary-btn').click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act4-diary-midturn-1440.png') });
  await page.waitForTimeout(450);
  await expect(page.getByTestId('diary-memory-mem-cafe-window')).toBeVisible();
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act4-diary-spread-1440.png') });

  // Resize mid-book to phone and confirm logical memory preserved
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(220);
  const mobileMem = page.getByTestId('diary-memory-mem-cafe-window');
  await mobileMem.scrollIntoViewIfNeeded();
  await expect(mobileMem).toBeVisible();
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act4-diary-mobile-390.png') });
  await page.setViewportSize({ width: 1440, height: 900 });

  // Flip to back-cover notes pocket & pull first slip
  await page.getByTestId('diary-next-btn').click();
  await page.waitForTimeout(450);
  await expect(page.getByTestId('diary-pocket-page')).toBeVisible();
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act4-pocket-1440.png') });
  await page.getByTestId('draw-slip-btn').click();
  await expect(page.getByTestId('active-slip')).toContainText('crunchiest fry');

  // Act V — Blue-hour promenade sky, constellation stars, candlelit cake & single closing spread
  const dusk = page.locator('#scene-dusk');
  await dusk.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.getByTestId('star-btn-2').click();
  await expect(page.getByTestId('star-note-card')).toBeVisible();
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act5-promenade-stars-1440.png') });

  const cakeArea = page.locator('#scene-wish');
  await cakeArea.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act5-cake-lit-1440.png') });

  await page.getByTestId('blow-candle-btn').click();
  await page.waitForTimeout(600);
  await expect(page.getByTestId('blow-candle-btn')).toHaveAttribute('aria-pressed', 'true');
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act5-cake-blown-closing-1440.png') });

  // Capture bottom botanical islands explicitly to verify zero clipped blooms
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(250);
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act5-bottom-islands-1440.png') });

  // Verify ALL loaded images rendered cleanly (naturalWidth > 0)
  const brokenImages = await page.evaluate(() =>
    Array.from(document.querySelectorAll('img'))
      .filter((img) => img.getAttribute('src') && !img.complete)
      .map((img) => img.getAttribute('src')),
  );
  // Scroll gently back to check eager/visible images decoded cleanly
  const actuallyBroken = await page.evaluate(() =>
    Array.from(document.querySelectorAll('img'))
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.getAttribute('src')),
  );
  expect(actuallyBroken, 'Broken images detected').toEqual([]);
  expect(brokenImages.length, 'Still-pending images').toBeLessThanOrEqual(2);

  // Mobile full view of Act II, Act III, Act V
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#scene-card').scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act2-mobile-390.png') });
  await page.locator('#scene-garden').scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act3-mobile-390.png') });
  await page.locator('#scene-wish').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: resolve(AFTER_SHOTS, 'act5-mobile-390.png') });

  // Replay twice cleanly
  await page.getByTestId('replay-btn').click();
  await page.waitForTimeout(450);
  await expect(page.getByTestId('open-envelope-btn')).toBeEnabled();
  await expect(page.getByTestId('blow-candle-btn')).toHaveAttribute('aria-pressed', 'false');

  await page.getByTestId('skip-delivery-btn').click();
  await page.waitForTimeout(250);
  await page.getByTestId('replay-btn').click();
  await page.waitForTimeout(350);
  await expect(page.getByTestId('open-envelope-btn')).toBeEnabled();

  // Print media check
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.print-letter-only')).toBeVisible();
  await expect(page.locator('.parcel-main')).toBeHidden();
  await page.emulateMedia({ media: 'screen' });

  expect(errors, 'Runtime errors during journey').toEqual([]);
});

test('reduced motion renders complete interactive states immediately', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'networkidle' });

  await page.getByTestId('open-envelope-btn').click();
  await expect(page.getByTestId('open-card-btn')).toBeVisible();
  await page.getByTestId('grow-garden-btn').scrollIntoViewIfNeeded();
  await page.getByTestId('grow-garden-btn').click();
  await expect(page.getByTestId('garden-reveal-line')).toContainText('This is what you did to my world.');
});
