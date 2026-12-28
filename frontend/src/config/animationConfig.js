/**
 * Centralized animation timings, easing curves, and orbital parameters.
 * Keeping motion config separate from UI components allows global tuning
 * and clean prefers-reduced-motion degradation.
 */
export const animationConfig = {
  ease: {
    primary: 'power3.out',
    smooth: 'power2.inOut',
    expo: 'expo.out',
    cssCurve: 'cubic-bezier(0.22, 1, 0.36, 1)',
    framerSpring: { type: 'spring', stiffness: 320, damping: 28 },
  },

  heroEntrance: {
    bgDuration: 0.55,
    headerDuration: 0.45,
    headlineDuration: 0.65,
    copyDuration: 0.5,
    ctaDuration: 0.45,
    orbitLogoDuration: 0.55,
    orbitRingDuration: 0.6,
    orbitPillStagger: 0.06,
  },

  orbit: {
    /** Outer ring completes a full clockwise revolution in 54s */
    outerDurationSeconds: 54,
    /** Inner ring completes a full counter-clockwise revolution in 38s */
    innerDurationSeconds: 38,
    /** Speed multiplier when hovering a service pill or orbit stage */
    hoverSlowFactor: 0.14,
    /** Subtle vertical float amplitude (px) */
    floatAmplitudePx: 4,
    /** Particle counts along orbital rings */
    sparkCountDesktop: 6,
    sparkCountMobile: 3,
    cometCountDesktop: 2,
    cometCountMobile: 1,
  },

  particleWave: {
    colsDesktop: 76,
    rowsDesktop: 44,
    colsMobile: 42,
    rowsMobile: 26,
    maxDpr: 1.75,
    waveSpeed: 0.42,
    mouseInfluence: 0.45,
  },

  lenis: {
    duration: 0.72,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1.12,
    touchMultiplier: 1.4,
  },
};
