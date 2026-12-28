import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  Building2,
  Check,
  ChevronRight,
  Globe,
  MessageCircle,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import InternalAuditHeroWidget from '../components/sections/InternalAuditHeroWidget';
import ServiceRulesSection from '../components/sections/ServiceRulesSection';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import Container from '../components/ui/Container';
import TextReveal from '../components/animations/TextReveal';
import ScrollReveal from '../components/animations/ScrollReveal';
import { siteConfig } from '../config/siteConfig';

const INTERNAL_AUDIT_LAWS = [
  {
    id: 'fed-41-2023',
    label: 'Federal Decree-Law No. 41 of 2023',
    cardIds: ['ia-1', 'ia-6'],
  },
  {
    id: 'fed-32-2021',
    label: 'Federal Decree-Law No. 32 of 2021',
    cardIds: ['ia-2'],
  },
  {
    id: 'sca-3-2020',
    label: 'SCA Chairman Decision No. 3/R.M of 2020, as amended by Decision No. 2/R.M of 2024',
    cardIds: ['ia-3'],
  },
  {
    id: 'cb-161-2018',
    label: 'Central Bank of the UAE Circular No. 161/2018',
    cardIds: ['ia-4'],
  },
  {
    id: 'cb-ins-2022',
    label: 'Central Bank of the UAE, Risk Management and Internal Control Regulation for insurance companies',
    cardIds: ['ia-5'],
  },
];

const INTERNAL_AUDIT_CARDS = [
  {
    id: 'ia-1',
    no: '#1',
    lawIds: ['fed-41-2023'],
    bodyBefore:
      'Internal audit is one of the assurance services within the licensed accounting and auditing profession.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 41 of 2023, Art. 1',
  },
  {
    id: 'ia-2',
    no: '#2',
    lawIds: ['fed-32-2021'],
    bodyBefore:
      'Governance rules are issued by the Minister of Economy for companies, by the SCA for public joint stock companies, and by the Central Bank for the institutions it supervises.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 32 of 2021, Art. 6(1)',
  },
  {
    id: 'ia-3',
    no: '#3',
    lawIds: ['sca-3-2020'],
    bodyBefore:
      'Listed public joint stock companies must have an internal control framework and an independent internal audit function.',
    highlight: null,
    bodyAfter: '',
    citation: 'SCA Chairman Decision No. 3/R.M of 2020, as amended by Decision No. 2/R.M of 2024',
  },
  {
    id: 'ia-4',
    no: '#4',
    lawIds: ['cb-161-2018'],
    bodyBefore:
      'Banks must keep permanent, independent and effective compliance and internal audit functions, under the board’s responsibility.',
    highlight: null,
    bodyAfter: '',
    citation: 'Central Bank of the UAE Circular No. 161/2018',
  },
  {
    id: 'ia-5',
    no: '#5',
    lawIds: ['cb-ins-2022'],
    bodyBefore:
      'Insurers must keep an internal audit function among their required control functions.',
    highlight: null,
    bodyAfter: '',
    citation:
      'Central Bank of the UAE, Risk Management and Internal Control Regulation for insurance companies (2022)',
  },
  {
    id: 'ia-6',
    no: '#6',
    lawIds: ['fed-41-2023'],
    bodyBefore:
      'An accounting firm must report fraud or money laundering, or the suspicion of either, revealed while providing its services.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 41 of 2023, Art. 16(2)(c)',
  },
];

/**
 * Dedicated Internal Audit detail page (/services/internal-audit).
 */
export default function InternalAudit() {
  return (
    <div className="min-h-screen bg-white text-[#061535]">
      <Helmet>
        <html lang="en" />
        <title>Internal Audit Services in Dubai &amp; UAE | CKBS — Chapa Kazi Business Services</title>
        <meta
          name="description"
          content="Protect your business with CKBS's internal audit services. We evaluate operational processes, identify potential risks and assess internal controls to improve efficiency, accountability and corporate governance."
        />
      </Helmet>

      <Header />

      <main id="main-content" tabIndex={-1}>
        {/* Section 1: Hero + Animated 6-Step Procure-to-Pay Control Loop */}
        <section className="ckbs-sd-hero pt-28 pb-16 sm:pt-34 sm:pb-22 lg:pt-36 lg:pb-24">
          <DotMatrixCanvas />

          <Container className="relative z-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-12">
              <div>
                <nav
                  aria-label="Breadcrumb"
                  className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/60"
                >
                  <Link to="/" className="transition-colors hover:text-[#6be2ff]">
                    Home
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                  <Link to="/services/audit" className="transition-colors hover:text-[#6be2ff]">
                    Audit
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                  <span className="text-[#6be2ff]">Internal audit</span>
                </nav>

                <h1 className="text-[2.2rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                  <TextReveal delay={0.05}>
                    <span>Reduce risks. Improve operational efficiency.</span>
                  </TextReveal>
                </h1>

                <p className="mt-5 max-w-[33rem] text-[15.5px] sm:text-[17px] leading-[1.68] text-white/78">
                  Protect your business with CKBS&apos;s internal audit services. We evaluate
                  operational processes, identify potential risks and assess internal controls to
                  improve efficiency, accountability and corporate governance.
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

              <div>
                <InternalAuditHeroWidget />
              </div>
            </div>
          </Container>
        </section>

        {/* Section 2: Internal audit and internal control (Cards 01 - 05) */}
        <section className="bg-white py-16 sm:py-22 lg:py-26">
          <Container>
            <ScrollReveal y={18}>
              <h2 className="max-w-[460px] text-[2rem] sm:text-[2.65rem] lg:text-[3rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
                Internal audit and internal control
              </h2>
              <p className="mt-4 max-w-[540px] text-[14.5px] leading-[1.68] text-[#061535]/68">
                Internal control is how management runs the business safely: approvals,
                reconciliations, segregation of duties, system access. Internal audit
                tests whether those controls work and tells the board.
              </p>
            </ScrollReveal>

            {/* Row 1: 3 Cards (01, 02, 03) */}
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* 01 The role of an internal auditor */}
              <ScrollReveal y={20} delay={0.05} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="flex items-center justify-between gap-3">
                        <div className="space-y-2 flex-1">
                          <div className="text-[9px] font-bold uppercase tracking-wider text-[#105991]">
                            Does
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {['Examines processes', 'Identifies risks', 'Reports to the board'].map(
                              (t) => (
                                <span
                                  key={t}
                                  className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[9.5px] font-semibold text-[#061535] border border-[#061535]/10"
                                >
                                  <Check className="h-2.5 w-2.5 text-[#18BDEB]" strokeWidth={3} />
                                  {t}
                                </span>
                              )
                            )}
                          </div>

                          <div className="pt-1 text-[9px] font-bold uppercase tracking-wider text-[#061535]/45">
                            Does not
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {['Run the processes', 'Decide for management'].map((t) => (
                              <span
                                key={t}
                                className="rounded-md bg-white/85 px-2 py-0.5 text-[9.5px] font-medium text-[#061535]/55 border border-[#061535]/8"
                              >
                                × {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col items-center shrink-0">
                          <span className="text-[8.5px] font-bold text-[#105991]">The role</span>
                          <div className="mt-1.5 h-20 w-5 overflow-hidden rounded-full bg-[#061535]/10 p-0.5 flex items-end">
                            <div className="w-full h-[82%] rounded-full bg-gradient-to-t from-[#105991] to-[#18bdeb]" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">01</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      The role of an internal auditor
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      To examine processes and records, identify risks, compliance gaps
                      and errors, and report them to the board with recommendations. The
                      internal auditor does not run the processes or take
                      management&apos;s decisions: an auditor who does loses the
                      independence the board is paying for.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* 02 Independence and objectivity */}
              <ScrollReveal y={20} delay={0.1} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[146px] flex-col justify-between rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="flex items-center justify-between gap-2 pt-3">
                        <div className="flex flex-col items-center text-center">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#105991] shadow-2xs border border-[#061535]/10">
                            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="mt-1.5 text-[9.5px] font-medium text-[#061535]/65">
                            Internal audit
                          </span>
                        </div>

                        <div className="relative flex-1 flex items-center justify-center">
                          <div className="w-full border-t border-dashed border-[#105991]/35" />
                          <span className="absolute rounded-full bg-[#061535] px-2.5 py-1 text-[9.5px] font-bold text-white shadow-sm">
                            Independent
                          </span>
                        </div>

                        <div className="flex flex-col items-center text-center">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#105991] shadow-2xs border border-[#061535]/10">
                            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="mt-1.5 text-[9.5px] font-medium text-[#061535]/65">
                            The board
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-[10px] text-[#061535]/55">
                        Or its audit committee, not the managers whose work it reviews.
                      </p>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">02</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      Independence and objectivity
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      Internal audit reports to the board or its audit committee, not to
                      the managers whose work it reviews. Staff often worry about an
                      audit; a clear mandate from the board, agreed scopes and findings
                      discussed before they are reported make it a review of processes,
                      not of people.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* 03 Monitoring and follow-up */}
              <ScrollReveal y={20} delay={0.15} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[146px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="w-full max-w-[235px] overflow-hidden rounded-xl border border-[#061535]/12 bg-white shadow-[0_12px_26px_-16px_rgba(6,21,53,0.35)]">
                        <div className="flex items-center gap-2 bg-[#061535] px-3 py-1.5 text-[9.5px] font-bold text-white">
                          <span className="flex items-center gap-1" aria-hidden="true">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                          </span>
                          <span>Action tracker</span>
                        </div>
                        <div className="p-3 space-y-1.5 text-[10px] font-semibold text-[#061535]">
                          {['Agreed with its owner', 'Given a date', 'Followed up'].map((line) => (
                            <div key={line} className="flex items-center gap-2">
                              <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] bg-[#105991] text-white">
                                <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                              </span>
                              <span>{line}</span>
                            </div>
                          ))}
                          <div className="pt-1 flex justify-end">
                            <span className="rounded-full border border-[#061535]/20 bg-[#F4F8FC] px-2.5 py-0.5 text-[9px] font-bold text-[#061535]">
                              Open, overdue or closed
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">03</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      Monitoring and follow-up
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      A finding is only useful once it is fixed. Each action is agreed
                      with its owner, given a date and followed up, and the board sees
                      which actions are open, overdue or closed.
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            </div>

            {/* Row 2: 2 Wide Cards (04 & 05) */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* 04 What internal audit adds */}
              <ScrollReveal y={20} delay={0.18} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[160px] flex-col justify-center rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-5 border border-[#061535]/8">
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-[#105991]/40 bg-white px-2.5 py-1 text-[9.5px] font-extrabold uppercase tracking-wider text-[#105991] -rotate-2 shadow-2xs">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        <span>Controls tested</span>
                      </span>

                      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {[
                          'Accounts the auditor relies on',
                          'Errors and fraud caught early',
                          'Transactions traced and verified',
                          'Risks heard before a regulator',
                        ].map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2 rounded-lg border border-[#061535]/8 bg-white px-3 py-1.5 text-[10.5px] font-medium text-[#061535]/80"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#18BDEB]" />
                            <span className="truncate">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">04</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      What internal audit adds
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      Accounts that the external auditor can rely on, controls that catch
                      errors and fraud early, transactions that can be traced and
                      verified, and a board that hears about risks from its own reviewer
                      rather than from a regulator. Reports can be monthly, quarterly or
                      by review, as the plan sets.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* 05 Who must have it in the UAE */}
              <ScrollReveal y={20} delay={0.22} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[160px] flex-col justify-center rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-5 border border-[#061535]/8 space-y-4">
                      <div>
                        <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#061535]/50">
                          Private company or LLC
                        </div>
                        <div className="my-2 h-[2px] w-full rounded-full bg-[#061535]/15 relative">
                          <span className="absolute right-0 -top-1 h-2.5 w-2.5 rounded-full bg-[#18bdeb] ring-4 ring-[#18bdeb]/20" />
                        </div>
                        <div className="flex items-center justify-between text-[10.5px]">
                          <span className="text-[#061535]/60">No general law</span>
                          <span className="font-bold text-[#105991]">The board&apos;s choice</span>
                        </div>
                      </div>

                      <div>
                        <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#061535]/50">
                          Listed company
                        </div>
                        <div className="my-2 h-[2px] w-full rounded-full bg-[#061535]/15 relative">
                          <span className="absolute right-0 -top-1 h-2.5 w-2.5 rounded-full bg-[#105991] ring-4 ring-[#105991]/20" />
                        </div>
                        <div className="flex items-center justify-between text-[10.5px]">
                          <span className="text-[#061535]/60">The SCA&apos;s governance rules</span>
                          <span className="font-bold text-[#105991]">Required</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">05</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      Who must have it in the UAE
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      No general UAE law requires a private company or an LLC to have an
                      internal audit function. Listed public joint stock companies must,
                      under the SCA&apos;s governance rules, and from FY2025 their external
                      auditor also reports separately on the effectiveness of internal
                      control. The Central Bank requires banks and insurers to keep
                      independent internal audit functions.
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* Section 3: The rules in brief */}
        <ServiceRulesSection
          laws={INTERNAL_AUDIT_LAWS}
          cards={INTERNAL_AUDIT_CARDS}
          defaultLawId="cb-161-2018"
        />

        {/* Section 4: Pre-footer Zoho Authorized Partner Consultation Band */}
        <ServiceConsultationBand
          heading="Tell us what controls you want tested."
          description="In a free first consultation we review your company structure, key processes, board reporting cadence, and regulatory obligations, and outline a tailored internal audit plan."
        />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
