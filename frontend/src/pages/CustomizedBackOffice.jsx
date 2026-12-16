import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Database,
  Headphones,
  MessageCircle,
  UserCheck,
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

const EASE = [0.16, 1, 0.36, 1];

const BACK_OFFICE_PILLARS = [
  {
    no: '01',
    icon: Calculator,
    title: 'Accounting',
    tag: 'Finance Desk',
    desc: 'Daily bookkeeping, reconciliations, payables, receivables, and structured financial reporting.',
  },
  {
    no: '02',
    icon: Headphones,
    title: 'Technical Support',
    tag: 'Dedicated Helpdesk',
    desc: 'Responsive client and internal technical assistance aligned with your operating hours.',
  },
  {
    no: '03',
    icon: Users,
    title: 'HR',
    tag: 'People Operations',
    desc: 'Recruitment coordination, onboarding documentation, leave tracking, and HR administration.',
  },
  {
    no: '04',
    icon: Briefcase,
    title: 'Admin',
    tag: 'Back-Office Ops',
    desc: 'Vendor coordination, scheduling, document management, and day-to-day operational support.',
  },
  {
    no: '05',
    icon: Database,
    title: 'Data Entry',
    tag: 'Accuracy & Speed',
    desc: 'Clean, structured data processing, CRM updates, and invoice digitization without bottlenecks.',
  },
  {
    no: '06',
    icon: UserCheck,
    title: 'Employee Management',
    tag: 'India Hub + Compliance',
    desc: 'Full local team management, payroll coordination, and local taxes & legalities handled for you.',
  },
];

export default function CustomizedBackOffice() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [sectionIdx, setSectionIdx] = useState(0);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % BACK_OFFICE_PILLARS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activePillar = BACK_OFFICE_PILLARS[activeIdx];
  const ActiveIcon = activePillar.icon;

  return (
    <div className="min-h-screen bg-white text-[#061535] selection:bg-[#18BDEB]/25 selection:text-[#061535]">
      <Helmet>
        <title>Customized Back Office Solutions | CKBS — Chapa Kazi Business Services</title>
        <meta
          name="description"
          content="Save business overhead costs by setting up dedicated back office support in India with CKBS — Accounting, Technical Support, HR, Admin, Data Entry, and Employee Management."
        />
      </Helmet>

      <Header />

      {/* ── SECTION 1: BLUE-THEMED HERO WITH DOT MATRIX WAVE ANIMATION ── */}
      <section className="relative overflow-hidden bg-[#061535] pt-28 pb-24 text-white lg:pt-32 lg:pb-28">
        <DotMatrixCanvas />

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
                <span className="text-white/95">Customized Back Office Solutions</span>
              </motion.nav>

              <TextReveal triggerOnScroll={false} delay={0.08}>
                <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[50px]">
                  Customized{' '}
                  <span className="text-[#18BDEB]">Back Office Solutions</span>
                </h1>
              </TextReveal>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-white/82 sm:text-[17px]"
              >
                Save business overhead costs by outsourcing time-consuming tasks –
                while your team focuses on growing your core business. Set up your
                back office support in India with Chapa Kazi Business Services (CKBS)
                and let us take care of Accounting, Technical Support, HR, Admin, Data
                Entry, and Employee Management, etc.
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
                  <span>Connect With Our Team</span>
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

            {/* Right Interactive Dedicated Back-Office Hub Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="lg:col-span-6"
            >
              <div className="mx-auto max-w-[480px] rounded-3xl border border-white/15 bg-[#071A40]/90 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.42)] sm:p-7">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
                    <span className="h-2 w-2 rounded-full bg-[#18BDEB] animate-pulse" />
                    <span>Dedicated India Hub</span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    Global Team Ready
                  </span>
                </div>

                {/* 6 Interactive Function Pills */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {BACK_OFFICE_PILLARS.map((item, idx) => {
                    const isSelected = idx === activeIdx;
                    return (
                      <button
                        key={item.no}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={cn(
                          'relative cursor-pointer rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition-colors',
                          isSelected
                            ? 'border-[#18BDEB] text-[#061535]'
                            : 'border-white/10 bg-white/[0.04] text-white/70 hover:border-white/25 hover:text-white',
                        )}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="backOfficeHeroPill"
                            transition={{
                              type: 'spring',
                              mass: 0.75,
                              stiffness: 260,
                              damping: 26,
                            }}
                            className="absolute inset-0 rounded-xl bg-[#18BDEB]"
                          />
                        )}
                        <span className="relative z-10 block truncate">{item.title}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Function Spotlight */}
                <div className="mt-5 min-h-[155px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePillar.no}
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
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#18BDEB]/20 text-[#18BDEB]">
                            <ActiveIcon className="h-5 w-5" />
                          </span>
                          <div>
                            <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7DD3FC]">
                              {activePillar.tag}
                            </div>
                            <h3 className="text-base font-bold text-white">
                              {activePillar.title}
                            </h3>
                          </div>
                        </div>
                        <span className="font-mono text-xs font-bold text-white/45">
                          {activePillar.no} / 06
                        </span>
                      </div>

                      <p className="mt-3 text-[13.5px] leading-relaxed text-white/78">
                        {activePillar.desc}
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

      {/* ── SECTION 2: CUSTOMER-FIRST GLOBAL SCALING ── */}
      <section className="bg-white pt-14 pb-20 lg:pt-16 lg:pb-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left: 6 Back Office Capabilities (hover/cursor-driven, independent from hero) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {BACK_OFFICE_PILLARS.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === sectionIdx;
                return (
                  <motion.button
                    key={item.no}
                    type="button"
                    onMouseEnter={() => setSectionIdx(idx)}
                    onClick={() => setSectionIdx(idx)}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE }}
                    whileHover={{ y: -4 }}
                    className={cn(
                      'flex cursor-pointer flex-col items-start rounded-2xl border p-5 text-left transition-all duration-300',
                      isSelected
                        ? 'border-[#18BDEB] bg-[#061535] text-white shadow-[0_18px_40px_rgba(6,21,53,0.18)]'
                        : 'border-[#105991]/12 bg-[#F4F8FC] text-[#061535] hover:border-[#18BDEB] hover:bg-white',
                    )}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={cn(
                          'flex h-9 w-9 items-center justify-center rounded-xl',
                          isSelected
                            ? 'bg-[#18BDEB] text-[#061535]'
                            : 'bg-white text-[#105991]',
                        )}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span
                        className={cn(
                          'font-mono text-xs font-bold',
                          isSelected ? 'text-[#7DD3FC]' : 'text-[#105991]/45',
                        )}
                      >
                        {item.no}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-base font-bold">{item.title}</h3>
                    <p
                      className={cn(
                        'mt-1.5 text-[13px] leading-relaxed',
                        isSelected ? 'text-white/78' : 'text-[#061535]/70',
                      )}
                    >
                      {item.desc}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Right: Customer-First Editorial Card */}
            <ScrollReveal className="lg:col-span-5" delay={0.1}>
              <div className="rounded-3xl border border-[#105991]/15 bg-[#F4F8FC] p-7 sm:p-9">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                  Customer-First Approach
                </span>
                <h2 className="mt-2.5 text-2xl font-bold leading-snug text-[#061535] sm:text-3xl">
                  Grow your team globally without overhead.
                </h2>

                <p className="mt-5 text-[15px] leading-[1.75] text-[#061535]/78">
                  CKBS uses a customer-first approach to accommodate any size
                  enterprise- from start-ups to large established firms and that too at
                  affordable prices. Apart from the back office set up in India, our
                  team also takes care of all local taxes &amp; legalities from your
                  side.
                </p>

                <p className="mt-4 text-[15px] font-semibold leading-relaxed text-[#105991]">
                  Connect with our team today and see how you can grow your team,
                  globally!
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    to="/#contact"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#061535] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#105991]"
                  >
                    <span>Connect With Us</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* ── SECTION 3: PRE-FOOTER CONSULTATION BAND & FOOTER ── */}
      <ServiceConsultationBand />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
