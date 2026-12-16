import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CalendarClock,
  ChevronRight,
  Clock,
  FileCheck2,
  FileSearch,
  Globe2,
  Lock,
  MessageCircle,
  Receipt,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import Container from '../components/ui/Container';
import TextReveal from '../components/animations/TextReveal';
import ScrollReveal from '../components/animations/ScrollReveal';
import { siteConfig } from '../config/siteConfig';
import { cn } from '../utils/helpers';

const EASE = [0.16, 1, 0.3, 1];

const TAX_SOLUTIONS = [
  {
    no: '01',
    icon: BarChart3,
    title: 'Corporate Tax Filing',
    body: 'Handle your UAE corporate tax returns with confidence. We prepare and submit complete filings for businesses earning over AED 375,000, ensuring every requirement is met and all documentation is accurately delivered to the FTA.',
  },
  {
    no: '02',
    icon: Receipt,
    title: 'VAT Return Filing',
    body: 'Get precise and timely VAT return submissions each quarter. We review your transactions, verify compliance, and help maximize eligible input tax recovery while ensuring full alignment with Federal Tax Authority rules.',
  },
  {
    no: '03',
    icon: TrendingUp,
    title: 'Tax Planning & Strategy',
    body: 'Optimize your business with smart tax planning. We help reduce liabilities, structure your operations efficiently, and ensure adherence to UAE tax laws- while identifying every deduction and exemption available to you.',
  },
  {
    no: '04',
    icon: FileSearch,
    title: 'Tax Compliance Review',
    body: 'Stay ahead of regulatory requirements with a detailed compliance assessment. We evaluate your tax position, identify potential risks, and implement corrective actions to maintain consistent FTA compliance.',
  },
  {
    no: '05',
    icon: Globe2,
    title: 'Transfer Pricing Documentation',
    body: 'For multinational companies in Dubai, we prepare compliant transfer pricing documentation and ensure arm’s-length standards are met. Our team supports full regulatory alignment and smooth reporting for cross-border operations.',
  },
];

const TAX_DEADLINES = [
  {
    period: 'Quarterly',
    title: 'VAT Return Filing',
    desc: 'VAT returns must be filed within 28 days of the end of each tax period (quarterly for most businesses)',
  },
  {
    period: 'March 31',
    title: 'Corporate Tax Year End',
    desc: 'Standard corporate tax year ends for businesses following calendar year accounting',
  },
  {
    period: 'September 30',
    title: 'Corporate Tax Return Filing',
    desc: 'Corporate tax returns must be filed within 9 months of the financial year end',
  },
  {
    period: 'December 31',
    title: 'Transfer Pricing Documentation',
    desc: 'Transfer pricing documentation deadline for qualifying multinational enterprises',
  },
  {
    period: 'Ongoing',
    title: 'Record Keeping',
    desc: 'Maintain comprehensive tax records and supporting documentation for minimum 5 years',
  },
];

const TAX_PROCESS = [
  {
    no: '1',
    title: 'Initial Tax Assessment',
    body: 'A detailed evaluation of your business setup, revenue sources, and tax position to identify all relevant UAE tax obligations and potential planning opportunities.',
  },
  {
    no: '2',
    title: 'Document Collection',
    body: 'Organized gathering of financial statements, supporting records, and key business documents required to prepare accurate and compliant tax filings.',
  },
  {
    no: '3',
    title: 'Tax Calculation & Optimization',
    body: 'Precise computation of your tax liabilities along with identifying eligible deductions, exemptions, and strategies to reduce your overall tax exposure.',
  },
  {
    no: '4',
    title: 'Return Preparation',
    body: 'Preparation of all necessary tax returns using the latest FTA guidelines to ensure full compliance with current UAE regulations.',
  },
  {
    no: '5',
    title: 'Review & Filing',
    body: 'A thorough check of all tax forms for accuracy, followed by timely electronic submission to the Federal Tax Authority before each deadline.',
  },
  {
    no: '6',
    title: 'Ongoing Support',
    body: 'Continuous assistance with FTA queries, future tax planning, and any updates or amendments needed to keep your filings fully compliant.',
  },
];

const TAX_BENEFITS = [
  {
    icon: Lock,
    title: 'Regulatory Compliance',
    body: 'Stay aligned with all UAE tax requirements by ensuring accurate filings and adherence to federal regulations. This helps your business avoid penalties and maintain a strong relationship with the Federal Tax Authority.',
  },
  {
    icon: TrendingUp,
    title: 'Tax Optimization',
    body: 'Enhance your tax efficiency by leveraging eligible deductions and exemptions. Through thoughtful planning and deep knowledge of UAE tax rules, we help reduce your overall tax burden.',
  },
  {
    icon: Clock,
    title: 'Time & Resource Savings',
    body: 'Save valuable internal time and shift your focus to core operations. Our team manages every aspect of tax preparation and submission so you can operate without administrative stress.',
  },
  {
    icon: ShieldCheck,
    title: 'Audit Protection',
    body: 'Professional tax handling lowers the risk of audits and ensures you’re well-prepared if the FTA requests clarification or review. We provide expert guidance and representation throughout the process.',
  },
];

export default function UaeTaxManagement() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [solutionIdx, setSolutionIdx] = useState(0);
  const [deadlineIdx, setDeadlineIdx] = useState(0);
  const [processIdx, setProcessIdx] = useState(0);
  const [processPaused, setProcessPaused] = useState(false);
  const [benefitIdx, setBenefitIdx] = useState(0);
  const deadlineRefs = useRef([]);

  useEffect(() => {
    if (processPaused) return undefined;
    const timer = setInterval(() => {
      setProcessIdx((prev) => (prev + 1) % TAX_PROCESS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [processPaused]);

  useEffect(() => {
    let ticking = false;
    const updateActiveDeadlineOnScroll = () => {
      ticking = false;
      const focusY = window.innerHeight * 0.48;
      let closestIdx = -1;
      let closestDist = Infinity;

      deadlineRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // Only auto-select when at least part of the timeline is near the viewport
        if (rect.bottom < 80 || rect.top > window.innerHeight - 60) return;
        const centerY = rect.top + rect.height / 2;
        const dist = Math.abs(centerY - focusY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      if (closestIdx >= 0) {
        setDeadlineIdx((prev) => (prev !== closestIdx ? closestIdx : prev));
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActiveDeadlineOnScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % TAX_SOLUTIONS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeHeroSolution = TAX_SOLUTIONS[heroIdx];
  const ActiveHeroIcon = activeHeroSolution.icon;
  const activeSolution = TAX_SOLUTIONS[solutionIdx];
  const ActiveSolutionIcon = activeSolution.icon;
  const activeProcess = TAX_PROCESS[processIdx];

  return (
    <div className="min-h-screen bg-white text-[#061535] selection:bg-[#18BDEB]/25 selection:text-[#061535]">
      <Helmet>
        <title>UAE Tax Management | Corporate Tax &amp; VAT Preparation | CKBS</title>
        <meta
          name="description"
          content="Get professional support for UAE corporate tax filing, VAT return preparation, and complete tax planning with CKBS."
        />
      </Helmet>

      <Header />

      {/* ── SECTION 1: HERO ── */}
      <section className="relative overflow-hidden bg-[#061535] pt-28 pb-24 text-white lg:pt-32 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 0.4, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src="/images/uae-skyline-setup.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        <DotMatrixCanvas />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061535]/95 via-[#061535]/82 to-[#061535]/68"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_44%,rgba(24,189,235,0.16),transparent_58%)]"
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <motion.nav
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                aria-label="Breadcrumb"
                className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-white/60"
              >
                <Link to="/" className="transition-colors hover:text-[#18BDEB]">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-white/35" />
                <span className="text-white/75">Our Services</span>
                <ChevronRight className="h-3.5 w-3.5 text-white/35" />
                <span className="text-white/95">UAE Tax Management</span>
              </motion.nav>

              <TextReveal triggerOnScroll={false} delay={0.08}>
                <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                  Tax Preparation Services{' '}
                  <span className="text-[#18BDEB]">for UAE</span>
                </h1>
              </TextReveal>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              >
                Get professional support for UAE corporate tax filing, VAT return
                preparation, and complete tax planning. Our certified tax specialists
                help you stay compliant, optimize your deductions, and legally reduce
                your overall tax burden with confidence.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#105991] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(16,89,145,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#18BDEB] hover:text-[#061535]"
                >
                  <span>Get Tax Consultation</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>

                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#18BDEB] hover:bg-[#18BDEB]/15"
                >
                  <MessageCircle className="h-4 w-4 text-[#18BDEB]" />
                  <span>WhatsApp an Advisor</span>
                </a>
              </motion.div>
            </div>

            {/* Right Interactive Tax Solutions Spotlight Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="lg:col-span-6"
            >
              <div className="mx-auto max-w-[480px] rounded-3xl border border-white/15 bg-[#071A40]/90 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.42)] sm:p-7">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
                    <FileCheck2 className="h-4 w-4 text-[#18BDEB]" />
                    <span>UAE Tax Compliance Suite</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#7DD3FC]">
                    {activeHeroSolution.no} / 05
                  </span>
                </div>

                {/* 5 Solution Selector Tabs */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {TAX_SOLUTIONS.map((sol, idx) => {
                    const isSelected = idx === heroIdx;
                    return (
                      <button
                        key={sol.no}
                        type="button"
                        onClick={() => setHeroIdx(idx)}
                        className={cn(
                          'relative cursor-pointer rounded-full px-3 py-1.5 font-mono text-[11px] font-bold transition-colors',
                          isSelected
                            ? 'text-[#061535]'
                            : 'border border-white/12 bg-white/[0.04] text-white/65 hover:text-white',
                        )}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="taxHeroPill"
                            transition={{
                              type: 'spring',
                              mass: 0.75,
                              stiffness: 260,
                              damping: 26,
                            }}
                            className="absolute inset-0 rounded-full bg-[#18BDEB]"
                          />
                        )}
                        <span className="relative z-10">{sol.no}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 min-h-[168px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeHeroSolution.no}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.35, ease: EASE },
                      }}
                      exit={{
                        opacity: 0,
                        y: -8,
                        transition: { duration: 0.2, ease: 'easeIn' },
                      }}
                      className="rounded-2xl border border-white/10 bg-white/[0.05] p-5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#18BDEB]/20 text-[#18BDEB]">
                          <ActiveHeroIcon className="h-5 w-5" />
                        </span>
                        <h3 className="text-lg font-bold text-white">
                          {activeHeroSolution.title}
                        </h3>
                      </div>

                      <p className="mt-3 text-[13.5px] leading-relaxed text-white/78">
                        {activeHeroSolution.body}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>

        {/* Smooth Rounded White Arch Transition */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-8 rounded-t-[32px] bg-white"
        />
      </section>

      {/* ── SECTION 2: INTERACTIVE EXPERT TAX SOLUTIONS SHOWCASE ── */}
      <section className="bg-white pt-14 pb-20 lg:pt-16 lg:pb-24">
        <Container>
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Core Tax Practice
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#061535] sm:text-4xl">
                Expert Tax Solutions for Businesses in UAE
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#061535]/72">
                Reliable tax preparation services in Dubai, covering corporate tax, VAT,
                and compliance to keep your business accurate, penalty-free, and fully
                aligned with UAE regulations.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left Column: 5 Interactive Solution Tabs */}
            <div className="space-y-3 lg:col-span-5">
              {TAX_SOLUTIONS.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === solutionIdx;
                return (
                  <button
                    key={item.no}
                    type="button"
                    onClick={() => setSolutionIdx(idx)}
                    className={cn(
                      'group relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-2xl border px-4 py-4 text-left transition-all duration-300',
                      isSelected
                        ? 'border-[#105991] bg-[#F4F8FC] shadow-[0_12px_28px_rgba(16,89,145,0.1)]'
                        : 'border-[#105991]/10 bg-white hover:border-[#18BDEB]/50 hover:bg-[#F4F8FC]/60',
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="taxSolutionBar"
                        transition={{
                          type: 'spring',
                          mass: 0.75,
                          stiffness: 260,
                          damping: 26,
                        }}
                        className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#105991] to-[#18BDEB]"
                      />
                    )}

                    <div className="flex items-center gap-3.5 pl-1.5">
                      <span
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
                          isSelected
                            ? 'bg-[#061535] text-[#18BDEB]'
                            : 'bg-[#F4F8FC] text-[#105991] group-hover:bg-[#105991]/10',
                        )}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="text-[14.5px] font-bold text-[#061535]">
                        {item.title}
                      </span>
                    </div>

                    <span
                      className={cn(
                        'font-mono text-xs font-bold transition-colors',
                        isSelected ? 'text-[#105991]' : 'text-[#061535]/30',
                      )}
                    >
                      {item.no}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Dark-Navy Animated Spotlight Panel */}
            <div className="lg:col-span-7">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#105991]/20 bg-gradient-to-br from-[#061535] via-[#0A224E] to-[#061535] p-7 text-white shadow-[0_26px_65px_rgba(6,21,53,0.22)] sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(24,189,235,0.2),transparent_70%)]"
                />

                <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 pb-5">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#7DD3FC]">
                    Solution {activeSolution.no} / 05
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSolutionIdx(
                          (prev) =>
                            (prev - 1 + TAX_SOLUTIONS.length) % TAX_SOLUTIONS.length,
                        )
                      }
                      aria-label="Previous tax solution"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-[#18BDEB] hover:bg-[#18BDEB]/15"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSolutionIdx((prev) => (prev + 1) % TAX_SOLUTIONS.length)
                      }
                      aria-label="Next tax solution"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-[#18BDEB] hover:bg-[#18BDEB]/15"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="relative z-10 my-8 min-h-[165px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSolution.no}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.35, ease: EASE },
                      }}
                      exit={{
                        opacity: 0,
                        y: -10,
                        transition: { duration: 0.2, ease: 'easeIn' },
                      }}
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#18BDEB]/35 bg-[#18BDEB]/15 text-[#18BDEB]">
                          <ActiveSolutionIcon className="h-6 w-6" />
                        </span>
                        <h3 className="text-2xl font-bold text-white sm:text-[26px]">
                          {activeSolution.title}
                        </h3>
                      </div>

                      <p className="mt-5 text-[15.5px] leading-[1.75] text-white/82">
                        {activeSolution.body}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Progress Dots */}
                <div className="relative z-10 flex items-center gap-2 border-t border-white/10 pt-5">
                  {TAX_SOLUTIONS.map((sol, idx) => (
                    <button
                      key={sol.no}
                      type="button"
                      onClick={() => setSolutionIdx(idx)}
                      aria-label={`Select ${sol.title}`}
                      className={cn(
                        'h-2 cursor-pointer rounded-full transition-all duration-300',
                        idx === solutionIdx
                          ? 'w-8 bg-[#18BDEB]'
                          : 'w-2 bg-white/25 hover:bg-white/45',
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 3: INTERACTIVE UAE TAX CALENDAR & DEADLINES TIMELINE ── */}
      <section className="border-t border-[#105991]/10 bg-[#F4F8FC] py-20 lg:py-24">
        <Container>
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Compliance Schedule
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#061535] sm:text-4xl">
                UAE Tax Calendar &amp; Deadlines
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#061535]/72">
                Never miss an important UAE tax due date. We handle timely filing of all
                required returns as part of our professional tax preparation services in
                UAE.
              </p>
            </div>
          </ScrollReveal>

          <div className="relative mx-auto mt-14 max-w-4xl pl-8 sm:pl-10">
            {/* Vertical Connecting Timeline Track + Active Progress Fill */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-3.5 w-[2px] bg-[#105991]/15 sm:left-4"
            >
              <motion.div
                className="w-full bg-gradient-to-b from-[#18BDEB] to-[#105991]"
                animate={{
                  height: `${(deadlineIdx / Math.max(1, TAX_DEADLINES.length - 1)) * 100}%`,
                }}
                transition={{ duration: 0.45, ease: EASE }}
              />
            </div>

            <div className="space-y-4">
              {TAX_DEADLINES.map((row, idx) => {
                const isActive = idx === deadlineIdx;
                return (
                  <motion.div
                    key={row.title}
                    ref={(el) => {
                      deadlineRefs.current[idx] = el;
                    }}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                    className="relative"
                  >
                    {/* Timeline Node Dot */}
                    <button
                      type="button"
                      onClick={() => setDeadlineIdx(idx)}
                      aria-label={`Highlight ${row.title}`}
                      className={cn(
                        'absolute top-7 -left-8 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border-2 transition-all duration-300 sm:-left-9',
                        isActive
                          ? 'scale-125 border-[#18BDEB] bg-[#061535] shadow-[0_0_14px_rgba(24,189,235,0.6)]'
                          : 'border-[#105991]/40 bg-white hover:border-[#18BDEB]',
                      )}
                    >
                      <span
                        className={cn(
                          'h-2 w-2 rounded-full transition-colors',
                          isActive ? 'bg-[#18BDEB]' : 'bg-[#105991]/35',
                        )}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeadlineIdx(idx)}
                      onMouseEnter={() => setDeadlineIdx(idx)}
                      className={cn(
                        'group relative flex w-full cursor-pointer flex-col gap-3 rounded-2xl border p-6 text-left transition-all duration-300 sm:flex-row sm:items-center sm:gap-8',
                        isActive
                          ? 'border-[#18BDEB] bg-[#061535] text-white shadow-[0_20px_48px_rgba(6,21,53,0.22)]'
                          : 'border-[#105991]/12 bg-white text-[#061535] shadow-[0_8px_24px_rgba(6,21,53,0.04)] hover:border-[#18BDEB]/50',
                      )}
                    >
                      <div
                        className={cn(
                          'inline-flex w-[150px] shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors',
                          isActive
                            ? 'bg-[#18BDEB]/15 text-[#7DD3FC]'
                            : 'bg-[#F4F8FC] text-[#105991]',
                        )}
                      >
                        <CalendarClock className="h-3.5 w-3.5 shrink-0 text-[#18BDEB]" />
                        <span>{row.period}</span>
                      </div>

                      <div>
                        <h3 className="text-base font-bold">{row.title}</h3>
                        <p
                          className={cn(
                            'mt-1 text-[13.5px] leading-relaxed transition-colors',
                            isActive ? 'text-white/78' : 'text-[#061535]/70',
                          )}
                        >
                          {row.desc}
                        </p>
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 4: INTERACTIVE TAX PREPARATION PROCESS WORKFLOW ── */}
      <section
        onMouseEnter={() => setProcessPaused(true)}
        onMouseLeave={() => setProcessPaused(false)}
        className="border-t border-[#105991]/10 bg-white py-20 lg:py-24"
      >
        <Container>
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                6-Stage Workflow
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#061535] sm:text-4xl">
                Our Tax Preparation Process
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#061535]/72">
                Our structured process ensures your UAE business receives precise,
                compliant, and fully optimized tax preparation.
              </p>
            </div>
          </ScrollReveal>

          {/* Interactive Connected 6-Step Progress Rail */}
          <div className="mx-auto mt-14 max-w-5xl">
            <div className="relative hidden items-center justify-between px-6 md:flex">
              {/* Background Track */}
              <div
                aria-hidden="true"
                className="absolute right-12 left-12 top-5 h-[2px] bg-[#105991]/15"
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-[#105991] to-[#18BDEB]"
                  animate={{
                    width: `${(processIdx / (TAX_PROCESS.length - 1)) * 100}%`,
                  }}
                  transition={{ duration: 0.45, ease: EASE }}
                />
              </div>

              {TAX_PROCESS.map((step, idx) => {
                const isSelected = idx === processIdx;
                const isDone = idx < processIdx;
                return (
                  <button
                    key={step.no}
                    type="button"
                    onClick={() => setProcessIdx(idx)}
                    className="group relative z-10 flex cursor-pointer flex-col items-center focus:outline-none"
                  >
                    <span
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-all duration-300',
                        isSelected
                          ? 'scale-115 border-[#18BDEB] bg-[#061535] text-[#18BDEB] shadow-[0_0_20px_rgba(24,189,235,0.4)]'
                          : isDone
                            ? 'border-[#18BDEB] bg-[#18BDEB] text-[#061535]'
                            : 'border-[#105991]/25 bg-white text-[#061535]/60 group-hover:border-[#105991]',
                      )}
                    >
                      0{step.no}
                    </span>
                    <span
                      className={cn(
                        'mt-2.5 max-w-[120px] text-center text-[11.5px] font-semibold leading-tight transition-colors',
                        isSelected ? 'text-[#061535]' : 'text-[#061535]/55',
                      )}
                    >
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Step Pills */}
            <div className="flex flex-wrap justify-center gap-2 md:hidden">
              {TAX_PROCESS.map((step, idx) => (
                <button
                  key={step.no}
                  type="button"
                  onClick={() => setProcessIdx(idx)}
                  className={cn(
                    'cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-bold transition-colors',
                    idx === processIdx
                      ? 'bg-[#061535] text-[#18BDEB]'
                      : 'bg-[#F4F8FC] text-[#061535]/70',
                  )}
                >
                  0{step.no}
                </button>
              ))}
            </div>

            {/* Animated 2-Column Stage */}
            <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              {/* Left Active Step Spotlight */}
              <div className="relative overflow-hidden rounded-3xl border border-[#105991]/20 bg-gradient-to-br from-[#061535] via-[#0A224E] to-[#061535] p-8 text-white shadow-[0_24px_60px_rgba(6,21,53,0.22)] lg:col-span-7 sm:p-10">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 bottom-2 select-none font-mono text-[110px] font-black leading-none text-white/[0.05]"
                >
                  0{activeProcess.no}
                </span>

                <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#7DD3FC]">
                    Step 0{activeProcess.no} of 06
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setProcessIdx(
                          (prev) =>
                            (prev - 1 + TAX_PROCESS.length) % TAX_PROCESS.length,
                        )
                      }
                      aria-label="Previous step"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-[#18BDEB]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setProcessIdx((prev) => (prev + 1) % TAX_PROCESS.length)
                      }
                      aria-label="Next step"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-[#18BDEB]"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="relative z-10 mt-6 min-h-[145px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProcess.no}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.35, ease: EASE },
                      }}
                      exit={{
                        opacity: 0,
                        y: -10,
                        transition: { duration: 0.2, ease: 'easeIn' },
                      }}
                    >
                      <h3 className="text-2xl font-bold text-white sm:text-[26px]">
                        {activeProcess.no}. {activeProcess.title}
                      </h3>
                      <p className="mt-4 text-[15.5px] leading-[1.75] text-white/82">
                        {activeProcess.body}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Right Interactive 6-Step Checklist */}
              <div className="flex flex-col justify-between rounded-3xl border border-[#105991]/12 bg-[#F4F8FC] p-6 lg:col-span-5">
                <div className="space-y-2">
                  {TAX_PROCESS.map((step, idx) => {
                    const isSelected = idx === processIdx;
                    return (
                      <button
                        key={step.no}
                        type="button"
                        onClick={() => setProcessIdx(idx)}
                        className={cn(
                          'flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left transition-all duration-200',
                          isSelected
                            ? 'border-[#18BDEB] bg-white font-bold text-[#061535] shadow-sm'
                            : 'border-transparent bg-transparent text-[#061535]/65 hover:bg-white/70 hover:text-[#061535]',
                        )}
                      >
                        <span className="flex items-center gap-2.5 text-[13px]">
                          <span
                            className={cn(
                              'font-mono text-xs font-bold',
                              isSelected ? 'text-[#18BDEB]' : 'text-[#105991]/55',
                            )}
                          >
                            0{step.no}
                          </span>
                          <span>{step.title}</span>
                        </span>
                        <ChevronRight
                          className={cn(
                            'h-4 w-4 transition-transform',
                            isSelected ? 'translate-x-0.5 text-[#18BDEB]' : 'opacity-35',
                          )}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 5: INTERACTIVE BENEFITS OF PROFESSIONAL TAX PREPARATION ── */}
      <section className="border-t border-[#105991]/10 bg-[#F4F8FC] py-20 lg:py-24">
        <Container>
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Why Partner With CKBS
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#061535] sm:text-4xl">
                Benefits of Professional Tax Preparation
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#061535]/72">
                Using our professional tax preparation support in UAE helps your
                business maintain compliance while improving financial management.
              </p>
            </div>
          </ScrollReveal>

          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            {TAX_BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              const isFocused = idx === benefitIdx;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE }}
                  onMouseEnter={() => setBenefitIdx(idx)}
                  onClick={() => setBenefitIdx(idx)}
                  className={cn(
                    'group relative cursor-pointer overflow-hidden rounded-3xl border p-8 transition-all duration-300',
                    isFocused
                      ? '-translate-y-1.5 border-[#18BDEB] bg-[#061535] text-white shadow-[0_24px_55px_rgba(6,21,53,0.24)]'
                      : 'border-[#105991]/12 bg-white text-[#061535] shadow-[0_10px_28px_rgba(6,21,53,0.05)] hover:border-[#18BDEB]/50',
                  )}
                >
                  {/* Animated top accent bar */}
                  <div
                    className={cn(
                      'absolute inset-x-0 top-0 h-1 transition-all duration-300',
                      isFocused
                        ? 'bg-gradient-to-r from-[#105991] via-[#18BDEB] to-[#7DD3FC]'
                        : 'bg-transparent',
                    )}
                  />

                  <span
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute right-6 top-5 font-mono text-3xl font-black transition-colors',
                      isFocused ? 'text-white/10' : 'text-[#061535]/[0.05]',
                    )}
                  >
                    0{idx + 1}
                  </span>

                  <div className="flex items-center gap-3.5">
                    <span
                      className={cn(
                        'flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-300',
                        isFocused
                          ? 'scale-105 bg-[#18BDEB] text-[#061535] shadow-[0_8px_20px_rgba(24,189,235,0.35)]'
                          : 'bg-[#F4F8FC] text-[#105991]',
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                  </div>

                  <p
                    className={cn(
                      'mt-4 text-[14px] leading-relaxed transition-colors',
                      isFocused ? 'text-white/82' : 'text-[#061535]/72',
                    )}
                  >
                    {item.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── SECTION 6: PRE-FOOTER CONSULTATION BAND & FOOTER ── */}
      <ServiceConsultationBand />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
