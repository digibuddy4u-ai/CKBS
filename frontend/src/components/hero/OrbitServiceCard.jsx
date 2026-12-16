import {
  BarChart3,
  Calculator,
  Compass,
  FileCheck2,
  Headset,
  Layers,
  Percent,
  Users,
} from 'lucide-react';
import { cn, scrollToSection } from '../../utils/helpers';

const ICON_MAP = {
  Calculator,
  Percent,
  BarChart3,
  Compass,
  Users,
  Layers,
  FileCheck2,
  Headset,
};

/**
 * Individual white pill-shaped orbital service label.
 * Outer ring uses compact icon-badge pills; inner ring uses ultra-sleek
 * dot-accent pills (matching ebs.ae) so labels never touch or crowd each other.
 */
export default function OrbitServiceCard({
  service,
  variant = 'outer',
  compact = false,
  isHot = false,
  onHoverChange,
  wrapperRef,
}) {
  const Icon = ICON_MAP[service.icon] || Calculator;
  const isOuter = variant === 'outer';

  const handleClick = (event) => {
    if (service.href?.startsWith('#') && scrollToSection(service.href)) {
      event.preventDefault();
    }
  };

  return (
    <div
      ref={wrapperRef}
      data-orbit-pill
      className="pointer-events-none absolute top-0 left-0 will-change-transform"
      style={{ zIndex: isHot ? 35 : isOuter ? 25 : 20 }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        <a
          href={service.href || '#services'}
          onClick={handleClick}
          onMouseEnter={() => onHoverChange?.(service)}
          onMouseLeave={() => onHoverChange?.(null)}
          onFocus={() => onHoverChange?.(service)}
          onBlur={() => onHoverChange?.(null)}
          data-active={isHot ? 'true' : 'false'}
          className={cn(
            'ckbs-orbit-pill pointer-events-auto group flex items-center rounded-full whitespace-nowrap transition-transform duration-300 hover:scale-[1.06] focus-visible:scale-[1.06]',
            !isOuter && 'ckbs-orbit-pill--inner',
            compact
              ? isOuter
                ? 'h-[19px] gap-1 pl-0.5 pr-1.5 text-[7.5px] font-semibold'
                : 'h-[16px] gap-1 pl-1 pr-1.5 text-[7px] font-semibold'
              : isOuter
                ? 'h-[22px] gap-1 pl-0.5 pr-2 text-[9px] xl:text-[9.5px] font-semibold'
                : 'h-[17px] gap-1 pl-1.5 pr-1.5 text-[8px] xl:text-[8.5px] font-semibold'
          )}
        >
          {isOuter ? (
            <span
              aria-hidden="true"
              className={cn(
                'inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#18BDEB] to-[#105991] text-white shadow-sm transition-transform duration-300 group-hover:scale-105',
                compact ? 'h-[14px] w-[14px]' : 'h-[16px] w-[16px]'
              )}
            >
              <Icon className={compact ? 'h-2 w-2' : 'h-2.5 w-2.5'} />
            </span>
          ) : (
            <span
              aria-hidden="true"
              className={cn(
                'inline-block shrink-0 rounded-full bg-gradient-to-br from-[#18BDEB] to-[#105991]',
                compact ? 'h-[4.5px] w-[4.5px]' : 'h-[5px] w-[5px]'
              )}
            />
          )}
          <span className="tracking-[-0.01em] text-[#061535]">{service.label}</span>
        </a>
      </div>
    </div>
  );
}
