import { ArrowRight } from 'lucide-react';
import { cn, scrollToSection } from '../../utils/helpers';

/**
 * Corporate pill button with upward sweep-fill hover transition
 * and animated directional arrow badge (Blue theme).
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'lg',
  href,
  onClick,
  showArrow = true,
  className = '',
  type = 'button',
  ...props
}) {
  const variantClasses = {
    primary:
      'ckbs-btn--primary bg-[#105991] text-white border border-transparent hover:border-[#18BDEB]/40',
    ghost:
      'ckbs-btn--ghost bg-white/[0.03] text-white border border-white/25 backdrop-blur-sm',
    dark: 'ckbs-btn--dark bg-[#061535] text-white border border-transparent',
    outlineDark:
      'ckbs-btn--dark bg-transparent text-[#061535] border border-[#061535]/20 hover:border-[#105991]',
  };

  const sizeClasses = {
    sm: 'h-[42px] px-4.5 text-[13.5px] font-semibold gap-2.5',
    md: 'h-[48px] px-5.5 text-[14px] font-semibold gap-3',
    lg: 'h-[54px] sm:h-[58px] px-6 sm:px-7 text-[14.5px] sm:text-[15px] font-semibold gap-3',
  };

  const arrowCircleClasses = {
    primary: 'bg-white text-[#105991] group-hover:bg-[#105991] group-hover:text-white',
    ghost: 'bg-white/15 text-white group-hover:bg-[#061535] group-hover:text-white',
    dark: 'bg-white/15 text-white group-hover:bg-white group-hover:text-[#061535]',
    outlineDark: 'bg-[#061535]/8 text-[#061535] group-hover:bg-white group-hover:text-[#061535]',
  };

  const baseClasses = cn(
    'ckbs-btn group inline-flex items-center justify-center rounded-full whitespace-nowrap cursor-pointer select-none',
    variantClasses[variant] || variantClasses.primary,
    sizeClasses[size] || sizeClasses.lg,
    className
  );

  const handleClick = (event) => {
    if (href && href.startsWith('#')) {
      const handled = scrollToSection(href);
      if (handled) {
        event.preventDefault();
      }
    }
    if (onClick) {
      onClick(event);
    }
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <span
          aria-hidden="true"
          className={cn(
            'relative z-10 inline-flex items-center justify-center rounded-full transition-all duration-300',
            size === 'sm' ? 'h-6 w-6' : 'h-7 w-7',
            arrowCircleClasses[variant] || arrowCircleClasses.primary
          )}
        >
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-45" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={handleClick} className={baseClasses} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={handleClick} className={baseClasses} {...props}>
      {content}
    </button>
  );
}
