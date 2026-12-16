import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Calendar, ChevronDown, MessageCircle } from 'lucide-react';
import { primaryNavigation } from '../../data/navigation';
import { siteConfig } from '../../config/siteConfig';
import { cn, scrollToSection } from '../../utils/helpers';
import MegaMenu from './MegaMenu';
import MobileMenu from './MobileMenu';

function isNavItemActive(item, location) {
  const { pathname, hash } = location;
  if (item.id === 'home') {
    return pathname === '/' && (!hash || hash === '#top');
  }
  if (item.id === 'our-services') {
    return (
      pathname.startsWith('/services/') ||
      pathname === '/uae-tax-management' ||
      pathname === '/zoho-integration' ||
      pathname === '/customized-back-office-solutions'
    );
  }
  if (item.id === 'packages') {
    return pathname === '/uae-packages' || pathname === '/global-packages';
  }
  if (item.id === 'business-setup-dubai') {
    return pathname === '/business-setup-in-uae' || pathname === '/business-setup-in-dubai';
  }
  if (item.id === 'insights') {
    return pathname === '/dubai-tax-insights' || pathname === '/insights';
  }
  if (item.id === 'about-us') {
    return pathname === '/about-us';
  }
  if (item.href?.startsWith('#')) {
    return pathname === '/' && hash === item.href;
  }
  return pathname === item.href;
}

/**
 * Original Chapa Kazi Business Services brand logo.
 * Keeps original typography, colours, and proportions intact across light and dark headers.
 */
function BrandMark({ onDarkHeader }) {
  const { logoLightSrc, logoDarkSrc, logoAlt } = siteConfig.branding;
  const src = onDarkHeader ? logoLightSrc : logoDarkSrc;

  return (
    <span className="inline-flex items-center select-none">
      <img
        src={src}
        alt={logoAlt}
        className="h-12 sm:h-14 md:h-[64px] min-[1180px]:h-[72px] min-[1380px]:h-[80px] w-auto object-contain transition-opacity duration-300"
      />
    </span>
  );
}

/**
 * Panel 01 — Sticky, glass-transition corporate navigation header (Deep Navy / Royal Blue / Cyan theme).
 */
export default function Header({ headerRef }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverLight, setIsOverLight] = useState(false);
  const [activeMegaId, setActiveMegaId] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);

  const wrapperRef = useRef(null);
  const closeTimerRef = useRef(null);
  const hoverPreviewIdRef = useRef(null);

  const activeMegaItem = primaryNavigation.find((item) => item.id === activeMegaId) || null;
  const hasMegaOpen = Boolean(activeMegaItem?.columns);
  const useLightText = !hasMegaOpen && (!isScrolled || !isOverLight);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setIsScrolled(y > 16);
      setShowMobileBar(y > 280);

      const achievementsEl = document.getElementById('achievements');
      if (achievementsEl) {
        const rect = achievementsEl.getBoundingClientRect();
        setIsOverLight(rect.top <= 78);
      } else {
        setIsOverLight(y > 680);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!hasMegaOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        hoverPreviewIdRef.current = null;
        setActiveMegaId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasMegaOpen]);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      hoverPreviewIdRef.current = null;
      setActiveMegaId(null);
    }, 180);
  };

  const handleDesktopEnter = (itemId) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) {
      return;
    }
    cancelCloseTimer();
    hoverPreviewIdRef.current = itemId;
    setActiveMegaId(itemId);
  };

  const handleTriggerClick = (itemId) => {
    cancelCloseTimer();
    const isOpen = activeMegaId === itemId;
    if (isOpen && hoverPreviewIdRef.current === itemId) {
      hoverPreviewIdRef.current = null;
      return;
    }
    hoverPreviewIdRef.current = null;
    setActiveMegaId(isOpen ? null : itemId);
  };

  const handleLinkClick = (event, href) => {
    if (href?.startsWith('#')) {
      event.preventDefault();
      if (location.pathname !== '/') {
        navigate(`/${href === '#top' ? '' : href}`);
        if (href === '#top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        scrollToSection(href);
      }
    }
    hoverPreviewIdRef.current = null;
    setActiveMegaId(null);
  };

  return (
    <>
      <div
        ref={wrapperRef}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            hoverPreviewIdRef.current = null;
            setActiveMegaId(null);
          }
        }}
      >
        <header
          ref={headerRef}
          className={cn(
            'fixed inset-x-0 top-0 z-50 h-[78px] md:h-[98px] transition-all duration-300',
            hasMegaOpen
              ? 'bg-white text-[#061535] border-b border-[#061535]/10'
              : !isScrolled
                ? 'bg-transparent text-white border-b border-transparent'
                : isOverLight
                  ? 'bg-white/92 text-[#061535] backdrop-blur-xl backdrop-saturate-150 border-b border-[#061535]/10 shadow-[0_10px_30px_-14px_rgba(6,21,53,0.16)]'
                  : 'bg-[#061535]/82 text-white backdrop-blur-xl backdrop-saturate-150 border-b border-white/10 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.35)]'
          )}
        >
          <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between gap-4 px-[18px] sm:px-6 lg:px-8 xl:px-10 2xl:px-[72px]">
            {/* Left: Original CKBS Brand Logo */}
            <a
              href="#top"
              onClick={(e) => handleLinkClick(e, '#top')}
              aria-label="Chapa Kazi Business Services — Home"
              className="shrink-0"
            >
              <BrandMark onDarkHeader={useLightText} />
            </a>

            {/* Centre: 6 Requested Pages */}
            <nav
              aria-label="Primary"
              className="hidden min-[1180px]:flex min-w-0 flex-1 items-center justify-center gap-0.5 xl:gap-1.5"
            >
              {primaryNavigation.map((item) => {
                const isOpen = activeMegaId === item.id;
                const isActive = isNavItemActive(item, location);
                const hasColumns = Boolean(item.columns?.length);

                if (!hasColumns) {
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onMouseEnter={() => {
                        cancelCloseTimer();
                        hoverPreviewIdRef.current = null;
                        setActiveMegaId(null);
                      }}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'relative inline-flex h-10 items-center rounded-full px-2.5 min-[1380px]:px-3.5 text-[12.5px] min-[1380px]:text-[14px] font-medium whitespace-nowrap transition-colors duration-200',
                        isActive
                          ? useLightText
                            ? 'bg-white/10 font-semibold text-white'
                            : 'bg-[#F4F8FC] font-semibold text-[#105991]'
                          : useLightText
                            ? 'text-white/88 hover:bg-white/10 hover:text-white'
                            : 'text-[#061535]/85 hover:bg-[#061535]/6 hover:text-[#061535]'
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-[#18BDEB] shadow-[0_0_8px_rgba(24,189,235,0.7)]"
                        />
                      )}
                    </a>
                  );
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls="ckbs-mega-menu"
                    onMouseEnter={() => handleDesktopEnter(item.id)}
                    onMouseLeave={scheduleClose}
                    onClick={() => handleTriggerClick(item.id)}
                    className={cn(
                      'relative inline-flex h-10 items-center gap-1 rounded-full px-2.5 min-[1380px]:px-3.5 text-[12.5px] min-[1380px]:text-[14px] font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer',
                      isOpen
                        ? 'bg-[#F4F8FC] text-[#105991]'
                        : isActive
                          ? useLightText
                            ? 'bg-white/10 font-semibold text-white'
                            : 'bg-[#F4F8FC] font-semibold text-[#105991]'
                          : useLightText
                            ? 'text-white/88 hover:bg-white/10 hover:text-white'
                            : 'text-[#061535]/85 hover:bg-[#061535]/6 hover:text-[#061535]'
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        'h-3.5 w-3.5 opacity-75 transition-transform duration-200',
                        isOpen && 'rotate-180 text-[#105991]'
                      )}
                    />
                    {isActive && !isOpen && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-[#18BDEB] shadow-[0_0_8px_rgba(24,189,235,0.7)]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right: WhatsApp quick action */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact CKBS on WhatsApp"
                className={cn(
                  'inline-flex h-9 w-9 2xl:h-10 2xl:w-10 items-center justify-center rounded-full border transition-all duration-250',
                  useLightText
                    ? 'border-white/22 text-white hover:border-[#18BDEB] hover:bg-[#18BDEB] hover:text-[#061535]'
                    : 'border-[#061535]/18 text-[#061535] hover:border-[#105991] hover:bg-[#105991] hover:text-white'
                )}
              >
                <MessageCircle className="h-[16px] w-[16px]" aria-hidden="true" />
              </a>

              {/* Mobile / Tablet Hamburger Trigger */}
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={isMobileOpen}
                aria-controls="ckbs-mobile-menu"
                onClick={() => setIsMobileOpen(true)}
                className={cn(
                  'inline-flex min-[1180px]:hidden h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border transition-colors cursor-pointer',
                  useLightText
                    ? 'border-white/25 text-white hover:bg-white/10'
                    : 'border-[#061535]/20 text-[#061535] hover:bg-[#061535]/5'
                )}
              >
                <span className="h-[1.5px] w-4.5 rounded-full bg-current" aria-hidden="true" />
                <span className="h-[1.5px] w-4.5 rounded-full bg-current" aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        {/* Desktop Mega Menu */}
        <MegaMenu
          activeItem={activeMegaItem}
          onClose={() => {
            hoverPreviewIdRef.current = null;
            setActiveMegaId(null);
          }}
          onMouseEnter={cancelCloseTimer}
          onMouseLeave={scheduleClose}
        />
      </div>

      {/* Mobile Modal Navigation Drawer */}
      <MobileMenu
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        brandMark={<BrandMark onDarkHeader={false} />}
      />

      {/* Mobile Sticky Bottom Quick Bar */}
      <div
        className={cn(
          'fixed inset-x-2.5 bottom-3 z-40 sm:hidden transition-all duration-350',
          showMobileBar && !isMobileOpen
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-24 opacity-0'
        )}
      >
        <div className="flex h-[58px] items-center justify-between gap-1.5 rounded-2xl border border-white/15 bg-[#061535]/92 p-1.5 text-white shadow-2xl backdrop-blur-xl">
          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full flex-1 items-center justify-center gap-1.5 rounded-xl bg-white/8 text-xs font-semibold text-white hover:bg-white/15"
          >
            <MessageCircle className="h-4 w-4 text-[#18BDEB]" aria-hidden="true" />
            <span>WhatsApp · {siteConfig.contact.whatsappDisplay}</span>
          </a>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="flex h-full flex-[1.2] items-center justify-center gap-1.5 rounded-xl bg-[#105991] px-3 text-xs font-bold text-white"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Consultation</span>
          </a>
        </div>
      </div>
    </>
  );
}
