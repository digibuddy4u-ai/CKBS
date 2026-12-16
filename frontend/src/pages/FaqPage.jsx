import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  BookOpenCheck,
  ChevronRight,
  Clock,
  FileCheck2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import FAQ from '../components/sections/FAQ';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import Container from '../components/ui/Container';
import TextReveal from '../components/animations/TextReveal';
import { siteConfig } from '../config/siteConfig';

const EASE = [0.16, 1, 0.36, 1];

const QUICK_FACTS = [
  {
    id: 'retention',
    badge: 'FTA Record Retention',
    stat: '7+ Years',
    title: 'Corporate Tax & Commercial Books',
    detail:
      '7 years after tax period end for Corporate Tax, 5 years for other tax records, and 15 years for real estate VAT records.',
    icon: Clock,
  },
  {
    id: 'mandate',
    badge: 'UAE Federal Decree-Law',
    stat: '100% Mandatory',
    title: 'Required Even Before VAT Threshold',
    detail:
      'Every person conducting business in the UAE must maintain accounting records and commercial books under Art. 4.',
    icon: ShieldCheck,
  },
  {
    id: 'software',
    badge: 'Cloud Accounting',
    stat: 'Zoho · Xero · Tally',
    title: 'Work in Your Existing Stack',
    detail:
      'CKBS is a Zoho Authorized Partner and supports Xero, QuickBooks, and Tally — with setup & training included.',
    icon: BookOpenCheck,
  },
  {
    id: 'ownership',
    badge: 'Client Ownership',
    stat: '7 Working Days',
    title: 'Full Record Handover Guarantee',
    detail:
      'Your books and source documents always belong to you, with complete handover within 7 working days if you move.',
    icon: FileCheck2,
  },
];

export default function FaqPage() {
  const [factIdx, setFactIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setFactIdx((prev) => (prev + 1) % QUICK_FACTS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [paused]);

  const activeFact = QUICK_FACTS[factIdx];
  const ActiveIcon = activeFact.icon;

  const scrollToFaq = () => {
    const el = document.getElementById('faq');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white text-[#061535] selection:bg-[#18BDEB]/25 selection:text-[#061535]">
      <Helmet>
        <title>FAQ | Bookkeeping, VAT &amp; Corporate Tax Questions | CKBS</title>
        <meta
          name="description"
          content="Answers to common questions about Dubai bookkeeping pricing, UAE Corporate Tax record retention, FTA compliance, Zoho Books, and onboarding with CKBS."
        />
      </Helmet>

      <Header />

      {/* ── HERO SECTION ── */}
      <section className="relative overflow-hidden bg-[#061535] pt-28 pb-20 lg:pt-36 lg:pb-24 text-white">
        <DotMatrixCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-[#18BDEB]/12 blur-[120px]"
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <nav
                aria-label="Breadcrumb"
                className="mb-6 flex items-center gap-2 text-xs font-medium text-white/60"
              >
                <Link to="/" className="transition-colors hover:text-[#18BDEB]">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-white/35" aria-hidden="true" />
                <span className="text-[#18BDEB]">FAQ</span>
              </nav>

              <TextReveal
                as="h1"
                className="text-3xl sm:text-5xl lg:text-[50px] font-bold tracking-[-0.025em] leading-[1.08] text-white"
              >
                Clear answers to your accounting &amp; UAE tax questions.
              </TextReveal>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
                className="mt-6 max-w-2xl text-[16px] sm:text-[17.5px] leading-relaxed text-white/75"
              >
                Explore how CKBS handles monthly bookkeeping, UAE Federal Tax Authority
                retention rules, backlog cleanups, and software onboarding — or ask an
                accountant directly in the interactive chat below.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28, ease: EASE }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={scrollToFaq}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#105991] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_32px_-8px_rgba(24,189,235,0.45)] ring-1 ring-[#18BDEB]/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#18BDEB] hover:text-[#061535] cursor-pointer"
                >
                  <span>Browse Questions</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#18BDEB]/60 hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4 text-[#18BDEB]" aria-hidden="true" />
                  <span>WhatsApp an Advisor</span>
                </a>
              </motion.div>
            </div>

            {/* Right Interactive Quick-Fact Deck */}
            <div
              className="lg:col-span-5"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2, ease: EASE }}
                className="relative rounded-3xl border border-white/12 bg-[#0B1F48]/80 p-6 backdrop-blur-md shadow-[0_32px_80px_-24px_rgba(0,0,0,0.6)]"
              >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#10B981] animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#18BDEB]">
                      Quick Compliance Index
                    </span>
                  </div>
                  <span className="font-mono text-xs text-white/55">
                    0{factIdx + 1} / 0{QUICK_FACTS.length}
                  </span>
                </div>

                {/* Animated Fact Card */}
                <div className="mt-5 min-h-[175px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeFact.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      className="rounded-2xl border border-white/10 bg-white/5 p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#18BDEB]">
                            {activeFact.badge}
                          </span>
                          <p className="mt-1 text-2xl font-extrabold tracking-tight text-white">
                            {activeFact.stat}
                          </p>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#18BDEB]/15 text-[#18BDEB]">
                          <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>

                      <p className="mt-3 text-sm font-bold text-white">{activeFact.title}</p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-white/70">
                        {activeFact.detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Interactive Selector Pills */}
                <div className="mt-4 grid grid-cols-4 gap-2">
                  {QUICK_FACTS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFactIdx(idx)}
                      aria-label={item.badge}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === factIdx
                          ? 'bg-[#18BDEB]'
                          : 'bg-white/15 hover:bg-white/35'
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── MIDDLE SECTION: INTERACTIVE FAQ & CHAT ── */}
      <FAQ />

      <ServiceConsultationBand />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
