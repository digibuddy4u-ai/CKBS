import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronRight,
  Clock,
  Headphones,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wallet,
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

const AFFORDABLE_FEATURES = [
  {
    icon: Wallet,
    title: 'Clear & Honest Pricing',
    body: "No hidden costs. You'll always know exactly what you're paying for, with every service clearly defined in your chosen plan.",
  },
  {
    icon: Layers,
    title: 'Flexible Packages',
    body: 'Enjoy month-to-month flexibility with no binding contracts. Upgrade, downgrade, or adjust your plan whenever your business needs evolve',
  },
  {
    icon: ShieldCheck,
    title: 'Complete UAE Compliance Coverage',
    body: 'Every package is aligned with UAE laws - including VAT, corporate tax, excise duties, compliance reporting, and industry-specific accounting standards.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    body: 'Our support team is available during business hours via email or phone to help you with any bookkeeping or account-related queries.',
  },
];

const PACKAGES = [
  {
    id: 'small-business',
    tier: 'PACKAGE 1',
    name: 'Small Business & Startup Package',
    price: 'AED 449',
    period: '/ month',
    popular: false,
    features: [
      'Up to 20 transactions per month',
      'Basic financial statements (P&L, Balance Sheet)',
      'VAT compliance and filing',
      'Corporate Tax Preparation and filling',
      'Financial planning and advisory',
      'Bank reconciliation',
      'Accounts payable/ receivable management',
      'Monthly financial reports',
      'Monthly strategy calls',
      'Budget vs actual reporting',
      'Phone and email support',
      'Cloud accounting software setup',
      'Basic expense categorization',
      'UAE regulatory compliance',
      'Audit support and documentation',
    ],
    footnote: null,
  },
  {
    id: 'growing-company',
    tier: 'PACKAGE 2',
    name: 'Growing Company Package',
    price: 'AED 999',
    period: '/ month',
    popular: true,
    features: [
      '20 to 120 transactions per month',
      'Detailed monthly reports with analysis',
      'VAT compliance and filing',
      'Corporate Tax Preparation and filling',
      'Financial planning and advisory',
      'Monthly strategy calls',
      'Bank reconciliation',
      'Accounts payable/ receivable management',
      'Budget vs actual reporting',
      'Phone and email support',
      'Cloud accounting software setup',
      'UAE regulatory compliance',
      'Audit support and documentation',
      'Expense management and optimization',
      'Cash flow forecasting',
    ],
    footnote: null,
  },
  {
    id: 'remote-accountant',
    tier: 'PACKAGE 3',
    name: 'Remote Accountant Package',
    price: 'AED 2999*',
    period: '/ month',
    popular: false,
    features: [
      'Full time professional accountant with CFO Services',
      'Advanced financial reporting and analytics',
      'VAT compliance and filing',
      'Corporate Tax Preparation and filling',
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
    footnote:
      '(*The mentioned price is the minimum, final quote will be shared upon work assessment)',
  },
];

const WHY_MONTHLY = [
  {
    icon: Wallet,
    title: 'Consistent & Predictable Pricing',
    body: 'Enjoy straightforward monthly fees that make budgeting simple, with no unexpected charges or hidden add-ons. Adjust your plan anytime as your business scales up or down.',
  },
  {
    icon: BadgeCheck,
    title: 'Skilled Professionals',
    body: 'Your accounts are handled by qualified bookkeeping experts who understand the Dubai business environment, ensuring your financial records are managed with expertise and attention to detail.',
  },
  {
    icon: Clock,
    title: 'Quick Reporting',
    body: 'Receive your monthly financial reports within 5 working days after month-end, giving you fast access to the data you need to make informed decisions without delays.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Confidential',
    body: 'Your financial information is protected with high-level security standards, strict privacy protocols, and encrypted cloud-based systems for complete peace of mind.',
  },
];

export default function UaePackages() {
  const packagesRef = useRef(null);
  const [heroTierIdx, setHeroTierIdx] = useState(1);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (heroPaused) return undefined;
    const timer = setInterval(() => {
      setHeroTierIdx((prev) => (prev + 1) % PACKAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [heroPaused]);

  const activeHeroPkg = PACKAGES[heroTierIdx];

  const scrollToPackages = () => {
    packagesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white text-[#061535] selection:bg-[#18BDEB]/25 selection:text-[#061535]">
      <Helmet>
        <title>UAE Business Packages | Monthly Bookkeeping Plans | CKBS</title>
        <meta
          name="description"
          content="Monthly bookkeeping packages for UAE businesses starting at AED 449/month with no setup fees and no hidden costs."
        />
      </Helmet>

      <Header />

      {/* ── SECTION 1: HERO WITH ONE-SIDE DUBAI SKYLINE IMAGE & DOT MATRIX WAVE ── */}
      <section className="relative overflow-hidden bg-[#061535] pt-28 pb-24 text-white lg:pt-32 lg:pb-28">
        <DotMatrixCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(24,189,235,0.16),transparent_58%)]"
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
                <span className="text-white/75">Packages</span>
                <ChevronRight className="h-3.5 w-3.5 text-white/35" />
                <span className="text-white/95">UAE Packages</span>
              </motion.nav>

              <TextReveal triggerOnScroll={false} delay={0.08}>
                <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[50px]">
                  Monthly Bookkeeping Packages{' '}
                  <span className="text-[#18BDEB]">for UAE Businesses</span>
                </h1>
              </TextReveal>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-white/82 sm:text-[17px]"
              >
                Boost your financial accuracy with expert services starting at{' '}
                <strong className="font-bold text-white">AED 449/month</strong>, with{' '}
                <strong className="font-bold text-white">no setup fees</strong> and{' '}
                <strong className="font-bold text-white">no hidden costs</strong>.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={scrollToPackages}
                  className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#105991] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(16,89,145,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#18BDEB] hover:text-[#061535]"
                >
                  <span>View Packages</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>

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

            {/* Right Column: Unique Animated 1 → 3 Retainer Scaling Visualizer */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: EASE }}
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
              className="lg:col-span-6"
            >
              <div className="mx-auto max-w-[470px] rounded-3xl border border-white/15 bg-[#071A40]/90 p-6 shadow-[0_28px_70px_rgba(0,0,0,0.45)] sm:p-7">
                {/* Top 1 -> 3 Header */}
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-lg bg-[#18BDEB]/15 px-2.5 py-1 font-mono text-sm font-extrabold tracking-widest text-[#18BDEB]">
                      1 → 3
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
                      UAE Monthly Retainers
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                    No Setup Fees
                  </span>
                </div>

                {/* Interactive 3-Tier Step Bars */}
                <div className="mt-5 space-y-2.5">
                  {PACKAGES.map((pkg, idx) => {
                    const isSelected = idx === heroTierIdx;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setHeroTierIdx(idx)}
                        className={cn(
                          'relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300',
                          isSelected
                            ? 'border-[#18BDEB] bg-[#105991]/35 shadow-[0_10px_28px_rgba(24,189,235,0.2)]'
                            : 'border-white/10 bg-white/[0.03] hover:border-white/25',
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              'flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-extrabold transition-colors',
                              isSelected
                                ? 'bg-[#18BDEB] text-[#061535]'
                                : 'bg-white/10 text-white/70',
                            )}
                          >
                            0{idx + 1}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[13.5px] font-bold text-white">
                                {pkg.name}
                              </span>
                              {pkg.popular && (
                                <span className="rounded-full bg-[#18BDEB]/20 px-2 py-0.5 text-[9.5px] font-bold text-[#7DD3FC]">
                                  Popular
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-white/60">
                              {pkg.features[0]}
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div
                            className={cn(
                              'font-mono text-sm font-extrabold',
                              isSelected ? 'text-[#18BDEB]' : 'text-white/85',
                            )}
                          >
                            {pkg.price}
                          </div>
                          <div className="text-[10px] text-white/50">/mo</div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Live Selected Plan Highlights */}
                <div className="mt-5 rounded-2xl border border-white/10 bg-[#061535]/80 p-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeHeroPkg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.3, ease: EASE },
                      }}
                      exit={{
                        opacity: 0,
                        y: -6,
                        transition: { duration: 0.18, ease: 'easeIn' },
                      }}
                    >
                      <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
                        <span>{activeHeroPkg.tier} Highlights</span>
                        <span>30 Days&apos; Notice Flexibility</span>
                      </div>
                      <div className="mt-2.5 grid grid-cols-2 gap-2">
                        {activeHeroPkg.features.slice(1, 5).map((f) => (
                          <div
                            key={f}
                            className="flex items-center gap-1.5 text-[11.5px] text-white/80"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#18BDEB]" />
                            <span className="truncate">{f}</span>
                          </div>
                        ))}
                      </div>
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

      {/* ── SECTION 2: AFFORDABLE MONTHLY BOOKKEEPING SOLUTIONS ── */}
      <section className="bg-white pt-14 pb-20 lg:pt-16 lg:pb-24">
        <Container>
          <ScrollReveal>
            <div className="mx-auto max-w-4xl text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Transparent Retainers
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#061535] sm:text-4xl">
                Affordable Monthly Bookkeeping Solutions
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[#061535]/75">
                Our bookkeeping plans are tailored to offer reliable financial
                management support at competitive monthly rates. Whether you&apos;re
                launching a new business, scaling up, or managing an established
                company, we provide customized bookkeeping options designed to fit your
                needs and budget.
              </p>
              <p className="mt-3.5 text-[15px] leading-relaxed text-[#061535]/75">
                Each plan comes with UAE compliance support, professional assistance,
                and access to advanced accounting tools. We maintain full transparency-
                no hidden costs, no setup charges, and no long-term commitments. You can
                modify, pause, or cancel your plan anytime with 30 days&apos; notice.
              </p>
            </div>
          </ScrollReveal>

          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            {AFFORDABLE_FEATURES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl border border-[#105991]/12 bg-[#F4F8FC] p-7 transition-all duration-300 hover:border-[#18BDEB] hover:bg-white hover:shadow-[0_16px_38px_rgba(16,89,145,0.12)]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#105991] shadow-sm transition-colors duration-300 group-hover:bg-[#061535] group-hover:text-[#18BDEB]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-bold text-[#061535]">{item.title}</h3>
                  </div>
                  <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#061535]/72">
                    {item.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── SECTION 3: CHOOSE YOUR PERFECT PACKAGE (EBS-STYLE 3-COLUMN PRICING) ── */}
      <section
        ref={packagesRef}
        className="border-t border-[#105991]/10 bg-[#F4F8FC] py-20 lg:py-24"
      >
        <Container>
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Monthly Plans
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#061535] sm:text-4xl">
                Choose Your Perfect Package
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#061535]/72">
                Choose the monthly bookkeeping package that aligns with your UAE
                business requirements and budget. Every plan includes professional support
                and full UAE compliance.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3">
            {PACKAGES.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                whileHover={{ y: -6 }}
                className={cn(
                  'relative flex flex-col justify-between rounded-3xl border p-7 transition-shadow duration-300 sm:p-8',
                  pkg.popular
                    ? 'border-[#18BDEB] bg-[#061535] text-white shadow-[0_28px_70px_rgba(6,21,53,0.28)] lg:-my-3'
                    : 'border-[#105991]/15 bg-white text-[#061535] shadow-[0_14px_36px_rgba(6,21,53,0.06)] hover:border-[#18BDEB]',
                )}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#18BDEB] px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#061535] shadow-md">
                      <Sparkles className="h-3 w-3" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div>
                  <div
                    className={cn(
                      'font-mono text-[11px] font-bold uppercase tracking-[0.14em]',
                      pkg.popular ? 'text-[#7DD3FC]' : 'text-[#105991]',
                    )}
                  >
                    {pkg.tier}
                  </div>

                  <h3 className="mt-2 text-xl font-bold leading-snug">{pkg.name}</h3>

                  <div className="mt-4 flex items-baseline gap-1.5 border-b pb-5 border-current/10">
                    <span
                      className={cn(
                        'text-3xl font-extrabold tracking-tight',
                        pkg.popular ? 'text-[#18BDEB]' : 'text-[#105991]',
                      )}
                    >
                      {pkg.price}
                    </span>
                    <span
                      className={cn(
                        'text-sm font-medium',
                        pkg.popular ? 'text-white/65' : 'text-[#061535]/55',
                      )}
                    >
                      {pkg.period}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[13px]">
                        <span
                          className={cn(
                            'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
                            pkg.popular
                              ? 'bg-[#18BDEB]/20 text-[#18BDEB]'
                              : 'bg-[#18BDEB]/15 text-[#105991]',
                          )}
                        >
                          <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                        </span>
                        <span
                          className={cn(
                            'leading-snug',
                            pkg.popular ? 'text-white/85' : 'text-[#061535]/78',
                          )}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'group flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all duration-300',
                      pkg.popular
                        ? 'bg-[#18BDEB] text-[#061535] hover:bg-white'
                        : 'bg-[#061535] text-white hover:bg-[#105991]',
                    )}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </a>

                  {pkg.footnote && (
                    <p
                      className={cn(
                        'mt-3 text-center text-[11px] leading-relaxed',
                        pkg.popular ? 'text-white/60' : 'text-[#061535]/55',
                      )}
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
      <section className="border-t border-[#105991]/10 bg-white py-20 lg:py-24">
        <Container>
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-[#061535] sm:text-4xl">
                Why Choose Our Monthly Packages?
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#061535]/72">
                Our monthly bookkeeping packages are designed to deliver exceptional
                value, professional accuracy, and consistent financial clarity for your
                business in Dubai.
              </p>
            </div>
          </ScrollReveal>

          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_MONTHLY.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl border border-[#105991]/12 border-l-4 border-l-[#105991] bg-[#F4F8FC] p-7 transition-all duration-300 hover:border-l-[#18BDEB] hover:bg-white hover:shadow-[0_16px_38px_rgba(16,89,145,0.12)]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#105991] shadow-sm transition-colors duration-300 group-hover:bg-[#061535] group-hover:text-[#18BDEB]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-bold text-[#061535]">{item.title}</h3>
                  </div>
                  <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#061535]/72">
                    {item.body}
                  </p>
                </motion.div>
              );
            })}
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
