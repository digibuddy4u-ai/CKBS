import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/animationUtils';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/helpers';

/**
 * Applies a subtle continuous vertical drift via GSAP (kept separate from Framer Motion transforms).
 */
export default function FloatingElement({
  children,
  amplitude = 6,
  duration = 4.2,
  delay = 0,
  className = '',
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: -amplitude,
        duration,
        delay,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    }, ref);

    return () => ctx.revert();
  }, [amplitude, duration, delay, reducedMotion]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
