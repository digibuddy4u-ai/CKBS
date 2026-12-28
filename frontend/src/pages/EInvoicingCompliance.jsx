import {
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Headphones,
  Network,
  Plug,
  RefreshCw,
  Scale,
  ShieldCheck,
  TestTube2,
} from 'lucide-react';
import ScrollReveal from '../components/animations/ScrollReveal';
import EInvoicingPageShell from '../components/sections/EInvoicingPageShell';
import Container from '../components/ui/Container';
import { eInvoicingImplementationSteps } from '../data/eInvoicing';

const STEP_ICONS = {
  ClipboardCheck,
  Scale,
  Network,
  Plug,
  TestTube2,
  RefreshCw,
};

const ONGOING_PILLARS = [
  {
    icon: FileCheck2,
    title: 'Monthly Ledger Reconciliation',
    description:
      'Keep structured e-invoices aligned with bank feeds, customer receipts and supplier statements each month.',
  },
  {
    icon: ShieldCheck,
    title: 'Regulatory Monitoring',
    description:
      'Track updated UAE Ministry of Finance and FTA guidance so your team adjusts workflows as requirements evolve.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Advisory Desk',
    description:
      'Get responsive support from CKBS accountants for exception handling, new entity onboarding and team training.',
  },
];

function ImplementationHeroCard() {
  return (
    <div className="mx-auto w-full max-w-[480px] rounded-3xl border border-white/14 bg-white/[0.05] p-6 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.55)] backdrop-blur-md">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
        End-to-End Delivery
      </p>
      <p className="mt-1 text-lg font-extrabold text-white">
        6-Step Rollout Framework
      </p>

      <ol className="mt-5 space-y-2.5">
        {eInvoicingImplementationSteps.map((item) => (
          <li
            key={item.step}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white/90"
          >
            <span className="text-xs font-extrabold tracking-wider text-[#18BDEB]">
              {item.step}
            </span>
            <span className="font-semibold">{item.title}</span>
            <CheckCircle2
              className="ml-auto h-4 w-4 shrink-0 text-emerald-400/80"
              aria-hidden="true"
            />
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Page 4 of 4: E-Invoicing Compliance & Support (/services/e-invoicing-compliance).
 * Covers the 6-step CKBS implementation process and ongoing bookkeeping & compliance support.
 */
export default function EInvoicingCompliance() {
  return (
    <EInvoicingPageShell
      activeSlug="e-invoicing-compliance"
      metaTitle="E-Invoicing Compliance & Ongoing Support UAE | CKBS"
      metaDescription="Follow CKBS's structured six-step UAE E-Invoicing implementation process, from readiness assessment and testing to ongoing bookkeeping and compliance support."
      keywords="E-Invoicing compliance services UAE, E-Invoicing implementation Dubai, E-Invoicing support UAE, ongoing bookkeeping e-invoicing"
      canonicalPath="/services/e-invoicing-compliance"
      breadcrumbLabel="Compliance & Support"
      headlineLine1="Structured rollout."
      headlineLine2="Ongoing compliance support."
      heroDescription="From initial readiness review and invoice testing through monthly bookkeeping reconciliation, CKBS helps your finance team transition cleanly and stay organised over the long term."
      heroVisual={<ImplementationHeroCard />}
    >
      {/* How CKBS Helps Your Business (6 Steps) */}
      <section className="bg-white py-16 sm:py-22 lg:py-24">
        <Container>
          <ScrollReveal className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
              How CKBS Helps Your Business
            </span>
            <h2 className="mt-2.5 text-[2rem] sm:text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#061535]">
              A structured six-step implementation process.
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {eInvoicingImplementationSteps.map((item, idx) => {
              const Icon = STEP_ICONS[item.icon] || ClipboardCheck;
              return (
                <ScrollReveal key={item.step} delay={idx * 0.05} y={18}>
                  <div className="flex h-full flex-col rounded-2xl border border-[#061535]/8 bg-[#F8FBFF] p-6 shadow-[0_14px_34px_-24px_rgba(6,21,53,0.14)]">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#105991] text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-extrabold tracking-[0.14em] text-[#18BDEB]">
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#061535]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#061535]/72">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Ongoing Support Pillars */}
      <section className="bg-[#F4F8FC] py-16 sm:py-22 lg:py-24">
        <Container>
          <ScrollReveal className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
              After Go-Live
            </span>
            <h2 className="mt-2.5 text-[2rem] sm:text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#061535]">
              Steady support beyond implementation.
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ONGOING_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal key={pillar.title} delay={idx * 0.06} y={18}>
                  <div className="flex h-full flex-col rounded-2xl border border-[#061535]/8 bg-white p-6 shadow-xs">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#18BDEB]/14 text-[#105991]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-[#061535]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#061535]/70">
                      {pillar.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <p className="mt-8 text-xs sm:text-sm text-[#061535]/65">
            Note: CKBS supports your accounting, readiness and ongoing compliance
            workflows alongside your selected Accredited Service Provider (ASP).
          </p>
        </Container>
      </section>
    </EInvoicingPageShell>
  );
}
