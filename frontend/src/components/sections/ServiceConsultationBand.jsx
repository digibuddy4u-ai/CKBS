import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import Container from '../ui/Container';
import { siteConfig } from '../../config/siteConfig';

/**
 * Official Zoho Authorized Partner lockup using the uploaded transparent ZOHO logo.
 */
function ZohoAuthorizedBadge() {
  return (
    <div
      className="inline-flex items-center gap-4 text-white/90 select-none"
      aria-label="Zoho Authorized Partner"
    >
      <img
        src="/logos/software/zoho-partner-logo.png"
        alt="Zoho"
        className="h-12 w-auto object-contain drop-shadow-[0_4px_14px_rgba(24,189,235,0.25)]"
      />

      <span className="h-8 w-[1px] bg-white/30" aria-hidden="true" />

      <div className="leading-tight">
        <div className="text-[15px] font-bold tracking-tight text-white">Authorized</div>
        <div className="text-[13px] font-medium text-white/75">Partner</div>
      </div>
    </div>
  );
}

/**
 * Dark-navy pre-footer consultation band displayed across all service screens,
 * featuring the Zoho Authorized Partner badge and direct WhatsApp/Email actions.
 */
export default function ServiceConsultationBand({
  heading = 'Tell us how your business runs today.',
  description = 'In a free first consultation we review your current books, workflows, and compliance timelines, and show you what working with CKBS looks like.',
}) {
  return (
    <section
      aria-labelledby="service-consultation-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#05122E] via-[#061535] to-[#0B2859] py-16 sm:py-20 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#18BDEB]/12 blur-[90px]"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
          {/* Left: Heading, Copy & Zoho Authorized Partner Badge */}
          <div>
            <h2
              id="service-consultation-heading"
              className="max-w-[560px] text-[1.95rem] sm:text-[2.5rem] lg:text-[2.8rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white"
            >
              {heading}
            </h2>
            <p className="mt-4 max-w-[520px] text-[14.5px] sm:text-[15.5px] leading-[1.68] text-white/75">
              {description}
            </p>

            <div className="mt-8">
              <ZohoAuthorizedBadge />
            </div>
          </div>

          {/* Right: Direct Consultation Actions */}
          <div className="rounded-3xl border border-white/14 bg-white/[0.04] p-6 sm:p-7 backdrop-blur-md">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6BE2FF]">
              Free first consultation
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/78">
              Speak directly with a CKBS specialist on WhatsApp or email to review your
              setup and scope.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#105991] px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-lg transition-all duration-300 hover:bg-[#18BDEB] hover:text-[#061535]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp · {siteConfig.contact.whatsappDisplay}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/22 bg-white/5 px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:border-[#18BDEB] hover:bg-[#18BDEB]/15"
              >
                <Mail className="h-4 w-4 text-[#18BDEB]" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
