import { useMediaQuery } from './useMediaQuery';

/**
 * Returns true when the user's OS/browser prefers reduced motion.
 */
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
