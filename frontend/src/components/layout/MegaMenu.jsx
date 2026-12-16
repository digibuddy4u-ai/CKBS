import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Cpu,
  FileText,
  MessageCircle,
  Percent,
  ShieldCheck,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { scrollToSection } from '../../utils/helpers';

const PREVIEW_ICONS = {
  BookOpen,
  Percent,
  ShieldCheck,
  Cpu,
  Briefcase,
  FileText,
};

/**
 * Animated desktop mega-menu dropdown panel (Blue theme).
 */
export default function MegaMenu({ activeItem, onClose, onMouseEnter, onMouseLeave }) {
  const PreviewIcon = activeItem?.preview?.icon
    ? PREVIEW_ICONS[activeItem.preview.icon] || BookOpen
    : BookOpen;

  const handleLinkClick = (event, href) => {
    if (href?.startsWith('#') && scrollToSection(href)) {
      event.preventDefault();
    }
    onClose?.();
  };

  return (
    <AnimatePresence>
      {activeItem && activeItem.columns && (
        <>
          {/* Frosted backdrop scrim */}
          <motion.div
            key="mega-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-x-0 bottom-0 top-[78px] md:top-[98px] z-30 bg-[#061535]/28 backdrop-blur-[4px]"
          />

          {/* Mega Menu Surface */}
          <motion.div
            key="mega-panel"
            id="ckbs-mega-menu"
            role="region"
            aria-label={`${activeItem.label} submenu`}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[78px] md:top-[98px] z-40 border-t border-[#061535]/8 bg-white text-[#061535] shadow-[0_30px_60px_-24px_rgba(6,21,53,0.32)]"
          >
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12 xl:px-[72px] pt-8 pb-6">
              <div className="grid grid-cols-[minmax(0,1fr)_300px] gap-10">
                {/* Link Columns */}
                <div
                  className={
                    activeItem.columns.length === 1
                      ? 'grid grid-cols-1 gap-8'
                      : 'grid grid-cols-2 gap-8'
                  }
                >
                  {activeItem.columns.map((col) => (
                    <div key={col.heading}>
                      <p className="mb-3 text-[11px] font-bold tracking-[0.16em] text-[#105991] uppercase">
                        {col.heading}
                      </p>
                      <ul className="space-y-1">
                        {col.links.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              onClick={(e) => handleLinkClick(e, link.href)}
                              className="group flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors duration-200 hover:bg-[#F4F8FC]"
                            >
                              <div>
                                <span className="block text-[15px] font-semibold text-[#061535] group-hover:text-[#105991] transition-colors">
                                  {link.label}
                                </span>
                                {link.description && (
                                  <span className="mt-0.5 block text-xs text-[#061535]/60">
                                    {link.description}
                                  </span>
                                )}
                              </div>
                              <ArrowRight
                                aria-hidden="true"
                                className="mt-1 h-4 w-4 shrink-0 text-[#18BDEB] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Right Featured Preview Card */}
                {activeItem.preview && (
                  <a
                    href={activeItem.preview.href}
                    onClick={(e) => handleLinkClick(e, activeItem.preview.href)}
                    className="group flex flex-col justify-between rounded-[22px] border border-[#061535]/8 bg-[#F4F8FC] p-5 transition-all duration-250 hover:border-[#18BDEB]/45 hover:shadow-md"
                  >
                    <div>
                      <div
                        className="relative mb-4 flex h-28 items-center justify-center overflow-hidden rounded-2xl border border-[#105991]/10"
                        style={{
                          backgroundImage:
                            'radial-gradient(rgba(16,89,145,0.16) 1px, transparent 1px), linear-gradient(135deg, #eaf5fc 0%, #f4f8fc 100%)',
                          backgroundSize: '14px 14px, 100% 100%',
                        }}
                      >
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#18BDEB] to-[#105991] text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                          <PreviewIcon className="h-6 w-6" aria-hidden="true" />
                        </span>
                      </div>
                      <p className="text-[10.5px] font-bold tracking-[0.14em] text-[#105991] uppercase">
                        {activeItem.preview.badge}
                      </p>
                      <h3 className="mt-1 text-base font-bold text-[#061535]">
                        {activeItem.preview.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#061535]/70">
                        {activeItem.preview.summary}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#105991]">
                      {activeItem.preview.ctaLabel}
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </span>
                  </a>
                )}
              </div>

              {/* Bottom Action Strip */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#061535]/10 pt-4 text-xs">
                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href="#contact"
                    onClick={(e) => handleLinkClick(e, '#contact')}
                    className="font-bold text-[#105991] hover:text-[#18BDEB] transition-colors"
                  >
                    Book a Free Consultation
                  </a>
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#061535]/75 hover:text-[#061535] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#105991]" aria-hidden="true" />
                    {siteConfig.contact.whatsappDisplay}
                  </a>
                  </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
