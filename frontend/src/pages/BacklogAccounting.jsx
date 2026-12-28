import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  MessageCircle,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import ScrollReveal from '../components/animations/ScrollReveal';
import TextReveal from '../components/animations/TextReveal';
import Footer from '../components/layout/Footer';
import Header from '../components/layout/Header';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import BacklogHeroWidget from '../components/sections/BacklogHeroWidget';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import ServiceRulesSection from '../components/sections/ServiceRulesSection';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import Container from '../components/ui/Container';
import { siteConfig } from '../config/siteConfig';
import { cn } from '../utils/helpers';

const STICKY_NOTES = [
  {
    text: 'An entity in the group has not had complete books since the day it was incorporated.',
    tilt: '-1.1deg',
  },
  {
    text: 'A move to new accounting software stopped the books part way through a year, and the old and new ledgers were never reconciled.',
    tilt: '0.8deg',
  },
  {
    text: 'Changes in the finance team left months of transactions unposted and reconciliations nobody can vouch for.',
    tilt: '-0.6deg',
  },
  {
    text: 'VAT returns were filed on estimates, and the differences now need to be found and corrected.',
    tilt: '0.9deg',
  },
  {
    text: 'The FY2025 corporate tax return was due on 30 September 2026, and the accounts behind it are not ready.',
    tilt: '-0.9deg',
  },
  {
    text: 'A bank, an investor, a buyer or the auditor wants accounts for years the company cannot yet produce.',
    tilt: '0.7deg',
  },
];

const BACKLOG_LAWS = [
  { id: 'law-28-2022', label: 'Federal Decree-Law No. 28 of 2022', cardIds: ['rule-1', 'rule-6'] },
  { id: 'law-47-2022', label: 'Federal Decree-Law No. 47 of 2022', cardIds: ['rule-2'] },
  { id: 'cab-52-2017', label: 'Cabinet Decision No. 52 of 2017', cardIds: ['rule-3'] },
  {
    id: 'cab-40-2017',
    label: 'Cabinet Decision No. 40 of 2017, as amended by Cabinet Decision No. 129 of 2025',
    cardIds: ['rule-4', 'rule-5'],
  },
  { id: 'cab-75-2023', label: 'Cabinet Decision No. 75 of 2023', cardIds: ['rule-4', 'rule-5'] },
];

const BACKLOG_CARDS = [
  {
    id: 'rule-1',
    no: '#1',
    headline: null,
    bodyBefore:
      'Every person conducting business in the UAE must keep accounting records and commercial books, registered for tax or not.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 28 of 2022, Art. 4',
    lawIds: ['law-28-2022'],
  },
  {
    id: 'rule-2',
    no: '#2',
    headline: '7 years',
    bodyBefore: 'Corporate tax records must be kept for ',
    highlight: '7 years',
    bodyAfter: ' after the end of the tax period.',
    citation: 'Federal Decree-Law No. 47 of 2022, Art. 56(1)',
    lawIds: ['law-47-2022'],
  },
  {
    id: 'rule-3',
    no: '#3',
    headline: '28th day',
    bodyBefore: 'A VAT return, and any VAT payable, must reach the FTA by the ',
    highlight: '28th day',
    bodyAfter: ' after the end of the tax period.',
    citation: 'Cabinet Decision No. 52 of 2017, Art. 64',
    lawIds: ['cab-52-2017'],
  },
  {
    id: 'rule-4',
    no: '#4',
    headline: 'AED 1,000,',
    bodyBefore: 'A late VAT return costs ',
    highlight: 'AED 1,000',
    bodyAfter:
      ', or AED 2,000 for a repeat within 24 months. A late corporate tax return costs AED 500 per month or part month for the first 12 months, then AED 1,000 per month.',
    citation:
      'Cabinet Decision No. 40 of 2017, as amended by Cabinet Decision No. 129 of 2025; Cabinet Decision No. 75 of 2023',
    lawIds: ['cab-40-2017', 'cab-75-2023'],
  },
  {
    id: 'rule-5',
    no: '#5',
    headline: '1% a month',
    bodyBefore: 'An error disclosed voluntarily costs ',
    highlight: '1% a month',
    bodyAfter:
      ' on the tax difference. If the FTA notifies a tax audit first, the penalty is 15% of the difference plus 1% a month.',
    citation:
      'Cabinet Decision No. 40 of 2017, as amended by Cabinet Decision No. 129 of 2025; Cabinet Decision No. 75 of 2023',
    lawIds: ['cab-40-2017', 'cab-75-2023'],
  },
  {
    id: 'rule-6',
    no: '#6',
    headline: '5 years',
    bodyBefore: 'The FTA can audit or assess a tax period for ',
    highlight: '5 years',
    bodyAfter: ' after it ends, and for 15 years in cases of tax evasion or from when registration was due.',
    citation: 'Federal Decree-Law No. 28 of 2022, Art. 46',
    lawIds: ['law-28-2022'],
  },
];

/**
 * Reconciliation & Backlog Accounting Page (/services/backlog-accounting)
 * Contains exclusively the 3 sections matching the user's specification.
 */
export default function BacklogAccounting() {
  const [tickedNotes, setTickedNotes] = useState([]);

  const toggleNote = (idx) => {
    setTickedNotes((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const tickedCount = tickedNotes.length;

  return (
    <div className="min-h-screen bg-white text-[#061535]">
      <Helmet>
        <html lang="en" />
        <title>Reconciliation & Backlog Accounting | CKBS — Chapa Kazi Business Services</title>
        <meta
          name="description"
          content="Behind on your bookkeeping? CKBS helps restore incomplete financial records, reconcile outstanding transactions and prepare your accounts for UAE VAT and Corporate Tax compliance."
        />
      </Helmet>

      <Header />

      <main id="main-content" tabIndex={-1}>
        {/* Section 1: Hero + Interactive Cursor-Reactive Dot-Matrix & 43-Month Widget */}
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
                  <span className="text-[#6be2ff]">Reconciliation & backlog accounting</span>
                </nav>

                <h1 className="text-[2.2rem] sm:text-[3rem] lg:text-[3.45rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                  <TextReveal delay={0.05}>
                    <span className="block">Clear your backlog.</span>
                    <span className="block">Get your accounts back on track.</span>
                  </TextReveal>
                </h1>

                <p className="mt-5 max-w-[34rem] text-[15.5px] sm:text-[17px] leading-[1.68] text-white/78">
                  Behind on your bookkeeping? CKBS helps restore incomplete financial records,
                  reconcile outstanding transactions and prepare your accounts for UAE VAT and
                  Corporate Tax compliance.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#detail-cta"
                    className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#105991] py-2 pr-2.5 pl-6 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#18bdeb] hover:text-[#061535]"
                  >
                    <span>Book a free consultation</span>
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
                    <span>WhatsApp an accountant</span>
                  </a>
                </div>
              </div>

              <div>
                <BacklogHeroWidget />
              </div>
            </div>
          </Container>
        </section>

        {/* Section 2: For companies whose books fell behind */}
        <section className="bg-white py-16 sm:py-22 lg:py-28">
          <Container>
            <h2 className="max-w-[18ch] text-[2rem] sm:text-[2.65rem] lg:text-[3.1rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
              For companies whose books fell behind.
            </h2>

            <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-12">
              {/* Left: Serrated Cost Card */}
              <ScrollReveal y={18}>
                <div className="relative overflow-hidden rounded-t-2xl border border-[#061535]/10 bg-white p-6 sm:p-8 shadow-[0_28px_56px_-34px_rgba(6,21,53,0.3)]">
                  <h3 className="text-xl font-bold tracking-tight text-[#061535]">
                    Backlogs cost more the longer they wait
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.68] text-[#061535]/72">
                    A late corporate tax return costs AED 500 for each month or part month in its
                    first year, then AED 1,000 a month. An error in a return already filed costs 1%
                    a month on the tax difference when you disclose it yourself. The FTA can audit a
                    tax period for 5 years after it ends, so old gaps do not close on their own.
                  </p>

                  <div className="mt-6 divide-y divide-dashed divide-[#061535]/12 border-t border-dashed border-[#061535]/12">
                    <div className="flex items-start gap-3.5 py-4">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#18bdeb]/15 text-[#105991]">
                        <UserCheck className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-base font-extrabold text-[#061535]">AED 1,000</div>
                        <div className="text-xs leading-relaxed text-[#061535]/65">
                          Each late VAT return, AED 2,000 for a repeat within 24 months
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 py-4">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#18bdeb]/15 text-[#105991]">
                        <TrendingUp className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-base font-extrabold text-[#061535]">15%</div>
                        <div className="text-xs leading-relaxed text-[#061535]/65">
                          Fixed, plus 1% a month, on an error after the FTA notifies an audit
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 py-4">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#18bdeb]/15 text-[#105991]">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-base font-extrabold text-[#061535]">15 years</div>
                        <div className="text-xs leading-relaxed text-[#061535]/65">
                          How far back the FTA can audit where a business failed to register
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pb-2">
                    <a
                      href="#detail-cta"
                      className={
                        tickedCount > 0
                          ? 'inline-flex items-center gap-2.5 rounded-full bg-[#105991] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#18bdeb] hover:text-[#061535]'
                          : 'inline-flex items-center gap-2.5 rounded-full border border-[#061535]/18 bg-white px-5 py-2.5 text-sm font-semibold text-[#061535] transition-all hover:border-[#105991] hover:text-[#105991]'
                      }
                    >
                      <span>{tickedCount > 0 ? 'Then talk to an accountant' : 'Ask an accountant'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Subtle serrated bottom edge */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5"
                    style={{
                      background:
                        'repeating-linear-gradient(135deg, #F4F8FC 0 8px, transparent 8px 16px)',
                      opacity: 0.9,
                    }}
                  />
                </div>
              </ScrollReveal>

              {/* Right: Interactive 6-Sticky-Note Board */}
              <div
                className="rounded-3xl border border-[#061535]/8 p-6 sm:p-8"
                style={{
                  backgroundColor: '#F4F8FC',
                  backgroundImage:
                    'radial-gradient(circle, rgba(16, 89, 145, 0.14) 1px, transparent 1.3px)',
                  backgroundSize: '14px 14px',
                }}
              >
                <h3 className="text-xl font-bold tracking-tight text-[#061535]">Sound familiar?</h3>
                <p className="mt-1 text-[11px] font-bold tracking-[0.14em] text-[#105991] uppercase">
                  Tick what is true of your company
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {STICKY_NOTES.map((note, idx) => {
                    const isChecked = tickedNotes.includes(idx);
                    return (
                      <button
                        key={note.text}
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        onClick={() => toggleNote(idx)}
                        style={{ '--tilt': note.tilt }}
                        className={cn(
                          'group relative flex min-h-[156px] flex-col justify-between rounded-xl border bg-white p-4 pt-6 text-left shadow-sm transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-md',
                          isChecked
                            ? 'border-[#18bdeb] ring-2 ring-[#18bdeb]/25 bg-[#F4F8FC]'
                            : 'border-[#061535]/10'
                        )}
                      >
                        {/* Cyan Tape Strip */}
                        <span
                          aria-hidden="true"
                          className={cn(
                            'absolute -top-2 left-1/2 h-3.5 w-11 -translate-x-1/2 rounded-xs transition-colors',
                            isChecked ? 'bg-[#105991]/85' : 'bg-[#18bdeb]/45'
                          )}
                        />

                        <p className="text-[12px] leading-[1.58] text-[#061535]/82">
                          {note.text}
                        </p>

                        <div className="mt-3 flex justify-end">
                          <span
                            aria-hidden="true"
                            className={cn(
                              'flex h-5 w-5 items-center justify-center rounded-full border transition-colors',
                              isChecked
                                ? 'border-[#105991] bg-[#105991] text-white'
                                : 'border-[#061535]/20 bg-white text-transparent group-hover:border-[#18bdeb]'
                            )}
                          >
                            <Check className="h-3 w-3" strokeWidth={2.8} />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Live Counter */}
                <div className="mt-6 flex items-center gap-3">
                  <span className="text-base font-extrabold text-[#061535] tabular-nums">
                    {tickedCount}
                    <span className="text-[#061535]/40">/{STICKY_NOTES.length}</span>
                  </span>
                  <span className="text-sm font-semibold text-[#061535]/72">
                    {tickedCount === 0
                      ? 'Nothing ticked yet'
                      : `${tickedCount} true of your company`}
                  </span>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Section 3: The rules in brief (exact 5 laws + 6 cards) */}
        <ServiceRulesSection
          laws={BACKLOG_LAWS}
          cards={BACKLOG_CARDS}
          defaultLawId="cab-40-2017"
        />

        {/* Pre-footer Consultation & Zoho Authorized Partner Band */}
        <ServiceConsultationBand
          heading="Tell us how far behind the books are."
          description="In a free first consultation we review the missing periods, bank statements, and overdue VAT or corporate tax filings, and show you how we bring your ledger cleanly up to date."
        />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
