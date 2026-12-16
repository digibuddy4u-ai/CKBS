import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Checks whether the user prefers reduced motion.
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Computes responsive orbital geometry so pills stay inside the stage
 * container without overlapping each other or clipping at any breakpoint.
 */
export function getOrbitGeometry(stageWidth, stageHeight) {
  const minSide = Math.min(stageWidth, stageHeight);
  const scale = Math.max(0.46, Math.min(1.15, minSide / 580));

  return {
    scale,
    centerX: stageWidth / 2,
    centerY: stageHeight / 2,
    outerRadius: minSide * 0.415,
    innerRadius: minSide * 0.255,
    accentRadius: minSide * 0.185,
  };
}

/**
 * Smooth linear interpolation helper for rAF loops.
 */
export function lerp(current, target, alpha) {
  return current + (target - current) * alpha;
}

export { gsap, ScrollTrigger };
