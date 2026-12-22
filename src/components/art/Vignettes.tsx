import React, { useState } from 'react';
import type { ArtworkId, FocalPoint } from '../../content/gift';

interface VignetteProps {
  artwork: ArtworkId;
  className?: string;
}

/**
 * Original layered SVG storybook vignettes used as default demo artwork and
 * automatic graceful fallback when a user-configured photo path fails to load.
 */
export const IllustratedVignette: React.FC<VignetteProps> = ({ artwork, className = '' }) => {
  switch (artwork) {
    case 'polaroid-sunset':
      return (
        <svg viewBox="0 0 320 260" fill="none" aria-hidden="true" className={`vignette-svg ${className}`}>
          <defs>
            <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8AA3BE" />
              <stop offset="44%" stopColor="#E9B89D" />
              <stop offset="82%" stopColor="#F4CFA9" />
              <stop offset="100%" stopColor="#E59C8C" />
            </linearGradient>
          </defs>
          <rect width="320" height="260" fill="url(#sunsetSky)" />
          <circle cx="196" cy="148" r="38" fill="#FFE6CA" opacity="0.88" />
          <ellipse cx="90" cy="68" rx="48" ry="12" fill="#F8F1DF" opacity="0.34" />
          <ellipse cx="242" cy="86" rx="54" ry="10" fill="#F8F1DF" opacity="0.28" />
          <path d="M0 174 Q82 142 162 164 T320 156 L320 260 L0 260 Z" fill="#8A7677" opacity="0.55" />
          <path d="M0 194 Q102 168 214 190 T320 182 L320 260 L0 260 Z" fill="#5A393F" />
          {/* Two delicate silhouettes on the ridge */}
          <path d="M138 186 C138 172 144 168 148 168 C153 168 156 173 156 186 Z" fill="#321A1F" />
          <circle cx="147" cy="161" r="6" fill="#321A1F" />
          <path d="M156 186 C157 174 162 170 166 170 C171 170 174 175 174 186 Z" fill="#321A1F" />
          <circle cx="165" cy="163" r="5.5" fill="#321A1F" />
          {/* Subtle grass strokes */}
          <path d="M26 232 Q30 206 24 192 M40 236 Q45 212 42 198 M274 226 Q268 202 276 188 M290 234 Q295 210 288 194" stroke="#3B2227" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
        </svg>
      );

    case 'rainy-cafe':
      return (
        <svg viewBox="0 0 320 240" fill="none" aria-hidden="true" className={`vignette-svg ${className}`}>
          <rect width="320" height="240" fill="#DDD7CF" />
          {/* Rainy window pane */}
          <rect x="28" y="18" width="264" height="132" fill="#8FA4B8" stroke="#5A3A3A" strokeWidth="3" />
          <path d="M28 84 H292 M160 18 V150" stroke="#5A3A3A" strokeWidth="3" />
          <ellipse cx="98" cy="54" rx="28" ry="18" fill="#E9CBA8" opacity="0.45" />
          <ellipse cx="222" cy="108" rx="34" ry="20" fill="#F0B5A4" opacity="0.32" />
          {/* Rain streaks */}
          {[52, 82, 118, 146, 182, 212, 248, 272].map((x, i) => (
            <line
              key={x}
              x1={x}
              y1={28 + (i % 3) * 14}
              x2={x - 10}
              y2={132 - (i % 2) * 24}
              stroke="#F8F1DF"
              strokeWidth="1.1"
              opacity="0.52"
              strokeLinecap="round"
            />
          ))}
          {/* Warm wooden table */}
          <path d="M0 162 H320 V240 H0 Z" fill="#C9AA88" />
          <path d="M0 162 H320" stroke="#47242A" strokeWidth="1.6" />
          {/* Two ceramic cups */}
          <ellipse cx="114" cy="196" rx="30" ry="7.5" fill="#F8F1DF" stroke="#47242A" strokeWidth="1.2" />
          <path d="M92 168 H134 V188 C134 195 92 195 92 188 Z" fill="#F8F1DF" stroke="#47242A" strokeWidth="1.2" />
          <path d="M134 172 C144 172 144 184 134 184" stroke="#47242A" strokeWidth="2.1" fill="none" />
          <ellipse cx="113" cy="168" rx="21" ry="4.5" fill="#7D4F3E" />

          <ellipse cx="212" cy="198" rx="28" ry="7" fill="#F0DFD3" stroke="#47242A" strokeWidth="1.2" />
          <path d="M192 172 H230 V190 C230 197 192 197 192 190 Z" fill="#426B92" stroke="#47242A" strokeWidth="1.2" />
          <path d="M230 176 C240 176 240 186 230 186" stroke="#47242A" strokeWidth="2.1" fill="none" />
          <ellipse cx="211" cy="172" rx="19" ry="4" fill="#6B4233" />
          {/* Steam wisps */}
          <path d="M108 160 Q103 146 112 134 M120 158 Q126 144 118 132" stroke="#F8F1DF" strokeWidth="1.8" strokeLinecap="round" opacity="0.82" />
          <path d="M206 164 Q202 152 210 140 M218 162 Q222 150 215 138" stroke="#F8F1DF" strokeWidth="1.7" strokeLinecap="round" opacity="0.78" />
        </svg>
      );

    case 'kitchen-pancakes':
      return (
        <svg viewBox="0 0 320 240" fill="none" aria-hidden="true" className={`vignette-svg ${className}`}>
          <rect width="320" height="240" fill="#F3E6CE" />
          {/* Sunlight slash from upper-left window */}
          <path d="M0 0 H155 L260 240 H50 Z" fill="#FFF7E4" opacity="0.55" />
          {/* Counter edge */}
          <rect x="0" y="156" width="320" height="84" fill="#D5BE9A" />
          <line x1="0" y1="156" x2="320" y2="156" stroke="#47242A" strokeWidth="1.2" />
          {/* Small honey jar */}
          <rect x="234" y="114" width="44" height="54" rx="8" fill="#E3AD54" stroke="#47242A" strokeWidth="1.3" />
          <rect x="231" y="106" width="50" height="10" rx="3" fill="#92283B" stroke="#47242A" strokeWidth="1.2" />
          <rect x="242" y="132" width="28" height="20" fill="#F8F1DF" opacity="0.85" />
          {/* Plate */}
          <ellipse cx="144" cy="186" rx="82" ry="20" fill="#F8F1DF" stroke="#47242A" strokeWidth="1.4" />
          <ellipse cx="144" cy="183" rx="64" ry="13" fill="none" stroke="#426B92" strokeWidth="1.1" strokeDasharray="4 4" opacity="0.55" />
          {/* Pancake stack */}
          {[172, 158, 144, 130].map((y, idx) => (
            <g key={y}>
              <ellipse cx={144 + (idx % 2 === 0 ? -3 : 3)} cy={y} rx={52 - idx * 2} ry={13} fill="#C68952" stroke="#47242A" strokeWidth="1.2" />
              <ellipse cx={144 + (idx % 2 === 0 ? -3 : 3)} cy={y - 3} rx={48 - idx * 2} ry={10} fill="#DAA064" />
            </g>
          ))}
          {/* Honey drip & butter pat */}
          <path d="M122 128 C126 144 128 158 134 148 C138 142 146 164 152 152 C158 140 166 146 170 130" fill="#D99838" opacity="0.85" />
          <rect x="134" y="114" width="20" height="12" rx="2" transform="rotate(-6 144 120)" fill="#FCECB9" stroke="#47242A" strokeWidth="1" />
        </svg>
      );

    case 'evening-train':
      return (
        <svg viewBox="0 0 320 240" fill="none" aria-hidden="true" className={`vignette-svg ${className}`}>
          <defs>
            <linearGradient id="trainSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#42587B" />
              <stop offset="56%" stopColor="#D69C8F" />
              <stop offset="100%" stopColor="#F5CFA9" />
            </linearGradient>
          </defs>
          <rect width="320" height="240" fill="#5A393F" />
          {/* Rounded train window */}
          <rect x="26" y="20" width="268" height="176" rx="18" fill="url(#trainSky)" stroke="#2F1C21" strokeWidth="6" />
          {/* Evening hills */}
          <path d="M29 144 Q112 110 184 134 T291 124 V193 H29 Z" fill="#6E5A6C" />
          <path d="M29 162 Q130 134 224 160 T291 154 V193 H29 Z" fill="#463547" />
          {/* Telegraph pole & wire */}
          <line x1="94" y1="78" x2="94" y2="193" stroke="#2F1C21" strokeWidth="2.4" />
          <path d="M29 90 Q160 112 291 84" stroke="#2F1C21" strokeWidth="1.2" opacity="0.7" />
          {/* Warm moon */}
          <circle cx="232" cy="64" r="14" fill="#FFE6CA" opacity="0.9" />
          {/* Window sill & cup */}
          <rect x="18" y="196" width="284" height="14" rx="4" fill="#7D5852" stroke="#2F1C21" strokeWidth="1.4" />
          <circle cx="72" cy="186" r="10" fill="#F8F1DF" stroke="#2F1C21" strokeWidth="1.2" opacity="0.92" />
        </svg>
      );

    case 'terrace-tea':
      return (
        <svg viewBox="0 0 320 240" fill="none" aria-hidden="true" className={`vignette-svg ${className}`}>
          <rect width="320" height="240" fill="#2A263C" />
          <circle cx="248" cy="54" r="22" fill="#FFE6CA" opacity="0.9" />
          {/* Distant skyline */}
          <path d="M0 156 H42 V128 H76 V152 H112 V118 H154 V148 H198 V130 H242 V156 H320 V240 H0 Z" fill="#1F1B2E" />
          {/* Terrace parapet */}
          <rect x="0" y="168" width="320" height="72" fill="#6D5A57" />
          <rect x="0" y="168" width="320" height="10" fill="#8A746E" stroke="#47242A" strokeWidth="1" />
          {/* String lights */}
          <path d="M0 44 Q160 96 320 38" stroke="#FFE6CA" strokeWidth="1" opacity="0.65" />
          {[36, 78, 122, 166, 210, 254, 294].map((x, idx) => (
            <g key={x}>
              <circle cx={x} cy={55 + Math.sin(idx * 0.52) * 18} r="10" fill="#FFE6CA" opacity="0.18" />
              <circle cx={x} cy={55 + Math.sin(idx * 0.52) * 18} r="3.8" fill="#FFE6CA" />
            </g>
          ))}
          {/* Potted marigold */}
          <path d="M44 176 H82 L76 218 H50 Z" fill="#A65E4A" stroke="#47242A" strokeWidth="1.2" />
          <path d="M63 176 V142 M54 156 L63 166 L73 150" stroke="#71815D" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="63" cy="138" r="8" fill="#E3974F" />
          <circle cx="51" cy="150" r="6" fill="#F0B5A4" />
          <circle cx="75" cy="147" r="6.5" fill="#E3974F" />
        </svg>
      );

    case 'bookshop-corner':
      return (
        <svg viewBox="0 0 320 240" fill="none" aria-hidden="true" className={`vignette-svg ${className}`}>
          <rect width="320" height="240" fill="#EAE0CA" />
          {/* Shelf backdrop */}
          <rect x="26" y="18" width="268" height="206" fill="#C9B393" stroke="#47242A" strokeWidth="2" />
          <rect x="26" y="114" width="268" height="12" fill="#8C6B4E" stroke="#47242A" strokeWidth="1.2" />
          <rect x="26" y="210" width="268" height="14" fill="#8C6B4E" stroke="#47242A" strokeWidth="1.2" />
          {/* Top shelf books */}
          {[
            { x: 46, w: 24, h: 78, fill: '#92283B' },
            { x: 72, w: 20, h: 70, fill: '#71815D' },
            { x: 94, w: 28, h: 82, fill: '#426B92' },
            { x: 124, w: 19, h: 66, fill: '#E3B29E' },
            { x: 145, w: 26, h: 76, fill: '#5C3F44' },
            { x: 206, w: 24, h: 72, fill: '#71815D' },
            { x: 232, w: 22, h: 78, fill: '#426B92' },
          ].map((b) => (
            <rect
              key={b.x}
              x={b.x}
              y={114 - b.h}
              width={b.w}
              height={b.h}
              rx="2"
              fill={b.fill}
              stroke="#47242A"
              strokeWidth="1.2"
            />
          ))}
          {/* Leaning stack + cornflower bookmark */}
          <rect x="88" y="188" width="128" height="22" rx="3" fill="#426B92" stroke="#47242A" strokeWidth="1.2" />
          <rect x="102" y="168" width="118" height="20" rx="3" fill="#F8F1DF" stroke="#47242A" strokeWidth="1.2" />
          <rect x="94" y="148" width="112" height="20" rx="3" fill="#92283B" stroke="#47242A" strokeWidth="1.2" />
          {/* Ribbon bookmark dangling */}
          <path d="M188 168 V226 L180 218 L172 226 V168 Z" fill="#426B92" stroke="#47242A" strokeWidth="0.9" />
        </svg>
      );

    case 'meadow-walk':
      return (
        <svg viewBox="0 0 320 240" fill="none" aria-hidden="true" className={`vignette-svg ${className}`}>
          <rect width="320" height="240" fill="#DDE6DB" />
          <ellipse cx="92" cy="54" rx="52" ry="16" fill="#F8F1DF" opacity="0.72" />
          <ellipse cx="238" cy="70" rx="46" ry="13" fill="#F8F1DF" opacity="0.62" />
          <path d="M0 128 Q84 102 172 124 T320 116 V240 H0 Z" fill="#97A885" />
          <path d="M0 160 Q114 134 226 158 T320 148 V240 H0 Z" fill="#71815D" />
          {/* Winding footpath */}
          <path d="M148 124 C172 146 132 172 114 240 H188 C178 182 204 148 166 124 Z" fill="#E8DCC3" opacity="0.88" />
          {/* Scattered tiny blossoms */}
          {[
            [42, 184, '#F0B5A4'],
            [68, 206, '#F8F1DF'],
            [92, 190, '#426B92'],
            [236, 182, '#F0B5A4'],
            [258, 204, '#F8F1DF'],
            [284, 188, '#426B92'],
          ].map(([x, y, fill]) => (
            <circle key={`${x}-${y}`} cx={Number(x)} cy={Number(y)} r="4" fill={String(fill)} />
          ))}
        </svg>
      );

    case 'dusk-horizon':
    default:
      return (
        <svg viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" className={`vignette-svg ${className}`}>
          <defs>
            <linearGradient id="duskLandscape" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#191625" />
              <stop offset="42%" stopColor="#352B49" />
              <stop offset="72%" stopColor="#8E6774" />
              <stop offset="88%" stopColor="#DDA894" />
              <stop offset="100%" stopColor="#261D31" />
            </linearGradient>
            <radialGradient id="horizonGlow" cx="68%" cy="76%" r="36%">
              <stop offset="0%" stopColor="#FFE6CA" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FFE6CA" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="620" fill="url(#duskLandscape)" />
          <rect width="1200" height="620" fill="url(#horizonGlow)" />
          {/* Quiet stars high in the sky */}
          {[
            [120, 74, 1.4],
            [248, 128, 1.8],
            [396, 68, 1.2],
            [562, 112, 1.6],
            [748, 82, 2.0],
            [912, 134, 1.5],
            [1068, 72, 1.7],
            [162, 210, 1.1],
            [840, 198, 1.3],
            [1020, 224, 1.2],
          ].map(([cx, cy, r]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#FFE6CA" opacity="0.72" />
          ))}
          {/* Crescent moon */}
          <path d="M982 96 A26 26 0 1 0 1004 134 A21 21 0 1 1 982 96 Z" fill="#FFE6CA" opacity="0.88" />
          {/* Layered quiet hills */}
          <path d="M0 448 Q220 398 468 432 T928 408 T1200 426 V620 H0 Z" fill="#3B2E48" opacity="0.78" />
          <path d="M0 492 Q300 444 612 486 T1200 462 V620 H0 Z" fill="#251E34" />
          <path d="M0 546 Q410 512 780 544 T1200 532 V620 H0 Z" fill="#191625" />
          {/* Tiny warm house lantern on distant hill */}
          <circle cx="812" cy="456" r="14" fill="#FFE6CA" opacity="0.18" />
          <circle cx="812" cy="456" r="2.6" fill="#FFE6CA" />
        </svg>
      );
  }
};

interface MemoryMediaProps {
  artwork: ArtworkId;
  photo?: string;
  mobilePhoto?: string;
  alt: string;
  focalPoint?: FocalPoint;
  className?: string;
  eager?: boolean;
}

/**
 * Displays a local photo with optional mobile crop and focal point,
 * falling back seamlessly to its matching illustrated vignette on missing/broken media.
 */
export const MemoryMedia: React.FC<MemoryMediaProps> = ({
  artwork,
  photo,
  mobilePhoto,
  alt,
  focalPoint = { x: 50, y: 50 },
  className = '',
  eager = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (!photo || failed) {
    return (
      <div className={`memory-media-frame ${className}`} role="img" aria-label={alt}>
        <IllustratedVignette artwork={artwork} />
      </div>
    );
  }

  return (
    <div className={`memory-media-frame ${className}`}>
      <picture>
        {mobilePhoto ? <source media="(max-width: 640px)" srcSet={mobilePhoto} /> : null}
        <img
          src={photo}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          style={{ objectPosition: `${focalPoint.x}% ${focalPoint.y}%` }}
          className="memory-media-img"
        />
      </picture>
    </div>
  );
};
