import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/animationUtils';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/helpers';

/**
 * Scroll-triggered GSAP numeric counter with tabular numerals.
 * Updates textContent directly inside GSAP onUpdate for zero React re-renders.
 */
export default function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  duration = 1.6,
  className = '',
}) {
  const reducedMotion = useReducedMotion();
  const numRef = useRef(null);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return undefined;

    if (reducedMotion) {
      el.textContent = String(value);
      return undefined;
    }

    const counter = { current: 0 };
    const ctx = gsap.context(() => {
      el.textContent = '0';
      gsap.to(counter, {
        current: value,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = String(Math.round(counter.current));
        },
      });
    }, numRef);

    return () => ctx.revert();
  }, [value, duration, reducedMotion]);

  return (
    <span className={cn('tabular-nums', className)}>
      {prefix}
      <span ref={numRef}>{value}</span>
      {suffix}
    </span>
  );
}
