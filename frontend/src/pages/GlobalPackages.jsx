import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeDollarSign,
  BarChart3,
  Check,
  ChevronRight,
  Clock,
  Globe2,
  Headphones,
  Layers,
  Lock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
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

const EASE = [0.16, 1, 0.36, 1];

const HERO_REGIONS = [
  {
    code: 'USD',
    region: 'US & Global',
    starting: '$149',
    standards: 'US GAAP / IFRS',
    reportTime: '5 Working Days',
  },
  {
    code: 'GBP',
    region: 'United Kingdom',
    starting: '$149',
    standards: 'UK GAAP / HMRC',
    reportTime: '5 Working Days',
  },
  {
    code: 'EUR',
    region: 'European Union',
    starting: '$149',
    standards: 'EU VAT / IFRS',
    reportTime: '5 Working Days',
  },
];

const SOLUTION_PILLARS = [
  {
    title: 'Clear & Honest Pricing',
    description:
      "No hidden costs. You'll always know exactly what you're paying for, with every service clearly defined in your chosen plan.",
    icon: BadgeDollarSign,
    tag: '01',
  },
  {
    title: 'Flexible Packages',
    description:
      'Enjoy month-to-month flexibility with no binding contracts. Upgrade, downgrade, or adjust your plan whenever your business needs evolve.',
    icon: Layers,
    tag: '02',
  },
  {
    title: 'Complete International Compliance Coverage',
    description:
      'All packages are structured in accordance with the international laws applicable in your jurisdiction, including VAT, WHT, corporate taxation, other statutory taxes, compliance reporting, and industry-specific accounting standards.',
    icon: Globe2,
    tag: '03',
  },
  {
    title: 'Dedicated Support',
    description:
      'Our support team is available during business hours via email or WhatsApp to help you with any bookkeeping or account-related queries.',
    icon: Headphones,
    tag: '04',
  },
];

const GLOBAL_PACKAGES = [
  {
    id: 'small-business',
    name: 'Small Business & Startup Package',
    price: '$149',
    period: '/ month',
    popular: false,
    subtitle: 'Ideal for early-stage & lean international teams',
    features: [
      'Up to 20 transactions per month',
      'Basic financial statements (P&L, Balance Sheet)',
      'Tax Preparation and filing',
      'Financial planning and advisory',
      'Bank reconciliation',
      'Accounts payable/receivable management',
      'Monthly strategy calls',
      'Budget vs actual reporting',
      'Email and WhatsApp support',
      'Cloud accounting software setup',
      'Basic expense categorization',
      'Audit support and documentation',
    ],
  },
  {
    id: 'growing-company',
    name: 'Growing Company Package',
    price: '$299',
    period: '/ month',
    popular: true,
    subtitle: 'Complete monthly accounting & cash flow clarity',
    features: [
      '20 to 120 transactions per month',
      'Detailed monthly reports with analysis',
      'Tax Preparation and filing',
      'Financial planning and advisory',
      'Monthly strategy calls',
      'Bank reconciliation',
      'Accounts payable/receivable management',
      'Budget vs actual reporting',
      'Email and WhatsApp support',
      'Cloud accounting software setup',
      'Audit support and documentation',
      'Expense management and optimization',
      'Cash flow forecasting',
    ],
  },
  {
    id: 'remote-accountant',
    name: 'Remote Accountant Package',
    price: '$799*',
    period: '/ month',
    popular: false,
    subtitle: 'Full-time dedicated accountant with CFO advisory',
    footnote:
      '(*The mentioned price is the minimum, final quote will be shared upon work assessment)',
    features: [
      'Full time professional accountant with CFO Services',
      'Advanced financial reporting and analytics',
      'Tax Preparation and filing',
      'Dedicated account manager',
      'Priority support (same-time response)',
      'Financial planning and advisory',
      'Custom reporting and dashboards',
      'Monthly strategy calls',
      'Advanced cash flow management',
      'Year-end financial preparation',
      'Audit support and documentation',
      'Flexible Remote Support - Beyond the Job Description',
    ],
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Consistent & Predictable Pricing',
    description:
      'Enjoy straightforward monthly fees that make budgeting simple, with no unexpected charges or hidden add-ons. Adjust your plan anytime as your business scales up or down.',
    icon: ShieldCheck,
  },
  {
    title: 'Skilled Professionals',
    description:
      'Your accounts are handled by qualified bookkeeping experts who understand international business environments, ensuring your financial records are managed with expertise and attention to detail.',
    icon: Users,
  },
  {
    title: 'Quick Reporting',
    description:
      'Receive your monthly financial reports within 5 working days after month-end, giving you fast access to the data you need to make informed decisions without delays.',
    icon: Clock,
  },
  {
    title: 'Safe & Confidential',
    description:
      'Your financial information is protected with high-level security standards, strict privacy protocols, and encrypted cloud-based systems for complete peace of mind.',
    icon: Lock,
  },
];

export default function GlobalPackages() {
  const [regionIndex, setRegionIndex] = useState(0);
  const [hoveredWhy, setHoveredWhy] = useState(0);
  const activeRegion = HERO_REGIONS[regionIndex];

  const scrollToPackages = () => {
    const el = document.getElementById('global-packages-grid');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white text-[#061535] selection:bg-[#18BDEB]/25 selection:text-[#061535]">
      <Helmet>
        <title>Global Packages | Monthly Bookkeeping for International Businesses | CKBS</title>
        <meta
          name="description"
          content="Monthly bookkeeping packages for international businesses starting at $149/month with no setup fees, no hidden costs, and full compliance coverage."
        />
      </Helmet>

      <Header />

      {/* ── HERO SECTION ── */}
      <section className="relative overflow-hidden bg-[#061535] pt-28 pb-20 lg:pt-36 lg:pb-28 text-white">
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
                <span className="text-[#18BDEB]">Global Packages</span>
              </nav>

              <TextReveal
                as="h1"
                className="text-3xl sm:text-5xl lg:text-[50px] font-bold tracking-[-0.025em] leading-[1.08] text-white"
              >
                Monthly Bookkeeping Packages for International Businesses
              </TextReveal>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
                className="mt-6 max-w-2xl text-[16px] sm:text-[17.5px] leading-relaxed text-white/75"
              >
                Boost your financial accuracy with expert services starting at{' '}
                <span className="font-semibold text-white">$149/month</span>, with{' '}
                <span className="font-semibold text-white">no setup fees</span> and{' '}
                <span className="font-semibold text-white">no hidden costs</span>.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28, ease: EASE }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={scrollToPackages}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#105991] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_32px_-8px_rgba(24,189,235,0.45)] ring-1 ring-[#18BDEB]/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#18BDEB] hover:text-[#061535] cursor-pointer"
                >
                  <span>View Packages</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

            {/* Right Interactive Global Retainer Preview Card */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2, ease: EASE }}
                className="relative rounded-3xl border border-white/12 bg-[#0B1F48]/80 p-6 backdrop-blur-md shadow-[0_32px_80px_-24px_rgba(0,0,0,0.6)]"
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#18BDEB]/15 text-[#18BDEB]">
                      <Globe2 className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#18BDEB]">
                        Global Desk
                      </p>
                      <p className="text-sm font-bold text-white">International Retainer</p>
                    </div>
                  </div>

                  {/* Interactive Jurisdiction Switcher */}
                  <div className="flex items-center gap-1 rounded-full bg-white/8 p-1">
                    {HERO_REGIONS.map((item, idx) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => setRegionIndex(idx)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                          regionIndex === idx
                            ? 'bg-[#18BDEB] text-[#061535] shadow-sm'
                            : 'text-white/65 hover:text-white'
                        }`}
                      >
                        {item.code}
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRegion.code}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="mt-5 space-y-4"
                  >
                    <div className="flex items-end justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-white/55">
                          Starting Plan · {activeRegion.region}
                        </p>
                        <p className="mt-1 text-3xl font-extrabold tracking-tight text-white">
                          {activeRegion.starting}
                          <span className="text-sm font-medium text-white/60"> / month</span>
                        </p>
                      </div>
                      <span className="rounded-full bg-[#10B981]/20 px-3 py-1 text-[11px] font-semibold text-[#34D399]">
                        No Setup Fees
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                        <p className="text-[11px] text-white/55">Standards</p>
                        <p className="mt-1 text-[13.5px] font-semibold text-white">
                          {activeRegion.standards}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                        <p className="text-[11px] text-white/55">Month-End Reports</p>
                        <p className="mt-1 text-[13.5px] font-semibold text-[#18BDEB]">
                          {activeRegion.reportTime}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-2xl border border-[#18BDEB]/25 bg-[#105991]/25 px-4 py-3 text-xs">
                      <span className="flex items-center gap-2 text-white/85">
                        <BarChart3 className="h-4 w-4 text-[#18BDEB]" aria-hidden="true" />
                        Modify, pause, or cancel anytime
                      </span>
                      <span className="font-bold text-[#18BDEB]">30 days&apos; notice</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 2: AFFORDABLE MONTHLY BOOKKEEPING SOLUTIONS ── */}
      <section className="py-20 lg:py-24 bg-white">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <ScrollReveal>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE2F6] bg-[#F4F8FC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#105991]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Flexible International Plans
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-[#061535]">
                Affordable Monthly Bookkeeping Solutions
              </h2>
              <p className="mt-5 text-[15.5px] leading-relaxed text-[#061535]/72">
                Our bookkeeping plans are tailored to offer reliable financial management support at
                competitive monthly rates. Whether you&apos;re launching a new business, scaling up,
                or managing an established company, we provide customized bookkeeping options
                designed to fit your needs and budget.
              </p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#061535]/72">
                Each plan comes with international compliance support, professional assistance, and
                access to advanced accounting tools. We maintain full transparency — no hidden costs,
                no setup charges, and no long-term commitments. You can modify, pause, or cancel
                your plan anytime with 30 days&apos; notice.
              </p>
            </ScrollReveal>
          </div>

          {/* 4 Solution Pillars */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SOLUTION_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
                  className="group relative overflow-hidden rounded-2xl border border-[#DCE6F2] bg-[#F8FBFF] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#105991]/40 hover:bg-white hover:shadow-[0_20px_50px_-22px_rgba(6,21,53,0.16)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#105991] to-[#18BDEB] transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FC] text-[#105991] transition-colors duration-300 group-hover:bg-[#105991] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold tracking-widest text-[#105991]/45">
                      {pillar.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[18px] font-bold text-[#061535]">{pillar.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#061535]/70">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── SECTION 3: CHOOSE YOUR PERFECT PACKAGE ── */}
      <section
        id="global-packages-grid"
        className="relative overflow-hidden bg-[#F4F8FC] py-20 lg:py-28 border-y border-[#E2ECF7]"
      >
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <ScrollReveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Transparent Monthly Retainers
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#061535]">
                Choose Your Perfect Package
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#061535]/70">
                Choose the monthly bookkeeping package that aligns with your business requirements
                and budget. Every plan includes professional support and full compliance.
              </p>
            </ScrollReveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:items-stretch">
            {GLOBAL_PACKAGES.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: EASE }}
                className={`relative flex flex-col rounded-3xl p-7 sm:p-8 transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-[#061535] text-white shadow-[0_32px_70px_-24px_rgba(6,21,53,0.45)] ring-2 ring-[#18BDEB] lg:-translate-y-2'
                    : 'border border-[#DCE6F2] bg-white text-[#061535] shadow-[0_18px_45px_-24px_rgba(6,21,53,0.12)] hover:-translate-y-1 hover:border-[#105991]/40'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#105991] to-[#18BDEB] px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center">
                  <h3
                    className={`text-xl font-bold leading-snug ${
                      pkg.popular ? 'text-white' : 'text-[#061535]'
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs ${
                      pkg.popular ? 'text-white/65' : 'text-[#061535]/60'
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  <div className="mt-5 flex items-baseline justify-center gap-1">
                    <span
                      className={`text-4xl font-extrabold tracking-tight ${
                        pkg.popular ? 'text-[#18BDEB]' : 'text-[#105991]'
                      }`}
                    >
                      {pkg.price}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        pkg.popular ? 'text-white/65' : 'text-[#061535]/60'
                      }`}
                    >
                      {pkg.period}
                    </span>
                  </div>
                </div>

                <ul className="mt-7 flex-1 space-y-3 border-t pt-6 border-current/10">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[13.5px] leading-snug">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                          pkg.popular
                            ? 'bg-[#18BDEB]/20 text-[#18BDEB]'
                            : 'bg-[#EAF4FC] text-[#105991]'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                      </span>
                      <span className={pkg.popular ? 'text-white/85' : 'text-[#061535]/80'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                      `Hello CKBS, I would like to get started with the ${pkg.name} (${pkg.price}${pkg.period}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                      pkg.popular
                        ? 'bg-[#18BDEB] text-[#061535] hover:bg-white'
                        : 'bg-[#105991] text-white hover:bg-[#061535]'
                    }`}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  {pkg.footnote && (
                    <p
                      className={`mt-3 text-center text-[11px] leading-relaxed ${
                        pkg.popular ? 'text-white/55' : 'text-[#061535]/55'
                      }`}
                    >
                      {pkg.footnote}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── SECTION 4: WHY CHOOSE OUR MONTHLY PACKAGES? ── */}
      <section className="py-20 lg:py-24 bg-white">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <ScrollReveal>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#061535]">
                Why Choose Our Monthly Packages?
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#061535]/70">
                Our monthly bookkeeping packages are designed to deliver exceptional value,
                professional accuracy, and consistent financial clarity for your international
                business.
              </p>
            </ScrollReveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = hoveredWhy === idx;
              return (
                <motion.div
                  key={item.title}
                  onMouseEnter={() => setHoveredWhy(idx)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
                  className={`rounded-2xl border p-7 transition-all duration-300 ${
                    isActive
                      ? 'border-[#105991]/45 bg-[#F4F8FC] shadow-[0_18px_45px_-22px_rgba(16,89,145,0.25)]'
                      : 'border-[#E2ECF7] bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                        isActive ? 'bg-[#105991] text-white' : 'bg-[#EAF4FC] text-[#105991]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-[18px] font-bold text-[#061535]">{item.title}</h3>
                  </div>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-[#061535]/72">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      <ServiceConsultationBand />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
