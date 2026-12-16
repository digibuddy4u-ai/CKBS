import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MessageCircle, Plus, X } from 'lucide-react';
import { primaryNavigation } from '../../data/navigation';
import { siteConfig } from '../../config/siteConfig';
import { cn, scrollToSection } from '../../utils/helpers';

/**
 * Accessible mobile navigation drawer implemented via native modal <dialog> (Blue theme).
 */
export default function MobileMenu({ isOpen, onClose, brandMark }) {
  const dialogRef = useRef(null);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleNavigate = (event, href) => {
    if (href?.startsWith('#') && scrollToSection(href)) {
      event.preventDefault();
    }
    onClose?.();
  };

  return (
    <dialog
      ref={dialogRef}
      id="ckbs-mobile-menu"
      aria-label="Mobile navigation menu"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose?.();
        }
      }}
      className="m-0 h-dvh w-screen max-h-none max-w-none border-0 bg-white p-0 text-[#061535] backdrop:bg-[#061535]/60"
    >
      <div className="flex min-h-dvh flex-col justify-between bg-white">
        {/* Drawer Header */}
        <div className="flex h-[74px] items-center justify-between border-b border-[#061535]/10 px-[18px] sm:px-7">
          {brandMark}
          <div className="flex items-center gap-2.5">
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#061535]/15 text-[#061535] hover:border-[#18BDEB] hover:text-[#105991]"
            >
              <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#061535]/15 text-[#061535] hover:bg-[#F4F8FC] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Navigation Links & Accordions */}
        <nav aria-label="Mobile primary" className="flex-1 overflow-y-auto px-[18px] sm:px-7 py-5">
          <ul className="divide-y divide-[#061535]/10">
            {primaryNavigation.map((item, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              const hasColumns = Boolean(item.columns?.length);
              const isExpanded = expandedId === item.id;

              if (!hasColumns) {
                return (
                  <li key={item.id} className="py-4">
                    <a
                      href={item.href}
                      onClick={(e) => handleNavigate(e, item.href)}
                      className="flex items-center justify-between text-xl font-bold text-[#061535] hover:text-[#105991]"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-xs font-bold text-[#105991]">{num}</span>
                        <span>{item.label}</span>
                      </span>
                    </a>
                  </li>
                );
              }

              return (
                <li key={item.id} className="py-3.5">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="flex w-full items-center justify-between py-1 text-left cursor-pointer"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="text-xs font-bold text-[#105991]">{num}</span>
                      <span className="text-xl font-bold text-[#061535]">{item.label}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'inline-flex h-8 w-8 items-center justify-center rounded-full text-[#105991] transition-transform duration-250',
                        isExpanded && 'rotate-45 bg-[#F4F8FC]'
                      )}
                    >
                      <Plus className="h-5 w-5" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 pb-2 pl-7 space-y-4">
                          {item.columns.map((col) => (
                            <div key={col.heading}>
                              <p className="mb-1.5 text-[10.5px] font-bold tracking-[0.14em] text-[#105991] uppercase">
                                {col.heading}
                              </p>
                              <ul className="space-y-1.5">
                                {col.links.map((link) => (
                                  <li key={link.label}>
                                    <a
                                      href={link.href}
                                      onClick={(e) => handleNavigate(e, link.href)}
                                      className="block rounded-lg py-1 text-sm font-medium text-[#061535]/80 hover:text-[#105991]"
                                    >
                                      {link.label}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Sticky Actions */}
        <div className="border-t border-[#061535]/10 bg-[#F4F8FC] px-[18px] sm:px-7 py-5 space-y-3">
          <a
            href="#contact"
            onClick={(e) => handleNavigate(e, '#contact')}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#105991] text-sm font-bold text-white shadow-sm hover:bg-[#061535] transition-colors"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book a Free Consultation
          </a>
          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#061535]/20 bg-white text-sm font-semibold text-[#061535] hover:border-[#105991]"
          >
            <MessageCircle className="h-4 w-4 text-[#105991]" aria-hidden="true" />
            WhatsApp · {siteConfig.contact.whatsappDisplay}
          </a>
        </div>
      </div>
    </dialog>
  );
}
