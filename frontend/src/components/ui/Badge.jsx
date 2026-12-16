import { cn } from '../../utils/helpers';

/**
 * Compact status / category pill badge.
 */
export default function Badge({ children, tone = 'cyan', className = '' }) {
  const tones = {
    cyan: 'bg-[#18BDEB]/15 text-[#18BDEB] border border-[#18BDEB]/30',
    navy: 'bg-[#061535]/8 text-[#061535] border border-[#061535]/15',
    royal: 'bg-[#105991]/12 text-[#105991] border border-[#105991]/25',
    light: 'bg-white/10 text-white/90 border border-white/20',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider uppercase',
        tones[tone] || tones.cyan,
        className
      )}
    >
      {children}
    </span>
  );
}
