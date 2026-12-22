import React, { useEffect, useRef } from 'react';

export type WishPhase = 'idle' | 'rising' | 'blooming' | 'settling';

interface LakesideWishCanvasProps {
  /** Increment to trigger a fresh replayable "Light up the sky" wish sequence. */
  wishTrigger: number;
  /** Keep calm scene illuminated subtly after the birthday candle is blown out. */
  candleOut: boolean;
  reducedMotion: boolean;
  onWishPhaseChange?: (phase: WishPhase) => void;
}

interface AmbientMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  warm: boolean;
}

// Measured light source coordinates inside public/media/demo/promenade-dusk.webp
const MOON_X = 0.7592;
const HARBOUR_LIGHTS = [
  { x: 0.025, y: 0.484, intensity: 0.9 },
  { x: 0.058, y: 0.483, intensity: 0.85 },
  { x: 0.125, y: 0.485, intensity: 1.0 },
  { x: 0.158, y: 0.49, intensity: 0.65 },
  { x: 0.2, y: 0.494, intensity: 0.78 },
  { x: 0.238, y: 0.49, intensity: 0.92 },
  { x: 0.305, y: 0.493, intensity: 0.58 },
  { x: 0.382, y: 0.496, intensity: 0.52 },
];

const WATER_TOP = 0.515;
const WATER_BOTTOM = 0.86;
const WISH_ORIGIN_X = 0.52;
const WISH_ORIGIN_Y = 0.62;
const WISH_APEX_X = 0.58;
const WISH_APEX_Y = 0.245;

const RISE_MS = 1450;
const BLOOM_END_MS = 4500;
const SETTLE_END_MS = 6300;

interface HeartSpark {
  /** Normalized offset relative to min(width, height) so heart keeps true aspect ratio on desktop & phone! */
  dx: number;
  dy: number;
  size: number;
  alpha: number;
  hue: 'gold' | 'apricot' | 'rose';
  twinkleOffset: number;
}

function createHeartSparks(count: number, seed: number): HeartSpark[] {
  const sparks: HeartSpark[] = [];
  for (let i = 0; i < count; i += 1) {
    const t = (i / count) * Math.PI * 2;
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
    );
    const jitter = Math.sin(i * 12.9898 + seed * 78.233) * 0.08;
    const norm = 0.0086 * (0.94 + (i % 3) * 0.05 + jitter);
    const hue: HeartSpark['hue'] = i % 5 === 0 ? 'rose' : i % 2 === 0 ? 'gold' : 'apricot';
    sparks.push({
      dx: hx * norm,
      dy: hy * norm,
      size: 1.45 + (i % 4) * 0.52,
      alpha: 0.72 + (i % 3) * 0.1,
      hue,
      twinkleOffset: i * 0.7,
    });
  }
  return sparks;
}

function createAmbientMotes(): AmbientMote[] {
  const motes: AmbientMote[] = [];
  for (let i = 0; i < 22; i += 1) {
    motes.push({
      x: ((i * 37.3) % 94 + 3) / 100,
      y: ((i * 19.7) % 62 + 8) / 100,
      vx: (((i % 5) - 2) * 0.000018),
      vy: -0.000012 - (i % 3) * 0.000006,
      radius: 0.9 + (i % 3) * 0.55,
      phase: i * 1.13,
      warm: i % 3 !== 0,
    });
  }
  return motes;
}

/**
 * Living lakeside atmospheric Canvas 2D layer synced to promenade-dusk.webp.
 * - Independent water reflections locked to the painted moon & distant harbour windows.
 * - Gentle lake ripples, shoreline glow motes & subtle twilight star breathing.
 * - Replayable "Light up the sky" wish choreography with heart-shaped golden spark bloom
 *   and real-time mirrored water shimmer beneath the burst.
 * - Pauses cleanly when hidden/offscreen; zero React rerenders per frame; respects reduced motion.
 */
export const LakesideWishCanvas: React.FC<LakesideWishCanvasProps> = ({
  wishTrigger,
  candleOut,
  reducedMotion,
  onWishPhaseChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const candleOutRef = useRef(candleOut);
  const wishStartRef = useRef<number | null>(null);
  const sparksRef = useRef<HeartSpark[]>([]);
  const lastPhaseRef = useRef<WishPhase>('idle');
  const onPhaseRef = useRef(onWishPhaseChange);

  useEffect(() => {
    candleOutRef.current = candleOut;
  }, [candleOut]);

  useEffect(() => {
    onPhaseRef.current = onWishPhaseChange;
  }, [onWishPhaseChange]);

  const setPhase = (next: WishPhase) => {
    if (lastPhaseRef.current === next) return;
    lastPhaseRef.current = next;
    wrapRef.current?.setAttribute('data-wish-state', next);
    onPhaseRef.current?.(next);
  };

  useEffect(() => {
    if (wishTrigger <= 0) return;
    wishStartRef.current = performance.now();
    sparksRef.current = createHeartSparks(68, wishTrigger);
    setPhase(reducedMotion ? 'blooming' : 'rising');
  }, [wishTrigger, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motes = createAmbientMotes();
    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    let isVisible = true;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const drawColor = (hue: HeartSpark['hue'], a: number) => {
      if (hue === 'gold') return `rgba(255, 224, 150, ${a})`;
      if (hue === 'rose') return `rgba(240, 180, 166, ${a})`;
      return `rgba(255, 215, 177, ${a})`;
    };

    const renderFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;
      const calmBoost = candleOutRef.current ? 1.28 : 1;

      // 1. Subtle crescent moon shimmer column directly under measured moon X
      const moonPx = MOON_X * width;
      for (let i = 0; i < 16; i += 1) {
        const frac = i / 16;
        const y = (WATER_TOP + 0.015 + frac * (WATER_BOTTOM - WATER_TOP - 0.1)) * height;
        const wave = Math.sin(t * 1.4 + i * 0.85) * (4 + frac * 11);
        const rw = (16 + frac * 26) * (0.85 + Math.sin(t * 1.9 + i) * 0.15);
        const alpha = (0.14 - frac * 0.085) * calmBoost;
        ctx.fillStyle = `rgba(255, 224, 184, ${Math.max(0.02, alpha)})`;
        ctx.fillRect(moonPx + wave - rw * 0.5, y, rw, 1.5);
      }

      // 2. Independently animated harbour window water reflections
      for (let idx = 0; idx < HARBOUR_LIGHTS.length; idx += 1) {
        const light = HARBOUR_LIGHTS[idx]!;
        const lx = light.x * width;
        const ly = light.y * height;
        const flicker = 0.72 + Math.sin(t * 2.1 + idx * 1.7) * 0.22;

        // Soft glowing window point
        const glow = ctx.createRadialGradient(lx, ly, 0, lx, ly, 10 + light.intensity * 6);
        glow.addColorStop(0, `rgba(255, 218, 165, ${0.34 * flicker * light.intensity})`);
        glow.addColorStop(1, 'rgba(255, 218, 165, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(lx - 18, ly - 18, 36, 36);

        // Cascading rippled reflection lines straight below source
        for (let r = 0; r < 7; r += 1) {
          const rf = r / 7;
          const ry = (WATER_TOP + 0.01 + rf * 0.16) * height;
          const dx = Math.sin(t * 1.65 + idx * 0.9 + r * 0.9) * (2.5 + rf * 4);
          const rw = (8 + rf * 10) * light.intensity;
          ctx.fillStyle = `rgba(255, 206, 148, ${(0.22 - rf * 0.14) * flicker * light.intensity})`;
          ctx.fillRect(lx + dx - rw * 0.5, ry, rw, 1.3);
        }
      }

      // 3. Delicate drifting horizontal lake ripples
      ctx.strokeStyle = 'rgba(205, 220, 235, 0.09)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i += 1) {
        const y = (WATER_TOP + 0.05 + i * 0.048) * height;
        const xStart = ((i * 19 + t * 2.4) % 72) * 0.01 * width;
        const segW = width * (0.09 + (i % 3) * 0.04);
        ctx.beginPath();
        ctx.moveTo(xStart, y);
        ctx.lineTo(xStart + segW, y);
        ctx.stroke();
      }

      // 4. Subtle ambient dust motes / gentle shoreline sparks
      for (const mote of motes) {
        if (!reducedMotion) {
          mote.x = (mote.x + mote.vx + 1) % 1;
          mote.y = mote.y + mote.vy < 0.06 ? 0.72 : mote.y + mote.vy;
        }
        const breath = 0.35 + Math.sin(t * 1.2 + mote.phase) * 0.35;
        ctx.fillStyle = mote.warm
          ? `rgba(255, 219, 178, ${breath * 0.42 * calmBoost})`
          : `rgba(195, 215, 238, ${breath * 0.32 * calmBoost})`;
        ctx.beginPath();
        ctx.arc(mote.x * width, mote.y * height, mote.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Interactive "Light up the sky" Birthday Wish sequence
      const start = wishStartRef.current;
      if (start !== null) {
        const elapsed = reducedMotion ? 2400 : now - start;

        if (!reducedMotion && elapsed < RISE_MS) {
          setPhase('rising');
          const p = elapsed / RISE_MS;
          const ease = 1 - Math.pow(1 - p, 2.3);
          const cx =
            (WISH_ORIGIN_X + (WISH_APEX_X - WISH_ORIGIN_X) * ease + Math.sin(p * Math.PI * 2) * 0.015) *
            width;
          const cy = (WISH_ORIGIN_Y + (WISH_APEX_Y - WISH_ORIGIN_Y) * ease) * height;

          // Delicate rising trail
          for (let i = 1; i <= 14; i += 1) {
            const tp = Math.max(0, p - i * 0.018);
            const te = 1 - Math.pow(1 - tp, 2.3);
            const tx =
              (WISH_ORIGIN_X + (WISH_APEX_X - WISH_ORIGIN_X) * te + Math.sin(tp * Math.PI * 2) * 0.015) *
              width;
            const ty = (WISH_ORIGIN_Y + (WISH_APEX_Y - WISH_ORIGIN_Y) * te) * height;
            ctx.fillStyle = `rgba(255, 216, 152, ${(1 - i / 15) * 0.55})`;
            ctx.beginPath();
            ctx.arc(tx, ty, (1 - i / 18) * 2.8, 0, Math.PI * 2);
            ctx.fill();
          }

          // Rising golden lantern spark core
          const orb = ctx.createRadialGradient(cx, cy, 0, cx, cy, 24);
          orb.addColorStop(0, 'rgba(255, 244, 214, 0.95)');
          orb.addColorStop(0.32, 'rgba(255, 206, 134, 0.52)');
          orb.addColorStop(1, 'rgba(255, 194, 120, 0)');
          ctx.fillStyle = orb;
          ctx.beginPath();
          ctx.arc(cx, cy, 24, 0, Math.PI * 2);
          ctx.fill();

          // Live rising reflection moving on the water below
          const rx = cx;
          const ry = (WATER_TOP + 0.06 + (1 - ease) * 0.14) * height;
          const rg = ctx.createRadialGradient(rx, ry, 0, rx, ry, 34);
          rg.addColorStop(0, 'rgba(255, 216, 150, 0.34)');
          rg.addColorStop(1, 'rgba(255, 216, 150, 0)');
          ctx.fillStyle = rg;
          ctx.fillRect(rx - 36, ry - 16, 72, 32);
        } else if (elapsed < SETTLE_END_MS) {
          const isBlooming = elapsed < BLOOM_END_MS;
          setPhase(isBlooming ? 'blooming' : 'settling');

          const bloomAge = Math.max(0, elapsed - RISE_MS);
          const expandP = Math.min(1, bloomAge / 950);
          const expandEase = 1 - Math.pow(1 - expandP, 3);
          const fadeP = isBlooming
            ? 1
            : Math.max(0, 1 - (elapsed - BLOOM_END_MS) / (SETTLE_END_MS - BLOOM_END_MS));

          const ax = WISH_APEX_X * width;
          const ay = WISH_APEX_Y * height;

          // Subtle warm atmospheric sky illumination wash
          const skyGlow = ctx.createRadialGradient(ax, ay, 0, ax, ay, Math.min(width, height) * 0.44);
          skyGlow.addColorStop(0, `rgba(255, 222, 168, ${0.26 * fadeP})`);
          skyGlow.addColorStop(0.45, `rgba(221, 163, 152, ${0.09 * fadeP})`);
          skyGlow.addColorStop(1, 'rgba(26, 23, 40, 0)');
          ctx.fillStyle = skyGlow;
          ctx.beginPath();
          ctx.arc(ax, ay, Math.min(width, height) * 0.44, 0, Math.PI * 2);
          ctx.fill();

          // Heart-shaped golden sparks using isotropic min(width, height) scaling
          const unit = Math.min(width, height);
          const driftY = Math.max(0, (elapsed - 2900) * 0.000018) * height;
          for (const sp of sparksRef.current) {
            const sx = ax + sp.dx * unit * expandEase;
            const sy = ay + sp.dy * unit * expandEase + driftY;
            const twinkle = 0.72 + Math.sin(t * 5.2 + sp.twinkleOffset) * 0.28;
            const a = sp.alpha * fadeP * twinkle;

            ctx.fillStyle = drawColor(sp.hue, a * 0.28);
            ctx.beginPath();
            ctx.arc(sx, sy, sp.size * 3.1, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = drawColor(sp.hue, a);
            ctx.beginPath();
            ctx.arc(sx, sy, sp.size, 0, Math.PI * 2);
            ctx.fill();
          }

          // Corresponding mirrored golden shimmer directly on the water surface
          for (let r = 0; r < 14; r += 1) {
            const rf = r / 14;
            const wy = (WATER_TOP + 0.02 + rf * 0.22) * height;
            const sway = Math.sin(t * 2.2 + r * 0.75) * (6 + rf * 14);
            const rw = (36 + (1 - Math.abs(rf - 0.35)) * 78) * expandEase;
            ctx.fillStyle = `rgba(255, 214, 152, ${(0.24 - rf * 0.14) * fadeP})`;
            ctx.fillRect(ax + sway - rw * 0.5, wy, rw, 2);
          }

          if (reducedMotion && elapsed >= 2400) {
            // Keep reduced-motion calm frame static (do not auto-clear instantly)
            return;
          }
        } else {
          wishStartRef.current = null;
          sparksRef.current = [];
          setPhase('idle');
        }
      }
    };

    const tick = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }
      renderFrame(now);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion) {
        renderFrame(performance.now());
        return;
      }
      if (rafId === null && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry ? entry.isIntersecting : true;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 },
    );
    observer.observe(wrap);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    const onResize = () => {
      resize();
      if (reducedMotion) renderFrame(performance.now());
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
    };
  }, [reducedMotion, wishTrigger]);

  return (
    <div
      ref={wrapRef}
      className="lakeside-canvas-wrap"
      data-wish-state="idle"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="lakeside-canvas" />
    </div>
  );
};
