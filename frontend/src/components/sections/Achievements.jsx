import { achievementsData } from '../../data/achievements';
import { cn } from '../../utils/helpers';
import AnimatedCounter from '../animations/AnimatedCounter';
import ScrollReveal from '../animations/ScrollReveal';
import Container from '../ui/Container';

/**
 * Panel 03 — Company Achievements Strip.
 * White architectural panel with large rounded upper corners, 4 equally spaced
 * statistics, thin vertical separators, and viewport-triggered GSAP counters.
 */
export default function Achievements() {
  const { stats, isPlaceholderNoticeVisible, placeholderNotice } = achievementsData;

  return (
    <section
      id="achievements"
      aria-label="Company achievements"
      className="ckbs-achievements-shell relative z-20 -mt-6 sm:-mt-9 bg-white text-[#061535]"
    >
      <Container className="py-10 sm:py-12 lg:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 md:gap-y-0">
          {stats.map((stat, idx) => (
            <ScrollReveal
              key={stat.id}
              delay={idx * 0.07}
              y={18}
              className={cn(
                'flex flex-col items-center justify-center px-3 sm:px-6 text-center',
                idx % 2 === 1 && 'border-l border-[#061535]/10',
                idx === 2 && 'md:border-l md:border-[#061535]/10'
              )}
            >
              <div className="text-[2.15rem] sm:text-[2.75rem] lg:text-[3.35rem] font-extrabold leading-none tracking-[-0.035em] text-[#061535]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2.5 text-sm sm:text-[15px] font-bold text-[#061535]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-[#061535]/60 max-w-[18ch]">
                {stat.description}
              </p>
            </ScrollReveal>
          ))}
        </div>

        {isPlaceholderNoticeVisible && (
          <p className="mt-6 text-center text-[11px] font-medium tracking-wide text-[#061535]/45">
            * {placeholderNotice}
          </p>
        )}
      </Container>
    </section>
  );
}
