import { CalendarClock, Check, CheckCircle2 } from 'lucide-react';
import ScrollReveal from '../components/animations/ScrollReveal';
import EInvoicingPageShell from '../components/sections/EInvoicingPageShell';
import {
  EInvoicingEligibilityChecker,
  EInvoicingReadinessChecklist,
} from '../components/sections/EInvoicingTools';
import Container from '../components/ui/Container';
import { eInvoicingExclusions, eInvoicingWhoItems } from '../data/eInvoicing';

function DeadlinesHeroCard() {
  return (
    <div className="mx-auto w-full max-w-[500px] rounded-3xl border border-white/14 bg-white/[0.05] p-6 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.55)] backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-4">
        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
          <CalendarClock className="h-4 w-4 text-[#18BDEB]" aria-hidden="true" />
          2027 Rollout Snapshot
        </span>
        <span className="rounded-full border border-[#18BDEB]/40 bg-[#18BDEB]/15 px-2.5 py-0.5 text-[10.5px] font-bold text-[#7DD3FC]">
          MD 243 &amp; 244
        </span>
      </div>

      <div className="mt-5 space-y-3">
        <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-4">
          <p className="text-[11px] font-semibold text-white/60">
            Revenue AED 50M or above
          </p>
          <p className="mt-1 text-xl font-extrabold text-white">1 January 2027</p>
          <p className="text-xs text-white/65">Mandatory implementation</p>
        </div>

        <div className="rounded-2xl border-2 border-[#18BDEB]/70 bg-[#105991]/40 p-4">
          <span className="inline-block rounded-full bg-[#18BDEB]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7DD3FC]">
            SME Priority · Below AED 50M
          </span>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div>
              <p className="text-[10.5px] text-white/70">ASP Appointment</p>
              <p className="mt-0.5 text-lg font-extrabold text-white">31 Mar 2027</p>
            </div>
            <div>
              <p className="text-[10.5px] text-white/70">Mandatory Go-Live</p>
              <p className="mt-0.5 text-lg font-extrabold text-white">1 Jul 2027</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-emerald-300">
        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Includes interactive eligibility checker &amp; readiness tracker</span>
      </div>
    </div>
  );
}

/**
 * Page 2 of 4: E-Invoicing Readiness & Registration (/services/e-invoicing-readiness).
 * Covers scope, exclusions, 2027 deadlines, eligibility checker, and readiness checklist.
 */
export default function EInvoicingReadiness() {
  return (
    <EInvoicingPageShell
      activeSlug="e-invoicing-readiness"
      metaTitle="E-Invoicing Readiness & Registration UAE | CKBS"
      metaDescription="Check whether UAE E-Invoicing applies to your business, review exclusions and 2027 deadlines, and track preparation progress with CKBS."
      keywords="UAE E-Invoicing eligibility, E-Invoicing registration UAE, UAE E-Invoicing 2027 deadlines, E-Invoicing readiness checklist, ASP appointment deadline 31 March 2027"
      canonicalPath="/services/e-invoicing-readiness"
      breadcrumbLabel="Readiness & Registration"
      headlineLine1="Know your scope."
      headlineLine2="Plan your 2027 deadlines."
      heroDescription="Confirm whether UAE E-Invoicing applies to your business, review key exclusions and implementation dates, and track your internal preparation progress with CKBS."
      heroVisual={<DeadlinesHeroCard />}
    >
      {/* Who Must Implement & Who Is Excluded */}
      <section className="bg-white py-16 sm:py-22 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Who Must Implement */}
            <ScrollReveal>
              <div className="flex h-full flex-col rounded-3xl border border-[#105991]/16 bg-[#F4F8FC] p-7 sm:p-8">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                  Scope of Application
                </span>
                <h2 className="mt-2 text-2xl sm:text-[2rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#061535]">
                  Does E-Invoicing apply to your business?
                </h2>
                <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-[#061535]/75">
                  The UAE E-Invoicing system applies to businesses carrying out eligible
                  commercial transactions, regardless of their VAT registration status,
                  subject to specific exclusions.
                </p>

                <ul className="mt-6 space-y-3">
                  {eInvoicingWhoItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full bg-[#105991] text-white">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.8} aria-hidden="true" />
                      </span>
                      <span className="text-sm sm:text-[15px] font-semibold text-[#061535]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-2xl border border-[#18BDEB]/35 bg-white px-4 py-3.5 text-xs sm:text-[13px] font-medium leading-relaxed text-[#061535]/80">
                  <strong className="text-[#105991]">Important note:</strong> Business
                  revenue generally determines the implementation timeline rather than
                  eligibility itself.
                </div>
              </div>
            </ScrollReveal>

            {/* Who Is Excluded */}
            <ScrollReveal delay={0.08}>
              <div className="flex h-full flex-col rounded-3xl border border-[#061535]/12 bg-white p-7 sm:p-8 shadow-[0_20px_50px_-34px_rgba(6,21,53,0.16)]">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#061535]/55">
                  Exclusions &amp; Exceptions
                </span>
                <h2 className="mt-2 text-2xl sm:text-[2rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#061535]">
                  Understanding E-Invoicing exclusions.
                </h2>

                <ul className="mt-6 space-y-3.5">
                  {eInvoicingExclusions.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#18BDEB]"
                      />
                      <span className="text-sm sm:text-[15px] leading-relaxed text-[#061535]/78">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-auto pt-6 text-xs sm:text-[13px] font-medium leading-relaxed text-[#061535]/65">
                  Individual eligibility must be assessed based on applicable UAE
                  regulations and the specific nature of each transaction.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Implementation Deadlines */}
      <section className="bg-[#F4F8FC] py-16 sm:py-22 lg:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#105991]/20 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
              <CalendarClock className="h-3.5 w-3.5 text-[#18BDEB]" aria-hidden="true" />
              UAE E-Invoicing Implementation Deadlines
            </span>
            <h2 className="mt-4 text-[2rem] sm:text-[2.6rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
              Key 2027 compliance milestones.
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ScrollReveal>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#105991]/16 bg-white p-7 sm:p-8 shadow-xs">
                <div>
                  <span className="inline-flex items-center rounded-full border border-[#105991]/20 bg-[#F4F8FC] px-3.5 py-1 text-xs font-bold text-[#105991]">
                    Phase 1 · Annual revenue AED 50 million or above
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-[#061535]">
                    Large Businesses
                  </h3>

                  <div className="mt-6 rounded-2xl border border-[#061535]/8 bg-[#F4F8FC] p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#105991]">
                      Mandatory implementation
                    </p>
                    <p className="mt-1 text-3xl font-extrabold tracking-tight text-[#061535]">
                      1 January 2027
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-xs text-[#061535]/60">
                  Applies to businesses covered by applicable UAE E-Invoicing regulations.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#18BDEB] bg-gradient-to-br from-[#061535] via-[#08214F] to-[#105991] p-7 sm:p-8 text-white shadow-[0_28px_60px_-24px_rgba(16,89,145,0.45)]">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#18BDEB]/45 bg-[#18BDEB]/15 px-3.5 py-1 text-xs font-bold text-[#7DD3FC]">
                    <span className="h-2 w-2 rounded-full bg-[#18BDEB]" aria-hidden="true" />
                    Priority Focus · Below AED 50 million
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-white">
                    SMEs &amp; Remaining Businesses
                  </h3>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#18BDEB]/40 bg-white/[0.08] p-4 backdrop-blur-xs">
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
                        ASP appointment deadline
                      </p>
                      <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-white">
                        31 March 2027
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#18BDEB]/40 bg-white/[0.08] p-4 backdrop-blur-xs">
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
                        Mandatory implementation
                      </p>
                      <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-white">
                        1 July 2027
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-xs text-white/72">
                  These two deadlines are especially important for growing businesses and
                  SMEs below AED 50 million in annual revenue.
                </p>
              </div>
            </ScrollReveal>
          </div>

          <p className="mt-6 text-center text-xs sm:text-sm text-[#061535]/65">
            These deadlines apply to businesses covered by the UAE E-Invoicing
            regulations. Government entities follow a separate Phase 3 deadline of
            1 October 2027.
          </p>
        </Container>
      </section>

      {/* Interactive Eligibility Checker */}
      <section className="bg-white py-16 sm:py-22 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <ScrollReveal className="mb-8 text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Quick Assessment
              </span>
              <h2 className="mt-2.5 text-[2rem] sm:text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#061535]">
                Interactive E-Invoicing Eligibility Checker
              </h2>
              <p className="mt-3 text-sm sm:text-[15.5px] leading-relaxed text-[#061535]/72">
                Answer three quick questions for a preliminary view of likely scope and
                implementation phase.
              </p>
            </ScrollReveal>

            <EInvoicingEligibilityChecker />
          </div>
        </Container>
      </section>

      {/* Interactive Readiness Checklist */}
      <section className="bg-[#F4F8FC] py-16 sm:py-22 lg:py-24">
        <Container>
          <div className="mx-auto max-w-4xl">
            <ScrollReveal className="mb-8 text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Readiness Tracker
              </span>
              <h2 className="mt-2.5 text-[2rem] sm:text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#061535]">
                E-Invoicing Readiness Checklist
              </h2>
              <p className="mt-3 text-sm sm:text-[15.5px] leading-relaxed text-[#061535]/72">
                Tick each completed item to track your team&apos;s internal preparation
                progress.
              </p>
            </ScrollReveal>

            <EInvoicingReadinessChecklist />
          </div>
        </Container>
      </section>
    </EInvoicingPageShell>
  );
}
