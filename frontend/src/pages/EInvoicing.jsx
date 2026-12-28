import {
  Building2,
  CheckCircle2,
  Eye,
  FileEdit,
  GitCompareArrows,
  Info,
  Landmark,
  ShieldCheck,
  Store,
  Users,
  Zap,
} from 'lucide-react';
import ScrollReveal from '../components/animations/ScrollReveal';
import EInvoicingHeroWidget from '../components/sections/EInvoicingHeroWidget';
import EInvoicingPageShell from '../components/sections/EInvoicingPageShell';
import Accordion from '../components/ui/Accordion';
import Container from '../components/ui/Container';
import {
  eInvoicingBenefits,
  eInvoicingFaqs,
  eInvoicingTransactionTypes,
} from '../data/eInvoicing';

const BENEFIT_ICONS = {
  Zap,
  FileEdit,
  CheckCircle2,
  GitCompareArrows,
  Eye,
  ShieldCheck,
};

const TRANSACTION_ICONS = {
  b2b: Building2,
  b2g: Landmark,
  b2c: Store,
};

/**
 * Page 1 of 4: UAE E-Invoicing Explained (/services/e-invoicing).
 * Covers fundamentals, benefits, B2B/B2G/B2C classification, and full FAQs.
 */
export default function EInvoicing() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: eInvoicingFaqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <EInvoicingPageShell
      activeSlug="e-invoicing"
      metaTitle="UAE E-Invoicing Services & Compliance | CKBS"
      metaDescription="Prepare your business for UAE E-Invoicing with CKBS. Get expert support for ASP onboarding, accounting software integration, electronic invoice implementation and compliance."
      keywords="UAE E-Invoicing, E-Invoicing Dubai, UAE E-Invoicing 2027, E-Invoicing registration UAE, Accredited Service Provider UAE, Zoho Books E-Invoicing, E-Invoicing compliance services"
      canonicalPath="/services/e-invoicing"
      jsonLd={faqSchema}
      breadcrumbLabel="UAE E-Invoicing Explained"
      headlineLine1="The future of invoicing is digital."
      headlineLine2="Get ready with CKBS."
      heroDescription="Transform the way your business manages invoices with CKBS's UAE E-Invoicing solutions. From reviewing your business requirements to implementing compatible accounting systems, we help you prepare for a smooth and efficient transition."
      heroVisual={<EInvoicingHeroWidget />}
    >
      {/* What is E-Invoicing? */}
      <section className="bg-white py-16 sm:py-22 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                What is E-Invoicing?
              </span>
              <h2 className="mt-2.5 text-[2rem] sm:text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#061535]">
                A smarter way to exchange business invoices.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="lg:col-span-7">
              <div className="rounded-3xl border border-[#105991]/12 bg-[#F4F8FC] p-6 sm:p-8">
                <p className="text-[15.5px] sm:text-[16.5px] leading-[1.72] text-[#061535]/80">
                  E-Invoicing is the digital exchange of structured invoice data between
                  businesses through an approved electronic network. Unlike traditional
                  PDF or paper invoices, electronic invoices can be automatically
                  processed by compatible accounting systems, reducing manual work and
                  improving financial accuracy.
                </p>
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#18BDEB]/35 bg-white px-4 py-3.5">
                  <Info
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#105991]"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold leading-relaxed text-[#061535]">
                    E-Invoicing is not a new tax. It introduces a structured digital
                    approach to invoice exchange and reporting.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Why E-Invoicing Matters */}
      <section className="bg-[#F4F8FC] py-16 sm:py-22 lg:py-24">
        <Container>
          <ScrollReveal className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
              Why E-Invoicing Matters
            </span>
            <h2 className="mt-2.5 text-[2rem] sm:text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#061535]">
              More than compliance. A better way to do business.
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {eInvoicingBenefits.map((benefit, idx) => {
              const Icon = BENEFIT_ICONS[benefit.icon] || CheckCircle2;
              return (
                <ScrollReveal key={benefit.id} delay={idx * 0.05} y={18}>
                  <div className="flex h-full flex-col rounded-2xl border border-[#061535]/8 bg-white p-6 shadow-[0_14px_34px_-24px_rgba(6,21,53,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18BDEB]/50">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#18BDEB]/14 text-[#105991]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-[#061535]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#061535]/70">
                      {benefit.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* B2B, B2C and B2G Transactions */}
      <section className="bg-white py-16 sm:py-22 lg:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
              Transaction Classification
            </span>
            <h2 className="mt-2.5 text-[2rem] sm:text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#061535]">
              Which transactions require E-Invoicing?
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {eInvoicingTransactionTypes.map((tx, idx) => {
              const Icon = TRANSACTION_ICONS[tx.id] || Building2;
              return (
                <ScrollReveal key={tx.id} delay={idx * 0.06} y={20}>
                  <div className="flex h-full flex-col rounded-3xl border border-[#061535]/10 bg-[#F8FBFF] p-7 shadow-[0_18px_40px_-28px_rgba(6,21,53,0.14)]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#105991] shadow-xs">
                        <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                      </span>
                      <span
                        className={
                          tx.inScope
                            ? 'inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700'
                            : 'inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600'
                        }
                      >
                        <span
                          className={
                            tx.inScope
                              ? 'h-2 w-2 rounded-full bg-emerald-500'
                              : 'h-2 w-2 rounded-full bg-slate-400'
                          }
                          aria-hidden="true"
                        />
                        {tx.status}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#061535]">
                      {tx.code}{' '}
                      <span className="block text-base font-bold text-[#105991]">
                        {tx.title}
                      </span>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#061535]/78">
                      {tx.description}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="rounded-xl border border-[#061535]/8 bg-white px-4 py-3 text-xs leading-relaxed text-[#061535]/70">
                        <span className="font-bold text-[#061535]">Example: </span>
                        {tx.example}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-xs sm:text-sm font-medium text-[#061535]/70">
            Businesses carrying out both B2B and B2C transactions must assess their
            transactions separately.
          </p>
        </Container>
      </section>

      {/* Frequently Asked Questions */}
      <section className="bg-[#F4F8FC] py-16 sm:py-22 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                FAQ
              </span>
              <h2 className="mt-2.5 text-[2rem] sm:text-[2.4rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#061535]">
                Frequently asked questions.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#061535]/70">
                Clear answers on UAE E-Invoicing scope, deadlines, Peppol, ASPs and
                preparing your accounting systems.
              </p>
              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#105991]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Have another question? Speak with our team below.</span>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-8">
              <Accordion items={eInvoicingFaqs} />
            </div>
          </div>
        </Container>
      </section>
    </EInvoicingPageShell>
  );
}
