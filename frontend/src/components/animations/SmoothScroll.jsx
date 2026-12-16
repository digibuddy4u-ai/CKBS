import { useEffect } from 'react';
import Lenis from 'lenis';
import { animationConfig } from '../../config/animationConfig';
import { gsap, ScrollTrigger } from '../../utils/animationUtils';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Integrates Lenis smooth scrolling with GSAP ScrollTrigger.
 * Automatically yields to native scrolling when prefers-reduced-motion is active.
 */
export default function SmoothScroll({ children }) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      window.__ckbsLenis = null;
      return undefined;
    }

    const lenis = new Lenis({
      duration: animationConfig.lenis.duration,
      easing: animationConfig.lenis.easing,
      smoothWheel: animationConfig.lenis.smoothWheel,
      wheelMultiplier: animationConfig.lenis.wheelMultiplier,
      touchMultiplier: animationConfig.lenis.touchMultiplier,
    });

    window.__ckbsLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (window.__ckbsLenis === lenis) {
        window.__ckbsLenis = null;
      }
    };
  }, [reducedMotion]);

  return children;
}
