import React from 'react';

interface ButterflyProps {
  variant?: 'alive' | 'stamp' | 'pressed' | 'night';
  className?: string;
  size?: number;
  flapping?: boolean;
  rotation?: number;
  style?: React.CSSProperties;
}

/**
 * The recurring cornflower-blue butterfly motif.
 * Begins printed on the postal stamp, lifts alive when the wax seal opens,
 * visits the meadow, presses into a diary bookmark, and lands on the closing signature.
 */
export const ButterflyMotif: React.FC<ButterflyProps> = ({
  variant = 'alive',
  className = '',
  size = 38,
  flapping = false,
  rotation = 0,
  style,
}) => {
  const isStamp = variant === 'stamp';
  const isPressed = variant === 'pressed';
  const isNight = variant === 'night';

  const wingPrimary = isStamp ? '#426B92' : isNight ? '#7CA2C4' : '#426B92';
  const wingSecondary = isStamp ? '#5D86AB' : isNight ? '#9CC0DF' : '#6A93B8';
  const strokeColor = isNight ? '#FFE6CA' : '#47242A';
  const spotColor = isNight ? '#FFE6CA' : '#F8F1DF';
  const opacity = isPressed ? 0.88 : 1;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`butterfly-svg ${flapping ? 'butterfly-flapping' : ''} ${className}`}
      style={{ transform: rotation ? `rotate(${rotation}deg)` : undefined, opacity, ...style }}
    >
      {/* Left wing group */}
      <g className="butterfly-wing butterfly-wing-left" style={{ transformOrigin: '32px 32px' }}>
        <path
          d="M31.4 29.5C27.2 17.6 14.8 11.4 9.2 17.9C4.7 23.1 8.8 33.8 21.1 35.1C24.9 35.5 29.1 34 31.4 31.5Z"
          fill={wingPrimary}
          fillOpacity={isStamp ? 0.24 : 0.92}
          stroke={strokeColor}
          strokeWidth={isStamp ? 1.25 : 1.35}
          strokeLinejoin="round"
        />
        <path
          d="M30.9 33.4C23.5 34.4 13.8 38.6 14.7 46.1C15.5 52.3 24.4 51.8 29.6 43.2C30.7 41.3 31.2 37.9 31.4 35.1Z"
          fill={wingSecondary}
          fillOpacity={isStamp ? 0.18 : 0.88}
          stroke={strokeColor}
          strokeWidth={isStamp ? 1.15 : 1.25}
          strokeLinejoin="round"
        />
        {/* Wing veins */}
        <path
          d="M30.5 30.5C23.8 26.8 17.8 24.1 12.1 21.2M30.2 31.6C23.3 30.4 16.5 30.6 12.6 29.8M30.3 36.4C24.4 38.9 20.1 42.1 17.6 45.6"
          stroke={strokeColor}
          strokeWidth="0.7"
          strokeLinecap="round"
          opacity={isStamp ? 0.72 : 0.48}
        />
        {/* Imperfect ink stipple highlights */}
        <circle cx="15.4" cy="21.4" r="1.9" fill={spotColor} opacity={isStamp ? 0.55 : 0.72} />
        <circle cx="13.2" cy="26.1" r="1.15" fill={spotColor} opacity={0.62} />
        <circle cx="20.4" cy="43.8" r="1.45" fill={spotColor} opacity={0.58} />
        <circle cx="23.9" cy="46.2" r="0.85" fill={spotColor} opacity={0.55} />
      </g>

      {/* Right wing group */}
      <g className="butterfly-wing butterfly-wing-right" style={{ transformOrigin: '32px 32px' }}>
        <path
          d="M32.6 29.5C36.8 17.6 49.4 11.7 54.6 18.2C58.8 23.4 55.1 33.7 42.9 35.1C39.1 35.5 34.9 34 32.6 31.5Z"
          fill={wingPrimary}
          fillOpacity={isStamp ? 0.24 : 0.94}
          stroke={strokeColor}
          strokeWidth={isStamp ? 1.25 : 1.35}
          strokeLinejoin="round"
        />
        <path
          d="M33.1 33.4C40.5 34.4 50.1 38.8 49.1 46.2C48.3 52.1 39.6 51.6 34.4 43.2C33.3 41.3 32.8 37.9 32.6 35.1Z"
          fill={wingSecondary}
          fillOpacity={isStamp ? 0.18 : 0.9}
          stroke={strokeColor}
          strokeWidth={isStamp ? 1.15 : 1.25}
          strokeLinejoin="round"
        />
        {/* Wing veins */}
        <path
          d="M33.5 30.5C40.2 26.8 46.2 24.1 51.7 21.3M33.8 31.6C40.7 30.4 47.5 30.6 51.3 29.8M33.7 36.4C39.6 38.9 43.8 42.2 46.2 45.7"
          stroke={strokeColor}
          strokeWidth="0.7"
          strokeLinecap="round"
          opacity={isStamp ? 0.72 : 0.48}
        />
        <circle cx="48.4" cy="21.6" r="1.95" fill={spotColor} opacity={isStamp ? 0.55 : 0.72} />
        <circle cx="50.7" cy="26.2" r="1.15" fill={spotColor} opacity={0.62} />
        <circle cx="43.5" cy="43.7" r="1.4" fill={spotColor} opacity={0.58} />
        <circle cx="40.1" cy="46.2" r="0.85" fill={spotColor} opacity={0.55} />
      </g>

      {/* Body & antennae */}
      <ellipse cx="32" cy="31.5" rx="1.65" ry="9.2" fill={strokeColor} />
      <circle cx="32" cy="21.6" r="1.9" fill={strokeColor} />
      <path
        d="M31.1 20.6C29.4 16.5 26.6 14.3 24.3 13.7M32.9 20.6C34.6 16.5 37.3 14.3 39.7 13.9"
        stroke={strokeColor}
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <circle cx="24" cy="13.7" r="1.1" fill={strokeColor} />
      <circle cx="39.9" cy="13.9" r="1.1" fill={strokeColor} />
    </svg>
  );
};
