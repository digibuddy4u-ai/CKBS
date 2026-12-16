import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpenCheck,
  ChevronDown,
  ChevronRight,
  Cpu,
  Layers,
  MessageCircle,
  Users,
  Wallet,
  Workflow,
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

const ZOHO_APPS = [
  {
    id: 'one',
    no: '01',
    name: 'Zoho One',
    icon: Layers,
    tagline: 'Unified Operating System',
    desc: 'Connect sales, accounting, HR, and operations inside one synchronized cloud ecosystem.',
  },
  {
    id: 'crm',
    no: '02',
    name: 'Zoho CRM Plus',
    icon: Workflow,
    tagline: 'Customer Experience Suite',
    desc: 'Streamline lead capture, deal pipelines, and automated customer follow-ups.',
  },
  {
    id: 'finance',
    no: '03',
    name: 'Zoho Finance',
    icon: Wallet,
    tagline: 'VAT & Accounting Automation',
    desc: 'Automate UAE VAT-compliant invoicing, expense tracking, and real-time ledgers.',
  },
  {
    id: 'workplace',
    no: '04',
    name: 'Zoho WorkPlace',
    icon: BookOpenCheck,
    tagline: 'Team Collaboration Hub',
    desc: 'Centralize business email, documents, and real-time team communication.',
  },
  {
    id: 'creator',
    no: '05',
    name: 'Zoho Creator',
    icon: Cpu,
    tagline: 'Custom Business Apps',
    desc: 'Build tailored low-code workflows and approvals matched to your internal processes.',
  },
  {
    id: 'hr',
    no: '06',
    name: 'Zoho HR',
    icon: Users,
    tagline: 'People & Payroll Sync',
    desc: 'Manage employee onboarding, attendance, leave policies, and payroll records seamlessly.',
  },
];

const SERVICES_PROVIDED = [
  {
    id: 'zoho-setup',
    title: 'Zoho Setup & Customization',
    detail:
      'Initial setup and personalized configuration of Zoho apps to align with your unique business processes.',
  },
  {
    id: 'zoho-crm',
    title: 'Zoho CRM Integration',
    detail:
      'Seamless integration of Zoho CRM with existing systems to enhance customer relationship management.',
  },
  {
    id: 'process-automation',
    title: 'Business Process Automation',
    detail:
      'Automating workflows with Zoho apps to streamline repetitive tasks and increase efficiency.',
  },
  {
    id: 'third-party',
    title: 'Third-Party Integration',
    detail:
      'Integration of Zoho with other third-party applications and platforms to create a unified business ecosystem.',
  },
  {
    id: 'data-migration',
    title: 'Data Migration',
    detail:
      'Safe and efficient transfer of data from legacy systems to Zoho without any data loss or downtime.',
  },
  {
    id: 'zoho-analytics',
    title: 'Zoho Analytics & Reporting',
    detail:
      'Custom reports and dashboards to provide actionable insights for informed decision-making.',
  },
  {
    id: 'zoho-books',
    title: 'Zoho Books & Finance Setup',
    detail:
      'Configuration of Zoho Books and other financial modules for accurate accounting and financial management.',
  },
  {
    id: 'zoho-desk',
    title: 'Zoho Desk & Support Optimization',
    detail:
      'Setup and customization of Zoho Desk to improve customer support and service delivery.',
  },
  {
    id: 'cloud-migration',
    title: 'Cloud Migration',
    detail:
      'Transitioning to Zoho’s secure cloud infrastructure for improved scalability and collaboration.',
  },
  {
    id: 'ongoing-support',
    title: 'Ongoing Support & Training',
    detail:
      'Continuous technical support and staff training to ensure you make the most of Zoho’s features.',
  },
];

export default function ZohoIntegration() {
  const [activeAppIdx, setActiveAppIdx] = useState(0);
  const [wheelPaused, setWheelPaused] = useState(false);
  const [openServiceId, setOpenServiceId] = useState('zoho-setup');

  useEffect(() => {
    if (wheelPaused) return undefined;
    const timer = setInterval(() => {
      setActiveAppIdx((prev) => (prev + 1) % ZOHO_APPS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [wheelPaused]);

  const activeApp = ZOHO_APPS[activeAppIdx];
  const ActiveAppIcon = activeApp.icon;

  return (
    <div className="min-h-screen bg-white text-[#061535] selection:bg-[#18BDEB]/25 selection:text-[#061535]">
      <Helmet>
        <title>Advanced Zoho Integration Support | CKBS — Chapa Kazi Business Services</title>
        <meta
          name="description"
          content="Elevate your business operations with CKBS Advanced Zoho Integration Support across Zoho One, Zoho CRM Plus, Zoho Finance, WorkPlace, Creator, and HR."
        />
      </Helmet>

      <Header />

      {/* ── SECTION 1: HERO + INTERACTIVE ZOHO ECOSYSTEM WHEEL ── */}
      <section className="relative overflow-hidden bg-[#061535] pt-28 pb-24 text-white lg:pt-32 lg:pb-28">
        <DotMatrixCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_45%,rgba(24,189,235,0.16),transparent_58%)]"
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
                <span className="text-white/95">Zoho Integration</span>
              </motion.nav>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
                className="mb-4 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5"
              >
                <img
                  src="/logos/software/zoho-partner-logo.png"
                  alt="Zoho Authorized Partner"
                  className="h-5 w-auto object-contain"
                />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
                  Authorized Partner
                </span>
              </motion.div>

              <TextReveal triggerOnScroll={false} delay={0.08}>
                <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[50px]">
                  Advanced Zoho{' '}
                  <span className="text-[#18BDEB]">Integration Support</span>
                </h1>
              </TextReveal>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-[16.5px]"
              >
                Elevate your business operations with our Advanced Zoho Integration
                Support. Zoho&apos;s suite of cloud-based applications is designed to
                streamline every aspect of your business, from CRM and project
                management to accounting and marketing automation. Our team of Zoho
                experts ensures that you get the most out of Zoho&apos;s capabilities by
                providing customized integration, optimization, and ongoing support.
                Whether you&apos;re a small business or a large organization, we help you
                harness the power of Zoho to drive efficiency and growth.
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
                  <span>Book a Zoho Consultation</span>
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
                  <span>WhatsApp an Expert</span>
                </a>
              </motion.div>
            </div>

            {/* Right Interactive Zoho 6-App Ecosystem Wheel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: EASE }}
              onMouseEnter={() => setWheelPaused(true)}
              onMouseLeave={() => setWheelPaused(false)}
              className="lg:col-span-6"
            >
              <div className="relative mx-auto flex max-w-[460px] flex-col items-center">
                {/* 6-Node Orbital Wheel */}
                <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[380px] sm:w-[380px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(24,189,235,0.14),transparent_65%)]"
                  />

                  {/* Subtle rotating outer ring */}
                  <svg
                    viewBox="0 0 380 380"
                    className="pointer-events-none absolute inset-0 h-full w-full animate-[spin_55s_linear_infinite]"
                    aria-hidden="true"
                  >
                    <circle
                      cx="190"
                      cy="190"
                      r="170"
                      fill="none"
                      stroke="rgba(24,189,235,0.22)"
                      strokeWidth="1.2"
                      strokeDasharray="4 8"
                    />
                  </svg>

                  {/* Base ring + radial spoke lines */}
                  <svg
                    viewBox="0 0 380 380"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <circle
                      cx="190"
                      cy="190"
                      r="138"
                      fill="rgba(6,21,53,0.55)"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="2"
                    />
                    {ZOHO_APPS.map((app, idx) => {
                      const angleRad = ((-90 + idx * 60) * Math.PI) / 180;
                      const x2 = 190 + 138 * Math.cos(angleRad);
                      const y2 = 190 + 138 * Math.sin(angleRad);
                      const isCurrent = idx === activeAppIdx;
                      return (
                        <line
                          key={app.id}
                          x1="190"
                          y1="190"
                          x2={x2}
                          y2={y2}
                          stroke={
                            isCurrent ? '#18BDEB' : 'rgba(255,255,255,0.08)'
                          }
                          strokeWidth={isCurrent ? 2 : 1}
                          strokeDasharray={isCurrent ? 'none' : '3 4'}
                        />
                      );
                    })}
                  </svg>

                  {/* 6 Zoho App Nodes */}
                  {ZOHO_APPS.map((app, idx) => {
                    const Icon = app.icon;
                    const angleRad = ((-90 + idx * 60) * Math.PI) / 180;
                    const radiusPct = 36.3;
                    const leftPct = 50 + radiusPct * Math.cos(angleRad);
                    const topPct = 50 + radiusPct * Math.sin(angleRad);
                    const isSelected = idx === activeAppIdx;

                    return (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => setActiveAppIdx(idx)}
                        style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                        aria-label={app.name}
                        className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                      >
                        <span
                          className={cn(
                            'flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 sm:h-12 sm:w-12',
                            isSelected
                              ? 'scale-115 border-white bg-[#18BDEB] text-[#061535] shadow-[0_0_24px_rgba(24,189,235,0.75)]'
                              : 'border-white/20 bg-[#0A224E] text-white/75 group-hover:border-[#18BDEB] group-hover:text-white',
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span
                          className={cn(
                            'pointer-events-none absolute top-full left-1/2 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold transition-all duration-200',
                            isSelected
                              ? 'bg-[#061535]/95 text-[#7DD3FC] opacity-100'
                              : 'text-white/65 opacity-0 group-hover:opacity-100',
                          )}
                        >
                          {app.name}
                        </span>
                      </button>
                    );
                  })}

                  {/* Center ZOHO Implementation Hub */}
                  <div className="relative z-10 flex h-[140px] w-[140px] flex-col items-center justify-center rounded-full border border-[#18BDEB]/35 bg-[#071A40]/95 p-4 text-center shadow-inner">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#7DD3FC]">
                      ZOHO
                    </span>
                    <span className="mt-0.5 text-sm font-bold text-white">
                      Implementation
                    </span>
                    <span className="mt-1.5 rounded-full bg-[#18BDEB]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#18BDEB]">
                      {activeApp.no} / 06
                    </span>
                  </div>
                </div>

                {/* Active Zoho App Spotlight Card */}
                <div className="mt-4 w-full rounded-2xl border border-white/12 bg-[#071A40]/90 p-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeApp.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.35, ease: EASE },
                      }}
                      exit={{
                        opacity: 0,
                        y: -6,
                        transition: { duration: 0.2, ease: 'easeIn' },
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#18BDEB]/20 text-[#18BDEB]">
                            <ActiveAppIcon className="h-4 w-4" />
                          </span>
                          <span className="text-base font-bold text-white">
                            {activeApp.name}
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold text-[#7DD3FC]">
                          {activeApp.tagline}
                        </span>
                      </div>
                      <p className="mt-2.5 text-[13px] leading-relaxed text-white/75">
                        {activeApp.desc}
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

      {/* ── SECTION 2: WHY INTEGRATE ZOHO & SERVICES WE PROVIDE ── */}
      <section className="bg-white pt-14 pb-20 lg:pt-16 lg:pb-24">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Column: Why integrate Zoho? */}
            <ScrollReveal className="lg:col-span-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Cloud Efficiency
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#061535] sm:text-4xl">
                Why integrate Zoho?
              </h2>
              <p className="mt-5 text-[15px] leading-[1.75] text-[#061535]/75">
                Integrating Zoho offers unmatched versatility, scalability, and
                real-time collaboration. Zoho&apos;s wide range of applications enables
                businesses to centralize data, automate manual processes, and gain
                insights across departments like sales, finance, HR, and more. By
                leveraging Zoho, companies can improve productivity, enhance customer
                relationships, and make data-driven decisions for better outcomes.
              </p>

              <div className="mt-8 inline-flex items-center gap-3.5 rounded-2xl border border-[#105991]/15 bg-[#F4F8FC] px-5 py-3.5">
                <img
                  src="/logos/software/zoho-partner-logo.png"
                  alt="Zoho Authorized Partner"
                  className="h-7 w-auto object-contain"
                />
                <div className="text-xs leading-snug text-[#061535]/75">
                  <div className="font-bold text-[#061535]">
                    Zoho Authorized Partner
                  </div>
                  <div>Certified implementation &amp; ongoing support</div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Column: Interactive Services We Provide Accordion */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#105991]/15 bg-[#F4F8FC] p-6 sm:p-8">
                <div className="mb-5 flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-[#061535]">
                    Services We Provide
                  </h3>
                  <span className="rounded-full bg-[#061535] px-3 py-1 font-mono text-[11px] font-bold text-[#18BDEB]">
                    10 Services
                  </span>
                </div>

                <div className="space-y-3">
                  {SERVICES_PROVIDED.map((srv) => {
                    const isOpen = openServiceId === srv.id;
                    return (
                      <div
                        key={srv.id}
                        className={cn(
                          'overflow-hidden rounded-2xl border bg-white transition-all duration-300',
                          isOpen
                            ? 'border-[#18BDEB] shadow-[0_12px_30px_rgba(16,89,145,0.1)]'
                            : 'border-[#105991]/10 hover:border-[#105991]/30',
                        )}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenServiceId(isOpen ? null : srv.id)
                          }
                          aria-expanded={isOpen}
                          className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                        >
                          <span className="text-[15px] font-bold text-[#061535]">
                            {srv.title}
                          </span>
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 shrink-0 text-[#105991] transition-transform duration-300',
                              isOpen && 'rotate-180 text-[#18BDEB]',
                            )}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{
                                height: 'auto',
                                opacity: 1,
                                transition: { duration: 0.3, ease: EASE },
                              }}
                              exit={{
                                height: 0,
                                opacity: 0,
                                transition: { duration: 0.2, ease: 'easeIn' },
                              }}
                              className="overflow-hidden"
                            >
                              <div className="border-t border-[#105991]/10 px-5 py-4 text-[13.5px] leading-relaxed text-[#061535]/72">
                                {srv.detail}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                {/* Empower Your Business with Zoho */}
                <div className="mt-6 rounded-2xl border border-[#105991]/20 bg-[#061535] p-6 text-white">
                  <h4 className="text-lg font-bold text-[#18BDEB]">
                    Empower Your Business with Zoho
                  </h4>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-white/80">
                    Our Advanced Zoho Integration Support ensures a seamless
                    experience, helping you make the most of Zoho&apos;s comprehensive
                    tools and applications. We tailor every integration to your
                    business&apos;s unique requirements, ensuring a smooth workflow and
                    enhanced productivity. By partnering with us, you gain expert
                    guidance, ongoing support, and a trusted partner dedicated to your
                    success in the digital landscape. Take the next step in optimizing
                    your business with Zoho—let&apos;s make it happen together!
                  </p>
                </div>
              </div>
            </div>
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
