import { cn } from '../../utils/helpers';
import Badge from '../ui/Badge';
import Container from '../ui/Container';

/**
 * Shared architectural placeholder block for Phase 2 homepage panels
 * styled in the Deep Navy / Royal Blue / Light Mist palette.
 */
export default function SectionPlaceholder({
  id,
  panelNumber,
  title,
  summary,
  tone = 'light',
}) {
  const isMist = tone === 'mist';
  const isDark = tone === 'dark';

  return (
    <section
      id={id}
      className={cn(
        'border-t py-14 sm:py-16',
        isDark
          ? 'border-white/10 bg-[#061535] text-white'
          : isMist
            ? 'border-[#061535]/8 bg-[#F4F8FC] text-[#061535]'
            : 'border-[#061535]/8 bg-white text-[#061535]'
      )}
    >
      <Container>
        <div
          className={cn(
            'flex flex-col gap-4 rounded-2xl border border-dashed p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8',
            isDark
              ? 'border-white/20 bg-white/[0.03]'
              : 'border-[#105991]/25 bg-white/70'
          )}
        >
          <div>
            <Badge tone={isDark ? 'light' : 'royal'}>
              Panel {panelNumber} • Phase 2 Architecture
            </Badge>
            <h2
              className={cn(
                'mt-3 text-xl sm:text-2xl font-bold tracking-tight',
                isDark ? 'text-white' : 'text-[#061535]'
              )}
            >
              {title}
            </h2>
            <p
              className={cn(
                'mt-1.5 max-w-2xl text-sm',
                isDark ? 'text-white/70' : 'text-[#061535]/65'
              )}
            >
              {summary}
            </p>
          </div>

          <span
            className={cn(
              'shrink-0 text-xs font-semibold tracking-wider uppercase',
              isDark ? 'text-[#18BDEB]' : 'text-[#105991]'
            )}
          >
            Awaiting Phase 1 Approval
          </span>
        </div>
      </Container>
    </section>
  );
}
