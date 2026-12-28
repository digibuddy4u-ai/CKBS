import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  FileCheck2,
  Layers,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import InsightsHeroWidget from '../components/sections/InsightsHeroWidget';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import Container from '../components/ui/Container';
import TextReveal from '../components/animations/TextReveal';
import ScrollReveal from '../components/animations/ScrollReveal';
import { siteConfig } from '../config/siteConfig';
import { cn } from '../utils/helpers';

const HERO_TOPICS = ['VAT', 'Corporate Tax', 'E-Invoicing', 'SME Compliance'];
const EASE = [0.22, 1, 0.36, 1];

const TIMELINE_FILTERS = ['All', 'VAT', 'Corporate Tax', 'E-Invoicing', 'SME Compliance', 'Excise'];

const TIMELINE_EVENTS = [
  {
    step: '01',
    year: '2017',
    title: 'The Foundation of UAE Taxation',
    paragraphs: [
      'The UAE introduced Excise Tax on selected products, including tobacco, energy drinks and carbonated beverages, marking a significant step in the development of its federal tax system.',
    ],
    tags: ['Excise Tax'],
    categories: ['Excise', 'SME Compliance'],
    source: 'tax.gov.ae',
  },
  {
    step: '02',
    year: '2018',
    title: 'Introduction of 5% VAT',
    paragraphs: [
      'On 1 January 2018, the UAE introduced Value Added Tax at a standard rate of 5%. Eligible UAE businesses were required to register when their taxable supplies and imports exceeded AED 375,000.',
    ],
    tags: ['VAT Registration', 'VAT Returns'],
    categories: ['VAT', 'SME Compliance'],
    source: 'tax.gov.ae+1',
  },
  {
    step: '03',
    year: '2019',
    title: 'Expansion of Excise Tax',
    paragraphs: [
      'The UAE expanded its Excise Tax framework to include sweetened beverages, electronic smoking devices and related liquids from December 2019.',
    ],
    tags: ['Excise Tax'],
    categories: ['Excise'],
    source: 'tax.gov.ae',
  },
  {
    step: '04',
    year: '2020',
    title: 'Tax Relief During COVID-19',
    paragraphs: [
      'To support businesses during the pandemic, the Federal Tax Authority provided temporary compliance relief, including extending the VAT filing and payment deadline for tax periods ending on 31 March 2020.',
    ],
    tags: ['Business Support'],
    categories: ['VAT', 'SME Compliance'],
    source: 'Emirates News Agency',
  },
  {
    step: '05',
    year: '2021',
    title: 'Tax Penalty Reforms',
    paragraphs: [
      'The UAE revised administrative tax penalties, reducing certain penalties and introducing conditional relief for eligible taxpayers. These changes encouraged businesses to improve voluntary compliance.',
    ],
    tags: ['Penalty Relief'],
    categories: ['VAT', 'SME Compliance'],
    source: 'tax.gov.ae+1',
  },
  {
    step: '06',
    year: '2022',
    title: 'Corporate Tax Announcement & EmaraTax Launch',
    paragraphs: [
      'The UAE issued its federal Corporate Tax Law and introduced EmaraTax, an integrated digital platform designed to simplify tax registration, payments, returns and refunds.',
    ],
    tags: ['Corporate Tax', 'Digital Transformation'],
    categories: ['Corporate Tax', 'E-Invoicing'],
    source: 'United Arab Emirates+1',
  },
  {
    step: '07',
    year: '2023',
    title: 'Implementation of Corporate Tax',
    paragraphs: [
      'Corporate Tax became applicable to financial years beginning on or after 1 June 2023. Under the standard regime, taxable income up to AED 375,000 attracts a 0% rate, while taxable income above this threshold attracts a 9% rate.',
      'Small Business Relief was also introduced for eligible businesses with revenue not exceeding AED 3 million.',
    ],
    tags: ['9% Corporate Tax', 'Small Business Relief'],
    categories: ['Corporate Tax', 'SME Compliance'],
    source: 'United Arab Emirates+1',
  },
  {
    step: '08',
    year: '2024',
    title: 'Corporate Tax Registration & VAT Reforms',
    paragraphs: [
      'The Federal Tax Authority established specific Corporate Tax registration deadlines for different categories of businesses. The UAE also amended its VAT Executive Regulation, further developing its tax compliance framework.',
    ],
    tags: ['Tax Registration', 'VAT Compliance'],
    categories: ['Corporate Tax', 'VAT'],
    source: 'Media Centre+1',
  },
  {
    step: '09',
    year: '2025',
    title: 'A New Era of Corporate Tax Compliance',
    paragraphs: [
      'Many businesses entered their first Corporate Tax filing cycle. The Domestic Minimum Top-up Tax became effective for qualifying large multinational groups, while the government announced the regulatory framework and implementation roadmap for electronic invoicing.',
    ],
    tags: ['Corporate Tax Returns', 'E-Invoicing Roadmap'],
    categories: ['Corporate Tax', 'E-Invoicing'],
    source: 'United Arab Emirates+1',
  },
  {
    step: '10',
    year: '2026',
    title: 'Digital Tax Transformation & SME Support',
    paragraphs: [
      'Amendments to VAT and Tax Procedures legislation took effect, updating refund rules and simplifying certain compliance requirements. The e-invoicing pilot and voluntary implementation phase began on 1 July 2026.',
      'Small Business Relief was extended to eligible tax periods ending on or before 31 December 2029.',
    ],
    tags: ['Extended SME Relief', 'E-Invoicing Pilot'],
    categories: ['VAT', 'E-Invoicing', 'SME Compliance'],
    source: 'United Arab Emirates+3',
  },
  {
    step: '11',
    year: '2027',
    title: 'Mandatory E-Invoicing — The Next Chapter',
    paragraphs: [
      'The UAE is scheduled to introduce mandatory electronic invoicing in phases. Businesses within scope will need to transition to structured digital invoices through Accredited Service Providers, subject to applicable exemptions.',
    ],
    tags: ['Upcoming', 'Digital Compliance'],
    categories: ['E-Invoicing', 'SME Compliance'],
    source: 'mof.gov.ae',
  },
];

const PILLARS = [
  {
    icon: FileCheck2,
    title: 'VAT',
    desc: 'Threshold tracking, return reviews, and updated VAT Executive Regulation compliance.',
  },
  {
    icon: TrendingUp,
    title: 'Corporate Tax',
    desc: '0% / 9% computation, registration timelines, and annual EmaraTax filings.',
  },
  {
    icon: Layers,
    title: 'E-Invoicing',
    desc: 'Readiness for structured digital invoices and Accredited Service Providers.',
  },
  {
    icon: ShieldCheck,
    title: 'SME Compliance',
    desc: 'Small Business Relief eligibility through 2029 and proactive deadline planning.',
  },
];

export default function Insights() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeYear, setActiveYear] = useState('2018');
  const [direction, setDirection] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const timelineRef = useRef(null);
  const eInvoicingRoadmapRef = useRef(null);

  const visibleEvents =
    selectedFilter === 'All'
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((e) => e.categories.includes(selectedFilter));

  const currentIdx = visibleEvents.findIndex((e) => e.year === activeYear);
  const safeIdx = currentIdx >= 0 ? currentIdx : 0;
  const activeEvent = visibleEvents[safeIdx] || TIMELINE_EVENTS[0];

  useEffect(() => {
    if (!isAutoPlaying || visibleEvents.length <= 1) return undefined;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveYear((prev) => {
        const idx = visibleEvents.findIndex((e) => e.year === prev);
        const next = idx >= 0 ? (idx + 1) % visibleEvents.length : 0;
        return visibleEvents[next].year;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, visibleEvents]);

  const selectYearWithDirection = (targetYear) => {
    const targetIdx = visibleEvents.findIndex((e) => e.year === targetYear);
    setDirection(targetIdx >= safeIdx ? 1 : -1);
    setActiveYear(targetYear);
  };

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter);
    const matching =
      filter === 'All'
        ? TIMELINE_EVENTS
        : TIMELINE_EVENTS.filter((e) => e.categories.includes(filter));
    if (matching.length > 0 && !matching.some((e) => e.year === activeYear)) {
      setDirection(1);
      setActiveYear(matching[0].year);
    }
  };

  const handleJumpToYear = (year) => {
    setSelectedFilter('All');
    selectYearWithDirection(year);
    timelineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleHeroTopicClick = (topic) => {
    handleFilterChange(topic);
    if (topic === 'E-Invoicing') {
      eInvoicingRoadmapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    timelineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrev = () => {
    setDirection(-1);
    const prevIdx = (safeIdx - 1 + visibleEvents.length) % visibleEvents.length;
    setActiveYear(visibleEvents[prevIdx].year);
  };

  const handleNext = () => {
    setDirection(1);
    const nextIdx = (safeIdx + 1) % visibleEvents.length;
    setActiveYear(visibleEvents[nextIdx].year);
  };

  return (
    <div className="min-h-screen bg-white text-[#061535] selection:bg-[#18BDEB]/25 selection:text-[#061535]">
      <Helmet>
        <title>Dubai Tax Insights 2018–2027 | UAE VAT &amp; Corporate Tax Updates | CKBS</title>
        <meta
          name="description"
          content="Stay updated with UAE taxation changes, VAT regulations, Corporate Tax, Small Business Relief and 2027 e-invoicing requirements with CKBS."
        />
        <meta
          name="keywords"
          content="Dubai tax updates, UAE taxation changes, Corporate Tax Dubai, UAE VAT updates, UAE E-Invoicing 2027"
        />
      </Helmet>

      <Header />

      {/* ── SECTION 1: HERO ── */}
      <section className="relative overflow-hidden bg-[#061535] pt-28 pb-16 lg:pt-32 lg:pb-20 text-white">
        <DotMatrixCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(24,189,235,0.14),transparent_55%)]"
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <motion.nav
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                aria-label="Breadcrumb"
                className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-white/60"
              >
                <Link to="/" className="transition-colors hover:text-[#18BDEB]">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-white/35" />
                <span className="text-white/90">Dubai Tax Insights</span>
              </motion.nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
                className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#18BDEB]/30 bg-[#18BDEB]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#7DD3FC]"
              >
                Dubai Tax Insights
              </motion.div>

              <TextReveal triggerOnScroll={false} delay={0.1}>
                <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                  Understanding the Past. Preparing for the Future.
                </h1>
              </TextReveal>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
              >
                Explore the evolution of taxation in the UAE, from the introduction of
                VAT in 2018 to the upcoming digital tax compliance requirements in 2027.
              </motion.p>

              {/* Topic Tags */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
                className="mt-6 flex flex-wrap gap-2"
              >
                {HERO_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleHeroTopicClick(topic)}
                    className="cursor-pointer rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#18BDEB] hover:bg-[#18BDEB]/15 hover:text-white"
                  >
                    {topic}
                  </button>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#105991] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(16,89,145,0.4)] transition-all duration-300 hover:bg-[#18BDEB] hover:text-[#061535]"
                >
                  <span>Book a free consultation</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>

                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#18BDEB] hover:bg-[#18BDEB]/10"
                >
                  <MessageCircle className="h-4 w-4 text-[#18BDEB]" />
                  <span>WhatsApp an accountant</span>
                </a>
              </motion.div>
            </div>

            {/* Right Animated Evolution Widget */}
            <div className="lg:col-span-6">
              <InsightsHeroWidget onSelectYear={handleJumpToYear} />
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 2: SUPPORTING OVERVIEW BAND ── */}
      <section className="border-b border-[#105991]/10 bg-white py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Regulatory Readiness
              </span>
              <h2 className="mt-2 text-2xl font-bold leading-snug text-[#061535] sm:text-3xl">
                Built for clarity across every UAE tax milestone.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#061535]/70">
                Stay informed about the regulatory changes shaping the UAE business
                landscape. CKBS helps businesses understand evolving tax requirements,
                prepare for upcoming deadlines and build a stronger foundation for
                financial compliance.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal key={item.title} delay={idx * 0.05}>
                    <button
                      type="button"
                      onClick={() => handleHeroTopicClick(item.title)}
                      className="flex h-full w-full cursor-pointer flex-col items-start rounded-2xl border border-[#105991]/12 bg-[#F4F8FC] p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#18BDEB] hover:bg-white hover:shadow-[0_14px_30px_rgba(16,89,145,0.1)]"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#105991]/10 text-[#105991]">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <h3 className="mt-3.5 text-base font-bold text-[#061535]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#061535]/65">
                        {item.desc}
                      </p>
                    </button>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 3: CINEMATIC INTERACTIVE YEAR-WISE UAE TAXATION TIMELINE ── */}
      <section ref={timelineRef} className="relative overflow-hidden bg-[#F4F8FC] py-20 lg:py-24">
        <Container className="relative z-10">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                  2017 — 2027 Interactive Timeline
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#061535] sm:text-4xl">
                  Year-wise UAE taxation timeline
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#061535]/65">
                  Click any year below or start the tour to explore major legislative and
                  digital compliance developments from 2017 to 2027.
                </p>
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap gap-2">
                {TIMELINE_FILTERS.map((filter) => {
                  const isSelected = selectedFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => handleFilterChange(filter)}
                      className={cn(
                        'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200',
                        isSelected
                          ? 'bg-[#061535] text-white shadow-sm'
                          : 'border border-[#105991]/15 bg-white text-[#061535]/70 hover:border-[#105991] hover:text-[#105991]',
                      )}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Connected Interactive Year Rail with Animated Track */}
          <ScrollReveal delay={0.08}>
            <div className="mt-10 overflow-x-auto pb-2">
              <div className="relative flex flex-wrap items-center gap-2">
                {visibleEvents.map((ev, idx) => {
                  const isSelected = ev.year === activeEvent.year;
                  const isPast = idx < safeIdx;
                  return (
                    <button
                      key={ev.year}
                      type="button"
                      onClick={() => selectYearWithDirection(ev.year)}
                      className={cn(
                        'group relative flex cursor-pointer items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-left transition-all duration-300',
                        isSelected
                          ? 'border-[#105991] text-white'
                          : isPast
                            ? 'border-[#18BDEB]/45 bg-white text-[#061535] hover:border-[#105991]'
                            : 'border-[#105991]/12 bg-white text-[#061535]/70 hover:border-[#18BDEB] hover:text-[#061535]',
                      )}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="timelineYearPill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-2xl bg-[#061535] shadow-[0_14px_30px_rgba(6,21,53,0.22)]"
                        />
                      )}
                      <span
                        className={cn(
                          'relative z-10 h-2 w-2 rounded-full transition-colors duration-300',
                          isSelected
                            ? 'bg-[#18BDEB] shadow-[0_0_10px_#18BDEB]'
                            : isPast
                              ? 'bg-[#18BDEB]'
                              : 'bg-[#105991]/25',
                        )}
                      />
                      <span
                        className={cn(
                          'relative z-10 font-mono text-[11px] font-bold',
                          isSelected ? 'text-[#7DD3FC]' : 'text-[#105991]/60',
                        )}
                      >
                        {ev.step}
                      </span>
                      <span className="relative z-10 font-mono text-base font-bold">
                        {ev.year}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Cinematic Spotlight Stage */}
          <div className="relative mt-4 overflow-hidden rounded-3xl border border-[#105991]/20 bg-gradient-to-br from-[#061535] via-[#0A224E] to-[#061535] p-7 text-white shadow-[0_28px_70px_rgba(6,21,53,0.25)] sm:p-11">
            {/* Ambient animated radial glow */}
            <motion.div
              key={`glow-${activeEvent.year}`}
              initial={{ opacity: 0.2, scale: 0.85 }}
              animate={{ opacity: 0.55, scale: 1.05 }}
              transition={{ duration: 0.9, ease: EASE }}
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(24,189,235,0.28),transparent_70%)] blur-2xl"
            />

            {/* Giant cinematic watermark year */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`wm-${activeEvent.year}`}
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 0.06, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -24, scale: 1.04 }}
                transition={{ duration: 0.5, ease: EASE }}
                aria-hidden="true"
                className="pointer-events-none absolute right-6 bottom-2 select-none font-mono text-[110px] font-black leading-none tracking-tighter text-white sm:text-[165px]"
              >
                {activeEvent.year}
              </motion.div>
            </AnimatePresence>

            {/* Stage Top Bar */}
            <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#18BDEB]/40 bg-[#18BDEB]/15 px-4 py-1.5 font-mono text-sm font-bold text-[#7DD3FC]">
                  <Calendar className="h-3.5 w-3.5 text-[#18BDEB]" />
                  {activeEvent.year}
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                  Milestone {activeEvent.step} of {String(visibleEvents.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  className={cn(
                    'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                    isAutoPlaying
                      ? 'border-[#18BDEB] bg-[#18BDEB]/20 text-[#7DD3FC]'
                      : 'border-white/15 bg-white/[0.05] text-white/80 hover:border-[#18BDEB]/50 hover:text-white',
                  )}
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause tour</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Auto-tour</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous year"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-all hover:scale-105 hover:border-[#18BDEB] hover:bg-[#18BDEB]/15"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next year"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-all hover:scale-105 hover:border-[#18BDEB] hover:bg-[#18BDEB]/15"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Stage Content with Directional Blur-Slide Transition */}
            <div className="relative z-10 mt-8 min-h-[220px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeEvent.year}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 36, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: direction * -36, filter: 'blur(6px)' }}
                  transition={{ duration: 0.42, ease: EASE }}
                  className="grid grid-cols-1 gap-8 lg:grid-cols-12"
                >
                  <div className="lg:col-span-8">
                    <motion.h3
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.06, ease: EASE }}
                      className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-tight"
                    >
                      {Number(activeEvent.step)}. {activeEvent.title}
                    </motion.h3>

                    <div className="mt-5 space-y-3.5 text-[15.5px] leading-relaxed text-white/80">
                      {activeEvent.paragraphs.map((p, i) => (
                        <motion.p
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: 0.12 + i * 0.06, ease: EASE }}
                        >
                          {p}
                        </motion.p>
                      ))}
                    </div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
                    className="flex flex-col justify-center rounded-2xl border border-white/12 bg-white/[0.05] p-6 backdrop-blur-md lg:col-span-4"
                  >
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
                        Key Focus Areas
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {activeEvent.tags.map((tag, tagIdx) => (
                          <motion.span
                            key={tag}
                            initial={{ opacity: 0, scale: 0.88 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.3,
                              delay: 0.18 + tagIdx * 0.06,
                              ease: EASE,
                            }}
                            className="rounded-full border border-[#18BDEB]/30 bg-[#18BDEB]/15 px-3 py-1 text-xs font-semibold text-white"
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Cinematic Progress Scrubber */}
            <div className="relative z-10 mt-8">
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#105991] via-[#18BDEB] to-[#7DD3FC]"
                  animate={{
                    width: `${((safeIdx + 1) / Math.max(1, visibleEvents.length)) * 100}%`,
                  }}
                  transition={{ duration: 0.45, ease: EASE }}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 4: SPECIAL HIGHLIGHTED SECTION FOR 2027 E-INVOICING ROADMAP ── */}
      <section
        id="e-invoicing-roadmap"
        ref={eInvoicingRoadmapRef}
        className="relative scroll-mt-20 overflow-hidden bg-white py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#18BDEB]/40 to-transparent"
        />

        <Container>
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#105991]/20 bg-[#F4F8FC] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                <span className="h-2 w-2 rounded-full bg-[#18BDEB] animate-pulse" />
                UPCOMING TAX DEADLINES
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#061535] sm:text-4xl lg:text-[44px]">
                Is Your Business Ready for 2027?
              </h2>

              <p className="mt-3 text-base font-semibold text-[#105991] sm:text-lg">
                UAE Mandatory E-Invoicing Roadmap
              </p>
            </div>
          </ScrollReveal>

          {/* 3-Column Roadmap Cards */}
          <div className="relative mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {/* Desktop connecting track line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-11 right-[16%] left-[16%] hidden h-[2px] bg-gradient-to-r from-[#105991]/20 via-[#18BDEB] to-[#105991]/20 lg:block"
            />

            {/* Card 1: 01 JAN 2027 — Large Businesses */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
              whileHover={{ y: -6 }}
              className="relative flex flex-col justify-between rounded-3xl border border-[#105991]/15 bg-[#F4F8FC] p-7 shadow-[0_14px_35px_rgba(6,21,53,0.05)] transition-shadow duration-300 hover:border-[#18BDEB] hover:shadow-[0_20px_45px_rgba(16,89,145,0.12)]"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 font-mono text-xs font-bold tracking-wider text-[#105991] shadow-sm">
                  <Calendar className="h-3.5 w-3.5 text-[#18BDEB]" />
                  01 JAN 2027
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#061535]">
                  Large Businesses
                </h3>

                <p className="mt-3 text-[14.5px] leading-relaxed text-[#061535]/75">
                  Annual revenue of AED 50 million or more — mandatory e-invoicing for
                  businesses within scope.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-[#105991]/10 pt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#105991]">
                <span>Phase 1 · Mandatory Scope</span>
              </div>
            </motion.div>

            {/* Card 2: PRIORITY FOR SMEs (31 MAR 2027 + 01 JUL 2027) */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
              whileHover={{ y: -8 }}
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#18BDEB] bg-gradient-to-b from-[#061535] via-[#09204A] to-[#061535] p-7 text-white shadow-[0_24px_60px_rgba(6,21,53,0.28)] lg:-my-3 lg:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(24,189,235,0.28),transparent_70%)] blur-xl"
              />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#18BDEB]/50 bg-[#18BDEB]/20 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#7DD3FC]">
                  <span className="h-2 w-2 rounded-full bg-[#18BDEB] animate-ping" />
                  PRIORITY FOR SMEs
                </div>

                {/* Milestone A: 31 MAR 2027 */}
                <div className="mt-6 rounded-2xl border border-white/12 bg-white/[0.06] p-4">
                  <div className="font-mono text-xs font-bold tracking-wider text-[#18BDEB]">
                    31 MAR 2027
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/85">
                    Deadline for businesses within scope with annual revenue below AED
                    50 million to appoint an Accredited Service Provider.
                  </p>
                </div>

                {/* Milestone B: 01 JUL 2027 */}
                <div className="mt-3.5 rounded-2xl border border-[#18BDEB]/35 bg-[#105991]/25 p-4">
                  <div className="font-mono text-xs font-bold tracking-wider text-[#7DD3FC]">
                    01 JUL 2027
                  </div>
                  <p className="mt-1.5 text-[13.5px] font-medium leading-relaxed text-white">
                    Mandatory e-invoicing implementation for these businesses.
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/12 pt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7DD3FC]">
                <span>SME Transition Window</span>
                <span>Revenue &lt; AED 50M</span>
              </div>
            </motion.div>

            {/* Card 3: 01 OCT 2027 — Government Entities */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
              whileHover={{ y: -6 }}
              className="relative flex flex-col justify-between rounded-3xl border border-[#105991]/15 bg-[#F4F8FC] p-7 shadow-[0_14px_35px_rgba(6,21,53,0.05)] transition-shadow duration-300 hover:border-[#18BDEB] hover:shadow-[0_20px_45px_rgba(16,89,145,0.12)]"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 font-mono text-xs font-bold tracking-wider text-[#105991] shadow-sm">
                  <Calendar className="h-3.5 w-3.5 text-[#18BDEB]" />
                  01 OCT 2027
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#061535]">
                  Government Entities
                </h3>

                <p className="mt-3 text-[14.5px] leading-relaxed text-[#061535]/75">
                  Mandatory implementation for government entities within scope.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-[#105991]/10 pt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#105991]">
                <span>Phase 3 · Public Sector</span>
              </div>
            </motion.div>
          </div>

          {/* CTA + Footnote */}
          <ScrollReveal delay={0.15}>
            <div className="mt-12 flex flex-col items-center text-center">
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-[#105991] px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_38px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#061535]"
              >
                <MessageCircle className="h-4 w-4 text-[#18BDEB]" />
                <span>Get Your Business E-Invoicing Ready with CKBS</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#18BDEB] text-[#061535] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>

              <p className="mt-5 max-w-2xl text-xs leading-relaxed text-[#061535]/55">
                These are the announced implementation dates. B2C transactions are
                currently outside mandatory scope, and further exclusions may apply.
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* ── SECTION 5: PRE-FOOTER CONSULTATION BAND & FOOTER ── */}
      <ServiceConsultationBand />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
