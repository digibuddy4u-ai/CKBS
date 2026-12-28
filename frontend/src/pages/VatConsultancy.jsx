import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Check, ChevronRight, MessageCircle } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import VatConsultancyHeroWidget from '../components/sections/VatConsultancyHeroWidget';
import ServiceRulesSection from '../components/sections/ServiceRulesSection';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import Container from '../components/ui/Container';
import TextReveal from '../components/animations/TextReveal';
import ScrollReveal from '../components/animations/ScrollReveal';
import { siteConfig } from '../config/siteConfig';
import { cn } from '../utils/helpers';

const WHY_CKBS = [
  {
    no: '01',
    title: 'Direct EmaraTax filing',
    body: 'We prepare and submit FTA registrations, VAT returns, voluntary disclosures, refund applications and reconsideration requests cleanly on EmaraTax.',
  },
  {
    no: '02',
    title: 'Advice that starts from your books',
    body: 'The accountants who keep or review your books also prepare the VAT return, so every box agrees with the ledger, and the corporate tax return agrees with both.',
  },
  {
    no: '03',
    title: 'A specialist on every engagement',
    body: 'Experienced tax advisers oversee each engagement from the first consultation to the filed return.',
  },
  {
    no: '04',
    title: 'A firm clients stay with',
    body: 'With 10+ years of experience, 100+ businesses supported, and 95% client retention, our Dubai and Ahmedabad teams support your VAT compliance year-round.',
  },
];

const VAT_TOPICS = [
  {
    no: '01',
    shortNo: '1',
    title: 'Zero-rated or exempt',
    body: 'Both mean no VAT on the sale, but the effect differs. Zero-rated supplies are taxable at 0%: they count toward the registration threshold and the input tax on them is recoverable. They include exports of goods outside the GCC within 90 days, international transport, qualifying education and healthcare, investment gold, silver and platinum of 99% purity, and the first supply of a new residential building within three years. Exempt supplies, such as most residential rent, bare land, local passenger transport and margin-based financial services, carry no VAT and generally no input tax recovery.',
  },
  {
    no: '02',
    shortNo: '2',
    title: 'Input tax and its new conditions',
    body: 'Input tax on purchases used for taxable supplies is recoverable; on exempt supplies it generally is not. From 1 October 2026 more of it is conditional: staff transport, accommodation, phones and similar employee costs only under the conditions the FTA has listed, and no input tax at all on supplies paid in cash above the statutory limit.',
  },
  {
    no: '03',
    shortNo: '3',
    title: 'Supplier checks before you claim',
    body: 'Since 1 October 2026, FTA Decision No. 13 of 2026 expects documented checks before input tax is deducted: the supplier’s identity, real place of business and risk indicators on first dealing and at least every 12 months, a bank-account confirmation once supplies from one supplier pass AED 375,000 in 12 months, and for each supply a commercial reason, a market price and payment by electronic means. Supplies under AED 10,000 are outside the checks unless that supplier’s total exceeds AED 100,000.',
  },
  {
    no: '04',
    shortNo: '4',
    title: 'Reverse charge and imports',
    body: 'A business importing goods or services for its business accounts for the VAT itself, in the same return, and since 1 January 2026 no longer issues itself a tax invoice. Between registrants, the buyer also accounts for the VAT on oil, gas and hydrocarbons for resale, mobile phones and computers, precious metals, stones and jewellery, and metal scrap.',
  },
  {
    no: '05',
    shortNo: '5',
    title: 'Free zones and designated zones',
    body: 'A free zone is not outside UAE VAT by default. Only designated zones named on the Cabinet’s list are treated as outside the UAE, and only for goods: services supplied there are taxed as normal, and goods consumed inside the zone are taxable. Companies in designated zones register like any other UAE business.',
  },
  {
    no: '06',
    shortNo: '6',
    title: 'Tax groups',
    body: 'Two or more companies, each established in the UAE, under 50% or more common ownership or control, can register as one tax group with one TRN. Supplies between members can then be disregarded, but every member is jointly and severally liable for the group’s VAT, and the FTA can group related companies on its own initiative.',
  },
  {
    no: '07',
    shortNo: '7',
    title: 'Refunds and the five-year limit',
    body: 'Excess input tax can be refunded: the FTA decides within 20 business days and starts paying within 5 business days of approval, once every return is filed. From 1 January 2026 an excess not claimed lapses after five years, and balances already older than five years can only be claimed until 31 December 2026.',
  },
  {
    no: '08',
    shortNo: '8',
    title: 'Records and invoices',
    body: 'Tax invoices and credit notes are due within 14 days, with the fields the law lists, and advertised prices must include VAT. Records are kept for at least five years after the tax period, and fifteen years for real estate. Companies with revenue of AED 50 million or more issue tax invoices as e-invoices from 1 January 2027, others from 1 July 2027.',
  },
];

const VAT_LAWS = [
  {
    id: 'fed-8-2017',
    label: 'Federal Decree-Law No. 8 of 2017',
    cardIds: ['vat-1', 'vat-2', 'vat-3', 'vat-5', 'vat-6'],
  },
  {
    id: 'cab-52-2017',
    label: 'Cabinet Decision No. 52 of 2017',
    cardIds: ['vat-2', 'vat-3', 'vat-4', 'vat-5', 'vat-8'],
  },
  {
    id: 'fta-13-2026',
    label: 'FTA Decision No. 13 of 2026',
    cardIds: ['vat-6'],
  },
  {
    id: 'cab-40-2017-129-2025',
    label: 'Cabinet Decision No. 40 of 2017, as amended by Cabinet Decision No. 129 of 2025',
    cardIds: ['vat-7'],
  },
  {
    id: 'cab-74-2023',
    label: 'Cabinet Decision No. 74 of 2023',
    cardIds: ['vat-8'],
  },
];

const VAT_CARDS = [
  {
    id: 'vat-1',
    no: '#1',
    lawIds: ['fed-8-2017'],
    headline: '5%',
    bodyBefore: 'VAT is charged at ',
    highlight: '5%',
    bodyAfter: ' on taxable supplies and imports.',
    citation: 'Federal Decree-Law No. 8 of 2017, Art. 3',
  },
  {
    id: 'vat-2',
    no: '#2',
    lawIds: ['fed-8-2017', 'cab-52-2017'],
    headline: 'AED 375,000',
    bodyBefore: 'Registration is mandatory above ',
    highlight: 'AED 375,000',
    bodyAfter:
      ' of taxable supplies and imports in the previous 12 months, or expected in the next 30 days: apply within 30 days.',
    citation: 'Federal Decree-Law No. 8 of 2017, Art. 13(1); Cabinet Decision No. 52 of 2017, Art. 7(1) and (2)',
  },
  {
    id: 'vat-3',
    no: '#3',
    lawIds: ['fed-8-2017', 'cab-52-2017'],
    headline: 'AED 187,500',
    bodyBefore: 'Voluntary registration is open above ',
    highlight: 'AED 187,500',
    bodyAfter: ' of taxable supplies or taxable expenses.',
    citation: 'Federal Decree-Law No. 8 of 2017, Art. 17; Cabinet Decision No. 52 of 2017, Art. 8(1)',
  },
  {
    id: 'vat-4',
    no: '#4',
    lawIds: ['cab-52-2017'],
    headline: '28th day',
    bodyBefore: 'The return must reach the FTA, and the tax be paid, by the ',
    highlight: '28th day',
    bodyAfter: ' after the end of the tax period.',
    citation: 'Cabinet Decision No. 52 of 2017, Art. 64(1) and (3)',
  },
  {
    id: 'vat-5',
    no: '#5',
    lawIds: ['fed-8-2017', 'cab-52-2017'],
    headline: '14 days',
    bodyBefore: 'A tax invoice must be issued within ',
    highlight: '14 days',
    bodyAfter: ' of the date of supply.',
    citation: 'Federal Decree-Law No. 8 of 2017, Art. 67(1); Cabinet Decision No. 52 of 2017, Art. 59(13)',
  },
  {
    id: 'vat-6',
    no: '#6',
    lawIds: ['fed-8-2017', 'fta-13-2026'],
    bodyBefore:
      'Input tax must be denied where the business knew a supply was part of an evasion chain, and may be denied where it should have known, including where the required supplier checks were not done.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 8 of 2017, Art. 54 bis; FTA Decision No. 13 of 2026',
  },
  {
    id: 'vat-7',
    no: '#7',
    lawIds: ['cab-40-2017-129-2025'],
    headline: '14% a year',
    bodyBefore: 'From 14 April 2026, late payment is charged at ',
    highlight: '14% a year',
    bodyAfter:
      ', monthly, and a voluntary disclosure costs 1% a month on the tax difference.',
    citation:
      'Cabinet Decision No. 40 of 2017, as amended by Cabinet Decision No. 129 of 2025, Table 1 Items 9 and 11',
  },
  {
    id: 'vat-8',
    no: '#8',
    lawIds: ['cab-74-2023', 'cab-52-2017'],
    headline: 'Five years',
    bodyBefore: 'VAT records are kept for at least ',
    highlight: 'five years',
    bodyAfter: ' after the tax period, and fifteen years for real estate.',
    citation:
      'Cabinet Decision No. 74 of 2023, Art. 3(1)(a); Cabinet Decision No. 52 of 2017, Art. 71(2)',
  },
];

/**
 * Dedicated VAT Consultancy detail page (/services/vat-consultancy).
 */
export default function VatConsultancy() {
  const [activeTopicIdx, setActiveTopicIdx] = useState(0);

  return (
    <div className="min-h-screen bg-white text-[#061535]">
      <Helmet>
        <html lang="en" />
        <title>VAT Consultancy in Dubai | CKBS — Chapa Kazi Business Services</title>
        <meta
          name="description"
          content="Navigate UAE VAT requirements with confidence. CKBS provides professional support for VAT registration, transaction classification, input tax recovery and return filing, helping your business reduce compliance risks and manage its tax obligations efficiently."
        />
      </Helmet>

      <Header />

      <main id="main-content" tabIndex={-1}>
        {/* Section 1: Hero + Interactive VAT Supply Classifier */}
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
                  <Link to="/services/statutory" className="transition-colors hover:text-[#6be2ff]">
                    Statutory
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                  <span className="text-[#6be2ff]">VAT consultancy</span>
                </nav>

                <h1 className="text-[2.2rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                  <TextReveal delay={0.05}>
                    <span className="block">Expert VAT guidance.</span>
                    <span className="block">Simplified compliance.</span>
                  </TextReveal>
                </h1>

                <p className="mt-5 max-w-[33rem] text-[15.5px] sm:text-[17px] leading-[1.68] text-white/78">
                  Navigate UAE VAT requirements with confidence. CKBS provides professional support
                  for VAT registration, transaction classification, input tax recovery and return
                  filing, helping your business reduce compliance risks and manage its tax
                  obligations efficiently.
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
                <VatConsultancyHeroWidget />
              </div>
            </div>
          </Container>
        </section>

        {/* Section 2: VAT consultancy, in brief */}
        <section className="bg-white py-16 sm:py-22 lg:py-26">
          <Container>
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
              <div>
                <ScrollReveal y={16}>
                  <h2 className="text-[2rem] sm:text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#061535]">
                    VAT consultancy, in brief
                  </h2>
                </ScrollReveal>

                <ScrollReveal y={20} delay={0.08}>
                  <div className="mt-7 rounded-2xl border border-[#061535]/10 border-t-[3px] border-t-[#105991] bg-white p-6 shadow-[0_24px_50px_-30px_rgba(16,89,145,0.28)]">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#061535]/45">
                          Your Company L.L.C.
                        </div>
                        <div className="mt-1 text-lg font-extrabold text-[#061535]">
                          VAT return
                        </div>
                        <div className="text-xs text-[#061535]/55">
                          Quarter to 30 September 2026
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <span className="rounded-md bg-[#18bdeb]/15 px-2.5 py-1 text-[10px] font-bold text-[#105991]">
                          Due 28 Oct 2026
                        </span>
                        <span className="rounded-md border border-[#105991]/45 px-2.5 py-0.5 text-[10px] font-extrabold tracking-widest text-[#105991] -rotate-6">
                          FILED
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-[#061535]/10 pt-3">
                      <div className="grid grid-cols-[1.5fr_0.8fr_0.7fr_20px] gap-2 pb-2 text-[9px] font-bold uppercase tracking-wider text-[#061535]/40 text-right">
                        <span className="text-left" />
                        <span>Amount</span>
                        <span>VAT</span>
                        <span />
                      </div>

                      <div className="divide-y divide-[#061535]/8 text-[12px]">
                        {[
                          { label: 'Standard-rated supplies', amt: '1,240,000.00', vat: '62,000.00' },
                          { label: 'Zero-rated supplies', amt: '85,000.00', vat: '0.00' },
                          { label: 'Exempt supplies', amt: '0.00', vat: '0.00' },
                          { label: 'Standard-rated expenses', amt: '769,000.00', vat: '38,450.00' },
                        ].map((row) => (
                          <div
                            key={row.label}
                            className="grid grid-cols-[1.5fr_0.8fr_0.7fr_20px] items-center gap-2 py-2.5 text-right tabular-nums"
                          >
                            <span className="text-left font-medium text-[#061535]/80">
                              {row.label}
                            </span>
                            <span className="font-semibold text-[#061535]">{row.amt}</span>
                            <span className="font-semibold text-[#061535]">{row.vat}</span>
                            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#105991] text-white">
                              <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-2 flex items-center justify-between border-t border-[#061535]/15 pt-3 text-sm font-extrabold text-[#061535]">
                        <span>Payable VAT, AED</span>
                        <span className="tabular-nums">23,550.00</span>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              <ScrollReveal y={18} delay={0.1}>
                <div className="space-y-4 border-l-2 border-[#18bdeb]/50 pl-6 text-[14.5px] leading-[1.72] text-[#061535]/78">
                  <p className="text-base font-medium text-[#061535]">
                    VAT consultancy is advice on how VAT applies to what a business sells,
                    buys and imports, given before the return is due: whether a supply is
                    standard-rated at 5%, zero-rated or exempt, where it is supplied, who
                    accounts for the tax, and how much input tax can be recovered. The
                    Federal Tax Authority (FTA) administers VAT under Federal Decree-Law
                    No. 8 of 2017, the same in Dubai and every other emirate.
                  </p>
                  <p>
                    VAT is charged at each stage of a supply chain. A registered business
                    charges output tax on its sales, deducts the input tax it paid on its
                    business purchases, and pays the difference to the FTA with its return,
                    due by the 28th day after each tax period. The final consumer, who
                    cannot deduct it, bears the tax.
                  </p>
                  <p>
                    Registration is mandatory once taxable supplies and imports exceed AED
                    375,000 over the previous 12 months, or are expected to in the next 30
                    days, and is open voluntarily from AED 187,500. A business based abroad
                    that supplies customers in the UAE has no threshold at all where no one
                    else accounts for the VAT.
                  </p>
                  <p>
                    The rules moved in 2026: no self-invoice under the reverse charge, a
                    five-year limit on reclaiming excess input tax, a new penalty table
                    from 14 April, and from 1 October documented checks on suppliers
                    before input tax is claimed. Advice written before 2026 needs checking
                    against them.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* Section 3: Why companies choose CKBS. */}
        <section className="bg-[#F4F8FC] py-16 sm:py-22 lg:py-26">
          <Container>
            <ScrollReveal y={18}>
              <h2 className="text-[2rem] sm:text-[2.65rem] lg:text-[3rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
                Why companies choose CKBS.
              </h2>
            </ScrollReveal>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#061535]/12 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CKBS.map((item, idx) => (
                <ScrollReveal key={item.no} delay={idx * 0.05} y={16}>
                  <div className="lg:border-r lg:border-[#061535]/10 lg:pr-6 last:lg:border-r-0">
                    <div className="text-[1.9rem] font-extrabold text-[#105991] tabular-nums">
                      {item.no}
                    </div>
                    <h3 className="mt-2 text-base font-extrabold text-[#061535]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-[1.68] text-[#061535]/68">
                      {item.body}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>

        {/* Section 4: VAT in the UAE, topic by topic (01 - 08) */}
        <section className="bg-white py-16 sm:py-22 lg:py-26">
          <Container>
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14">
              <div className="lg:sticky lg:top-[114px]">
                <h2 className="text-[2rem] sm:text-[2.65rem] lg:text-[2.95rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
                  VAT in the UAE, topic by topic
                </h2>
                <p className="mt-4 text-[14.5px] leading-[1.68] text-[#061535]/68">
                  What the law says on the questions finance teams bring to a VAT adviser,
                  as it stands in October 2026.
                </p>

                <p className="mt-7 mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#061535]/48">
                  On this topic
                </p>

                <div className="border-l border-[#061535]/12">
                  {VAT_TOPICS.map((topic, idx) => {
                    const isActive = idx === activeTopicIdx;
                    return (
                      <button
                        key={topic.no}
                        type="button"
                        onMouseEnter={() => setActiveTopicIdx(idx)}
                        onClick={() => setActiveTopicIdx(idx)}
                        className={cn(
                          'flex w-full items-center gap-3 py-2 pr-4 pl-4 text-left text-[13px] transition-all duration-200 rounded-r-xl cursor-pointer',
                          isActive
                            ? 'bg-[#18bdeb]/14 font-bold text-[#061535]'
                            : 'font-medium text-[#061535]/60 hover:bg-[#F4F8FC] hover:text-[#061535]'
                        )}
                      >
                        <span className="text-[11px] font-bold text-[#105991] tabular-nums">
                          {topic.no}
                        </span>
                        <span>{topic.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="divide-y divide-[#061535]/10">
                {VAT_TOPICS.map((topic, idx) => {
                  const isActive = idx === activeTopicIdx;
                  return (
                    <article
                      key={topic.no}
                      onMouseEnter={() => setActiveTopicIdx(idx)}
                      className={cn(
                        'py-6 transition-colors duration-250 rounded-2xl px-4',
                        isActive ? 'bg-[#F4F8FC]/70' : ''
                      )}
                    >
                      <div className="flex items-start gap-5">
                        <span className="text-[1.8rem] font-extrabold leading-none text-[#105991] tabular-nums">
                          {topic.shortNo}
                        </span>
                        <div>
                          <h3 className="text-lg font-extrabold text-[#061535]">
                            {topic.title}
                          </h3>
                          <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[#061535]/70">
                            {topic.body}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>

        {/* Section 5: The rules in brief */}
        <ServiceRulesSection
          laws={VAT_LAWS}
          cards={VAT_CARDS}
          defaultLawId="cab-52-2017"
        />

        {/* Section 6: Pre-footer Zoho Authorized Partner Consultation Band */}
        <ServiceConsultationBand
          heading="Tell us what VAT question you need answered."
          description="In a free first consultation we review your supplies, contracts, supplier checks, and EmaraTax filings, and confirm the VAT treatment before you submit."
        />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
