import React, { useEffect, useRef } from 'react';
import type { StarNote } from '../content/gift';
import type { WishPhase } from './LakesideWishCanvas';

interface CanzoneLakesideSceneProps {
  recipient: string;
  postmarkDate: string;
  quote: string;
  stars: StarNote[];
  activeStarId: string | null;
  onSelectStar: (starId: string, index: number) => void;
  wishTrigger: number;
  candleOut: boolean;
  reducedMotion: boolean;
  onWishPhaseChange?: (phase: WishPhase) => void;
}

interface HeartSpark {
  dx: number;
  dy: number;
  size: number;
  alpha: number;
  hue: 'gold' | 'coral' | 'apricot' | 'rose';
  twinkleOffset: number;
}

interface SkyLantern {
  x: number;
  baseY: number;
  speed: number;
  swayAmp: number;
  swayFreq: number;
  scale: number;
  phase: number;
}

// Exact light source coordinates aligned with our faceted SVG lake composition (viewBox 1440 x 810)
const HORIZON_Y = 0.617; // y = 500 / 810
const MOON_X = 0.778; // cx = 1120 / 1440
const BOAT_LANTERN_X = 0.715; // bow lantern hanging over water
const PIER_LIGHTS = [
  { x: 0.146, w: 12, hue: '#FFB85C' },
  { x: 0.168, w: 16, hue: '#FF9E44' },
  { x: 0.194, w: 14, hue: '#FFD08A' },
  { x: 0.222, w: 11, hue: '#FF8A4A' },
  { x: 0.254, w: 15, hue: '#FFBE68' },
];
const MOUNTAIN_GLOW_ZONES = [
  { x: 0.36, w: 72, color: '#F9753E' },
  { x: 0.49, w: 96, color: '#FFAB4E' },
  { x: 0.62, w: 68, color: '#F48252' },
];

const WISH_ORIGIN_X = 0.712;
const WISH_ORIGIN_Y = 0.64;
const WISH_APEX_X = 0.56;
const WISH_APEX_Y = 0.23;

const RISE_MS = 1480;
const BLOOM_END_MS = 4600;
const SETTLE_END_MS = 6500;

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
    const jitter = Math.sin(i * 12.9898 + seed * 78.233) * 0.06;
    const norm = 0.0088 * (0.94 + (i % 3) * 0.05 + jitter);
    const hue: HeartSpark['hue'] =
      i % 5 === 0 ? 'coral' : i % 3 === 0 ? 'rose' : i % 2 === 0 ? 'gold' : 'apricot';
    sparks.push({
      dx: hx * norm,
      dy: hy * norm,
      size: 1.55 + (i % 4) * 0.52,
      alpha: 0.78 + (i % 3) * 0.09,
      hue,
      twinkleOffset: i * 0.65,
    });
  }
  return sparks;
}

const DISTANT_LANTERNS: SkyLantern[] = [
  { x: 0.24, baseY: 0.51, speed: 0.008, swayAmp: 0.012, swayFreq: 0.55, scale: 0.85, phase: 0.3 },
  { x: 0.33, baseY: 0.44, speed: 0.006, swayAmp: 0.015, swayFreq: 0.42, scale: 0.68, phase: 1.7 },
  { x: 0.42, baseY: 0.54, speed: 0.009, swayAmp: 0.01, swayFreq: 0.62, scale: 0.92, phase: 2.9 },
  { x: 0.54, baseY: 0.39, speed: 0.005, swayAmp: 0.016, swayFreq: 0.38, scale: 0.58, phase: 4.1 },
  { x: 0.64, baseY: 0.49, speed: 0.007, swayAmp: 0.012, swayFreq: 0.51, scale: 0.74, phase: 5.2 },
];

/**
 * Living Canzone-inspired graphic-novel twilight birthday lake panorama.
 * Multi-layer independent animations:
 * - Faceted angular mountain ridges lit by coral-orange sunset vs cool plum-indigo shadows.
 * - Drifting pastel lavender-pink layered clouds across a cerulean-to-coral evening sky.
 * - Bobbing wooden rowboat with two anonymous couple silhouettes & swaying golden bow lantern.
 * - Crisp color-blocked water ripple slices reflected strictly beneath moon, cliffs, pier & boat.
 * - Distant drifting sky lanterns & subtle lens bokeh glow.
 * - Replayable "Light up the sky" wish rising from the boat lantern into a golden heart bloom!
 */
export const CanzoneLakesideScene: React.FC<CanzoneLakesideSceneProps> = ({
  recipient,
  postmarkDate,
  quote,
  stars,
  activeStarId,
  onSelectStar,
  wishTrigger,
  candleOut,
  reducedMotion,
  onWishPhaseChange,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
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
    sparksRef.current = createHeartSparks(72, wishTrigger);
    setPhase(reducedMotion ? 'blooming' : 'rising');
  }, [wishTrigger, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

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

    const drawHue = (hue: HeartSpark['hue'], a: number) => {
      if (hue === 'coral') return `rgba(249, 122, 68, ${a})`;
      if (hue === 'rose') return `rgba(242, 182, 194, ${a})`;
      if (hue === 'gold') return `rgba(255, 224, 134, ${a})`;
      return `rgba(255, 215, 177, ${a})`;
    };

    const renderFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;
      const boost = candleOutRef.current ? 1.24 : 1;
      const waterTopPx = HORIZON_Y * height;

      // 1. Canzone-style sharp horizontal color-blocked sunset mountain reflections
      for (let i = 0; i < MOUNTAIN_GLOW_ZONES.length; i += 1) {
        const z = MOUNTAIN_GLOW_ZONES[i]!;
        const cx = z.x * width;
        for (let r = 0; r < 5; r += 1) {
          const rf = r / 5;
          const ry = waterTopPx + (14 + r * 22) * (height / 810);
          const sway = Math.sin(t * 1.15 + i * 1.4 + r * 0.9) * (6 + rf * 10);
          const rw = (z.w * (width / 1440)) * (1.05 - rf * 0.55) * (0.88 + Math.sin(t * 1.6 + r) * 0.12);
          ctx.fillStyle = z.color;
          ctx.globalAlpha = (0.28 - rf * 0.19) * boost;
          ctx.fillRect(cx + sway - rw * 0.5, ry, rw, 3.2);
        }
      }
      ctx.globalAlpha = 1;

      // 2. Sharp harbour pier golden reflection slices aligned strictly beneath cabin lights
      for (let i = 0; i < PIER_LIGHTS.length; i += 1) {
        const light = PIER_LIGHTS[i]!;
        const lx = light.x * width;
        const flick = 0.78 + Math.sin(t * 2.3 + i * 1.6) * 0.22;
        for (let r = 0; r < 8; r += 1) {
          const rf = r / 8;
          const ry = waterTopPx + (10 + r * 14) * (height / 810);
          const dx = Math.sin(t * 1.8 + i * 0.9 + r * 0.85) * (3 + rf * 6);
          const rw = (light.w * (width / 1440)) * (1.2 - rf * 0.45);
          ctx.fillStyle = light.hue;
          ctx.globalAlpha = (0.48 - rf * 0.34) * flick * boost;
          ctx.fillRect(lx + dx - rw * 0.5, ry, rw, 2.2);
        }
      }
      ctx.globalAlpha = 1;

      // 3. Crescent moon glassy reflection column
      const moonPx = MOON_X * width;
      for (let r = 0; r < 11; r += 1) {
        const rf = r / 11;
        const ry = waterTopPx + (12 + r * 16) * (height / 810);
        const wave = Math.sin(t * 1.35 + r * 0.8) * (4 + rf * 9);
        const rw = (22 + rf * 28) * (width / 1440);
        ctx.fillStyle = `rgba(255, 228, 194, ${(0.34 - rf * 0.24) * boost})`;
        ctx.fillRect(moonPx + wave - rw * 0.5, ry, rw, 2.2);
      }

      // 4. Bobbing rowboat lantern ripple reflection strictly BELOW hull waterline (y >= 0.845)
      const boatSwayX = Math.sin(t * 0.9) * 3.5;
      const lbx = BOAT_LANTERN_X * width + boatSwayX;
      for (let r = 0; r < 6; r += 1) {
        const rf = r / 6;
        const ry = (0.846 + rf * 0.12) * height;
        const dx = Math.sin(t * 2.1 + r * 1.1) * (4 + rf * 6);
        const rw = (28 + rf * 16) * (width / 1440) * (0.9 + Math.sin(t * 2.5) * 0.1);
        ctx.fillStyle = `rgba(255, 198, 114, ${(0.56 - rf * 0.34) * boost})`;
        ctx.fillRect(lbx + dx - rw * 0.5, ry, rw, 2.6);
      }

      // 5. Distant drifting sky lanterns floating lazily upward
      for (const lan of DISTANT_LANTERNS) {
        const cycle = reducedMotion ? 0 : (t * lan.speed + lan.phase * 0.17) % 0.42;
        const ly = (lan.baseY - cycle) * height;
        const lx = (lan.x + (reducedMotion ? 0 : Math.sin(t * lan.swayFreq + lan.phase) * lan.swayAmp)) * width;
        const s = lan.scale * (width / 1440) * 14;
        const fade = cycle > 0.34 ? Math.max(0, (0.42 - cycle) / 0.08) : 1;

        const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, Math.max(10, s * 2.6));
        g.addColorStop(0, `rgba(255, 224, 152, ${0.42 * fade})`);
        g.addColorStop(1, 'rgba(255, 178, 92, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(lx, ly, Math.max(10, s * 2.6), 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 212, 134, ${0.88 * fade})`;
        ctx.fillRect(lx - Math.max(2, s * 0.32), ly - Math.max(3, s * 0.44), Math.max(4, s * 0.64), Math.max(5.5, s * 0.88));
      }

      // 6. Subtle atmospheric lens bokeh shimmer (Canzone JOURNEY nod)
      if (!reducedMotion) {
        const bx = (0.14 + Math.sin(t * 0.25) * 0.02) * width;
        const by = (0.64 + Math.cos(t * 0.3) * 0.015) * height;
        ctx.fillStyle = 'rgba(255, 232, 206, 0.055)';
        ctx.beginPath();
        ctx.arc(bx, by, width * 0.048, 0, Math.PI * 2);
        ctx.fill();
      }

      // 7. Interactive "Light up the sky" wish rising from the boat lantern into a golden heart bloom!
      const start = wishStartRef.current;
      if (start !== null) {
        const elapsed = reducedMotion ? 2500 : now - start;

        if (!reducedMotion && elapsed < RISE_MS) {
          setPhase('rising');
          const p = elapsed / RISE_MS;
          const ease = 1 - Math.pow(1 - p, 2.2);
          const cx =
            (WISH_ORIGIN_X + (WISH_APEX_X - WISH_ORIGIN_X) * ease + Math.sin(p * Math.PI * 2) * 0.018) *
            width;
          const cy = (WISH_ORIGIN_Y + (WISH_APEX_Y - WISH_ORIGIN_Y) * ease) * height;

          for (let i = 1; i <= 16; i += 1) {
            const tp = Math.max(0, p - i * 0.016);
            const te = 1 - Math.pow(1 - tp, 2.2);
            const tx =
              (WISH_ORIGIN_X + (WISH_APEX_X - WISH_ORIGIN_X) * te + Math.sin(tp * Math.PI * 2) * 0.018) *
              width;
            const ty = (WISH_ORIGIN_Y + (WISH_APEX_Y - WISH_ORIGIN_Y) * te) * height;
            ctx.fillStyle = `rgba(255, 214, 138, ${(1 - i / 17) * 0.65})`;
            ctx.beginPath();
            ctx.arc(tx, ty, (1 - i / 19) * 3.1, 0, Math.PI * 2);
            ctx.fill();
          }

          const orb = ctx.createRadialGradient(cx, cy, 0, cx, cy, 28);
          orb.addColorStop(0, 'rgba(255, 246, 222, 0.98)');
          orb.addColorStop(0.35, 'rgba(255, 196, 108, 0.56)');
          orb.addColorStop(1, 'rgba(249, 118, 62, 0)');
          ctx.fillStyle = orb;
          ctx.beginPath();
          ctx.arc(cx, cy, 28, 0, Math.PI * 2);
          ctx.fill();
        } else if (elapsed < SETTLE_END_MS) {
          const isBlooming = elapsed < BLOOM_END_MS;
          setPhase(isBlooming ? 'blooming' : 'settling');

          const bloomAge = Math.max(0, elapsed - RISE_MS);
          const expandP = Math.min(1, bloomAge / 920);
          const expandEase = 1 - Math.pow(1 - expandP, 3);
          const fadeP = isBlooming
            ? 1
            : Math.max(0, 1 - (elapsed - BLOOM_END_MS) / (SETTLE_END_MS - BLOOM_END_MS));

          const ax = WISH_APEX_X * width;
          const ay = WISH_APEX_Y * height;

          const halo = ctx.createRadialGradient(ax, ay, 0, ax, ay, Math.min(width, height) * 0.48);
          halo.addColorStop(0, `rgba(255, 218, 152, ${0.32 * fadeP})`);
          halo.addColorStop(0.42, `rgba(249, 128, 78, ${0.14 * fadeP})`);
          halo.addColorStop(1, 'rgba(42, 46, 86, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(ax, ay, Math.min(width, height) * 0.48, 0, Math.PI * 2);
          ctx.fill();

          const unit = Math.min(width, height);
          const driftY = Math.max(0, (elapsed - 2950) * 0.000018) * height;
          for (const sp of sparksRef.current) {
            const sx = ax + sp.dx * unit * expandEase;
            const sy = ay + sp.dy * unit * expandEase + driftY;
            const tw = 0.72 + Math.sin(t * 5.4 + sp.twinkleOffset) * 0.28;
            const a = sp.alpha * fadeP * tw;

            ctx.fillStyle = drawHue(sp.hue, a * 0.28);
            ctx.beginPath();
            ctx.arc(sx, sy, sp.size * 3.2, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = drawHue(sp.hue, a);
            ctx.beginPath();
            ctx.arc(sx, sy, sp.size, 0, Math.PI * 2);
            ctx.fill();
          }

          // Dramatic amber-coral mirrored burst shimmering across the lake surface
          for (let r = 0; r < 15; r += 1) {
            const rf = r / 15;
            const wy = waterTopPx + (18 + rf * 185) * (height / 810);
            const sway = Math.sin(t * 2.2 + r * 0.75) * (6 + rf * 16);
            const rw = (58 + (1 - Math.abs(rf - 0.32)) * 120) * (width / 1440) * expandEase;
            ctx.fillStyle = `rgba(255, 198, 114, ${(0.34 - rf * 0.22) * fadeP})`;
            ctx.fillRect(ax + sway - rw * 0.5, wy, rw, 2.8);
          }

          if (reducedMotion && elapsed >= 2500) return;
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

    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry ? entry.isIntersecting : true;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 },
    );
    obs.observe(wrap);

    const onVis = () => (document.hidden ? stopLoop() : startLoop());
    const onRes = () => {
      resize();
      if (reducedMotion) renderFrame(performance.now());
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', onRes);
    startLoop();

    return () => {
      stopLoop();
      obs.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onRes);
    };
  }, [reducedMotion, wishTrigger]);

  return (
    <div
      ref={wrapRef}
      className="canzone-lake-stage"
      data-wish-state="idle"
      aria-label="Animated twilight mountain lake with glowing reflections, floating lanterns, and a wooden rowboat"
    >
      {/* Multi-layered Canzone-inspired graphic-novel SVG artwork */}
      <svg
        viewBox="0 0 1440 810"
        preserveAspectRatio="xMidYMid slice"
        className="canzone-svg-backdrop"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="czSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2A4E82" />
            <stop offset="30%" stopColor="#4F7EB3" />
            <stop offset="56%" stopColor="#9A91C4" />
            <stop offset="80%" stopColor="#E4B5C8" />
            <stop offset="100%" stopColor="#F9BE96" />
          </linearGradient>
          <linearGradient id="czLake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7A90BA" />
            <stop offset="18%" stopColor="#4B6E9A" />
            <stop offset="55%" stopColor="#2C446E" />
            <stop offset="100%" stopColor="#1A1728" />
          </linearGradient>
          <linearGradient id="czSunRidge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFB84E" />
            <stop offset="55%" stopColor="#F96D36" />
            <stop offset="100%" stopColor="#C94B57" />
          </linearGradient>
          <filter id="czGrain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.045" />
            </feComponentTransfer>
            <feBlend in="SourceGraphic" mode="multiply" />
          </filter>
        </defs>

        {/* Sky ground */}
        <rect x="0" y="0" width="1440" height="505" fill="url(#czSky)" />

        {/* Subtle drifting angular lavender & coral cloud bands */}
        <g className={reducedMotion ? '' : 'cz-cloud-slow'}>
          <path d="M-120 142 L110 112 L290 128 L440 104 L620 126 L490 156 L190 152 Z" fill="#C9B2DA" opacity="0.52" />
          <path d="M740 118 L920 88 L1130 112 L1340 84 L1560 116 L1380 142 L990 144 Z" fill="#F0D0DF" opacity="0.48" />
        </g>
        <g className={reducedMotion ? '' : 'cz-cloud-mid'}>
          <path d="M180 232 L380 202 L580 222 L760 198 L910 232 L540 248 Z" fill="#F7D5DC" opacity="0.44" />
          <path d="M980 250 L1180 226 L1380 246 L1520 228 L1520 272 L960 272 Z" fill="#F5B4A1" opacity="0.4" />
        </g>

        {/* Pale apricot crescent moon */}
        <g>
          <circle cx="1120" cy="186" r="54" fill="#FFD7B1" opacity="0.16" />
          <path
            d="M1120 152 A34 34 0 1 0 1150 206 A28 28 0 1 1 1120 152 Z"
            fill="#FFE6C9"
          />
        </g>

        {/* Far misty mountain range (cool periwinkle-violet) */}
        <path
          d="M0 502 L0 390 L132 342 L264 388 L378 308 L496 368 L612 276 L748 342 L890 296 L1044 374 L1188 332 L1312 378 L1440 338 L1440 502 Z"
          fill="#635D8E"
        />

        {/* Mid faceted sunset-lit peaks grounded cleanly down to waterline y=502 */}
        <path
          d="M0 502 L0 412 L190 368 L310 426 L446 318 L544 352 L658 290 L792 372 L928 320 L1082 406 L1248 358 L1440 410 L1440 502 Z"
          fill="#353A66"
        />
        {/* Grounded faceted sunset cliff planes sweeping all the way to shoreline */}
        <polygon points="190,368 232,418 248,502 146,502" fill="#D46652" opacity="0.5" />
        <polygon points="446,318 494,368 532,502 396,502" fill="url(#czSunRidge)" opacity="0.92" />
        <polygon points="446,318 396,502 310,426" fill="#463E70" opacity="0.58" />
        <polygon points="658,290 718,354 764,502 612,502" fill="url(#czSunRidge)" opacity="0.95" />
        <polygon points="658,290 612,502 544,352" fill="#413A69" opacity="0.62" />
        <polygon points="658,290 630,378 612,502 668,502" fill="#FF9E4E" opacity="0.34" />
        <polygon points="928,320 990,382 1034,502 882,502" fill="#F27E4F" opacity="0.86" />
        <polygon points="928,320 882,502 792,372" fill="#3D3866" opacity="0.58" />
        <polygon points="1248,358 1312,418 1344,502 1196,502" fill="#E0755F" opacity="0.65" />
        {/* Soft lower atmospheric mist anchoring mountain bases into lake horizon */}
        <rect x="0" y="458" width="1440" height="44" fill="url(#czSky)" opacity="0.18" />

        {/* Near dark fjord silhouettes framing left & right */}
        <path
          d="M0 502 L0 328 L86 356 L176 426 L268 456 L360 478 L420 502 Z"
          fill="#26284A"
        />
        <path
          d="M1440 502 L1440 362 L1340 398 L1246 452 L1148 484 L1068 502 Z"
          fill="#222444"
        />

        {/* Distant wooden harbour pier + glowing cabin windows (mid-left shoreline) */}
        <g>
          <rect x="172" y="486" width="212" height="6" fill="#1D1E38" />
          <rect x="196" y="468" width="28" height="22" fill="#292B4C" />
          <rect x="232" y="458" width="38" height="32" fill="#212340" />
          <rect x="278" y="472" width="30" height="18" fill="#2B2C52" />
          <rect x="322" y="474" width="26" height="16" fill="#232544" />
          {/* Warm lit cabin windows matching PIER_LIGHTS */}
          <rect x="205" y="475" width="7" height="8" fill="#FFB85C" />
          <rect x="238" y="468" width="9" height="9" fill="#FF9E44" />
          <rect x="255" y="468" width="7" height="8" fill="#FFD08A" />
          <rect x="288" y="478" width="7" height="6" fill="#FF8A4A" />
          <rect x="331" y="479" width="8" height="6" fill="#FFBE68" />
          {/* Pier pilings */}
          {[184, 218, 258, 302, 344, 376].map((x) => (
            <rect key={x} x={x} y="490" width="4" height="16" fill="#18192F" />
          ))}
        </g>

        {/* Glossy lake surface */}
        <rect x="0" y="500" width="1440" height="310" fill="url(#czLake)" />

        {/* Faceted color-blocked sky reflection bands in water (DOUBTFUL SOUND homage) */}
        <polygon points="0,500 1440,500 1440,524 0,536" fill="#9A89B8" opacity="0.28" />
        <polygon points="240,540 940,534 860,572 190,584" fill="#639BC2" opacity="0.22" />
        <polygon points="480,612 1280,598 1190,646 390,664" fill="#4679A3" opacity="0.26" />
        <polygon points="0,702 680,680 760,722 0,762" fill="#2A3F6E" opacity="0.45" />

        {/* Subtle print texture across poster */}
        <rect x="0" y="0" width="1440" height="810" fill="transparent" filter="url(#czGrain)" opacity="0.5" />

        {/* Gently bobbing wooden rowboat + two anonymous couple silhouettes + warm bow lantern */}
        <g className={reducedMotion ? '' : 'cz-boat-bob'}>
          {/* Crisp dark water shadow under hull */}
          <ellipse cx="950" cy="686" rx="146" ry="18" fill="#141830" opacity="0.62" />
          {/* Wooden oar angled across water */}
          <line x1="876" y1="628" x2="774" y2="660" stroke="#C9643B" strokeWidth="5.5" strokeLinecap="round" />
          <polygon points="774,660 732,670 726,658 766,650" fill="#F07A48" />
          {/* Rowboat hull (warm lit inner rim + deep indigo outer hull) */}
          <path
            d="M804 606 C854 624 1020 622 1094 592 L1068 666 C1018 686 878 686 832 666 Z"
            fill="#1D2A4D"
            stroke="#12162E"
            strokeWidth="2"
          />
          <path
            d="M808 606 C856 618 1018 616 1090 592 C1050 606 902 612 808 606 Z"
            fill="#F4A27E"
            opacity="0.72"
          />
          <path d="M842 640 C912 652 1004 648 1076 628" stroke="#4F79A6" strokeWidth="2.5" fill="none" opacity="0.65" />

          {/* Two anonymous poetic silhouettes sitting together looking at sunset peaks */}
          {/* Person 1 (left, warm oxblood scarf accent) */}
          <path d="M892 612 C892 586 906 574 918 574 C930 574 938 588 940 614 Z" fill="#1A192D" />
          <circle cx="916" cy="560" r="14" fill="#1A192D" />
          <path d="M904 576 Q918 586 932 574 L928 594 Q916 588 906 582 Z" fill="#A63446" />
          {/* Person 2 (right, leaning gently close) */}
          <path d="M942 612 C944 584 958 572 970 572 C984 572 992 588 994 612 Z" fill="#232440" />
          <circle cx="968" cy="558" r="13.5" fill="#232440" />

          {/* Curved bow post & swaying golden paper lantern */}
          <path d="M1070 602 C1072 562 1054 532 1030 530" stroke="#18192F" strokeWidth="3.2" fill="none" />
          <g className={reducedMotion ? '' : 'cz-lantern-sway'} style={{ transformOrigin: '1030px 530px' }}>
            <circle cx="1030" cy="554" r="34" fill="#FFB85C" opacity="0.22" />
            <circle cx="1030" cy="554" r="18" fill="#FFE09C" opacity="0.34" />
            <line x1="1030" y1="530" x2="1030" y2="544" stroke="#18192F" strokeWidth="1.5" />
            <rect x="1021" y="544" width="18" height="22" rx="6" fill="#FFD27D" stroke="#B85636" strokeWidth="1.4" />
            <rect x="1025" y="548" width="10" height="14" rx="4" fill="#FFF4D2" opacity="0.88" />
          </g>
        </g>
      </svg>

      {/* Live Canvas 2D reflections, ripples, floating sky lanterns & golden heart spark bloom */}
      <canvas ref={canvasRef} className="canzone-canvas" aria-hidden="true" />

      {/* Film-poster editorial title perched calmly in the left sky (DOUBTFUL SOUND homage) */}
      <div className="canzone-poster-title">
        <p className="canzone-poster-kicker">
          {recipient.toUpperCase()} · {postmarkDate}
        </p>
        <p className="canzone-poster-quote">{quote}</p>
      </div>

      {/* Three irregular interactive stars nestled directly inside the sky */}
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
              stroke="rgba(255,230,202,0.38)"
              strokeWidth="0.16"
              strokeDasharray="0.9 1.2"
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
            onClick={() => onSelectStar(star.id, idx)}
            data-testid={`star-btn-${idx + 1}`}
          >
            <span className="sky-star-dot" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
};
