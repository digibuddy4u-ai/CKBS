import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import AnimatedCounter from '../components/animations/AnimatedCounter';
import ScrollReveal from '../components/animations/ScrollReveal';
import TextReveal from '../components/animations/TextReveal';
import Footer from '../components/layout/Footer';
import Header from '../components/layout/Header';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import ServiceHeroLedger from '../components/sections/ServiceHeroLedger';
import ServiceRulesSection from '../components/sections/ServiceRulesSection';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import ServiceWhySection from '../components/sections/ServiceWhySection';
import Container from '../components/ui/Container';
import { siteConfig } from '../config/siteConfig';
import { serviceDetailsBySlug } from '../data/serviceDetails';

/**
 * Dynamic Practice Detail Page (/services/:slug) for Bookkeeping,
 * Audit & Assurance, Statutory, and Compliance.
 */
export default function ServiceDetail() {
  const { slug } = useParams();
  const detail = serviceDetailsBySlug[slug];

  const [checkedItems, setCheckedItems] = useState([]);

  if (!detail) {
    return <Navigate to="/" replace />;
  }

  const toggleChecklistItem = (index) => {
    setCheckedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const checkedCount = checkedItems.length;

  return (
    <div className="min-h-screen bg-white text-[#061535]">
      <Helmet>
        <html lang="en" />
        <title>{`${detail.title} | CKBS — Chapa Kazi Business Services`}</title>
        <meta name="description" content={detail.heroDescription} />
      </Helmet>

      <Header />

      <main id="main-content" tabIndex={-1}>
        {/* Hero Section with Interactive Cursor-Reactive Dot-Matrix & Live Bank Feed / Ledger Widget */}
        <section className="ckbs-sd-hero pt-28 pb-16 sm:pt-34 sm:pb-22 lg:pt-36 lg:pb-24">
          <DotMatrixCanvas />

          <Container className="relative z-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
              {/* Left Column */}
              <div>
                <nav
                  aria-label="Breadcrumb"
                  className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/60"
                >
                  <Link to="/" className="transition-colors hover:text-[#6be2ff]">
                    Home
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                  <Link to="/#services" className="transition-colors hover:text-[#6be2ff]">
                    Our Services
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                  <span className="text-[#6be2ff]">{detail.breadcrumb}</span>
                </nav>

                <h1 className="text-[2.2rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                  <TextReveal delay={0.05}>
                    <span>{detail.heroHeadline}</span>
                  </TextReveal>
                </h1>

                <p className="mt-5 max-w-[34rem] text-[15.5px] sm:text-[17px] leading-[1.68] text-white/78">
                  {detail.heroDescription}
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

              {/* Right Column: Live Animated Bank Feed / Ledger */}
              <div>
                <ServiceHeroLedger liveFeed={detail.liveFeed} />
              </div>
            </div>
          </Container>
        </section>

        {/* Interactive Diagnostic Clipboard + Cost Card Section & Deliverables End-to-End (hidden on Bookkeeping) */}
        {detail.slug !== 'bookkeeping' && (
          <>
            <section className="bg-white py-16 sm:py-22 lg:py-28">
          <Container>
            <h2 className="max-w-[18ch] text-[2rem] sm:text-[2.65rem] lg:text-[3.1rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
              {detail.diagnostic.heading}
            </h2>

            <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
              {/* Left: Interactive Tilted Clipboard */}
              <div className="ckbs-clipboard-card p-6 sm:p-8 pt-10 sm:pt-11">
                <div className="ckbs-clipboard-clip" aria-hidden="true" />

                <h3 className="text-xl font-bold tracking-tight text-[#061535]">
                  {detail.diagnostic.clipboardTitle}
                </h3>
                <p className="mt-1 text-[11px] font-bold tracking-[0.14em] text-[#105991] uppercase">
                  {detail.diagnostic.clipboardEyebrow}
                </p>

                <div className="mt-5 divide-y divide-dashed divide-[#061535]/12 border-t border-dashed border-[#061535]/12">
                  {detail.diagnostic.items.map((text, idx) => {
                    const isChecked = checkedItems.includes(idx);
                    return (
                      <button
                        key={text}
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        data-checked={isChecked}
                        onClick={() => toggleChecklistItem(idx)}
                        className="ckbs-check-row w-full"
                      >
                        <span
                          aria-hidden="true"
                          className={
                            isChecked
                              ? 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#105991] bg-[#105991] text-white transition-colors'
                              : 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#061535]/28 bg-white transition-colors'
                          }
                        >
                          {isChecked && <Check className="h-3.5 w-3.5" strokeWidth={2.6} />}
                        </span>
                        <span className="text-sm leading-relaxed text-[#061535]/82">
                          {text}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Counter Bar */}
                <div className="mt-5 flex items-center gap-3 pt-2">
                  <span
                    className={
                      checkedCount > 0
                        ? 'inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#18bdeb]/20 text-sm font-extrabold text-[#105991] tabular-nums'
                        : 'inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#061535]/8 text-sm font-extrabold text-[#061535] tabular-nums'
                    }
                  >
                    {checkedCount}
                  </span>
                  <span className="text-sm font-semibold text-[#061535]/75">
                    {checkedCount === 0
                      ? 'Nothing ticked yet'
                      : `${checkedCount} of ${detail.diagnostic.items.length} true of your company`}
                  </span>
                </div>
              </div>

              {/* Right: Tilted Cost / Penalty Card */}
              <div className="ckbs-cost-card p-6 sm:p-8">
                <h3 className="text-xl font-bold tracking-tight text-[#061535]">
                  {detail.diagnostic.costCard.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#061535]/72">
                  {detail.diagnostic.costCard.summary}
                </p>

                <div className="mt-5 rounded-2xl border border-[#18bdeb]/25 bg-[#F4F8FC] px-4 py-3.5">
                  <span className="block text-[10.5px] font-bold tracking-[0.14em] text-[#105991] uppercase">
                    Statutory risk exposure
                  </span>
                  <div className="mt-1 text-3xl font-extrabold tracking-tight text-[#061535]">
                    {detail.diagnostic.costCard.penaltyPrefix}
                    <AnimatedCounter value={detail.diagnostic.costCard.penaltyAmount} />
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {detail.diagnostic.costCard.rows.map((row) => (
                    <div key={row.title} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#18bdeb]/14 text-[#105991]">
                        <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[#061535]">{row.title}</div>
                        <div className="text-xs leading-relaxed text-[#061535]/65">
                          {row.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-7">
                  <a
                    href="#detail-cta"
                    className={
                      checkedCount > 0
                        ? 'inline-flex items-center gap-2.5 rounded-full bg-[#105991] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#18bdeb] hover:text-[#061535]'
                        : 'inline-flex items-center gap-2.5 rounded-full border border-[#061535]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#061535] transition-all hover:border-[#105991] hover:text-[#105991]'
                    }
                  >
                    <span>
                      {checkedCount > 0
                        ? detail.diagnostic.costCard.ctaActive
                        : detail.diagnostic.costCard.ctaIdle}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Deliverables End-to-End */}
        <section className="bg-[#F4F8FC] py-16 sm:py-22">
          <Container>
            <h2 className="text-[2rem] sm:text-[2.5rem] font-extrabold tracking-tight text-[#061535]">
              {detail.deliverablesHeading}
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {detail.deliverables.map((item, idx) => (
                <ScrollReveal
                  key={item.no}
                  delay={idx * 0.05}
                  y={16}
                  className="rounded-2xl border border-[#061535]/8 bg-white p-6 shadow-sm"
                >
                  <span className="text-xs font-bold tracking-[0.14em] text-[#105991]">
                    {item.no}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#061535]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#061535]/70">{item.text}</p>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>
          </>
        )}

        {/* Sticky Why Outsource Section with Illustrated Diagram Cards */}
        <ServiceWhySection detail={detail} />

        {/* Interactive UAE Statutory Rules Section (replaces How the engagement runs) */}
        <ServiceRulesSection />

        {/* Pre-footer Consultation & Zoho Authorized Partner Band */}
        <ServiceConsultationBand />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
