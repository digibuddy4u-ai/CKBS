import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  FileCheck2,
  Globe2,
  Landmark,
  MessageCircle,
  Plane,
  Scale,
  ShieldCheck,
  Sparkles,
  User,
  Users,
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

const EASE = [0.22, 1, 0.36, 1];

const SETUP_STEPS = [
  {
    no: '1',
    shortLabel: 'Activity',
    badge: 'Jurisdiction Match',
    icon: Building2,
    title: 'Choose your business activity',
    body: 'Your business type determines which free zone or jurisdiction is most suitable. Many free zones specialize in specific sectors such as media, logistics, healthcare, or technology. If your operations rely on import or export, choosing a zone near major airports or seaports can offer significant advantages.',
  },
  {
    no: '2',
    shortLabel: 'Name',
    badge: 'DED / Authority Check',
    icon: Sparkles,
    title: 'Select a Company Name',
    body: 'Pick a business name that follows UAE naming rules. Avoid offensive terms, references to religious or political entities, or abbreviations of personal names. If using a person’s name, it must be written in full.',
  },
  {
    no: '3',
    shortLabel: 'Documents',
    badge: 'MOA & KYC Prep',
    icon: FileCheck2,
    title: 'Complete the Incorporation Documents',
    body: 'To start your application, provide passports of all shareholders along with your chosen business activity and name. Some free zones may request additional documents like a business plan or a No Objection Certificate (NOC). Our consultants can prepare and manage all required paperwork for you.',
  },
  {
    no: '4',
    shortLabel: 'License',
    badge: 'Trade License Issued',
    icon: ShieldCheck,
    title: 'Receive Your Business License',
    body: 'After your application is approved, your company license will be issued by the authorities. We’ll inform you as soon as your documents are ready for collection.',
  },
  {
    no: '5',
    shortLabel: 'Banking',
    badge: 'UAE Corporate Account',
    icon: Landmark,
    title: 'Open a Corporate Bank Account',
    body: 'Once your documents are in hand, you can open your corporate bank account with a UAE bank. The country hosts many reputable local and international banks. We assist you in selecting the most suitable banking partner based on your business needs.',
  },
  {
    no: '6',
    shortLabel: 'Visa',
    badge: 'Emirates ID & Residency',
    icon: Plane,
    title: 'Process Your Visa',
    body: 'The final step is completing your visa requirements. Many free zones allow visas for owners, employees, and dependents. The visa procedure typically includes entry permit issuance, status adjustment, medical testing, Emirates ID registration, and visa stamping.',
  },
];

const HERO_STEPS_INTERVAL = 3400;

const WHY_UAE_PILLARS = [
  {
    no: '01',
    label: 'Business-Friendly Reforms',
    highlight: 'Long-term visas & free zones',
    content: (
      <>
        UAE has become one of the world&apos;s{' '}
        <strong className="font-semibold text-[#061535]">
          most business-friendly destinations
        </strong>{' '}
        thanks to continuous reforms aimed at supporting entrepreneurs and
        international investors. With{' '}
        <strong className="font-semibold text-[#061535]">
          long-term visas, free zones
        </strong>
        , and{' '}
        <strong className="font-semibold text-[#061535]">
          simplified regulations
        </strong>
        , the UAE offers an environment where foreign owners can set up and
        operate with ease.
      </>
    ),
  },
  {
    no: '02',
    label: 'Global Trade & Finance Hub',
    highlight: 'World-class connectivity',
    content: (
      <>
        In recent years, UAE has strengthened its position as a{' '}
        <strong className="font-semibold text-[#061535]">
          global hub for trade and finance
        </strong>
        . The UAE ranks among the world&apos;s{' '}
        <strong className="font-semibold text-[#061535]">
          top business centers
        </strong>
        , supported by{' '}
        <strong className="font-semibold text-[#061535]">
          world-class infrastructure, strategic connectivity
        </strong>{' '}
        between Europe, Asia, and Africa, and the{' '}
        <strong className="font-semibold text-[#061535]">
          absence of many business taxes
        </strong>
        .
      </>
    ),
  },
  {
    no: '03',
    label: '100% Foreign Ownership',
    highlight: 'FDI Law & diversification',
    content: (
      <>
        The emirate&apos;s efforts to{' '}
        <strong className="font-semibold text-[#061535]">
          diversify beyond oil
        </strong>{' '}
        have created a stable, pro-business ecosystem across multiple sectors.
        The introduction of the{' '}
        <strong className="font-semibold text-[#061535]">
          Foreign Direct Investment (FDI) Law
        </strong>
        - allowing{' '}
        <strong className="font-semibold text-[#061535]">
          100% foreign ownership
        </strong>
        - has further encouraged global businesses to establish operations in
        the UAE.
      </>
    ),
  },
  {
    no: '04',
    label: 'Investor-Friendly Economy',
    highlight: 'Billions in annual FDI',
    content: (
      <>
        With{' '}
        <strong className="font-semibold text-[#061535]">
          billions in annual foreign investments
        </strong>{' '}
        and a consistently{' '}
        <strong className="font-semibold text-[#061535]">
          open, investor-friendly economy
        </strong>
        , UAE continues to be one of the{' '}
        <strong className="font-semibold text-[#061535]">
          most attractive places
        </strong>{' '}
        for entrepreneurs looking to start or expand their business.
      </>
    ),
  },
];

const LEGAL_STRUCTURES = [
  {
    no: '01',
    icon: User,
    tag: 'Individual',
    title: 'Sole Proprietorship',
    body: 'Owned entirely by one individual who controls all operations and profits. All nationalities may set up a sole proprietorship, but only UAE and GCC nationals can form commercial or industrial entities under this structure.',
    ownership: '100% Single Owner',
    scope: 'Full Operational Control',
    bestFor: 'Solo Consultants & Proprietors',
  },
  {
    no: '02',
    icon: Scale,
    tag: 'Professional',
    title: 'Civil Company',
    body: 'Suitable for professional services such as doctors, lawyers, engineers, and accountants. At least 51% ownership must be held by a UAE national.',
    ownership: 'Min. 51% UAE National',
    scope: 'Licensed Professional Services',
    bestFor: 'Doctors, Lawyers, Engineers & Accountants',
  },
  {
    no: '03',
    icon: Users,
    tag: '2–50 Partners',
    title: 'Limited Liability Company (LLC)',
    body: 'An LLC can have 2 to 50 shareholders, with liability limited to each partner’s share. Profit and loss are distributed according to ownership percentage. A 51% local ownership requirement applies, and companies with more than seven partners must appoint a board of directors.',
    ownership: '2 to 50 Shareholders',
    scope: 'Limited to Partner’s Share',
    bestFor: 'Commercial & Mainland Ventures',
  },
  {
    no: '04',
    icon: Globe2,
    tag: '100% Parent',
    title: 'Branch of a Foreign Company',
    body: 'Allows a foreign business to operate in the UAE while remaining 100% owned by the parent company. However, all imported materials must go through a UAE-based trading company.',
    ownership: '100% Parent Company',
    scope: 'Extension of Foreign Entity',
    bestFor: 'International Expansion into UAE',
  },
  {
    no: '05',
    icon: Building2,
    tag: 'Free Zone',
    title: 'Free Zone Company',
    body: 'Ideal for foreign entrepreneurs seeking full ownership and operational flexibility. Free zone entities typically have 2 to 5 shareholders, enjoy multiple incentives, but cannot sell directly into the UAE mainland without a local distributor.',
    ownership: '100% Foreign Ownership',
    scope: 'Typically 2–5 Shareholders',
    bestFor: 'Global Trade & Tax-Incentive Ops',
  },
  {
    no: '06',
    icon: Briefcase,
    tag: 'Solo License',
    title: 'Freelancers',
    body: 'Freelancers can obtain a license through a free zone. Requirements generally include an application, CV, bank reference, and a notarized identification form. A freelance visa can also be requested.',
    ownership: 'Independent Permit',
    scope: 'Free Zone License + Visa Option',
    bestFor: 'Independent Specialists & Creators',
  },
];

export default function BusinessSetupInUae() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [whyIdx, setWhyIdx] = useState(0);
  const [whyPaused, setWhyPaused] = useState(false);
  const [structureIdx, setStructureIdx] = useState(0);

  // 60fps direct-DOM orbital sweep (zero React re-renders per frame)
  const sweepRef = useRef(0);
  const targetDegRef = useRef(null);
  const arcRef = useRef(null);
  const orbRef = useRef(null);

  useEffect(() => {
    let rafId = null;
    let lastTime = performance.now();
    const DEG_PER_MS = 360 / 21000; // 3.5s per step, 21s full orbit
    const circumference = 2 * Math.PI * 142;

    const tick = (now) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      if (targetDegRef.current !== null) {
        const target = targetDegRef.current;
        const diff = target - sweepRef.current;
        if (Math.abs(diff) < 0.3) {
          sweepRef.current = target;
          targetDegRef.current = null;
        } else {
          sweepRef.current += diff * 0.14;
        }
      } else if (!isPaused) {
        sweepRef.current = (sweepRef.current + dt * DEG_PER_MS) % 360;
      }

      const deg = ((sweepRef.current % 360) + 360) % 360;

      if (arcRef.current) {
        const offset = circumference * (1 - Math.max(0.02, deg / 360));
        arcRef.current.setAttribute('stroke-dashoffset', offset.toFixed(2));
      }

      if (orbRef.current) {
        const rad = ((deg - 90) * Math.PI) / 180;
        orbRef.current.setAttribute('cx', (190 + 142 * Math.cos(rad)).toFixed(2));
        orbRef.current.setAttribute('cy', (190 + 142 * Math.sin(rad)).toFixed(2));
      }

      const nearestIdx = Math.floor(((deg + 30) % 360) / 60);
      setActiveIdx((prev) => (prev !== nearestIdx ? nearestIdx : prev));

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isPaused]);

  const handleSelectDialStep = (idx) => {
    setActiveIdx(idx);
    targetDegRef.current = idx * 60;
  };

  useEffect(() => {
    if (whyPaused) return undefined;
    const timer = setInterval(() => {
      setWhyIdx((prev) => (prev + 1) % WHY_UAE_PILLARS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [whyPaused]);

  const activeWhy = WHY_UAE_PILLARS[whyIdx];
  const activeStructure = LEGAL_STRUCTURES[structureIdx];
  const ActiveStructureIcon = activeStructure.icon;

  const activeStep = SETUP_STEPS[activeIdx];
  const ActiveIcon = activeStep.icon;

  return (
    <div className="min-h-screen bg-white text-[#061535] selection:bg-[#18BDEB]/25 selection:text-[#061535]">
      <Helmet>
        <title>Business Setup in UAE | Company Formation in Dubai | CKBS</title>
        <meta
          name="description"
          content="Launch your business in the UAE with expert guidance at every stage. From company formation and licensing to corporate bank account and visas with CKBS."
        />
      </Helmet>

      <Header />

      {/* ── SECTION 1: 2-COLUMN CINEMATIC HERO + INTERACTIVE FORMATION ECOSYSTEM ── */}
      <section className="relative overflow-hidden bg-[#061535] pt-28 pb-24 text-white lg:pt-32 lg:pb-28">
        {/* Lightweight Skyline Background */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 0.45, scale: 1 }}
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

        {/* Deep Navy Atmospheric Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061535]/95 via-[#061535]/80 to-[#061535]/65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_44%,rgba(24,189,235,0.16),transparent_58%)]"
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Editorial Headline + CTAs (Homepage Style) */}
            <div className="lg:col-span-6">
              <motion.nav
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                aria-label="Breadcrumb"
                className="mb-4 flex items-center gap-2 text-xs font-medium text-white/60"
              >
                <Link to="/" className="transition-colors hover:text-[#18BDEB]">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-white/35" />
                <span className="text-white/90">Business Setup in UAE</span>
              </motion.nav>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#18BDEB]/35 bg-[#18BDEB]/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#7DD3FC]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#18BDEB] animate-pulse" />
                <span>Chapa Kazi Business Services · UAE</span>
              </motion.div>

              <TextReveal triggerOnScroll={false} delay={0.1}>
                <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                  Business Setup{' '}
                  <span className="block text-[#18BDEB]">in the UAE.</span>
                </h1>
              </TextReveal>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              >
                Launch your business in the UAE with expert guidance at every stage.
                From company formation to regulatory compliance, our specialists ensure
                a smooth, fast, and fully compliant setup process tailored to your
                financial goals.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.3, ease: EASE }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#105991] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(16,89,145,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#18BDEB] hover:text-[#061535]"
                >
                  <span>Contact Us Now</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>

                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#18BDEB] hover:bg-[#18BDEB]/15"
                >
                  <MessageCircle className="h-4 w-4 text-[#18BDEB]" />
                  <span>WhatsApp an Advisor</span>
                </a>
              </motion.div>
            </div>

            {/* Right Column: Bespoke 60fps Circular UAE Formation Orbital Dial */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="lg:col-span-6"
            >
              <div className="relative mx-auto flex max-w-[460px] flex-col items-center">
                {/* Circular Orbital Dial */}
                <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[380px] sm:w-[380px]">
                  {/* Ambient radial cyan glow (no heavy blur filter) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(24,189,235,0.14),transparent_65%)]"
                  />

                  {/* Subtle outer dashed ring (CSS GPU rotation) */}
                  <svg
                    viewBox="0 0 380 380"
                    className="pointer-events-none absolute inset-0 h-full w-full animate-[spin_55s_linear_infinite]"
                    aria-hidden="true"
                  >
                    <circle
                      cx="190"
                      cy="190"
                      r="172"
                      fill="none"
                      stroke="rgba(24,189,235,0.22)"
                      strokeWidth="1.2"
                      strokeDasharray="4 8"
                    />
                  </svg>

                  {/* Main 60fps Direct-DOM Progress Arc & Sweeping Orb */}
                  <svg
                    viewBox="0 0 380 380"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="setupDialGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#105991" />
                        <stop offset="60%" stopColor="#18BDEB" />
                        <stop offset="100%" stopColor="#7DD3FC" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="190"
                      cy="190"
                      r="142"
                      fill="rgba(6,21,53,0.55)"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="3"
                    />
                    <circle
                      ref={arcRef}
                      cx="190"
                      cy="190"
                      r="142"
                      fill="none"
                      stroke="url(#setupDialGrad)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      transform="rotate(-90 190 190)"
                      strokeDasharray={2 * Math.PI * 142}
                      strokeDashoffset={2 * Math.PI * 142 * 0.98}
                    />
                    <circle
                      ref={orbRef}
                      cx="190"
                      cy="48"
                      r="6"
                      fill="#FFFFFF"
                      stroke="#18BDEB"
                      strokeWidth="2.5"
                    />
                  </svg>

                  {/* 6 Orbital Step Nodes */}
                  {SETUP_STEPS.map((step, idx) => {
                    const angleDeg = -90 + idx * 60;
                    const angleRad = (angleDeg * Math.PI) / 180;
                    const radiusPct = 37.4; // 142 / 380 * 100
                    const leftPct = 50 + radiusPct * Math.cos(angleRad);
                    const topPct = 50 + radiusPct * Math.sin(angleRad);
                    const isSelected = idx === activeIdx;
                    const isDone = idx < activeIdx;

                    return (
                      <button
                        key={step.no}
                        type="button"
                        onClick={() => handleSelectDialStep(idx)}
                        style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                        aria-label={`Step ${step.no}: ${step.title}`}
                        className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                      >
                        <span
                          className={cn(
                            'relative flex h-10 w-10 items-center justify-center rounded-full border font-mono text-xs font-bold transition-all duration-500 sm:h-11 sm:w-11',
                            isSelected
                              ? 'scale-115 border-white bg-[#18BDEB] text-[#061535] shadow-[0_0_24px_rgba(24,189,235,0.75)]'
                              : isDone
                                ? 'border-[#18BDEB]/70 bg-[#0A224E] text-[#7DD3FC]'
                                : 'border-white/20 bg-[#061535]/90 text-white/60 group-hover:border-[#18BDEB]/60 group-hover:text-white',
                          )}
                        >
                          0{step.no}
                        </span>
                        <span
                          className={cn(
                            'pointer-events-none absolute top-full left-1/2 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold transition-all duration-300',
                            isSelected
                              ? 'bg-[#061535]/90 text-[#7DD3FC] opacity-100'
                              : 'text-white/50 opacity-0 group-hover:opacity-100',
                          )}
                        >
                          {step.shortLabel}
                        </span>
                      </button>
                    );
                  })}

                  {/* Center Crossfade Content */}
                  <div className="relative z-10 flex w-[210px] flex-col items-center text-center">
                    <AnimatePresence mode="popLayout">
                      <motion.div
                        key={activeStep.no}
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                        }}
                        exit={{
                          opacity: 0,
                          y: -8,
                          scale: 0.96,
                          transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                        }}
                        className="flex flex-col items-center"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#18BDEB]/35 bg-[#18BDEB]/15 text-[#18BDEB] shadow-inner">
                          <ActiveIcon className="h-5 w-5" />
                        </span>

                        <span className="mt-3 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#7DD3FC]">
                          Step 0{activeStep.no} of 06
                        </span>

                        <h3 className="mt-1.5 text-base font-bold leading-snug text-white sm:text-[17px]">
                          {activeStep.title}
                        </h3>

                        <span className="mt-2.5 inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          {activeStep.badge}
                        </span>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Sleek Glass Description Pill Below Dial */}
                <div className="mt-4 w-full rounded-2xl border border-white/12 bg-[#061535]/85 px-5 py-3.5 text-center">
                  <AnimatePresence mode="popLayout">
                    <motion.p
                      key={`desc-${activeStep.no}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                      }}
                      exit={{
                        opacity: 0,
                        y: -6,
                        transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
                      }}
                      className="text-[12.5px] leading-relaxed text-white/75"
                    >
                      {activeStep.body}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>

        {/* Smooth Rounded White Arch Transition (matches Homepage Hero) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-8 rounded-t-[32px] bg-white"
        />
      </section>

      {/* ── SECTION 2: HOW TO START A BUSINESS IN UAE? (6 STEPS) ── */}
      <section className="bg-white pt-14 pb-20 lg:pt-16 lg:pb-24">
        <Container>
          <ScrollReveal>
            <div className="mx-auto max-w-4xl text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                6-Step Formation Process
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#061535] sm:text-4xl">
                How to Start a Business in UAE?
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[#061535]/75">
                Starting a business in UAE has become more streamlined than ever. With
                the UAE&apos;s rapid economic growth and continuous development projects,
                the environment is highly attractive for new businesses. Entrepreneurs can
                choose to set up onshore, offshore, or in popular free zones that offer
                major benefits such as 0% corporate tax, full foreign ownership, easy
                capital repatriation, and no currency limits.
              </p>
              <p className="mt-3.5 text-[15px] leading-relaxed text-[#061535]/75">
                While the process may appear complex, it becomes simple with the right
                guidance. We break the company formation journey into six basic steps to
                help you set up quickly and confidently.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SETUP_STEPS.map((step, idx) => (
              <motion.div
                key={step.no}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.48, delay: (idx % 3) * 0.08, ease: EASE }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col rounded-2xl border border-[#105991]/12 border-l-4 border-l-[#105991] bg-white p-7 shadow-[0_10px_30px_rgba(6,21,53,0.06)] transition-all duration-300 hover:border-l-[#18BDEB] hover:shadow-[0_18px_42px_rgba(16,89,145,0.14)]"
              >
                <div className="text-4xl font-extrabold leading-none text-[#105991] transition-colors duration-300 group-hover:text-[#18BDEB]">
                  {step.no}
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-[#061535]">
                  {step.title}
                </h3>

                <p className="mt-3 text-[13.5px] leading-relaxed text-[#061535]/72">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── SECTION 3: CREATIVE INTERACTIVE WHY SET UP A BUSINESS IN UAE ── */}
      <section
        onMouseEnter={() => setWhyPaused(true)}
        onMouseLeave={() => setWhyPaused(false)}
        className="relative overflow-hidden border-t border-[#105991]/10 bg-[#F4F8FC] py-20 lg:py-24"
      >
        <Container>
          <ScrollReveal>
            <div className="text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Global Business Destination
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#061535] sm:text-4xl">
                Why Set up a Business in UAE?
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: 4 Interactive Story Pillar Cards */}
            <div className="space-y-3.5 lg:col-span-6">
              {WHY_UAE_PILLARS.map((pillar, idx) => {
                const isActive = idx === whyIdx;
                return (
                  <motion.button
                    key={pillar.no}
                    type="button"
                    onClick={() => setWhyIdx(idx)}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={cn(
                      'group relative w-full cursor-pointer overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300',
                      isActive
                        ? 'border-[#18BDEB] bg-white shadow-[0_18px_40px_rgba(16,89,145,0.12)]'
                        : 'border-[#105991]/10 bg-white/65 hover:border-[#105991]/30 hover:bg-white',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="whyUaeActiveBar"
                        transition={{
                          type: 'spring',
                          mass: 0.8,
                          stiffness: 260,
                          damping: 26,
                        }}
                        className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#105991] to-[#18BDEB]"
                      />
                    )}

                    <div className="flex items-center justify-between gap-2 pl-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            'font-mono text-xs font-bold transition-colors',
                            isActive ? 'text-[#18BDEB]' : 'text-[#105991]/60',
                          )}
                        >
                          {pillar.no}
                        </span>
                        <span className="text-sm font-bold text-[#061535]">
                          {pillar.label}
                        </span>
                      </div>
                      <span
                        className={cn(
                          'rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold transition-colors',
                          isActive
                            ? 'bg-[#18BDEB]/15 text-[#105991]'
                            : 'bg-[#061535]/5 text-[#061535]/50',
                        )}
                      >
                        {pillar.highlight}
                      </span>
                    </div>

                    <p className="mt-2.5 pl-2 text-[14px] leading-[1.7] text-[#061535]/75">
                      {pillar.content}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Right Column: Layered Animated Dubai Night Skyline Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="group relative mx-auto max-w-[490px]">
                {/* Floating Glass Badges */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -top-4 -left-4 z-20 hidden rounded-2xl border border-[#18BDEB]/40 bg-[#061535]/90 px-4 py-2.5 text-white shadow-[0_14px_30px_rgba(6,21,53,0.28)] backdrop-blur-md sm:block"
                >
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
                    FDI Law
                  </div>
                  <div className="text-xs font-bold">100% Foreign Ownership</div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -right-4 top-12 z-20 hidden rounded-2xl border border-white/20 bg-white/95 px-4 py-2.5 text-[#061535] shadow-[0_14px_30px_rgba(6,21,53,0.16)] backdrop-blur-md sm:block"
                >
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#105991]">
                    Strategic Hub
                  </div>
                  <div className="text-xs font-bold">Europe · Asia · Africa</div>
                </motion.div>

                {/* Main Image Frame */}
                <div className="relative overflow-hidden rounded-3xl border border-[#105991]/25 bg-[#061535] shadow-[0_30px_75px_rgba(6,21,53,0.26)]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <img
                      src="/images/dubai-night-why-uae.jpg"
                      alt="Dubai, United Arab Emirates skyline at night"
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Atmospheric overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061535]/90 via-[#061535]/15 to-[#061535]/20"
                    />

                    {/* Synced Bottom Glass Spotlight */}
                    <div className="absolute inset-x-4 bottom-4 z-10">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeWhy.no}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                          }}
                          exit={{
                            opacity: 0,
                            y: -8,
                            transition: { duration: 0.2, ease: 'easeIn' },
                          }}
                          className="rounded-2xl border border-white/15 bg-[#061535]/80 p-4 text-white backdrop-blur-md"
                        >
                          <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
                            <span>Pillar {activeWhy.no} / 04</span>
                            <span className="text-[#18BDEB]">{activeWhy.highlight}</span>
                          </div>
                          <div className="mt-1 text-base font-bold text-white">
                            {activeWhy.label}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 4: BUSINESS LEGAL STRUCTURE IN THE UAE ── */}
      <section className="border-t border-[#105991]/10 bg-white py-20 lg:py-24">
        <Container>
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Entity Comparison
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#061535] sm:text-4xl">
                Business Legal Structure in the UAE
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#061535]/72">
                The UAE offers several business structures, each with different rules on
                ownership, liability, and operational scope. Choosing the right one is
                essential for compliance and long-term growth.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left Column: 6 Interactive Structure Selector Tabs */}
            <div className="space-y-2.5 lg:col-span-5">
              {LEGAL_STRUCTURES.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === structureIdx;
                return (
                  <button
                    key={item.no}
                    type="button"
                    onClick={() => setStructureIdx(idx)}
                    className={cn(
                      'group relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-all duration-300',
                      isSelected
                        ? 'border-[#105991] bg-[#F4F8FC] shadow-[0_12px_28px_rgba(16,89,145,0.1)]'
                        : 'border-[#105991]/10 bg-white hover:border-[#18BDEB]/50 hover:bg-[#F4F8FC]/60',
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="legalStructureBar"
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
                          'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
                          isSelected
                            ? 'bg-[#061535] text-[#18BDEB]'
                            : 'bg-[#F4F8FC] text-[#105991] group-hover:bg-[#105991]/10',
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-[14px] font-bold text-[#061535]">
                          {item.title}
                        </div>
                        <div className="text-[11px] font-medium text-[#105991]">
                          {item.tag}
                        </div>
                      </div>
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

            {/* Right Column: Animated Dark-Navy Spotlight Panel */}
            <div className="lg:col-span-7">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#105991]/20 bg-gradient-to-br from-[#061535] via-[#0A224E] to-[#061535] p-7 text-white shadow-[0_26px_65px_rgba(6,21,53,0.22)] sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(24,189,235,0.2),transparent_70%)]"
                />

                {/* Top Header */}
                <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 pb-5">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#7DD3FC]">
                    Structure {activeStructure.no} / 06
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setStructureIdx(
                          (prev) =>
                            (prev - 1 + LEGAL_STRUCTURES.length) %
                            LEGAL_STRUCTURES.length,
                        )
                      }
                      aria-label="Previous legal structure"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-[#18BDEB] hover:bg-[#18BDEB]/15"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setStructureIdx(
                          (prev) => (prev + 1) % LEGAL_STRUCTURES.length,
                        )
                      }
                      aria-label="Next legal structure"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-[#18BDEB] hover:bg-[#18BDEB]/15"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Animated Detail Content */}
                <div className="relative z-10 mt-7 min-h-[210px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStructure.no}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                      }}
                      exit={{
                        opacity: 0,
                        y: -10,
                        transition: { duration: 0.2, ease: 'easeIn' },
                      }}
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#18BDEB]/35 bg-[#18BDEB]/15 text-[#18BDEB]">
                          <ActiveStructureIcon className="h-6 w-6" />
                        </span>
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
                            {activeStructure.tag}
                          </span>
                          <h3 className="text-2xl font-bold text-white sm:text-[26px]">
                            {activeStructure.title}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-5 text-[15px] leading-[1.75] text-white/82">
                        {activeStructure.body}
                      </p>

                      {/* 3 Quick Key Attributes */}
                      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="rounded-xl border border-white/10 bg-white/[0.05] p-3.5">
                          <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7DD3FC]">
                            Ownership
                          </div>
                          <div className="mt-1 text-xs font-semibold text-white">
                            {activeStructure.ownership}
                          </div>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/[0.05] p-3.5">
                          <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7DD3FC]">
                            Scope &amp; Liability
                          </div>
                          <div className="mt-1 text-xs font-semibold text-white">
                            {activeStructure.scope}
                          </div>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/[0.05] p-3.5">
                          <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7DD3FC]">
                            Best For
                          </div>
                          <div className="mt-1 text-xs font-semibold text-white">
                            {activeStructure.bestFor}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 5: PRE-FOOTER CONSULTATION BAND & FOOTER ── */}
      <ServiceConsultationBand />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
