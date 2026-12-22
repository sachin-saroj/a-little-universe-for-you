import React from 'react';

export const VinylDisc: React.FC<{ spinning: boolean; className?: string }> = ({
  spinning,
  className = '',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    aria-hidden="true"
    focusable="false"
    className={`vinyl-svg ${spinning ? 'vinyl-spinning' : ''} ${className}`}
  >
    <circle cx="60" cy="60" r="56" fill="#231B22" stroke="#47242A" strokeWidth="1.5" />
    {[48, 42, 36, 30].map((r) => (
      <circle
        key={r}
        cx="60"
        cy="60"
        r={r}
        stroke="rgba(255, 230, 202, 0.14)"
        strokeWidth="1"
      />
    ))}
    {/* Subtle upper-left specular reflection */}
    <path
      d="M20 44 A42 42 0 0 1 48 20"
      stroke="rgba(248, 241, 223, 0.24)"
      strokeWidth="6"
      strokeLinecap="round"
    />
    {/* Center rag-paper label */}
    <circle cx="60" cy="60" r="20" fill="#F0B5A4" stroke="#47242A" strokeWidth="1.2" />
    <circle cx="60" cy="60" r="15" stroke="#92283B" strokeWidth="0.8" strokeDasharray="2 2" />
    <path d="M51 56 Q60 49 69 56" stroke="#47242A" strokeWidth="0.9" fill="none" />
    <circle cx="60" cy="60" r="3.2" fill="#231B22" />
  </svg>
);

export const VintageCamera: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 160 128"
    fill="none"
    aria-hidden="true"
    focusable="false"
    className={`camera-svg ${className}`}
  >
    {/* Body */}
    <rect x="10" y="22" width="140" height="90" rx="14" fill="#EFE3C8" stroke="#47242A" strokeWidth="2.2" />
    {/* Lower charcoal chin & eject slot */}
    <path d="M10 82 H150 V98 C150 105.7 143.7 112 136 112 H24 C16.3 112 10 105.7 10 98 Z" fill="#47242A" />
    <rect x="34" y="96" width="92" height="5" rx="2.5" fill="#221216" />
    {/* Rainbow print stripe (muted album palette) */}
    <rect x="64" y="70" width="8" height="12" fill="#92283B" />
    <rect x="72" y="70" width="8" height="12" fill="#F0B5A4" />
    <rect x="80" y="70" width="8" height="12" fill="#71815D" />
    <rect x="88" y="70" width="8" height="12" fill="#426B92" />
    {/* Shutter button */}
    <rect x="26" y="12" width="24" height="11" rx="4" fill="#92283B" stroke="#47242A" strokeWidth="1.8" />
    {/* Viewfinder */}
    <rect x="108" y="34" width="28" height="20" rx="4" fill="#2B212A" stroke="#47242A" strokeWidth="1.6" />
    <rect x="113" y="39" width="10" height="6" rx="1.5" fill="#7CA2C4" opacity="0.55" />
    {/* Lens barrel */}
    <circle cx="80" cy="56" r="24" fill="#35252A" stroke="#47242A" strokeWidth="2.2" />
    <circle cx="80" cy="56" r="16" fill="#1F2430" stroke="#7A6569" strokeWidth="1.2" />
    <circle cx="74" cy="50" r="4.5" fill="#FFE6CA" opacity="0.55" />
    <circle cx="86" cy="62" r="2" fill="#7CA2C4" opacity="0.5" />
    {/* Flash window */}
    <rect x="26" y="34" width="22" height="16" rx="3" fill="#F8F1DF" stroke="#47242A" strokeWidth="1.4" />
    <line x1="30" y1="39" x2="44" y2="39" stroke="#C9B393" strokeWidth="1.4" />
    <line x1="30" y1="44" x2="44" y2="44" stroke="#C9B393" strokeWidth="1.4" />
  </svg>
);

export const BirthdayCake: React.FC<{ lit: boolean; className?: string }> = ({
  lit,
  className = '',
}) => (
  <svg
    viewBox="0 0 280 250"
    fill="none"
    aria-hidden="true"
    focusable="false"
    className={`cake-svg ${lit ? 'cake-lit' : 'cake-blown'} ${className}`}
  >
    <defs>
      <radialGradient id="candleGlow" cx="50%" cy="46%" r="50%">
        <stop offset="0%" stopColor="#FFE6CA" stopOpacity="0.72" />
        <stop offset="32%" stopColor="#F4BE82" stopOpacity="0.28" />
        <stop offset="72%" stopColor="#F4BE82" stopOpacity="0.06" />
        <stop offset="100%" stopColor="#191625" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="frostingGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF7E8" />
        <stop offset="65%" stopColor="#F3E5CB" />
        <stop offset="100%" stopColor="#D7BE9D" />
      </linearGradient>
    </defs>

    {/* Ambient candle illumination */}
    <ellipse
      cx="140"
      cy="82"
      rx="116"
      ry="96"
      fill="url(#candleGlow)"
      className="cake-glow-halo"
    />

    {/* Porcelain plate shadow & plate */}
    <ellipse cx="144" cy="216" rx="112" ry="20" fill="rgba(0,0,0,0.42)" />
    <ellipse
      cx="140"
      cy="208"
      rx="110"
      ry="22"
      fill={lit ? '#F5ECDA' : '#B9B0A6'}
      stroke="#47242A"
      strokeWidth="1.5"
    />
    <ellipse
      cx="140"
      cy="205"
      rx="88"
      ry="14"
      fill="none"
      stroke={lit ? '#426B92' : '#5E6B7B'}
      strokeWidth="1"
      opacity="0.55"
    />

    {/* Cake cylinder body */}
    <path
      d="M72 132 V192 C72 204 208 204 208 192 V132 Z"
      fill="url(#frostingGrad)"
      stroke="#47242A"
      strokeWidth="1.6"
      className="cake-body"
    />
    {/* Warm blush layer stripe */}
    <path
      d="M73 166 C110 176 170 176 207 166"
      stroke="#D98B7A"
      strokeWidth="4"
      opacity="0.65"
    />
    {/* Cake top */}
    <ellipse
      cx="140"
      cy="132"
      rx="68"
      ry="19"
      fill={lit ? '#FFF9EE' : '#C9BFB3'}
      stroke="#47242A"
      strokeWidth="1.5"
    />
    {/* Icing drips */}
    <path
      d="M72 133 C76 154 90 154 94 139 C98 160 116 160 122 144 C132 166 148 162 154 146 C162 161 178 156 184 141 C190 152 204 150 208 133"
      fill={lit ? '#FFF9EE' : '#C9BFB3'}
      stroke="#47242A"
      strokeWidth="1.2"
    />
    {/* Botanical blush blossoms on cake edge */}
    <circle cx="96" cy="134" r="5.5" fill="#F0B5A4" stroke="#47242A" strokeWidth="0.9" />
    <circle cx="186" cy="134" r="5" fill="#7CA2C4" stroke="#47242A" strokeWidth="0.9" />
    <path d="M101 136 Q112 130 116 138" stroke="#71815D" strokeWidth="2.2" strokeLinecap="round" />

    {/* Single tall wax candle */}
    <rect
      x="133"
      y="74"
      width="14"
      height="58"
      rx="3"
      fill={lit ? '#F7EAD2' : '#BFB4A8'}
      stroke="#47242A"
      strokeWidth="1.4"
    />
    <path d="M135 88 L145 96 M135 104 L145 112" stroke="#D98B7A" strokeWidth="2" opacity="0.65" />
    {/* Wick */}
    <line x1="140" y1="64" x2="140" y2="75" stroke="#2D191D" strokeWidth="2.2" strokeLinecap="round" />

    {/* Flame */}
    <g className="candle-flame-group" style={{ transformOrigin: '140px 64px' }}>
      <path
        d="M140 28 C153 46 151 64 140 66 C129 64 127 46 140 28 Z"
        fill="#F4B25C"
      />
      <path
        d="M140 42 C146 52 145 62 140 64 C135 62 134 52 140 42 Z"
        fill="#FFF5D6"
      />
    </g>

    {/* Drifting curl of smoke after blowing out */}
    <path
      d="M140 64 C134 50 150 42 142 28 C134 15 148 8 144 -4"
      stroke="#FFE6CA"
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="none"
      className="candle-smoke"
    />
  </svg>
);
