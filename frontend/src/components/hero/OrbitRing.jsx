import { useId } from 'react';

/**
 * SVG orbital rings (outer dotted cyan gradient ring, inner counter-flowing dotted ring,
 * fine structural tracks, and expanding ambient pulse rings).
 */
export default function OrbitRing({
  width,
  height,
  cx,
  cy,
  outerRx,
  outerRy,
  innerRx,
  innerRy,
  accentR,
  reducedMotion = false,
}) {
  const uid = useId().replace(/:/g, '');
  const outerGradId = `ckbs-outer-grad-${uid}`;
  const innerGradId = `ckbs-inner-grad-${uid}`;

  if (!width || !height) return null;

  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      <defs>
        <linearGradient id={outerGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#18BDEB" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#6be2ff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#105991" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={innerGradId} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6be2ff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#105991" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      {/* Subtle ambient outer halo track */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={outerRx}
        ry={outerRy}
        fill="none"
        stroke="rgba(24, 189, 235, 0.1)"
        strokeWidth="1"
      />

      {/* Outer dotted ring */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={outerRx}
        ry={outerRy}
        fill="none"
        stroke={`url(#${outerGradId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="1 11"
        className={!reducedMotion ? 'animate-ckbs-dash' : undefined}
      />

      {/* Inner structural track */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={innerRx}
        ry={innerRy}
        fill="none"
        stroke="rgba(24, 189, 235, 0.12)"
        strokeWidth="1"
      />

      {/* Inner dotted ring (reverse dash flow) */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={innerRx}
        ry={innerRy}
        fill="none"
        stroke={`url(#${innerGradId})`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 9"
        className={!reducedMotion ? 'animate-ckbs-dash-reverse' : undefined}
      />

      {/* Fine inner accent circle around hub */}
      <circle
        cx={cx}
        cy={cy}
        r={accentR}
        fill="none"
        stroke="rgba(107, 226, 255, 0.22)"
        strokeWidth="1.25"
        strokeDasharray="2 7"
      />

      {/* Expanding pulse ripples from center hub */}
      {!reducedMotion && (
        <>
          <circle
            cx={cx}
            cy={cy}
            r={accentR * 0.85}
            fill="none"
            stroke="rgba(24, 189, 235, 0.45)"
            strokeWidth="1"
            style={{ transformOrigin: `${cx}px ${cy}px` }}
            className="animate-ckbs-pulse"
          />
          <circle
            cx={cx}
            cy={cy}
            r={accentR * 0.85}
            fill="none"
            stroke="rgba(107, 226, 255, 0.35)"
            strokeWidth="1"
            style={{ transformOrigin: `${cx}px ${cy}px` }}
            className="animate-ckbs-pulse-delayed"
          />
        </>
      )}
    </svg>
  );
}
