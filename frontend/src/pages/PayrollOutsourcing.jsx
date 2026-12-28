import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  CalendarClock,
  Check,
  ChevronRight,
  Clock,
  Lock,
  MessageCircle,
  Scale,
  Users,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import PayrollHeroWidget from '../components/sections/PayrollHeroWidget';
import ServiceRulesSection from '../components/sections/ServiceRulesSection';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import Container from '../components/ui/Container';
import TextReveal from '../components/animations/TextReveal';
import ScrollReveal from '../components/animations/ScrollReveal';
import { siteConfig } from '../config/siteConfig';
import { cn } from '../utils/helpers';

const CHECKLIST_ITEMS = [
  'Payroll for several entities or sites runs on spreadsheets kept by one or two people.',
  'The WPS salary file goes to the bank without a check against contracts, joiners and leavers.',
  'Salaries are now due on the 1st, and the payroll cycle has to close earlier to meet it.',
  'Overtime, bonuses, deductions and unpaid leave are worked out by hand each month.',
  'Gratuity is not accrued monthly, so the year-end end-of-service provision is an estimate.',
  'You are moving to Zoho Payroll and want it configured properly from the first run.',
];

const PAYROLL_LAWS = [
  {
    id: 'mohre-340-2026',
    label: 'MOHRE Ministerial Resolution No. 340 of 2026',
    cardIds: ['pr-1'],
  },
  {
    id: 'fed-33-2021',
    label: 'Federal Decree-Law No. 33 of 2021',
    cardIds: ['pr-2', 'pr-3', 'pr-4', 'pr-5'],
  },
  {
    id: 'cab-74-2023',
    label: 'Cabinet Decision No. 74 of 2023',
    cardIds: ['pr-6'],
  },
  {
    id: 'mohre-dec-2025',
    label: 'MOHRE announcement, 31 December 2025',
    cardIds: ['pr-7'],
  },
];

const PAYROLL_CARDS = [
  {
    id: 'pr-1',
    no: '#1',
    lawIds: ['mohre-340-2026'],
    bodyBefore:
      'Private-sector employers registered with MOHRE must pay wages through WPS or another approved system, and the previous month’s salary is due on the 1st of each month.',
    highlight: null,
    bodyAfter: '',
    citation: 'MOHRE Ministerial Resolution No. 340 of 2026 (in force 1 June 2026)',
  },
  {
    id: 'pr-2',
    no: '#2',
    lawIds: ['fed-33-2021'],
    bodyBefore:
      'Wages must be paid on their due dates, and in AED unless the contract agrees another currency.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 33 of 2021, Art. 22',
  },
  {
    id: 'pr-3',
    no: '#3',
    lawIds: ['fed-33-2021'],
    headline: 'One year',
    bodyBefore: 'A full-time foreign employee with at least ',
    highlight: 'one year',
    bodyAfter:
      '’s continuous service earns gratuity of 21 days’ basic wage for each of the first 5 years, and 30 days’ basic wage for each year after that.',
    citation: 'Federal Decree-Law No. 33 of 2021, Art. 51 (2)',
  },
  {
    id: 'pr-4',
    no: '#4',
    lawIds: ['fed-33-2021'],
    headline: '2 years',
    bodyBefore:
      'Gratuity is based on the last basic wage, counts part years pro rata once a year is completed, excludes unpaid absence and is capped at ',
    highlight: '2 years’',
    bodyAfter:
      ' wage. UAE nationals receive end-of-service benefits under the pensions legislation instead.',
    citation: 'Federal Decree-Law No. 33 of 2021, Art. 51',
  },
  {
    id: 'pr-5',
    no: '#5',
    lawIds: ['fed-33-2021'],
    headline: '14 days',
    bodyBefore: 'All end-of-contract dues, including gratuity, must be paid within ',
    highlight: '14 days',
    bodyAfter: ' of the contract ending.',
    citation: 'Federal Decree-Law No. 33 of 2021, Art. 53',
  },
  {
    id: 'pr-6',
    no: '#6',
    lawIds: ['cab-74-2023'],
    bodyBefore:
      'Wage and salary records are part of the accounting records a business must keep for tax purposes.',
    highlight: null,
    bodyAfter: '',
    citation: 'Cabinet Decision No. 74 of 2023, Art. 2',
  },
  {
    id: 'pr-7',
    no: '#7',
    lawIds: ['mohre-dec-2025'],
    headline: 'AED 6,000',
    bodyBefore: 'The minimum wage for UAE nationals in the private sector is ',
    highlight: 'AED 6,000',
    bodyAfter: ' a month for new, renewed or amended work permits from 1 January 2026.',
    citation: 'MOHRE announcement, 31 December 2025',
  },
];

/**
 * Dedicated Payroll Outsourcing detail page (/services/payroll-outsourcing).
 */
export default function PayrollOutsourcing() {
  const [tickedItems, setTickedItems] = useState([]);

  const toggleItem = (idx) => {
    setTickedItems((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="min-h-screen bg-white text-[#061535]">
      <Helmet>
        <html lang="en" />
        <title>Payroll Outsourcing in Dubai | CKBS — Chapa Kazi Business Services</title>
        <meta
          name="description"
          content="Simplify your payroll operations with CKBS. From salary calculations and WPS processing to payslip generation and gratuity management, we help your business maintain accurate payroll records and meet UAE compliance requirements."
        />
      </Helmet>

      <Header />

      <main id="main-content" tabIndex={-1}>
        {/* Section 1: Hero + Animated WPS Payroll & Gratuity Widget */}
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
                  <Link to="/services/bookkeeping" className="transition-colors hover:text-[#6be2ff]">
                    Bookkeeping
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                  <span className="text-[#6be2ff]">Payroll outsourcing</span>
                </nav>

                <h1 className="text-[2.2rem] sm:text-[3rem] lg:text-[3.45rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                  <TextReveal delay={0.05}>
                    <span>Reliable payroll management for every pay cycle.</span>
                  </TextReveal>
                </h1>

                <p className="mt-5 max-w-[33rem] text-[15.5px] sm:text-[17px] leading-[1.68] text-white/78">
                  Simplify your payroll operations with CKBS. From salary calculations and WPS
                  processing to payslip generation and gratuity management, we help your business
                  maintain accurate payroll records and meet UAE compliance requirements.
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
                <PayrollHeroWidget />
              </div>
            </div>
          </Container>
        </section>

        {/* Section 2: For payroll that is right every month. */}
        <section className="bg-[#F4F8FC] py-16 sm:py-22 lg:py-26">
          <Container>
            <ScrollReveal y={18}>
              <h2 className="max-w-[540px] text-[2rem] sm:text-[2.65rem] lg:text-[3rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
                For payroll that is right every month.
              </h2>
            </ScrollReveal>

            <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-10">
              {/* Left Card: Where payroll goes wrong */}
              <ScrollReveal y={20} delay={0.05}>
                <div className="rounded-3xl border border-[#061535]/10 border-t-[3px] border-t-[#105991] bg-white p-7 sm:p-8 shadow-[0_24px_48px_-32px_rgba(16,89,145,0.28)]">
                  <h3 className="text-[1.25rem] font-extrabold tracking-[-0.02em] text-[#061535]">
                    Where payroll goes wrong
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.68] text-[#061535]/70">
                    A payroll that closes late is now a compliance problem. Gratuity is the
                    liability most often understated, at 30 days&apos; basic wage for each
                    year after the first 5. Wage and salary records are also part of the
                    records a business must keep for tax, so a payroll held in one
                    person&apos;s spreadsheet is a compliance gap as well as a key-person risk.
                  </p>

                  <div className="mt-6 divide-y divide-[#061535]/10 border-t border-b border-[#061535]/10">
                    <div className="flex items-start gap-3.5 py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#18bdeb]/14 text-[#105991]">
                        <CalendarClock className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-base font-extrabold text-[#061535]">Delayed</div>
                        <div className="mt-0.5 text-xs text-[#061535]/65">
                          Last month&apos;s salary paid after the 1st, under MOHRE&apos;s rules since 1 June 2026
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#18bdeb]/14 text-[#105991]">
                        <Scale className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-base font-extrabold text-[#061535]">21 days</div>
                        <div className="mt-0.5 text-xs text-[#061535]/65">
                          Basic wage owed as gratuity for each of the first 5 years of service
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#18bdeb]/14 text-[#105991]">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-base font-extrabold text-[#061535]">14 days</div>
                        <div className="mt-0.5 text-xs text-[#061535]/65">
                          To pay a leaver&apos;s final dues, gratuity included, once the contract ends
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <a
                      href="#detail-cta"
                      className="inline-flex items-center gap-3 rounded-full border border-[#061535]/15 bg-white px-5 py-2.5 text-xs font-bold text-[#061535] transition-all duration-300 hover:border-[#105991] hover:bg-[#105991] hover:text-white"
                    >
                      <span>Ask an accountant</span>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#061535] text-white">
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              {/* Right Card: Interactive Clipboard "Is this your company?" */}
              <ScrollReveal y={20} delay={0.1}>
                <div className="relative rounded-3xl border border-[#061535]/10 bg-white p-7 sm:p-9 shadow-[0_24px_48px_-32px_rgba(16,89,145,0.28)]">
                  {/* Top Clipboard Clip */}
                  <div
                    aria-hidden="true"
                    className="mx-auto -mt-11 mb-5 flex h-7 w-28 items-center justify-center rounded-xl bg-[#061535] shadow-md"
                  >
                    <span className="h-1 w-6 rounded-full bg-white/40" />
                  </div>

                  <h3 className="text-lg font-extrabold text-[#061535]">Is this your company?</h3>
                  <p className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#105991]">
                    Tick what is true of your company
                  </p>

                  <div className="mt-5 divide-y divide-[#061535]/10">
                    {CHECKLIST_ITEMS.map((item, idx) => {
                      const checked = tickedItems.includes(idx);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleItem(idx)}
                          aria-pressed={checked}
                          className="flex w-full items-start gap-3.5 py-3.5 text-left transition-colors hover:bg-[#F4F8FC]/60 cursor-pointer rounded-lg px-1"
                        >
                          <span
                            className={cn(
                              'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors',
                              checked
                                ? 'border-[#105991] bg-[#105991] text-white'
                                : 'border-[#061535]/25 bg-white text-transparent'
                            )}
                          >
                            <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                          </span>
                          <span
                            className={cn(
                              'text-[13px] leading-[1.55] transition-colors',
                              checked ? 'font-semibold text-[#061535]' : 'text-[#061535]/72'
                            )}
                          >
                            {item}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 flex items-center gap-2.5 border-t border-[#061535]/10 pt-4">
                    <span className="text-base font-extrabold text-[#061535] tabular-nums">
                      {tickedItems.length}
                    </span>
                    <span className="text-xs font-semibold text-[#061535]/65">
                      {tickedItems.length === 0
                        ? 'Nothing ticked yet'
                        : `${tickedItems.length} true of your company`}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* Section 4: Why companies outsource payroll (3 visual cards) */}
        <section className="bg-white py-16 sm:py-22 lg:py-26">
          <Container>
            <ScrollReveal y={18}>
              <h2 className="max-w-[440px] text-[2rem] sm:text-[2.65rem] lg:text-[3rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
                Why companies outsource payroll
              </h2>
              <p className="mt-4 max-w-[520px] text-[14.5px] leading-[1.68] text-[#061535]/68">
                Payroll is a small task that cannot go wrong: it touches every employee,
                every month, and it now runs to a fixed date. Outsourcing puts it with
                people who run payroll all the time.
              </p>
            </ScrollReveal>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Card 01: A cost you can plan */}
              <ScrollReveal y={20} delay={0.05} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="flex items-center justify-between gap-3">
                        <div className="space-y-2 flex-1">
                          <div className="text-[9px] font-bold uppercase tracking-wider text-[#105991]">
                            You pay
                          </div>
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-[10.5px] font-bold text-[#061535] shadow-2xs border border-[#061535]/10">
                            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#18bdeb] text-white">
                              <Check className="h-2.5 w-2.5" strokeWidth={3} />
                            </span>
                            A fee agreed up front
                          </div>

                          <div className="pt-1 text-[9px] font-bold uppercase tracking-wider text-[#061535]/45">
                            Replaced
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {['Salary', 'Visa', 'Gratuity', 'Leave', 'Training', 'Cover when away'].map(
                              (tag) => (
                                <span
                                  key={tag}
                                  className="rounded-md bg-white/85 px-2 py-0.5 text-[9.5px] font-medium text-[#061535]/60 border border-[#061535]/8"
                                >
                                  × {tag}
                                </span>
                              )
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col items-center shrink-0">
                          <span className="text-[8.5px] font-bold text-[#105991]">Payroll cost</span>
                          <div className="mt-1.5 h-20 w-5 overflow-hidden rounded-full bg-[#061535]/10 p-0.5 flex items-end">
                            <div className="w-full h-[78%] rounded-full bg-gradient-to-t from-[#105991] to-[#18bdeb]" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">01</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      A cost you can plan
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      A fee agreed up front replaces the salary, visa, gratuity, leave and
                      training costs of an in-house payroll role, and the cost of covering
                      it when that person is away.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* Card 02: Current knowledge of the rules */}
              <ScrollReveal y={20} delay={0.1} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8 space-y-3.5">
                      <div>
                        <div className="text-[9px] font-bold uppercase tracking-wider text-[#061535]/50">
                          UAE Nationals&apos; Minimum Wage
                        </div>
                        <div className="my-2 h-[2px] w-full rounded-full bg-[#061535]/15 relative">
                          <span className="absolute right-0 -top-1 h-2.5 w-2.5 rounded-full bg-[#18bdeb] ring-4 ring-[#18bdeb]/20" />
                        </div>
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-[#061535]/55">From 1 January 2026</span>
                          <span className="font-extrabold text-[#105991]">AED 6,000</span>
                        </div>
                      </div>

                      <div>
                        <div className="text-[9px] font-bold uppercase tracking-wider text-[#061535]/50">
                          Salary Due Date
                        </div>
                        <div className="my-2 h-[2px] w-full rounded-full bg-[#061535]/15 relative">
                          <span className="absolute right-0 -top-1 h-2.5 w-2.5 rounded-full bg-[#18bdeb] ring-4 ring-[#18bdeb]/20" />
                        </div>
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-[#061535]/55">From 1 June 2026</span>
                          <span className="font-extrabold text-[#105991]">Due on the 1st</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">02</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      Current knowledge of the rules
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      The rules move: salaries became due on the 1st from 1 June 2026, and
                      the minimum wage for UAE nationals in the private sector rose to AED
                      6,000 from 1 January 2026. We follow these changes so your payroll does
                      not fall behind them.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* Card 03: Salaries kept confidential */}
              <ScrollReveal y={20} delay={0.15} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[144px] flex-col justify-between rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-4 border border-[#061535]/8">
                      <div className="flex items-center justify-between gap-2 pt-3">
                        <div className="flex flex-col items-center text-center">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#105991] shadow-2xs border border-[#061535]/10">
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="mt-1.5 text-[9.5px] font-medium text-[#061535]/65">
                            Prepared outside
                          </span>
                        </div>

                        <div className="relative flex-1 flex items-center justify-center">
                          <div className="w-full border-t border-dashed border-[#105991]/35" />
                          <span className="absolute rounded-full bg-[#061535] px-2.5 py-1 text-[9.5px] font-bold text-white shadow-sm">
                            Confidential
                          </span>
                        </div>

                        <div className="flex flex-col items-center text-center">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#105991] shadow-2xs border border-[#061535]/10">
                            <Users className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="mt-1.5 text-[9.5px] font-medium text-[#061535]/65">
                            The approvers you name
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-[10px] text-[#061535]/55">
                        Salary details stay with fewer people inside the company.
                      </p>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">03</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      Salaries kept confidential
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      Salary details stay with fewer people inside the company. Payroll is
                      prepared outside the business and reaches only the approvers you name.
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            </div>

            {/* Second Row: 2 Wide Cards (04 & 05) */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Card 04: A team in Dubai */}
              <ScrollReveal y={20} delay={0.18} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[168px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-5 border border-[#061535]/8">
                      <div className="w-full max-w-[270px] overflow-hidden rounded-xl border border-[#061535]/12 bg-white shadow-[0_14px_30px_-18px_rgba(6,21,53,0.35)]">
                        <div className="flex items-center gap-2 bg-[#061535] px-3.5 py-2 text-[10px] font-bold text-white">
                          <span className="flex items-center gap-1" aria-hidden="true">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                          </span>
                          <span>Salaries, every month</span>
                        </div>
                        <div className="p-3.5 space-y-2 text-[11px] font-semibold text-[#061535]">
                          {[
                            'Paid in AED',
                            "Through the UAE's WPS",
                            'Local labour rules known',
                          ].map((line) => (
                            <div key={line} className="flex items-center gap-2">
                              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] bg-[#105991] text-white">
                                <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                              </span>
                              <span>{line}</span>
                            </div>
                          ))}
                          <div className="pt-1 flex justify-end">
                            <span className="rounded-full border border-[#061535]/20 bg-[#F4F8FC] px-3 py-1 text-[10px] font-bold text-[#061535]">
                              A team in Dubai
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">04</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      A team in Dubai
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      CKBS is based in Dubai. Salaries are paid in AED through the
                      UAE&apos;s WPS, by people who know the local labour rules and can
                      answer questions on them.
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* Card 05: No single point of failure */}
              <ScrollReveal y={20} delay={0.22} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#061535]/10 bg-white p-6 shadow-[0_20px_44px_-32px_rgba(16,89,145,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#18bdeb]/60">
                  <div>
                    <div className="flex min-h-[168px] flex-col justify-center rounded-2xl bg-gradient-to-br from-[#F4F8FC] to-[#E9F5FC] p-5 border border-[#061535]/8">
                      <div className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#061535]/50">
                        Every month on file
                      </div>

                      <div className="mt-3 grid grid-cols-12 gap-1.5">
                        {Array.from({ length: 12 }).map((_, i) => (
                          <span
                            key={i}
                            className="aspect-square rounded-[4px] bg-gradient-to-b from-[#18BDEB] to-[#105991] shadow-[0_3px_8px_rgba(16,89,145,0.22)]"
                          />
                        ))}
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                        <span className="text-[#061535]/55">
                          Inputs, approvals, transfers
                        </span>
                        <span className="font-bold text-[#105991]">
                          Through leave and resignations
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] font-bold text-[#105991]">05</div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#061535]">
                      No single point of failure
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#061535]/68">
                      A payroll run by a team keeps going through leave and resignations,
                      with every month&apos;s inputs, approvals and transfers on file.
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* Section 5: The rules in brief (4 laws + 7 cards) */}
        <ServiceRulesSection
          laws={PAYROLL_LAWS}
          cards={PAYROLL_CARDS}
          defaultLawId="fed-33-2021"
        />

        {/* Pre-footer Consultation & Zoho Authorized Partner Band */}
        <ServiceConsultationBand
          heading="Tell us how payroll runs today."
          description="In a free first consultation we look at how many people you pay, across which entities, how payroll and WPS run today and when gratuity was last checked, and show you what a monthly payroll with us looks like."
        />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
