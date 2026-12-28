import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, MessageCircle } from 'lucide-react';
import PageTransition from '../animations/PageTransition';
import TextReveal from '../animations/TextReveal';
import Footer from '../layout/Footer';
import Header from '../layout/Header';
import WhatsAppButton from '../layout/WhatsAppButton';
import DotMatrixCanvas from './DotMatrixCanvas';
import Container from '../ui/Container';
import { siteConfig } from '../../config/siteConfig';
import { cn } from '../../utils/helpers';

const E_INVOICING_PAGES = [
  {
    slug: 'e-invoicing',
    label: 'UAE E-Invoicing Explained',
    shortLabel: 'Explained',
    href: '/services/e-invoicing',
    summary: 'How structured e-invoicing works, key benefits, B2B/B2G/B2C rules and FAQs.',
  },
  {
    slug: 'e-invoicing-readiness',
    label: 'E-Invoicing Readiness & Registration',
    shortLabel: 'Readiness & Registration',
    href: '/services/e-invoicing-readiness',
    summary: 'Scope, exclusions, 2027 deadlines, eligibility checker and readiness checklist.',
  },
  {
    slug: 'e-invoicing-compliance',
    label: 'E-Invoicing Compliance & Support',
    shortLabel: 'Compliance & Support',
    href: '/services/e-invoicing-compliance',
    summary: 'Our six-step rollout roadmap and ongoing bookkeeping & compliance support.',
  },
];

/**
 * Shared chrome (SEO Helmet, Header, Hero, 4-page E-Invoicing sub-nav, Final CTA, Footer)
 * so each of the 4 dedicated E-Invoicing pages has focused, non-duplicated content.
 */
export default function EInvoicingPageShell({
  activeSlug,
  metaTitle,
  metaDescription,
  keywords,
  canonicalPath,
  jsonLd,
  breadcrumbLabel,
  headlineLine1,
  headlineLine2,
  heroDescription,
  heroVisual,
  children,
}) {
  const otherPages = E_INVOICING_PAGES.filter((page) => page.slug !== activeSlug);

  return (
    <PageTransition>
      <div className="min-h-screen bg-white text-[#061535]">
        <Helmet>
          <html lang="en" />
          <title>{metaTitle}</title>
          <meta name="description" content={metaDescription} />
          {keywords && <meta name="keywords" content={keywords} />}
          <link rel="canonical" href={`${siteConfig.url}${canonicalPath}`} />
          <meta property="og:type" content="website" />
          <meta property="og:title" content={metaTitle} />
          <meta property="og:description" content={metaDescription} />
          <meta property="og:url" content={`${siteConfig.url}${canonicalPath}`} />
          {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
        </Helmet>

        <Header />

        <main id="main-content" tabIndex={-1}>
          {/* Hero Section */}
          <section className="ckbs-sd-hero pt-28 pb-16 sm:pt-34 sm:pb-22 lg:pt-36 lg:pb-24">
            <DotMatrixCanvas />

            <Container className="relative z-10">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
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
                    <span className="text-[#6be2ff]">{breadcrumbLabel}</span>
                  </nav>

                  <h1 className="text-[2.15rem] sm:text-[2.95rem] lg:text-[3.35rem] font-extrabold leading-[1.07] tracking-[-0.03em] text-white">
                    <TextReveal triggerOnScroll={false} delay={0.05}>
                      <span className="block">{headlineLine1}</span>
                      {headlineLine2 && (
                        <span className="block text-[#6be2ff]">{headlineLine2}</span>
                      )}
                    </TextReveal>
                  </h1>

                  <p className="mt-5 max-w-[34rem] text-[15.5px] sm:text-[17px] leading-[1.68] text-white/78">
                    {heroDescription}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <a
                      href={siteConfig.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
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

                <div>{heroVisual}</div>
              </div>
            </Container>
          </section>

          {/* Compact 4-Section Switcher Bar */}
          <nav
            aria-label="E-Invoicing sections"
            className="border-b border-[#061535]/10 bg-white/95"
          >
            <Container className="py-3.5">
              <div className="flex flex-wrap items-center gap-2">
                {E_INVOICING_PAGES.map((page) => {
                  const isActive = page.slug === activeSlug;
                  return (
                    <Link
                      key={page.slug}
                      to={page.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'rounded-full px-4 py-1.5 text-xs sm:text-[13px] font-semibold transition-all duration-200',
                        isActive
                          ? 'bg-[#061535] text-white shadow-xs'
                          : 'border border-[#061535]/12 bg-[#F4F8FC] text-[#061535]/78 hover:border-[#105991] hover:text-[#105991]'
                      )}
                    >
                      {page.shortLabel}
                    </Link>
                  );
                })}
              </div>
            </Container>
          </nav>

          {/* Focused Page Content */}
          {children}

          {/* Related E-Invoicing Pages Strip */}
          <section className="border-t border-[#061535]/8 bg-[#F4F8FC] py-14 sm:py-16">
            <Container>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Explore More in E-Invoicing
              </p>
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {otherPages.map((page) => (
                  <Link
                    key={page.slug}
                    to={page.href}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[#061535]/10 bg-white p-5 transition-all duration-250 hover:-translate-y-0.5 hover:border-[#18BDEB] hover:shadow-[0_14px_30px_-20px_rgba(16,89,145,0.25)]"
                  >
                    <div>
                      <h3 className="text-base font-bold text-[#061535] group-hover:text-[#105991]">
                        {page.label}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#061535]/65">
                        {page.summary}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#105991]">
                      <span>View page</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </Container>
          </section>

          {/* Final CTA Section */}
          <section className="relative overflow-hidden bg-gradient-to-br from-[#05122E] via-[#061535] to-[#0B2859] py-16 sm:py-22 text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#18BDEB]/15 blur-[90px]"
            />

            <Container className="relative z-10">
              <div className="mx-auto max-w-3xl text-center">
                <h2 className="text-[2rem] sm:text-[2.65rem] lg:text-[3rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                  Don&apos;t wait for the deadline.{' '}
                  <span className="block text-[#6BE2FF]">
                    Get E-Invoicing ready with CKBS.
                  </span>
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-[15px] sm:text-[16.5px] leading-[1.68] text-white/76">
                  Let our accounting experts assess your business, simplify the
                  implementation process and help you prepare for the UAE&apos;s digital
                  invoicing requirements.
                </p>

                <div className="mt-8 flex items-center justify-center">
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-[#18BDEB] px-7 py-3 text-sm font-bold text-[#061535] shadow-lg transition-all duration-300 hover:bg-white"
                  >
                    <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                    <span>Contact Us on WhatsApp</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </Container>
          </section>
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </PageTransition>
  );
}
