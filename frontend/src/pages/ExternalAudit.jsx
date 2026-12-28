import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  ChevronRight,
  Clock,
  Landmark,
  MessageCircle,
  TrendingUp,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import ExternalAuditHeroWidget from '../components/sections/ExternalAuditHeroWidget';
import ServiceRulesSection from '../components/sections/ServiceRulesSection';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import Container from '../components/ui/Container';
import TextReveal from '../components/animations/TextReveal';
import ScrollReveal from '../components/animations/ScrollReveal';
import { siteConfig } from '../config/siteConfig';
import { cn } from '../utils/helpers';

const STICKY_NOTES = [
  'A mainland LLC or joint stock company: the annual audit is a legal requirement, whatever the company’s size.',
  'A free zone company whose zone asks for audited accounts at renewal or within months of the year end.',
  'Revenue above AED 50 million, a Qualifying Free Zone Person or a Tax Group: corporate tax requires audited statements.',
  'A bank facility, an investor or a parent company that asks for audited financial statements.',
  'A group with several entities, each of which needs its own audited statements.',
  'A board that wants an independent view before it signs off the accounts.',
];

const EXTERNAL_AUDIT_LAWS = [
  {
    id: 'fed-32-2021',
    label: 'Federal Decree-Law No. 32 of 2021',
    cardIds: ['ea-1', 'ea-2', 'ea-3'],
  },
  {
    id: 'min-84-2025',
    label: 'Ministerial Decision No. 84 of 2025',
    cardIds: ['ea-4'],
  },
  {
    id: 'min-3-195-2024',
    label: 'Ministerial Decision No. (3-195) of 2024',
    cardIds: ['ea-5'],
  },
  {
    id: 'fed-41-2023',
    label: 'Federal Decree-Law No. 41 of 2023',
    cardIds: ['ea-6', 'ea-7'],
  },
];

const EXTERNAL_AUDIT_CARDS = [
  {
    id: 'ea-1',
    no: '#1',
    lawIds: ['fed-32-2021'],
    bodyBefore:
      'Every joint stock company and every LLC must have one or more auditors audit its accounts every year.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 32 of 2021, Art. 27(1)',
  },
  {
    id: 'ea-2',
    no: '#2',
    lawIds: ['fed-32-2021'],
    bodyBefore:
      'The report states whether the accounts comply with the law and give a fair view, and the auditor names and signs it.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 32 of 2021, Art. 247',
  },
  {
    id: 'ea-3',
    no: '#3',
    lawIds: ['fed-32-2021'],
    bodyBefore:
      'The auditor may review all registers and documents and ask for explanations.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 32 of 2021, Art. 248(3)',
  },
  {
    id: 'ea-4',
    no: '#4',
    lawIds: ['min-84-2025'],
    headline: 'AED 50 million',
    bodyBefore: 'Audited financial statements are required for corporate tax above ',
    highlight: 'AED 50 million',
    bodyAfter: ' of revenue, for every Qualifying Free Zone Person and for every Tax Group.',
    citation: 'Ministerial Decision No. 84 of 2025, Art. 2',
  },
  {
    id: 'ea-5',
    no: '#5',
    lawIds: ['min-3-195-2024'],
    bodyBefore:
      'Licensed auditors apply International Standards on Auditing and the IESBA Code of Ethics.',
    highlight: null,
    bodyAfter: '',
    citation: 'Ministerial Decision No. (3-195) of 2024, Art. 2',
  },
  {
    id: 'ea-6',
    no: '#6',
    lawIds: ['fed-41-2023'],
    headline: 'Two years',
    bodyBefore:
      'An auditor may not provide services that impair its independence, or serve an entity it helped found or manage in the previous ',
    highlight: 'two years',
    bodyAfter: '.',
    citation: 'Federal Decree-Law No. 41 of 2023, Art. 17',
  },
  {
    id: 'ea-7',
    no: '#7',
    lawIds: ['fed-41-2023'],
    headline: '10 years',
    bodyBefore: 'Working papers are kept for at least ',
    highlight: '10 years',
    bodyAfter: ' from the date of the report.',
    citation: 'Federal Decree-Law No. 41 of 2023, Art. 19(1)',
  },
];

/**
 * Dedicated External Audit detail page (/services/external-audit).
 */
export default function ExternalAudit() {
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
        <title>External Audit in Dubai &amp; UAE | CKBS — Chapa Kazi Business Services</title>
        <meta
          name="description"
          content="Strengthen your business credibility with CKBS's external audit support. We help businesses prepare accurate financial statements, coordinate with independent auditors and meet applicable UAE regulatory requirements."
        />
      </Helmet>

      <Header />

      <main id="main-content" tabIndex={-1}>
        {/* Section 1: Hero + Animated Statement of Financial Position & Magnifier */}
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
                  <Link to="/services/audit" className="transition-colors hover:text-[#6be2ff]">
                    Audit
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                  <span className="text-[#6be2ff]">External audit</span>
                </nav>

                <h1 className="text-[2.2rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                  <TextReveal delay={0.05}>
                    <span>Building trust through reliable financial reporting.</span>
                  </TextReveal>
                </h1>

                <p className="mt-5 max-w-[33rem] text-[15.5px] sm:text-[17px] leading-[1.68] text-white/78">
                  Strengthen your business credibility with CKBS&apos;s external audit support. We
                  help businesses prepare accurate financial statements, coordinate with independent
                  auditors and meet applicable UAE regulatory requirements.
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
                <ExternalAuditHeroWidget />
              </div>
            </div>
          </Container>
        </section>

        {/* Section 2: When others rely on your accounts. */}
        <section className="bg-white py-16 sm:py-22 lg:py-26">
          <Container>
            <ScrollReveal y={18}>
              <h2 className="max-w-[540px] text-[2rem] sm:text-[2.65rem] lg:text-[3rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
                When others rely on your accounts.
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
                          {/* Top Tape Accent */}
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

              {/* Right Card: What a late or missing audit costs */}
              <ScrollReveal y={20} delay={0.1}>
                <div className="relative rounded-3xl border border-[#061535]/10 bg-white p-7 sm:p-8 shadow-[0_24px_48px_-32px_rgba(16,89,145,0.28)]">
                  <h3 className="text-[1.25rem] font-extrabold tracking-[-0.02em] text-[#061535]">
                    What a late or missing audit costs
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.68] text-[#061535]/70">
                    A late audit holds up the whole company calendar, because the general
                    assembly approves the accounts only after it has considered the
                    auditor&apos;s report. For a Qualifying Free Zone Person, audited
                    statements are a condition of the regime, and each free zone adds
                    consequences of its own.
                  </p>

                  <div className="mt-6 divide-y divide-[#061535]/10 border-t border-b border-[#061535]/10">
                    <div className="flex items-start gap-3.5 py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#18bdeb]/14 text-[#105991]">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-base font-extrabold text-[#061535]">4 months</div>
                        <div className="mt-0.5 text-xs text-[#061535]/65">
                          From the year end for an LLC&apos;s general assembly to approve the accounts
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#18bdeb]/14 text-[#105991]">
                        <TrendingUp className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-base font-extrabold text-[#061535]">5 tax periods</div>
                        <div className="mt-0.5 text-xs text-[#061535]/65">
                          Without the 0% rate: the period missing audited statements and the next four
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#18bdeb]/14 text-[#105991]">
                        <Landmark className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-base font-extrabold text-[#061535]">AED 2,500</div>
                        <div className="mt-0.5 text-xs text-[#061535]/65">
                          RAKEZ&apos;s fine where audited accounts are not submitted when asked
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

        {/* Section 3: The rules in brief */}
        <ServiceRulesSection
          laws={EXTERNAL_AUDIT_LAWS}
          cards={EXTERNAL_AUDIT_CARDS}
          defaultLawId="min-84-2025"
        />

        {/* Section 4: Pre-footer Zoho Authorized Partner Consultation Band */}
        <ServiceConsultationBand
          heading="Tell us about the audit you need."
          description="In a free first consultation we review your entity type, free zone or mainland requirements, revenue threshold, and year-end timeline, and confirm the audit scope."
        />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
