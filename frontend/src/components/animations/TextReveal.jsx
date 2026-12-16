import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/animationUtils';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/helpers';

/**
 * Upward masked reveal for headings and key editorial copy.
 */
export default function TextReveal({
  children,
  delay = 0,
  duration = 0.7,
  y = 28,
  triggerOnScroll = true,
  className = '',
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const config = {
        y: 0,
        opacity: 1,
        duration,
        delay,
        ease: 'power3.out',
      };

      if (triggerOnScroll) {
        config.scrollTrigger = {
          trigger: el,
          start: 'top 88%',
          once: true,
        };
      }

      gsap.fromTo(el, { y, opacity: 0 }, config);
    }, ref);

    return () => ctx.revert();
  }, [delay, duration, y, triggerOnScroll, reducedMotion]);

  return (
    <div ref={ref} className={cn('will-change-transform', className)}>
      {children}
    </div>
  );
}
