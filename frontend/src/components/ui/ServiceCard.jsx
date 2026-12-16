import { ArrowUpRight } from 'lucide-react';
import { cn, scrollToSection } from '../../utils/helpers';

/**
 * Reusable corporate service card primitive (Blue theme).
 */
export default function ServiceCard({
  title,
  description,
  icon: Icon,
  href = '#contact',
  badge,
  className = '',
}) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (href.startsWith('#') && scrollToSection(href)) {
          e.preventDefault();
        }
      }}
      className={cn(
        'group flex flex-col justify-between rounded-2xl border border-[#061535]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#18BDEB]/50 hover:shadow-[0_18px_40px_-14px_rgba(16,89,145,0.18)]',
        className
      )}
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          {Icon && (
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#18BDEB] to-[#105991] text-white shadow-sm">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
          )}
          {badge && (
            <span className="rounded-full bg-[#F4F8FC] px-2.5 py-1 text-[11px] font-semibold text-[#105991]">
              {badge}
            </span>
          )}
        </div>
        <h3 className="text-lg font-bold text-[#061535] group-hover:text-[#105991] transition-colors">
          {title}
        </h3>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-[#061535]/70">{description}</p>
        )}
      </div>

      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#105991] uppercase">
        Learn more
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
    </a>
  );
}
