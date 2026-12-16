import { cn } from '../../utils/helpers';

const LETTERS = ['C', 'K', 'B', 'S'];

/**
 * Central continuously-animated CKBS typographic energy core inside the orbital ecosystem.
 * Features a rotating aurora light field, counter-rotating segmented chronograph arcs,
 * sonar heartbeat rings, and a silky staggered letter luminance wave across "CKBS".
 */
export default function CenterLogo({ compact = false, className = '' }) {
  return (
    <div
      className={cn(
        'relative flex items-center justify-center select-none',
        compact
          ? 'h-[88px] w-[88px]'
          : 'h-[112px] w-[112px] lg:h-[128px] lg:w-[128px] xl:h-[140px] xl:w-[140px]',
        className
      )}
    >
      {/* Subtle low-glare ambient cyan glow */}
      <div
        aria-hidden="true"
        className="ckbs-orbit-glow animate-ckbs-glow pointer-events-none absolute -inset-6 rounded-full opacity-45"
      />

      {/* Outward expanding sonar heartbeat rings */}
      <span aria-hidden="true" className="ckbs-core-sonar ckbs-core-sonar--a pointer-events-none" />
      <span aria-hidden="true" className="ckbs-core-sonar ckbs-core-sonar--b pointer-events-none" />

      {/* Counter-rotating segmented SVG orbital arcs */}
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="ckbs-arc-cw" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6be2ff" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#18bdeb" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ckbs-arc-ccw" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#18bdeb" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#105991" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Outer clockwise precision arc */}
        <g className="ckbs-core-arc-cw">
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="url(#ckbs-arc-cw)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="68 45 24 45"
          />
          <circle cx="60" cy="6" r="2.2" fill="#6be2ff" />
        </g>

        {/* Inner counter-clockwise precision arc */}
        <g className="ckbs-core-arc-ccw">
          <circle
            cx="60"
            cy="60"
            r="46"
            fill="none"
            stroke="url(#ckbs-arc-ccw)"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeDasharray="44 52 18 52"
          />
        </g>
      </svg>

      {/* Pure bold CKBS kinetic wordmark */}
      <div
        aria-label="CKBS"
        className={cn(
          'ckbs-core-wordmark relative z-10 flex items-center justify-center font-black leading-none tracking-[0.07em]',
          compact
            ? 'text-[22px]'
            : 'text-[27px] lg:text-[32px] xl:text-[36px]'
        )}
      >
        {LETTERS.map((char, idx) => (
          <span
            key={char}
            className="ckbs-core-letter inline-block"
            style={{ '--i': idx }}
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
}
