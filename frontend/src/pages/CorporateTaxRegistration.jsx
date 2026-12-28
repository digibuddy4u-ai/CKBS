import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Check,
  ChevronRight,
  Globe,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import TaxRegistrationHeroWidget from '../components/sections/TaxRegistrationHeroWidget';
import ServiceRulesSection from '../components/sections/ServiceRulesSection';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import Container from '../components/ui/Container';
import TextReveal from '../components/animations/TextReveal';
import ScrollReveal from '../components/animations/ScrollReveal';
import { siteConfig } from '../config/siteConfig';
import { cn } from '../utils/helpers';

const ENGAGEMENT_STEPS = [
  {
    num: '01',
    tag: 'TO START',
    title: 'Free first consultation',
    body: 'We confirm each entity’s registration deadline, whether it is already late and whether the waiver can still apply.',
  },
  {
    num: '02',
    tag: 'AT THE START',
    title: 'Documents in',
    body: 'You send the licences and constitutional documents through a secure link; we check them and list any gaps.',
  },
  {
    num: '03',
    tag: 'ONCE READY',
    title: 'Application filed',
    body: 'We complete and submit the EmaraTax application on your behalf.',
  },
  {
    num: '04',
    tag: 'VARIES',
    title: 'FTA questions answered',
    body: 'Any request for more information answered within the FTA’s window, until the application is approved.',
  },
  {
    num: '05',
    tag: 'ON APPROVAL',
    title: 'TRN and calendar',
    body: 'You receive the TRN, the certificate and a dated calendar of the first return, the payment and any audit requirement.',
  },
];

const TAX_REG_LAWS = [
  {
    id: 'fed-47-2022',
    label: 'Federal Decree-Law No. 47 of 2022',
    cardIds: ['ctr-1', 'ctr-7'],
  },
  {
    id: 'fta-3-2024',
    label: 'FTA Decision No. 3 of 2024',
    cardIds: ['ctr-2', 'ctr-3'],
  },
  {
    id: 'cab-49-2023',
    label: 'Cabinet Decision No. 49 of 2023',
    cardIds: ['ctr-3'],
  },
  {
    id: 'cab-75-2023-10-2024',
    label: 'Cabinet Decision No. 75 of 2023, as amended by Cabinet Decision No. 10 of 2024',
    cardIds: ['ctr-4'],
  },
  {
    id: 'fta-ctp006',
    label: 'FTA Public Clarification CTP006',
    cardIds: ['ctr-5'],
  },
  {
    id: 'fta-15-2026',
    label: 'FTA Decision No. 15 of 2026',
    cardIds: ['ctr-6'],
  },
  {
    id: 'fta-6-2023',
    label: 'FTA Decision No. 6 of 2023',
    cardIds: ['ctr-7'],
  },
  {
    id: 'cab-75-2023',
    label: 'Cabinet Decision No. 75 of 2023',
    cardIds: ['ctr-7'],
  },
];

const TAX_REG_CARDS = [
  {
    id: 'ctr-1',
    no: '#1',
    lawIds: ['fed-47-2022'],
    bodyBefore: 'Every taxable person must register for corporate tax, even if no tax will be payable.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 47 of 2022, Art. 51',
  },
  {
    id: 'ctr-2',
    no: '#2',
    lawIds: ['fta-3-2024'],
    headline: 'Three months',
    bodyBefore: 'A UAE company incorporated on or after 1 March 2024 must register within ',
    highlight: 'three months',
    bodyAfter: ' of incorporation, establishment or recognition.',
    citation: 'FTA Decision No. 3 of 2024',
  },
  {
    id: 'ctr-3',
    no: '#3',
    lawIds: ['cab-49-2023', 'fta-3-2024'],
    headline: 'AED 1 million',
    bodyBefore:
      'A resident individual registers by 31 March of the following year once business turnover passes ',
    highlight: 'AED 1 million',
    bodyAfter: ' in a calendar year.',
    citation: 'Cabinet Decision No. 49 of 2023; FTA Decision No. 3 of 2024',
  },
  {
    id: 'ctr-4',
    no: '#4',
    lawIds: ['cab-75-2023-10-2024'],
    headline: 'AED 10,000',
    bodyBefore: 'Late registration carries a flat penalty of ',
    highlight: 'AED 10,000',
    bodyAfter: '.',
    citation: 'Cabinet Decision No. 75 of 2023, as amended by Cabinet Decision No. 10 of 2024',
  },
  {
    id: 'ctr-5',
    no: '#5',
    lawIds: ['fta-ctp006'],
    headline: 'Seven months',
    bodyBefore:
      'The penalty is waived, or credited to the EmaraTax account if paid, when the first return is filed within ',
    highlight: 'seven months',
    bodyAfter: ' of the end of the first tax period.',
    citation: 'FTA Public Clarification CTP006',
  },
  {
    id: 'ctr-6',
    no: '#6',
    lawIds: ['fta-15-2026'],
    headline: '90 business days',
    bodyBefore: 'Exempt status is applied for within ',
    highlight: '90 business days',
    bodyAfter: ' after the end of the tax period in which the conditions were met.',
    citation: 'FTA Decision No. 15 of 2026',
  },
  {
    id: 'ctr-7',
    no: '#7',
    lawIds: ['fed-47-2022', 'fta-6-2023', 'cab-75-2023'],
    headline: 'Three months',
    bodyBefore: 'Deregistration is applied for within ',
    highlight: 'three months',
    bodyAfter: ' of cessation; applying late costs AED 1,000 a month, up to AED 10,000.',
    citation:
      'Federal Decree-Law No. 47 of 2022, Art. 52; FTA Decision No. 6 of 2023; Cabinet Decision No. 75 of 2023',
  },
];

/**
 * Dedicated Corporate Tax Registration detail page (/services/corporate-tax-registration).
 */
export default function CorporateTaxRegistration() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  return (
    <div className="min-h-screen bg-white text-[#061535]">
      <Helmet>
        <html lang="en" />
        <title>Corporate Tax Registration in UAE | CKBS — Chapa Kazi Business Services</title>
        <meta
          name="description"
          content="Simplify your UAE Corporate Tax registration with CKBS. From reviewing your registration requirements and preparing documents to submitting your application through EmaraTax, we help your business meet applicable deadlines and avoid unnecessary penalties."
        />
      </Helmet>

      <Header />

      <main id="main-content" tabIndex={-1}>
        {/* Section 1: Hero + Animated EmaraTax Registration Tracker */}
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
                  <span className="text-[#6be2ff]">Corporate tax registration</span>
                </nav>

                <h1 className="text-[2.2rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                  <TextReveal delay={0.05}>
                    <span>Start your corporate tax journey with confidence.</span>
                  </TextReveal>
                </h1>

                <p className="mt-5 max-w-[33rem] text-[15.5px] sm:text-[17px] leading-[1.68] text-white/78">
                  Simplify your UAE Corporate Tax registration with CKBS. From reviewing your
                  registration requirements and preparing documents to submitting your application
                  through EmaraTax, we help your business meet applicable deadlines and avoid
                  unnecessary penalties.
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
                <TaxRegistrationHeroWidget />
              </div>
            </div>
          </Container>
        </section>

        {/* Section 2: How the engagement runs. (01 / 05 Interactive Timeline) */}
        <section className="bg-white py-16 sm:py-22 lg:py-26">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[2rem] sm:text-[2.65rem] lg:text-[3rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
                How the engagement runs.
              </h2>

              <div className="flex items-baseline gap-1 tabular-nums">
                <span className="text-[2.2rem] sm:text-[2.6rem] font-extrabold leading-none text-[#105991]">
                  {ENGAGEMENT_STEPS[activeStepIdx].num}
                </span>
                <span className="text-sm font-bold text-[#061535]/35">/ 05</span>
              </div>
            </div>

            <div className="relative mt-10">
              {/* Connecting Track Line on Desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[18px] right-8 left-8 hidden h-[2px] bg-[#061535]/10 lg:block"
              >
                <div
                  className="h-full bg-gradient-to-r from-[#105991] to-[#18BDEB] transition-all duration-350"
                  style={{ width: `${(activeStepIdx / (ENGAGEMENT_STEPS.length - 1)) * 100}%` }}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {ENGAGEMENT_STEPS.map((step, idx) => {
                  const isActive = idx === activeStepIdx;
                  const isCompleted = idx <= activeStepIdx;
                  return (
                    <button
                      key={step.num}
                      type="button"
                      onMouseEnter={() => setActiveStepIdx(idx)}
                      onClick={() => setActiveStepIdx(idx)}
                      className="group relative flex flex-col text-left cursor-pointer"
                    >
                      <span
                        className={cn(
                          'relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border text-xs font-extrabold transition-all duration-300',
                          isActive
                            ? 'border-[#105991] bg-[#105991] text-white shadow-[0_8px_20px_rgba(16,89,145,0.35)] scale-110'
                            : isCompleted
                              ? 'border-[#18BDEB] bg-[#18BDEB] text-[#061535]'
                              : 'border-[#061535]/15 bg-white text-[#105991] group-hover:border-[#18bdeb]'
                        )}
                      >
                        {step.num}
                      </span>

                      <motion.div
                        layout
                        className={cn(
                          'mt-4 flex-1 rounded-2xl border p-4.5 transition-all duration-300',
                          isActive
                            ? 'border-[#18bdeb] bg-[#F4F8FC] shadow-[0_18px_36px_-26px_rgba(16,89,145,0.45)]'
                            : 'border-[#061535]/10 bg-white group-hover:border-[#18bdeb]/50'
                        )}
                      >
                        <span
                          className={cn(
                            'inline-block rounded-md px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.08em]',
                            isActive
                              ? 'bg-[#105991] text-white'
                              : 'bg-[#F4F8FC] text-[#105991]'
                          )}
                        >
                          {step.tag}
                        </span>
                        <h3 className="mt-2.5 text-[14.5px] font-bold leading-snug text-[#061535]">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-[12px] leading-[1.6] text-[#061535]/65">
                          {step.body}
                        </p>
                      </motion.div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>

        {/* Section 3: How and when to register for corporate tax (Cards 01 - 06) */}
        <section className="bg-[#F4F8FC] py-16 sm:py-22 lg:py-26">
          <Container>
            <ScrollReveal y={18}>
              <h2 className="max-w-[540px] text-[2rem] sm:text-[2.65rem] lg:text-[3rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
                How and when to register for corporate tax
              </h2>
              <p className="mt-4 max-w-[520px] text-[14.5px] leading-[1.68] text-[#061535]/68">
                Registration is the first step of a cycle that runs every year: register
                once, file and pay every year, deregister when the entity closes.
              </p>
            </ScrollReveal>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* 01 The deadline depends on the entity */}
              <ScrollReveal y={20} delay={0.04} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8 space-y-2.5">
                      {[
                        {
                          title: 'A UAE company',
                          left: 'Incorporated from 1 March 2024',
                          right: 'Within three months',
                        },
                        {
                          title: 'A foreign company',
                          left: 'Managed and controlled here',
                          right: 'Three months after year end',
                        },
                        {
                          title: 'An individual',
                          left: 'Turnover past AED 1 million',
                          right: 'By the next 31 March',
                        },
                      ].map((row) => (
                        <div key={row.title}>
                          <div className="flex items-center justify-between text-[8.5px] font-bold uppercase tracking-wider text-[#061535]/50">
                            <span>{row.title}</span>
                            <MapPin className="h-3 w-3 text-[#105991]" aria-hidden="true" />
                          </div>
                          <div className="my-1 h-[1.5px] w-full bg-[#061535]/15" />
                          <div className="flex items-center justify-between text-[9.5px]">
                            <span className="text-[#061535]/55">{row.left}</span>
                            <span className="font-bold text-[#105991]">{row.right}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">01</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      The deadline depends on the entity
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      A company incorporated on or after 1 March 2024 registers within three
                      months of incorporation. A foreign company effectively managed and
                      controlled in the UAE registers within three months of the end of
                      its financial year; a permanent establishment within six months of
                      arising, and a nexus within three. Individuals register by 31 March
                      after the calendar year in which business turnover passed AED 1
                      million.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* 02 Companies that existed before March 2024 */}
              <ScrollReveal y={20} delay={0.08} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[168px] flex-col justify-center rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-5 border border-[#061535]/8">
                      <div className="flex items-center justify-between text-[10px] font-bold text-[#061535]">
                        <span>31 May 2024</span>
                        <span>31 December 2024</span>
                      </div>
                      <div className="relative my-3 h-2 w-full rounded-full bg-[#061535]/12">
                        <div className="h-full w-full rounded-full bg-gradient-to-r from-[#6BE2FF] via-[#18BDEB] to-[#105991]" />
                        <span className="absolute right-0 -top-1 h-4 w-4 rounded-full border-2 border-[#105991] bg-white" />
                      </div>
                      <div className="flex items-center justify-between text-[9.5px]">
                        <span className="text-[#061535]/50">Not yet due</span>
                        <span className="text-[#061535]/55">Due by licence month</span>
                        <span className="font-bold text-[#105991]">All passed · already late</span>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">02</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      Companies that existed before March 2024
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      They registered on a timetable set by the month their licence was
                      issued, from 31 May 2024 for January and February licences to 31
                      December 2024 for December licences. Every one of those dates has
                      passed, so an unregistered older company is already late and should
                      register now.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* 03 What the application asks for */}
              <ScrollReveal y={20} delay={0.12} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[168px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="w-full max-w-[235px] overflow-hidden rounded-xl border border-[#061535]/12 bg-white shadow-[0_12px_26px_-16px_rgba(6,21,53,0.35)]">
                        <div className="flex items-center gap-2 bg-[#061535] px-3 py-1.5 text-[9.5px] font-bold text-white">
                          <span className="flex items-center gap-1" aria-hidden="true">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                          </span>
                          <span>EmaraTax</span>
                        </div>
                        <div className="p-3 space-y-1.5 text-[10px] font-semibold text-[#061535]">
                          {[
                            'The entity and its licence',
                            'The owners’ identification',
                            'Signatory and contact details',
                            'A declaration',
                          ].map((line) => (
                            <div key={line} className="flex items-center gap-2">
                              <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] bg-[#105991] text-white">
                                <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                              </span>
                              <span>{line}</span>
                            </div>
                          ))}
                          <div className="pt-1 flex justify-end">
                            <span className="rounded-full border border-[#061535]/20 bg-[#F4F8FC] px-2.5 py-0.5 text-[9px] font-bold text-[#061535]">
                              A corporate tax number
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">03</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      What the application asks for
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      Details of the entity and its licence, the owners&apos;
                      identification, the authorised signatory and contact details, followed
                      by a declaration. If the company is already registered for VAT on
                      EmaraTax, much of this is already there, but the corporate tax
                      registration and its number are separate.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* 04 After registration: the return and its deadline */}
              <ScrollReveal y={20} delay={0.14} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[154px] flex-col justify-center rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#061535]/50">
                        Nine months after the period ends
                      </div>
                      <div className="mt-3 grid grid-cols-9 gap-1.5">
                        {Array.from({ length: 9 }).map((_, i) => (
                          <span
                            key={i}
                            className="aspect-square rounded-[4px] bg-gradient-to-b from-[#18BDEB] to-[#105991]"
                          />
                        ))}
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[9.5px]">
                        <span className="text-[#061535]/55">Month end to month end</span>
                        <span className="font-bold text-[#105991]">Return and payment due</span>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">04</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      After registration: the return and its deadline
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      A registered company files one return per tax period and pays the
                      tax within nine months of the period&apos;s end, counted month end to
                      month end: a year ending 31 May 2024 was due by 28 February 2025, a
                      calendar year 2025 by 30 September 2026. In all, a company has up to
                      21 months from the start of its financial year. A Tax Group files
                      one return for all its members, through the parent.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* 05 Self-assessment, and why the records matter */}
              <ScrollReveal y={20} delay={0.18} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[154px] flex-col justify-between rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#061535]/50">
                        After the period ends
                      </div>

                      <div className="mt-2 flex items-end justify-around gap-4">
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] font-extrabold text-[#061535]">5 years</span>
                          <div className="mt-1 h-12 w-12 rounded-md bg-gradient-to-t from-[#105991] to-[#18BDEB]" />
                          <span className="mt-1 text-[9px] text-[#061535]/60">The FTA can audit</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] font-extrabold text-[#061535]">7 years</span>
                          <div className="mt-1 h-16 w-12 rounded-md bg-gradient-to-t from-[#105991] to-[#6BE2FF]" />
                          <span className="mt-1 text-[9px] text-[#061535]/60">Records kept</span>
                        </div>
                      </div>

                      <div className="mt-2 text-[9px] text-[#061535]/50">
                        The return computes the tax; the FTA does not.
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">05</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      Self-assessment, and why the records matter
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      The FTA does not compute your tax; your return does, and the FTA can
                      audit it for five years after the period ends. Registration commits
                      the company to keeping the records behind each return for seven
                      years.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* 06 Deregistration closes the cycle */}
              <ScrollReveal y={20} delay={0.22} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[154px] flex-col justify-between rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="flex items-center justify-between gap-2 pt-4">
                        <div className="flex flex-col items-center text-center">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#105991] shadow-2xs border border-[#061535]/10">
                            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="mt-1.5 text-[9.5px] font-medium text-[#061535]/65">
                            Company closes
                          </span>
                        </div>

                        <div className="relative flex-1 flex items-center justify-center">
                          <div className="w-full border-t border-dashed border-[#105991]/35" />
                          <span className="absolute rounded-full bg-[#061535] px-2.5 py-1 text-[9.5px] font-bold text-white shadow-sm">
                            Three months
                          </span>
                        </div>

                        <div className="flex flex-col items-center text-center">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#105991] shadow-2xs border border-[#061535]/10">
                            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="mt-1.5 text-[9.5px] font-medium text-[#061535]/65">
                            Deregistered
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-[9.5px] text-[#061535]/55">
                        Every return filed and all tax and penalties paid first.
                      </p>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">06</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      Deregistration closes the cycle
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      A company that ceases to exist, is dissolved or is liquidated applies
                      to deregister within three months, once every return up to cessation
                      is filed and all tax and penalties are paid. Applying late costs AED
                      1,000 a month, up to AED 10,000, and the FTA can also deregister a
                      company on its own initiative.
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* Section 4: The rules in brief */}
        <ServiceRulesSection
          laws={TAX_REG_LAWS}
          cards={TAX_REG_CARDS}
          defaultLawId="cab-75-2023-10-2024"
        />

        {/* Section 5: Pre-footer Zoho Authorized Partner Consultation Band */}
        <ServiceConsultationBand
          heading="Tell us which entities need a TRN."
          description="In a free first consultation we check each entity’s incorporation date, licence month, and first tax period, and confirm whether the 7-month penalty waiver applies."
        />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
