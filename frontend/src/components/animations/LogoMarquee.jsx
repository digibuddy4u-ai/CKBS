import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/helpers';

/**
 * Infinite smooth horizontal client logo marquee with edge fade, hover pause,
 * and static grid fallback for prefers-reduced-motion.
 */
export default function LogoMarquee({ items = [], reverse = false, className = '' }) {
  const reducedMotion = useReducedMotion();

  if (!items.length) return null;

  if (reducedMotion) {
    return (
      <div className={cn('flex flex-wrap items-center justify-center gap-8 py-4', className)}>
        {items.map((item) => (
          <div key={item.id} className="flex h-16 items-center justify-center px-4">
            <img
              src={item.logo}
              alt={item.name}
              className="h-14 max-w-[185px] w-auto object-contain opacity-100 contrast-[1.04] mix-blend-multiply"
            />
          </div>
        ))}
      </div>
    );
  }

  // Repeat 2x per half-track so wide 1920px screens never show a gap before -50% wrap
  const halfTrack = [...items, ...items];

  return (
    <div
      className={cn('group relative overflow-hidden py-3.5', className)}
      style={{
        WebkitMaskImage:
          'linear-gradient(90deg, transparent 0%, #000000 5%, #000000 95%, transparent 100%)',
        maskImage:
          'linear-gradient(90deg, transparent 0%, #000000 5%, #000000 95%, transparent 100%)',
      }}
    >
      <div
        className={cn(
          'flex w-max items-center will-change-transform group-hover:[animation-play-state:paused]',
          reverse ? 'animate-ckbs-marquee-reverse' : 'animate-ckbs-marquee'
        )}
      >
        {[0, 1].map((copyIdx) => (
          <div
            key={copyIdx}
            aria-hidden={copyIdx === 1 ? 'true' : undefined}
            className="flex shrink-0 items-center gap-12 sm:gap-16 lg:gap-20 pr-12 sm:pr-16 lg:pr-20"
          >
            {halfTrack.map((item, idx) => (
              <div
                key={`${item.id}-${copyIdx}-${idx}`}
                className="flex h-18 sm:h-22 min-w-[140px] sm:min-w-[180px] items-center justify-center"
              >
                <img
                  src={item.logo}
                  alt={copyIdx === 0 ? item.name : ''}
                  className="max-h-14 sm:max-h-18 max-w-[165px] sm:max-w-[205px] w-auto object-contain opacity-100 contrast-[1.04] mix-blend-multiply transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
