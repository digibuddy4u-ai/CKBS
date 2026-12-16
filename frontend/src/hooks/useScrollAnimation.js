import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../utils/animationUtils';
import { useReducedMotion } from './useReducedMotion';

/**
 * Runs a GSAP ScrollTrigger context scoped to a container ref and cleans up on unmount.
 */
export function useScrollAnimation(setupFn, deps = []) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof setupFn !== 'function') return undefined;

    const ctx = gsap.context(() => {
      setupFn({ element: el, gsap, ScrollTrigger, reducedMotion });
    }, containerRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, ...deps]);

  return containerRef;
}
