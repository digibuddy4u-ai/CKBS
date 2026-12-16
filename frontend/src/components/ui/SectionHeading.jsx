import { cn } from '../../utils/helpers';

/**
 * Consistent section title & supporting eyebrow/subtitle block for Phase 2+ sections.
 */
export default function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  align = 'left',
  dark = false,
  className = '',
}) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'mb-3 text-xs font-bold tracking-[0.16em] uppercase',
            dark ? 'text-[#18BDEB]' : 'text-[#105991]'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.12]',
          dark ? 'text-white' : 'text-[#061535]'
        )}
      >
        {title}{' '}
        {accent && (
          <span className={dark ? 'ckbs-grad-text' : 'ckbs-grad-text-dark'}>
            {accent}
          </span>
        )}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-base sm:text-[17px] leading-relaxed',
            dark ? 'text-white/70' : 'text-[#061535]/70'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
