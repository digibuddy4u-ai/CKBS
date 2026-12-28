import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, ChevronRight, MessageCircle } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import CfoHeroWidget from '../components/sections/CfoHeroWidget';
import ServiceRulesSection from '../components/sections/ServiceRulesSection';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import Container from '../components/ui/Container';
import TextReveal from '../components/animations/TextReveal';
import { siteConfig } from '../config/siteConfig';
import { cn } from '../utils/helpers';

const CFO_FORMATS = [
  {
    no: '01',
    title: 'Outsourced CFO',
    body: 'A finance lead from outside the company who owns the finance agenda alongside management, part-time or for a defined period, and is on call for critical transactions as well as routine matters.',
  },
  {
    no: '02',
    title: 'Virtual CFO',
    body: 'Works mostly remotely, from your accounting system and reports, and joins management and board meetings when needed. It suits companies whose books are current but whose numbers are not yet used to steer.',
  },
  {
    no: '03',
    title: 'Part-time or temporary CFO',
    body: 'On site some days a week, or full-time for a period: covering a vacancy, a fundraising, a system change or the first year after rapid growth.',
  },
  {
    no: '04',
    title: 'CFO consultant',
    body: 'Project-based work with a clear end: a financial model, a reporting pack the board can use, or a review of controls and procedures.',
  },
  {
    no: '05',
    title: 'How the fees work',
    body: 'An hourly rate, or a retainer fixed for a set term such as a month. The arrangement scales up or down as the work changes, so you decide the extent of the engagement.',
  },
];

const CFO_LAWS = [
  {
    id: 'fed-47-2022',
    label: 'Federal Decree-Law No. 47 of 2022',
    cardIds: ['cfo-1', 'cfo-2', 'cfo-3', 'cfo-4'],
  },
  {
    id: 'cab-116-2022',
    label: 'Cabinet Decision No. 116 of 2022',
    cardIds: ['cfo-1'],
  },
  {
    id: 'min-126-2023',
    label: 'Ministerial Decision No. 126 of 2023',
    cardIds: ['cfo-3'],
  },
  {
    id: 'min-84-2025',
    label: 'Ministerial Decision No. 84 of 2025',
    cardIds: ['cfo-5'],
  },
  {
    id: 'min-114-2023',
    label: 'Ministerial Decision No. 114 of 2023',
    cardIds: ['cfo-6'],
  },
];

const CFO_CARDS = [
  {
    id: 'cfo-1',
    no: '#1',
    lawIds: ['fed-47-2022', 'cab-116-2022'],
    headline: '0%',
    bodyBefore: 'Corporate tax is ',
    highlight: '0%',
    bodyAfter: ' on taxable income up to AED 375,000 and 9% on the excess.',
    citation: 'Federal Decree-Law No. 47 of 2022, Art. 3; Cabinet Decision No. 116 of 2022',
  },
  {
    id: 'cfo-2',
    no: '#2',
    lawIds: ['fed-47-2022'],
    headline: '9 months',
    bodyBefore: 'The corporate tax return must be filed, and the tax paid, within ',
    highlight: '9 months',
    bodyAfter: ' of the end of the tax period.',
    citation: 'Federal Decree-Law No. 47 of 2022, Arts. 48 and 53',
  },
  {
    id: 'cfo-3',
    no: '#3',
    lawIds: ['fed-47-2022', 'min-126-2023'],
    headline: 'AED 12 million',
    bodyBefore: 'Net interest expense is deductible up to the higher of ',
    highlight: 'AED 12 million',
    bodyAfter:
      ' and 30% of EBITDA; interest disallowed can be carried forward for 10 tax periods.',
    citation: 'Federal Decree-Law No. 47 of 2022, Art. 30; Ministerial Decision No. 126 of 2023',
  },
  {
    id: 'cfo-4',
    no: '#4',
    lawIds: ['fed-47-2022'],
    bodyBefore:
      'Payments to owners, directors, officers and their related parties are deductible only at market value.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 47 of 2022, Art. 36',
  },
  {
    id: 'cfo-5',
    no: '#5',
    lawIds: ['min-84-2025'],
    headline: 'AED 50 million',
    bodyBefore: 'Audited financial statements are required for corporate tax where revenue exceeds ',
    highlight: 'AED 50 million',
    bodyAfter: ', and for every Qualifying Free Zone Person and every tax group.',
    citation: 'Ministerial Decision No. 84 of 2025, Art. 2',
  },
  {
    id: 'cfo-6',
    no: '#6',
    lawIds: ['min-114-2023'],
    headline: 'AED 50 million',
    bodyBefore:
      'Financial statements follow IFRS; IFRS for SMEs may be used where revenue does not exceed ',
    highlight: 'AED 50 million',
    bodyAfter: '.',
    citation: 'Ministerial Decision No. 114 of 2023, Art. 4',
  },
];

/**
 * Dedicated CFO Services detail page (/services/cfo-services).
 */
export default function CfoServices() {
  const [activeFormatIdx, setActiveFormatIdx] = useState(0);

  return (
    <div className="min-h-screen bg-white text-[#061535]">
      <Helmet>
        <html lang="en" />
        <title>CFO Services in Dubai &amp; UAE | CKBS — Chapa Kazi Business Services</title>
        <meta
          name="description"
          content="Empower your business with CKBS's outsourced CFO services. From financial planning and budgeting to cash flow management, forecasting and performance reporting, we help your management make informed decisions and drive sustainable business growth."
        />
      </Helmet>

      <Header />

      <main id="main-content" tabIndex={-1}>
        {/* Section 1: Hero + Interactive 13-Week Cash Chart */}
        <section className="ckbs-sd-hero pt-28 pb-16 sm:pt-34 sm:pb-22 lg:pt-36 lg:pb-24">
          <DotMatrixCanvas />

          <Container className="relative z-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
              <div>
                <nav
                  aria-label="Breadcrumb"
                  className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/60"
                >
                  <Link to="/" className="transition-colors hover:text-[#6be2ff]">
                    Home
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                  <Link to="/services/bookkeeping" className="transition-colors hover:text-[#6be2ff]">
                    Bookkeeping
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                  <span className="text-[#6be2ff]">CFO services</span>
                </nav>

                <h1 className="text-[2.2rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                  <TextReveal delay={0.05}>
                    <span>Smarter financial decisions. Stronger business growth.</span>
                  </TextReveal>
                </h1>

                <p className="mt-5 max-w-[33rem] text-[15.5px] sm:text-[17px] leading-[1.68] text-white/78">
                  Empower your business with CKBS&apos;s outsourced CFO services. From financial
                  planning and budgeting to cash flow management, forecasting and performance
                  reporting, we help your management make informed decisions and drive sustainable
                  business growth.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#detail-cta"
                    className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#105991] py-2 pr-2.5 pl-6 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#18bdeb] hover:text-[#061535]"
                  >
                    <span>Book a Free Consultation</span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#061535] transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                  </a>

                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-white/25 bg-white/5 px-5 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#18bdeb] hover:bg-[#18bdeb]/15"
                  >
                    <MessageCircle className="h-4 w-4 text-[#18bdeb]" aria-hidden="true" />
                    <span>WhatsApp an Accountant</span>
                  </a>
                </div>
              </div>

              <div>
                <CfoHeroWidget />
              </div>
            </div>
          </Container>
        </section>

        {/* Section 2: Outsourced, virtual or part-time CFO? */}
        <section className="bg-[#F4F8FC] py-16 sm:py-22 lg:py-26">
          <Container>
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14">
              <div className="lg:sticky lg:top-[114px]">
                <h2 className="text-[2rem] sm:text-[2.6rem] lg:text-[2.95rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
                  Outsourced, virtual or part-time CFO?
                </h2>
                <p className="mt-4 text-[14.5px] leading-[1.68] text-[#061535]/68">
                  The names overlap. What matters is how much senior finance time the
                  business needs, where it needs it, and for how long.
                </p>

                <p className="mt-7 mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#061535]/48">
                  On this topic
                </p>

                <div className="border-l border-[#061535]/12">
                  {CFO_FORMATS.map((f, idx) => {
                    const isActive = idx === activeFormatIdx;
                    return (
                      <button
                        key={f.no}
                        type="button"
                        onMouseEnter={() => setActiveFormatIdx(idx)}
                        onClick={() => setActiveFormatIdx(idx)}
                        className={cn(
                          'flex w-full items-center gap-3 py-2.5 pr-4 pl-4 text-left text-[13.5px] transition-all duration-250 rounded-r-xl cursor-pointer',
                          isActive
                            ? 'bg-[#18bdeb]/14 font-bold text-[#061535]'
                            : 'font-medium text-[#061535]/60 hover:bg-white/70 hover:text-[#061535]'
                        )}
                      >
                        <span className="text-[11px] font-bold text-[#105991] tabular-nums">
                          {f.no}
                        </span>
                        <span>{f.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                {CFO_FORMATS.map((f, idx) => {
                  const isActive = idx === activeFormatIdx;
                  return (
                    <article
                      key={f.no}
                      onMouseEnter={() => setActiveFormatIdx(idx)}
                      className={cn(
                        'rounded-2xl border bg-white p-6 transition-all duration-300',
                        isActive
                          ? 'border-[#18bdeb] ring-2 ring-[#18bdeb]/18 shadow-[0_20px_42px_-26px_rgba(16,89,145,0.35)]'
                          : 'border-[#061535]/10 shadow-2xs hover:border-[#18bdeb]/50'
                      )}
                    >
                      <div className="flex items-start gap-4">
                        <span className="text-xl font-extrabold text-[#105991] tabular-nums">
                          {f.no}
                        </span>
                        <div>
                          <h3 className="text-lg font-extrabold text-[#061535]">{f.title}</h3>
                          <p className="mt-2 text-[13.5px] leading-[1.68] text-[#061535]/68">
                            {f.body}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>

        {/* Section 3: The rules in brief */}
        <ServiceRulesSection
          laws={CFO_LAWS}
          cards={CFO_CARDS}
          defaultLawId="fed-47-2022"
        />

        {/* Section 4: Pre-footer Consultation & Zoho Authorized Partner Band */}
        <ServiceConsultationBand
          heading="Talk to us about the decisions coming up."
          description="In a free, no-obligation meeting with our senior team we look at where the business is, the numbers you have and the decisions ahead, and suggest a scope and a fee basis."
        />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
