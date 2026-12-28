import { useState } from 'react';
import { ChevronDown, Mail, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../../config/siteConfig';
import Container from '../ui/Container';
import CompanyLocationsMap from './CompanyLocationsMap';

/**
 * Corporate Footer with 4-column company details, Dubai & Ahmedabad dotted map,
 * and dark-navy navigation bar.
 */
export default function Footer() {
  const whatsappDisplay = siteConfig.contact.whatsappDisplay;
  const [openOffice, setOpenOffice] = useState('ahmedabad');

  const offices = [
    {
      id: 'ahmedabad',
      label: 'Ahmedabad',
      contact: [
        {
          label: 'Whatsapp',
          value: whatsappDisplay,
          href: siteConfig.contact.whatsappHref,
          external: true,
        },
        {
          label: 'Email',
          value: siteConfig.contact.email,
          href: `mailto:${siteConfig.contact.email}`,
        },
      ],
      addressLines: [
        'Office 716, 7th Floor',
        'Shivalik Shilp, Iskcon Cross Road',
        'Sanidhya, Ahmedabad 380058',
        'Gujarat, India',
      ],
      hours: '10:00 am – 7:00 pm, Monday – Saturday',
      closed: 'Sunday & Public Holidays will be Closed.',
    },
    {
      id: 'uae',
      label: 'UAE',
      contact: [
        {
          label: 'Call / Whatsapp',
          value: '056-6666786',
          href: 'tel:+971566666786',
        },
        {
          label: 'Email',
          value: siteConfig.contact.email,
          href: `mailto:${siteConfig.contact.email}`,
        },
      ],
      addressLines: [
        'Umm Suqeim St - Al Qouz Ind.fourth',
        'Al Quoz - Dubai',
        'United Arab Emirates',
      ],
      hours: '10:00 am – 7:00 pm, Monday – Saturday',
      closed: 'Sunday & Public Holidays will be Closed.',
    },
  ];

  return (
    <footer className="border-t border-[#061535]/10 bg-white text-[#061535]">
      {/* Upper 4-column Corporate Details Panel */}
      <div className="py-14 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)_minmax(0,1.05fr)_minmax(0,1.35fr)] lg:items-start lg:gap-8">
            {/* Column 1: Brand Summary & Social Links */}
            <div>
              <img
                src={siteConfig.branding.logoDarkSrc}
                alt={siteConfig.branding.logoAlt}
                className="h-14 w-auto object-contain"
              />
              <p className="mt-4 max-w-[260px] text-[13.5px] leading-[1.65] text-[#061535]/65">
                Accounting, bookkeeping, VAT and corporate tax, compliance and advisory
                for companies across the UAE, with offices in Dubai and Ahmedabad.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href="#linkedin"
                  aria-label="CKBS on LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#061535]/12 text-[#061535]/65 transition-all duration-200 hover:border-[#105991] hover:bg-[#F4F8FC] hover:text-[#105991]"
                >
                  <span className="text-xs font-bold">in</span>
                </a>
                <a
                  href="#instagram"
                  aria-label="CKBS on Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#061535]/12 text-[#061535]/65 transition-all duration-200 hover:border-[#105991] hover:bg-[#F4F8FC] hover:text-[#105991]"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href="#facebook"
                  aria-label="CKBS on Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#061535]/12 text-[#061535]/65 transition-all duration-200 hover:border-[#105991] hover:bg-[#F4F8FC] hover:text-[#105991]"
                >
                  <span className="text-sm font-bold">f</span>
                </a>
              </div>
            </div>

            {/* Column 2: Talk to Us */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#105991]">
                Talk to us
              </p>

              <div className="mt-5 space-y-4">
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 transition-colors"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#061535]/10 bg-[#F4F8FC] text-[#105991] transition-colors group-hover:border-[#18BDEB] group-hover:bg-[#18BDEB]/10">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[11.5px] font-medium text-[#061535]/50">WhatsApp</div>
                    <div className="text-[14px] font-bold text-[#061535] group-hover:text-[#105991]">
                      {whatsappDisplay}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="group flex items-center gap-3.5 transition-colors"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#061535]/10 bg-[#F4F8FC] text-[#105991] transition-colors group-hover:border-[#18BDEB] group-hover:bg-[#18BDEB]/10">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[11.5px] font-medium text-[#061535]/50">Email</div>
                    <div className="text-[14px] font-bold text-[#061535] group-hover:text-[#105991]">
                      {siteConfig.contact.email}
                    </div>
                  </div>
                </a>
              </div>

              <div className="mt-7 border-t border-[#061535]/8 pt-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#105991]">
                  Join Our Team
                </p>
                <p className="mt-2.5 text-[12.5px] leading-[1.6] text-[#061535]/65">
                  We&apos;re continuously looking to hire bright, dedicated individuals to
                  join our team. Whether you&apos;re a seasoned veteran or a fresher
                  seeking experience, email your CV and portfolio to –{' '}
                  <a
                    href="mailto:hr@chapakazi.in"
                    className="font-bold text-[#105991] transition-colors hover:text-[#18BDEB]"
                  >
                    hr@chapakazi.in
                  </a>
                </p>
              </div>
            </div>

            {/* Column 3: Offices & Hours (Foldable Ahmedabad & UAE) */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#105991]">
                Offices &amp; Hours
              </p>

              <div className="mt-4 overflow-hidden rounded-xl border border-[#061535]/12 bg-white divide-y divide-[#061535]/10">
                {offices.map((office) => {
                  const isOpen = openOffice === office.id;
                  return (
                    <div key={office.id}>
                      <button
                        type="button"
                        onClick={() => setOpenOffice(isOpen ? null : office.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-[13px] font-bold text-[#061535] transition-colors hover:bg-[#F4F8FC] cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <ChevronDown
                            className={`h-3.5 w-3.5 text-[#105991] transition-transform duration-250 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                          {office.label}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.36, 1] }}
                            className="overflow-hidden border-t border-[#061535]/8 bg-[#FAFCFF]"
                          >
                            <div className="space-y-3 px-3.5 py-3 text-[12.5px] leading-[1.55] text-[#061535]/72">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#105991]">
                                  Contact Us
                                </p>
                                <div className="mt-1 space-y-0.5">
                                  {office.contact.map((item) => (
                                    <p key={item.label}>
                                      <span className="text-[#061535]/60">{item.label}: </span>
                                      <a
                                        href={item.href}
                                        target={item.external ? '_blank' : undefined}
                                        rel={item.external ? 'noopener noreferrer' : undefined}
                                        className="font-semibold text-[#105991] transition-colors hover:text-[#18BDEB]"
                                      >
                                        {item.value}
                                      </a>
                                    </p>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#105991]">
                                  Office
                                </p>
                                <div className="mt-1">
                                  {office.addressLines.map((line) => (
                                    <p key={line}>{line}</p>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#105991]">
                                  Business Hours
                                </p>
                                <p className="mt-1 text-[12px] text-[#061535]/72">
                                  {office.hours}
                                </p>
                                <p className="text-[11.5px] text-[#061535]/55">
                                  {office.closed}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#061535]/10 bg-[#F4F8FC] px-3 py-2 text-[11px] font-semibold text-[#061535]/75">
                <span className="h-2 w-2 rounded-full bg-[#18BDEB]" aria-hidden="true" />
                <span>A SILVERFOX Company</span>
              </div>
            </div>

            {/* Column 4: Animated Dotted Map (Dubai & Ahmedabad) */}
            <div className="flex justify-start lg:justify-end">
              <CompanyLocationsMap />
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Slim Dark-Navy Copyright Bar */}
      <div className="border-t border-white/10 bg-[#061535] py-6 text-white">
        <Container>
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}
