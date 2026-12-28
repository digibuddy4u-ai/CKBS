import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  Building2,
  Check,
  ChevronRight,
  FileWarning,
  Globe,
  MapPin,
  MessageCircle,
  TrendingUp,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import TaxFilingHeroWidget from '../components/sections/TaxFilingHeroWidget';
import ServiceRulesSection from '../components/sections/ServiceRulesSection';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import Container from '../components/ui/Container';
import TextReveal from '../components/animations/TextReveal';
import ScrollReveal from '../components/animations/ScrollReveal';
import { siteConfig } from '../config/siteConfig';
import { cn } from '../utils/helpers';

const STICKY_NOTES = [
  'The year’s trial balance is not final, and the computation cannot start until it is.',
  'Nobody has decided whether to elect Small Business Relief, or checked that the company still qualifies.',
  'A free zone entity is about to file at 0% without a fresh test of its income for the year.',
  'The group paid tax abroad on income that is also taxed in the UAE.',
  'The parent of a Tax Group files one return for every member and must reconcile it to the audited statements.',
  'The FY2025 return missed 30 September 2026, and the penalties are running.',
];

const TAX_FILING_LAWS = [
  {
    id: 'fed-47-2022',
    label: 'Federal Decree-Law No. 47 of 2022',
    cardIds: ['ctf-1', 'ctf-2', 'ctf-3', 'ctf-8'],
  },
  {
    id: 'min-131-2026',
    label: 'Ministerial Decision No. 131 of 2026',
    cardIds: ['ctf-3'],
  },
  {
    id: 'cab-75-2023',
    label: 'Cabinet Decision No. 75 of 2023',
    cardIds: ['ctf-4', 'ctf-5'],
  },
  {
    id: 'cab-74-2023-17-2026',
    label: 'Cabinet Decision No. 74 of 2023, as amended by Cabinet Decision No. 17 of 2026',
    cardIds: ['ctf-6'],
  },
  {
    id: 'fta-guide-returns',
    label: 'FTA Corporate Tax Guide on Tax Returns',
    cardIds: ['ctf-7'],
  },
];

const TAX_FILING_CARDS = [
  {
    id: 'ctf-1',
    no: '#1',
    lawIds: ['fed-47-2022'],
    headline: 'Nine months',
    bodyBefore: 'The return must be filed and any tax paid within ',
    highlight: 'nine months',
    bodyAfter: ' of the end of the tax period.',
    citation: 'Federal Decree-Law No. 47 of 2022, Arts. 48 and 53(1)',
  },
  {
    id: 'ctf-2',
    no: '#2',
    lawIds: ['fed-47-2022'],
    bodyBefore: 'The parent company files one return for a Tax Group.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 47 of 2022, Art. 53(7)',
  },
  {
    id: 'ctf-3',
    no: '#3',
    lawIds: ['fed-47-2022', 'min-131-2026'],
    bodyBefore:
      'A business electing Small Business Relief, available for tax periods ending on or before 31 December 2029, still files a return by the same deadline.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 47 of 2022, Art. 21; Ministerial Decision No. 131 of 2026',
  },
  {
    id: 'ctf-4',
    no: '#4',
    lawIds: ['cab-75-2023'],
    headline: 'AED 500',
    bodyBefore: 'A late return costs ',
    highlight: 'AED 500',
    bodyAfter:
      ' a month or part month for the first 12 months, then AED 1,000 a month; unpaid tax attracts 14% a year, applied monthly.',
    citation: 'Cabinet Decision No. 75 of 2023',
  },
  {
    id: 'ctf-5',
    no: '#5',
    lawIds: ['cab-75-2023'],
    headline: 'AED 500',
    bodyBefore: 'An incorrect return costs ',
    highlight: 'AED 500',
    bodyAfter:
      ' unless corrected before the deadline; an error not disclosed before the FTA notifies a tax audit costs 15% of the tax difference plus 1% a month.',
    citation: 'Cabinet Decision No. 75 of 2023',
  },
  {
    id: 'ctf-6',
    no: '#6',
    lawIds: ['cab-74-2023-17-2026'],
    headline: 'AED 10,000',
    bodyBefore: 'Errors above ',
    highlight: 'AED 10,000',
    bodyAfter:
      ' are corrected by voluntary disclosure; errors of AED 10,000 or less can be corrected in the next return.',
    citation: 'Cabinet Decision No. 74 of 2023, as amended by Cabinet Decision No. 17 of 2026',
  },
  {
    id: 'ctf-7',
    no: '#7',
    lawIds: ['fta-guide-returns'],
    headline: 'AED 40 million',
    bodyBefore: 'The disclosure form is required where related-party transactions exceed ',
    highlight: 'AED 40 million',
    bodyAfter:
      ', and the connected-person schedule where payments to one connected person exceed AED 500,000.',
    citation: 'FTA Corporate Tax Guide on Tax Returns (November 2024)',
  },
  {
    id: 'ctf-8',
    no: '#8',
    lawIds: ['fed-47-2022'],
    headline: 'Seven years',
    bodyBefore: 'Records supporting the return must be kept for ',
    highlight: 'seven years',
    bodyAfter: ' after the end of the tax period.',
    citation: 'Federal Decree-Law No. 47 of 2022, Art. 56',
  },
];

/**
 * Dedicated Corporate Tax Filing detail page (/services/corporate-tax-filing).
 */
export default function CorporateTaxFiling() {
  const [tickedNotes, setTickedNotes] = useState([]);

  const toggleNote = (idx) => {
    setTickedNotes((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="min-h-screen bg-white text-[#061535]">
      <Helmet>
        <html lang="en" />
        <title>Corporate Tax Filing in UAE | CKBS — Chapa Kazi Business Services</title>
        <meta
          name="description"
          content="Simplify your UAE Corporate Tax filing with CKBS. We review your financial records, calculate taxable income, assess applicable deductions and reliefs, and submit your tax return through EmaraTax within the required deadline."
        />
      </Helmet>

      <Header />

      <main id="main-content" tabIndex={-1}>
        {/* Section 1: Hero + Interactive Corporate Tax Computation Calculator */}
        <section className="ckbs-sd-hero pt-28 pb-16 sm:pt-34 sm:pb-22 lg:pt-36 lg:pb-24">
          <DotMatrixCanvas />

          <Container className="relative z-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-12">
              <div>
                <nav
                  aria-label="Breadcrumb"
                  className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/60"
                >
                  <Link to="/" className="transition-colors hover:text-[#6be2ff]">
                    Home
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                  <Link to="/services/statutory" className="transition-colors hover:text-[#6be2ff]">
                    Statutory
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                  <span className="text-[#6be2ff]">Corporate tax filing</span>
                </nav>

                <h1 className="text-[2.2rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                  <TextReveal delay={0.05}>
                    <span>Expert tax filing for UAE businesses.</span>
                  </TextReveal>
                </h1>

                <p className="mt-5 max-w-[33rem] text-[15.5px] sm:text-[17px] leading-[1.68] text-white/78">
                  Simplify your UAE Corporate Tax filing with CKBS. We review your financial
                  records, calculate taxable income, assess applicable deductions and reliefs, and
                  submit your tax return through EmaraTax within the required deadline.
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
                <TaxFilingHeroWidget />
              </div>
            </div>
          </Container>
        </section>

        {/* Section 2: Filing for finance teams with a deadline in sight. */}
        <section className="bg-white py-16 sm:py-22 lg:py-26">
          <Container>
            <ScrollReveal y={18}>
              <h2 className="max-w-[540px] text-[2rem] sm:text-[2.65rem] lg:text-[3rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
                Filing for finance teams with a deadline in sight.
              </h2>
            </ScrollReveal>

            <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
              {/* Left Card: Interactive Sticky-Notes Checklist */}
              <ScrollReveal y={20} delay={0.05}>
                <div className="rounded-3xl border border-[#061535]/10 bg-[#F4F8FC] p-6 sm:p-8 shadow-[0_24px_48px_-32px_rgba(16,89,145,0.28)]">
                  <h3 className="text-lg font-extrabold text-[#061535]">Sound familiar?</h3>
                  <p className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#105991]">
                    Tick what is true of your company
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {STICKY_NOTES.map((text, idx) => {
                      const ticked = tickedNotes.includes(idx);
                      return (
                        <button
                          key={text}
                          type="button"
                          onClick={() => toggleNote(idx)}
                          aria-pressed={ticked}
                          className={cn(
                            'group relative flex min-h-[148px] flex-col justify-between rounded-xl border p-4 pt-6 text-left transition-all duration-300 cursor-pointer',
                            ticked
                              ? 'border-[#105991] bg-white shadow-[0_18px_36px_-22px_rgba(16,89,145,0.45)] -translate-y-1'
                              : 'border-[#061535]/10 bg-white/95 shadow-2xs hover:border-[#18bdeb]/70 hover:-translate-y-0.5'
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              'absolute -top-2 left-1/2 h-3.5 w-11 -translate-x-1/2 rounded-[2px] transition-colors',
                              ticked ? 'bg-[#105991]' : 'bg-[#6BE2FF]/75'
                            )}
                          />

                          <span className="text-[12px] leading-[1.55] font-medium text-[#061535]/80">
                            {text}
                          </span>

                          <span
                            className={cn(
                              'mt-3 inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold transition-colors',
                              ticked
                                ? 'bg-[#105991] text-white'
                                : 'bg-[#F4F8FC] text-[#061535]/45 group-hover:text-[#105991]'
                            )}
                          >
                            {ticked ? '✓ True of us' : 'Tap to tick'}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <span className="text-base font-extrabold text-[#061535] tabular-nums">
                      {tickedNotes.length}
                      <span className="text-[#061535]/40">/{STICKY_NOTES.length}</span>
                    </span>
                    <span className="text-sm font-semibold text-[#061535]/72">
                      {tickedNotes.length === 0
                        ? 'Nothing ticked yet'
                        : `${tickedNotes.length} true of your company`}
                    </span>
                  </div>
                </div>
              </ScrollReveal>

              {/* Right Card: What a late or weak return costs */}
              <ScrollReveal y={20} delay={0.1}>
                <div className="relative rounded-3xl border border-[#061535]/10 bg-white p-7 sm:p-8 shadow-[0_24px_48px_-32px_rgba(16,89,145,0.28)]">
                  <h3 className="text-[1.25rem] font-extrabold tracking-[-0.02em] text-[#061535]">
                    What a late or weak return costs
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.68] text-[#061535]/70">
                    The computation starts from the financial statements, so a return
                    cannot be finished while reconciliations are open or year-end journals
                    are unposted. A wrong return costs AED 500 unless corrected before the
                    deadline.
                  </p>

                  <div className="mt-6 divide-y divide-[#061535]/10 border-t border-b border-[#061535]/10">
                    <div className="flex items-start gap-3.5 py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#18bdeb]/14 text-[#105991]">
                        <FileWarning className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-base font-extrabold text-[#061535]">AED 500</div>
                        <div className="mt-0.5 text-xs text-[#061535]/65">
                          A month late, for the first 12 months; then AED 1,000 a month
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#18bdeb]/14 text-[#105991]">
                        <TrendingUp className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-base font-extrabold text-[#061535]">14% a year</div>
                        <div className="mt-0.5 text-xs text-[#061535]/65">
                          On unpaid tax, applied monthly
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#18bdeb]/14 text-[#105991]">
                        <TrendingUp className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-base font-extrabold text-[#061535]">15%</div>
                        <div className="mt-0.5 text-xs text-[#061535]/65">
                          Of the difference plus 1% a month, for an error the FTA finds first
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <a
                      href="#detail-cta"
                      className="inline-flex items-center gap-3 rounded-full border border-[#061535]/15 bg-white px-5 py-2.5 text-xs font-bold text-[#061535] transition-all duration-300 hover:border-[#105991] hover:bg-[#105991] hover:text-white"
                    >
                      <span>Ask an accountant</span>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#061535] text-white">
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* Section 3: What decides the number at the bottom (01 - 07) */}
        <section className="bg-[#F4F8FC] py-16 sm:py-22 lg:py-26">
          <Container>
            <ScrollReveal y={18}>
              <h2 className="max-w-[540px] text-[2rem] sm:text-[2.65rem] lg:text-[3rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
                What decides the number at the bottom
              </h2>
              <p className="mt-4 max-w-[500px] text-[14.5px] leading-[1.68] text-[#061535]/68">
                A handful of points change more returns than any others, and none of them
                applies itself: someone has to find it, test it and claim it.
              </p>
            </ScrollReveal>

            {/* Row 1: 4 Cards (01 - 04) */}
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {/* 01 Small Business Relief */}
              <ScrollReveal y={20} delay={0.04} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-5 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[132px] flex-col justify-center rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="text-center text-[10px] font-extrabold text-[#061535]">
                        AED 3 million
                      </div>
                      <div className="relative my-2.5 h-1.5 w-full rounded-full bg-[#061535]/15">
                        <div className="h-full w-1/2 rounded-full bg-[#105991]" />
                        <span className="absolute right-0 -top-1 h-3.5 w-3.5 rounded-full border-2 border-[#105991] bg-white" />
                      </div>
                      <div className="flex items-start justify-between gap-2 text-[9px]">
                        <span className="text-[#061535]/60">May elect, until 2029</span>
                        <span className="font-bold text-[#105991] text-right">
                          Above it once: never again
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">01</div>
                    <h3 className="mt-1 text-[16px] font-extrabold text-[#061535]">
                      Small Business Relief is elected, not automatic
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-[1.65] text-[#061535]/68">
                      It is elected period by period in the return, for tax periods ending
                      on or before 31 December 2029, where revenue is AED 3 million or
                      less in that period and every earlier one. Losses and net interest
                      from a relief year cannot be carried forward, so in a loss year
                      electing can cost more than it saves.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* 02 Free zone status */}
              <ScrollReveal y={20} delay={0.08} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-5 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[132px] flex-col justify-center rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#061535]/50">
                        Non-qualifying revenue over the limit
                      </div>
                      <div className="mt-2.5 grid grid-cols-5 gap-1.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span
                            key={i}
                            className="h-7 rounded-[4px] bg-gradient-to-b from-[#18BDEB] to-[#105991]"
                          />
                        ))}
                      </div>
                      <div className="mt-2.5 flex items-center justify-between text-[8.5px]">
                        <span className="text-[#061535]/55">From the period of breach</span>
                        <span className="font-bold text-[#105991]">Five periods lost</span>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">02</div>
                    <h3 className="mt-1 text-[16px] font-extrabold text-[#061535]">
                      Free zone status is tested every period
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-[1.65] text-[#061535]/68">
                      A Qualifying Free Zone Person keeps 0% only while non-qualifying
                      revenue stays within 5% of revenue or AED 5 million, whichever is
                      lower, among other conditions. One large non-qualifying contract can
                      breach the limit, and the regime is then lost for that period and
                      the next four.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* 03 Foreign tax already paid */}
              <ScrollReveal y={20} delay={0.12} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-5 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[132px] flex-col justify-center rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <span className="inline-flex w-fit items-center gap-1 rounded-md border border-[#105991]/40 bg-white px-2.5 py-1 text-[8.5px] font-extrabold uppercase tracking-wider text-[#105991] -rotate-2">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                        Claimed in the return
                      </span>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-[9px] font-semibold text-[#061535]">
                        <div className="rounded-lg bg-white p-2 border border-[#061535]/8">
                          ✓ Foreign tax credited
                        </div>
                        <div className="rounded-lg bg-white p-2 border border-[#061535]/8">
                          ✓ UAE liability reduced
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">03</div>
                    <h3 className="mt-1 text-[16px] font-extrabold text-[#061535]">
                      Foreign tax already paid
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-[1.65] text-[#061535]/68">
                      Where income taxed abroad is also taxed in the UAE, a foreign tax
                      credit can reduce the UAE liability, subject to conditions. It has to
                      be found in the accounts and claimed in the return; nobody applies
                      it for you.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* 04 Nine months from the year end */}
              <ScrollReveal y={20} delay={0.16} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-5 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[132px] flex-col justify-center rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8 space-y-2">
                      {[
                        { label: 'March year end', date: 'Due 31 December 2026' },
                        { label: 'June year end', date: 'Due 31 March 2027' },
                        { label: 'December year end', date: 'Due 30 September 2027' },
                      ].map((r) => (
                        <div key={r.label}>
                          <div className="flex items-center justify-between text-[8px] font-bold uppercase text-[#061535]/50">
                            <span>{r.label}</span>
                            <MapPin className="h-2.5 w-2.5 text-[#105991]" aria-hidden="true" />
                          </div>
                          <div className="my-0.5 h-[1.5px] w-full bg-[#061535]/15" />
                          <div className="text-right text-[8.5px] font-bold text-[#105991]">
                            {r.date}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">04</div>
                    <h3 className="mt-1 text-[16px] font-extrabold text-[#061535]">
                      Nine months from the year end
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-[1.65] text-[#061535]/68">
                      The date runs from the end of the tax period, not from registration:
                      31 March 2026 to 31 December 2026, 30 June 2026 to 31 March 2027, 31
                      December 2026 to 30 September 2027. A short first period, a changed
                      year end or a new Tax Group are reasons to confirm the date entity
                      by entity.
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            </div>

            {/* Row 2: 3 Cards (05 - 07) */}
            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {/* 05 Direct FTA filing */}
              <ScrollReveal y={20} delay={0.18} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[144px] flex-col justify-between rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="flex items-center justify-between gap-2 pt-3">
                        <div className="flex flex-col items-center text-center">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#105991] shadow-2xs border border-[#061535]/10">
                            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="mt-1.5 text-[9.5px] font-medium text-[#061535]/65">
                            Your return
                          </span>
                        </div>

                        <div className="relative flex-1 flex items-center justify-center">
                          <div className="w-full border-t border-dashed border-[#105991]/35" />
                          <span className="absolute rounded-full bg-[#061535] px-2.5 py-1 text-[9.5px] font-bold text-white shadow-sm">
                            EmaraTax Filing
                          </span>
                        </div>

                        <div className="flex flex-col items-center text-center">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#105991] shadow-2xs border border-[#061535]/10">
                            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="mt-1.5 text-[9.5px] font-medium text-[#061535]/65">
                            The FTA
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-[9.5px] text-[#061535]/55">
                        Prepared, reconciled and submitted cleanly on EmaraTax.
                      </p>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">05</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      A team that files, not only advises
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      We prepare the full computation, complete every schedule, submit
                      through EmaraTax, and manage FTA clarifications directly so your
                      finance team is not passing messages back and forth.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* 06 The audited statements and the return */}
              <ScrollReveal y={20} delay={0.22} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[144px] flex-col justify-between rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="flex items-center justify-between gap-3">
                        <div className="space-y-1.5 flex-1">
                          {[
                            'Revenue above AED 50 million',
                            'A Qualifying Free Zone Person',
                            'A Tax Group',
                          ].map((label) => (
                            <div
                              key={label}
                              className="rounded-lg border border-[#061535]/8 bg-white px-2.5 py-1 text-[9.5px] font-semibold text-[#061535]"
                            >
                              {label}
                            </div>
                          ))}
                        </div>
                        <span className="shrink-0 rounded-full bg-[#061535] px-3 py-1.5 text-[10px] font-bold text-white">
                          An audit
                        </span>
                      </div>
                      <p className="mt-2 text-[9.5px] text-[#061535]/55">
                        The return has to agree with the audited statements.
                      </p>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">06</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      The audited statements and the return
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      Where audited financial statements are required, for revenue above AED
                      50 million, every Qualifying Free Zone Person and every Tax Group,
                      the return has to agree with them. The audit timetable must leave
                      room for the computation, or an audit adjustment lands after the
                      return is built.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* 07 Changing accountants mid-year */}
              <ScrollReveal y={20} delay={0.26} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[144px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="w-full max-w-[235px] overflow-hidden rounded-xl border border-[#061535]/12 bg-white shadow-[0_12px_26px_-16px_rgba(6,21,53,0.35)]">
                        <div className="flex items-center gap-2 bg-[#061535] px-3 py-1.5 text-[9.5px] font-bold text-white">
                          <span className="flex items-center gap-1" aria-hidden="true">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                          </span>
                          <span>Handover</span>
                        </div>
                        <div className="p-3 space-y-1.5 text-[10px] font-semibold text-[#061535]">
                          {['Trade licence', 'EmaraTax access', 'The last return filed'].map(
                            (line) => (
                              <div key={line} className="flex items-center gap-2">
                                <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] bg-[#105991] text-white">
                                  <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                                </span>
                                <span>{line}</span>
                              </div>
                            )
                          )}
                          <div className="pt-1 flex justify-end">
                            <span className="rounded-full border border-[#061535]/20 bg-[#F4F8FC] px-2.5 py-0.5 text-[9px] font-bold text-[#061535]">
                              Picked up where it stands
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">07</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      Changing accountants mid-year
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      Send us the trade licence, EmaraTax access and the last return
                      filed. We arrange the handover with the outgoing firm and pick the
                      year up where it stands, so a change of adviser does not have to
                      wait for the next year end.
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* Section 4: The rules in brief */}
        <ServiceRulesSection
          laws={TAX_FILING_LAWS}
          cards={TAX_FILING_CARDS}
          defaultLawId="cab-75-2023"
        />

        {/* Section 5: Pre-footer Zoho Authorized Partner Consultation Band */}
        <ServiceConsultationBand
          heading="Tell us when your corporate tax return is due."
          description="In a free first consultation we review your trial balance readiness, Small Business Relief or Free Zone eligibility, and filing deadline, and map the work to submission."
        />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
