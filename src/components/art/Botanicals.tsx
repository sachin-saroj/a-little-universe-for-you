import React from 'react';
import { ButterflyMotif } from './ButterflyMotif';
import { createSeededRandom } from '../../lib/random';
import type { FlowerSpecies } from '../../lib/botanicalSpecs';

const FLOWER_COLORS: Record<
  FlowerSpecies,
  { petal: string; petalAlt: string; center: string; nightPetal: string }
> = {
  cornflower: {
    petal: '#426B92',
    petalAlt: '#6892B7',
    center: '#47242A',
    nightPetal: '#7FA5C9',
  },
  cosmos: {
    petal: '#F0B5A4',
    petalAlt: '#E29886',
    center: '#C98A3E',
    nightPetal: '#F0B5A4',
  },
  poppy: {
    petal: '#B74B55',
    petalAlt: '#CC6870',
    center: '#3C1E23',
    nightPetal: '#D67C82',
  },
  daisy: {
    petal: '#F8F1DF',
    petalAlt: '#EDE1C5',
    center: '#C99038',
    nightPetal: '#F6E8CC',
  },
  bellflower: {
    petal: '#6E7FA8',
    petalAlt: '#8B9BBE',
    center: '#FFE6CA',
    nightPetal: '#9EACD0',
  },
  lavender: {
    petal: '#7B6D96',
    petalAlt: '#9B8FB3',
    center: '#47242A',
    nightPetal: '#AFA3C9',
  },
};

interface FlowerHeadProps {
  species: FlowerSpecies;
  seed: number;
  night?: boolean;
  cx: number;
  cy: number;
  scale?: number;
}

export const FlowerHead: React.FC<FlowerHeadProps> = ({
  species,
  seed,
  night = false,
  cx,
  cy,
  scale = 1,
}) => {
  const rng = createSeededRandom(seed);
  const colors = FLOWER_COLORS[species];
  const petalFill = night ? colors.nightPetal : colors.petal;
  const ink = night ? 'rgba(255, 230, 202, 0.45)' : 'rgba(71, 36, 42, 0.72)';

  if (species === 'lavender') {
    return (
      <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
        {Array.from({ length: 7 }).map((_, i) => {
          const y = -i * 6.5 + 14;
          const side = i % 2 === 0 ? -1 : 1;
          const jitter = (rng() - 0.5) * 2.2;
          return (
            <ellipse
              key={i}
              cx={side * (3.2 + (i > 4 ? -1.4 : 0)) + jitter}
              cy={y}
              rx={4.1 - i * 0.25}
              ry={2.8}
              transform={`rotate(${side * -24} ${side * 3.2} ${y})`}
              fill={i % 2 === 0 ? petalFill : colors.petalAlt}
              stroke={ink}
              strokeWidth="0.65"
            />
          );
        })}
        <ellipse cx="0" cy="-28" rx="2.7" ry="4.5" fill={petalFill} stroke={ink} strokeWidth="0.65" />
      </g>
    );
  }

  if (species === 'bellflower') {
    return (
      <g transform={`translate(${cx} ${cy}) scale(${scale}) rotate(${(rng() - 0.5) * 18})`}>
        <path
          d="M-9 2 C-10 -12 -3 -16 0 -17 C3 -16 10 -12 9 2 C6 5 3 2 0 6 C-3 2 -6 5 -9 2 Z"
          fill={petalFill}
          stroke={ink}
          strokeWidth="0.95"
        />
        <path
          d="M-3 -14 C-4 -6 -4 -2 -4 2 M3 -14 C4 -6 4 -2 4 2"
          stroke={night ? '#FFE6CA' : '#47242A'}
          strokeWidth="0.55"
          opacity="0.45"
        />
        <circle cx="-1" cy="3" r="1.4" fill={colors.center} />
        <circle cx="2" cy="4" r="1.1" fill={colors.center} />
      </g>
    );
  }

  const petalCount =
    species === 'daisy' ? 11 : species === 'cornflower' ? 9 : species === 'cosmos' ? 7 : 5;
  const rx = species === 'poppy' ? 10.5 : species === 'cosmos' ? 6.8 : species === 'daisy' ? 3.8 : 5.4;
  const ry = species === 'poppy' ? 12.2 : species === 'cosmos' ? 12.8 : species === 'daisy' ? 12.6 : 11;

  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {Array.from({ length: petalCount }).map((_, i) => {
        const angle = (i / petalCount) * 360 + (rng() - 0.5) * 14;
        const sizeJitter = 0.88 + rng() * 0.24;
        const fill = i % 2 === 0 ? petalFill : night ? colors.nightPetal : colors.petalAlt;
        return (
          <g key={i} transform={`rotate(${angle})`}>
            <ellipse
              cx="0"
              cy={-ry * 0.84 * sizeJitter}
              rx={rx * sizeJitter}
              ry={ry * sizeJitter}
              fill={fill}
              fillOpacity={species === 'poppy' ? 0.92 : 0.95}
              stroke={ink}
              strokeWidth="0.8"
            />
            <path
              d={`M0 ${-ry * 0.25} Q ${(rng() - 0.5) * 2.4} ${-ry * 0.85} 0 ${-ry * 1.32}`}
              stroke={ink}
              strokeWidth="0.45"
              opacity="0.42"
            />
          </g>
        );
      })}
      <circle
        cx="0"
        cy="0"
        r={species === 'poppy' ? 5.6 : species === 'daisy' ? 5 : 4.2}
        fill={colors.center}
        stroke={ink}
        strokeWidth="0.8"
      />
      {/* Stipple center */}
      {Array.from({ length: 6 }).map((_, s) => {
        const a = (s / 6) * Math.PI * 2;
        const dist = 2.1 + rng() * 1.4;
        return (
          <circle
            key={s}
            cx={Math.cos(a) * dist}
            cy={Math.sin(a) * dist}
            r="0.7"
            fill={night ? '#191625' : '#F8F1DF'}
            opacity="0.7"
          />
        );
      })}
    </g>
  );
};

export const WaxSeal: React.FC<{ className?: string; pressed?: boolean; size?: number }> = ({
  className = '',
  pressed = false,
  size = 86,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    aria-hidden="true"
    focusable="false"
    className={`wax-seal-svg ${pressed ? 'wax-seal-pressed' : ''} ${className}`}
  >
    <defs>
      <radialGradient id="waxBodyGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#B83B50" />
        <stop offset="52%" stopColor="#92283B" />
        <stop offset="100%" stopColor="#661827" />
      </radialGradient>
      <radialGradient id="waxInnerGrad" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#7E2031" />
        <stop offset="78%" stopColor="#92283B" />
        <stop offset="100%" stopColor="#B43C51" />
      </radialGradient>
    </defs>
    {/* Irregular melted wax edge */}
    <path
      d="M49 6 C61 5 73 10 82 19 C91 28 96 42 93 56 C91 69 83 82 70 89 C57 96 41 96 28 89 C15 82 6 70 6 55 C5 41 11 26 22 17 C31 9 39 7 49 6 Z"
      fill="url(#waxBodyGrad)"
      stroke="#5A1320"
      strokeWidth="1.2"
    />
    {/* Soft outer rim sheen from upper-left daylight */}
    <path
      d="M17 31 C22 19 35 12 49 12 C60 12 69 16 76 23"
      stroke="rgba(255, 224, 214, 0.34)"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Recessed embossed stamp ring */}
    <circle
      cx="50"
      cy="50"
      r="31.5"
      fill="url(#waxInnerGrad)"
      stroke="#661827"
      strokeWidth="1.6"
    />
    <circle
      cx="50"
      cy="50"
      r="27.2"
      stroke="rgba(255, 228, 214, 0.25)"
      strokeWidth="1"
      strokeDasharray="2.5 2.5"
    />
    {/* Embossed tiny butterfly mark */}
    <g transform="translate(26, 27) scale(0.75)" opacity="0.88">
      <path
        d="M31.5 29 C27 18 16 14 12 19 C9 23 12 33 22 34 C16 36 14 43 18 47 C23 50 29 44 31.5 35 Z"
        fill="#6D1928"
        stroke="rgba(255, 222, 212, 0.34)"
        strokeWidth="1.3"
      />
      <path
        d="M32.5 29 C37 18 48 14 52 19 C55 23 52 33 42 34 C48 36 50 43 46 47 C41 50 35 44 32.5 35 Z"
        fill="#6D1928"
        stroke="rgba(255, 222, 212, 0.34)"
        strokeWidth="1.3"
      />
      <rect x="30.6" y="21" width="2.8" height="17" rx="1.4" fill="rgba(255,222,212,0.42)" />
    </g>
  </svg>
);

export const VintageStamp: React.FC<{ butterflyAbsent?: boolean; className?: string }> = ({
  butterflyAbsent = false,
  className = '',
}) => (
  <div className={`vintage-stamp ${className}`} aria-hidden="true">
    <div className="vintage-stamp-inner">
      <span className="vintage-stamp-top">POSTAGE</span>
      <div className="vintage-stamp-art">
        {butterflyAbsent ? (
          <ButterflyMotif variant="stamp" size={44} className="stamp-ghost" />
        ) : (
          <ButterflyMotif variant="stamp" size={44} />
        )}
      </div>
      <span className="vintage-stamp-bottom">NO. 24</span>
    </div>
  </div>
);

export const BotanicalCorner: React.FC<{
  position: 'top-left' | 'bottom-right' | 'top-right';
  className?: string;
}> = ({ position, className = '' }) => {
  const seed = position === 'top-left' ? 104 : position === 'bottom-right' ? 219 : 331;
  const flip =
    position === 'bottom-right'
      ? 'scale(-1, -1)'
      : position === 'top-right'
        ? 'scale(-1, 1)'
        : undefined;

  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`botanical-corner botanical-corner-${position} ${className}`}
      style={{ transform: flip }}
    >
      {/* Curved sage stems */}
      <path
        d="M-6 26 C42 28 84 48 118 82 C136 100 156 122 184 134"
        stroke="#71815D"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M12 -4 C24 38 44 82 72 118 C88 140 108 158 134 174"
        stroke="#5A6949"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M68 48 C96 34 132 32 162 42"
        stroke="#71815D"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Leaves with center vein */}
      {[
        { d: 'M34 33 C52 14 78 14 82 28 C66 39 48 41 34 33 Z', fill: '#7E8F69' },
        { d: 'M62 72 C88 64 108 78 102 92 C82 95 66 86 62 72 Z', fill: '#71815D' },
        { d: 'M46 92 C28 114 34 138 48 138 C59 122 57 104 46 92 Z', fill: '#889974' },
        { d: 'M102 106 C116 86 142 84 148 96 C132 108 114 113 102 106 Z', fill: '#71815D' },
        { d: 'M122 38 C134 19 156 16 161 28 C147 39 133 41 122 38 Z', fill: '#859671' },
      ].map((leaf, idx) => (
        <path
          key={idx}
          d={leaf.d}
          fill={leaf.fill}
          fillOpacity="0.82"
          stroke="rgba(71, 36, 42, 0.5)"
          strokeWidth="0.9"
        />
      ))}
      <FlowerHead species="cosmos" seed={seed + 1} cx={162} cy={42} scale={1.15} />
      <FlowerHead species="cornflower" seed={seed + 2} cx={182} cy={132} scale={1.08} />
      <FlowerHead species="daisy" seed={seed + 3} cx={132} cy={172} scale={0.92} />
      <FlowerHead species="bellflower" seed={seed + 4} cx={92} cy={52} scale={0.86} />
    </svg>
  );
};

export const TulipCutting: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 230"
    fill="none"
    aria-hidden="true"
    focusable="false"
    className={`tulip-cutting ${className}`}
  >
    {/* Stem */}
    <path
      d="M59 216 C56 168 62 128 58 76"
      stroke="#5C6E4B"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    {/* Broad curving leaves */}
    <path
      d="M59 182 C30 162 18 130 22 98 C38 118 52 146 60 170 Z"
      fill="#71815D"
      stroke="#47242A"
      strokeWidth="0.9"
      strokeLinejoin="round"
    />
    <path
      d="M59 156 C86 138 98 112 96 84 C79 102 67 126 59 148 Z"
      fill="#849570"
      stroke="#47242A"
      strokeWidth="0.9"
      strokeLinejoin="round"
    />
    {/* Back petal */}
    <path
      d="M44 76 C44 46 54 28 58 25 C64 28 74 46 74 76 Z"
      fill="#D98B7A"
      stroke="#47242A"
      strokeWidth="1"
    />
    {/* Left & right cupped petals */}
    <path
      d="M58 84 C42 82 32 66 36 42 C41 36 47 46 54 58 C57 65 59 75 58 84 Z"
      fill="#F0B5A4"
      stroke="#47242A"
      strokeWidth="1.05"
      strokeLinejoin="round"
    />
    <path
      d="M58 84 C75 82 85 66 81 42 C76 36 70 46 63 58 C60 65 58 75 58 84 Z"
      fill="#E9A391"
      stroke="#47242A"
      strokeWidth="1.05"
      strokeLinejoin="round"
    />
    {/* Paper cuff */}
    <path
      d="M42 184 L76 180 L69 216 L50 218 Z"
      fill="#E8D8B8"
      stroke="#47242A"
      strokeWidth="0.9"
    />
    <path d="M44 196 L74 192" stroke="#92283B" strokeWidth="2.2" opacity="0.85" />
  </svg>
);

export const ClosingGardenBorder: React.FC<{ className?: string }> = ({ className = '' }) => {
  const speciesSequence: FlowerSpecies[] = [
    'daisy',
    'cornflower',
    'poppy',
    'lavender',
    'cosmos',
    'bellflower',
    'cornflower',
    'daisy',
    'cosmos',
    'poppy',
    'lavender',
    'bellflower',
    'cosmos',
    'daisy',
  ];

  return (
    <svg
      viewBox="0 0 1200 220"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`closing-garden-border ${className}`}
    >
      {speciesSequence.map((species, index) => {
        const rng = createSeededRandom(900 + index * 37);
        const x = 35 + index * 87 + (rng() - 0.5) * 28;
        const height = 82 + rng() * 88;
        const lean = (rng() - 0.5) * 28;
        const topY = 218 - height;
        const midX = x + lean * 0.45;
        const midY = 218 - height * 0.52;
        const topX = x + lean;

        return (
          <g key={index}>
            <path
              d={`M ${x} 222 Q ${midX} ${midY} ${topX} ${topY}`}
              stroke="#6D7E5A"
              strokeWidth={2.2 + rng() * 1.1}
              strokeLinecap="round"
            />
            <path
              d={`M ${midX} ${midY + 14} C ${midX - 18} ${midY + 10} ${midX - 28} ${midY - 8} ${midX - 26} ${midY - 16} C ${midX - 12} ${midY - 12} ${midX - 4} ${midY - 2} ${midX} ${midY + 4} Z`}
              fill="#5D6E4B"
              opacity="0.9"
            />
            <path
              d={`M ${midX} ${midY} C ${midX + 16} ${midY - 4} ${midX + 26} ${midY - 20} ${midX + 24} ${midY - 28} C ${midX + 10} ${midY - 22} ${midX + 4} ${midY - 12} ${midX} ${midY - 6} Z`}
              fill="#71815D"
              opacity="0.88"
            />
            <FlowerHead
              species={species}
              seed={1200 + index * 19}
              night
              cx={topX}
              cy={topY}
              scale={0.95 + rng() * 0.48}
            />
          </g>
        );
      })}
    </svg>
  );
};
