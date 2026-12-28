import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Globe,
  MapPin,
  MessageCircle,
  UserCheck,
  X,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import VatRegistrationHeroWidget from '../components/sections/VatRegistrationHeroWidget';
import ServiceRulesSection from '../components/sections/ServiceRulesSection';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import Container from '../components/ui/Container';
import TextReveal from '../components/animations/TextReveal';
import ScrollReveal from '../components/animations/ScrollReveal';
import { siteConfig } from '../config/siteConfig';
import { cn } from '../utils/helpers';

const FAMILIAR_ITEMS = [
  {
    id: 'approaching',
    text: 'Taxable supplies and imports approaching AED 375,000 in any 12 months, or a contract that will take them past it within 30 days.',
    tilt: '-rotate-1',
  },
  {
    id: 'abroad',
    text: 'A company based abroad that supplies UAE customers, where no one else accounts for the VAT.',
    tilt: 'rotate-1',
  },
  {
    id: 'tax-group',
    text: 'Several related companies, each registered separately, weighing a tax group with one TRN.',
    tilt: '-rotate-[0.6deg]',
  },
  {
    id: 'excise',
    text: 'A business importing, producing or holding stock of tobacco, vaping products, energy drinks or sweetened drinks.',
    tilt: 'rotate-[0.8deg]',
  },
  {
    id: 'earlier',
    text: 'A company that should have registered earlier and needs to know what it now owes.',
    tilt: '-rotate-[0.8deg]',
  },
  {
    id: 'deregister',
    text: 'Sales that have fallen below AED 187,500, or trading that has stopped, and a registration still open.',
    tilt: 'rotate-[0.6deg]',
  },
];

const LATE_COSTS = [
  {
    icon: UserCheck,
    title: 'AED 10,000',
    desc: 'The penalty for registering late, for VAT or for excise',
  },
  {
    icon: Calendar,
    title: 'Back to day one',
    desc: 'VAT on every taxable supply and import since the date it became liable, plus penalties',
  },
  {
    icon: Clock,
    title: '15 years',
    desc: 'How far back the FTA can assess a failure to register, not five',
  },
];

const TOPICS = [
  {
    no: '01',
    shortNo: '1',
    title: 'What counts toward AED 375,000',
    body: 'Taxable supplies, standard-rated and zero-rated alike, imports of goods and services the business accounts for under the reverse charge, and the supplies of any business it has taken over. Exempt supplies and sales of capital assets do not count. The FTA can also combine the supplies of businesses that were split to keep each one below the line.',
  },
  {
    no: '02',
    shortNo: '2',
    title: 'Two tests, two effective dates',
    body: 'Past the threshold over the previous 12 months: registration takes effect on the first day of the following month. Expected to pass it in the next 30 days: it takes effect on the date that became reasonably expected. In both cases the application is due within 30 days, and the FTA sets the effective date whether or not the business applies.',
  },
  {
    no: '03',
    shortNo: '3',
    title: 'Voluntary registration',
    body: 'A business can register voluntarily once its taxable supplies or its taxable expenses pass AED 187,500 in the previous 12 months, or will in the next 30 days. It must carry on business in the UAE and intend to make taxable supplies, and it cannot deregister within 12 months. The expenses test lets a company with large set-up costs recover input tax on them once registered.',
  },
  {
    no: '04',
    shortNo: '4',
    title: 'Businesses based abroad',
    body: 'A business with no place of residence in the UAE has no threshold. It must register as soon as it makes supplies in the UAE on which no one else is obliged to account for the VAT, and its registration takes effect from the date it started making them. Where the UAE business customer accounts for the VAT under the reverse charge, those supplies do not require it to register.',
  },
  {
    no: '05',
    shortNo: '5',
    title: 'Tax groups: one TRN for a group',
    body: 'Two or more legal persons, each established in the UAE, can register as one tax group where they are related parties with 50% or more common ownership or control. The group files one return, supplies between members can be disregarded, and every member is jointly and severally liable for the group’s VAT. Grouping is a choice, although the FTA can group related companies on its own initiative. It decides an application within 20 business days, and the group takes effect from the next tax period.',
  },
  {
    no: '06',
    shortNo: '6',
    title: 'Excise registration: no threshold',
    body: 'No business may import, produce, release from a designated zone or stockpile excise goods before registering for excise. The application is due within 30 days of the end of the month in which the activity started, the FTA can require a financial security, and it responds within 20 business days. A business that imports only occasionally can be excepted and pays the excise at import instead; the regulation treats more than once in six months, or four times in 24 months, as regular.',
  },
  {
    no: '07',
    shortNo: '7',
    title: 'Excise goods since 1 January 2026',
    body: 'Tobacco products, e-liquids, electronic smoking devices and energy drinks are taxed at 100% of the excise price. Sweetened drinks are now taxed by sugar content: AED 1.09 a litre at 8 g or more of sugar and sweeteners per 100 ml, AED 0.79 from 5 g to under 8 g, and nothing below 5 g. Carbonated drinks are no longer a category of their own.',
  },
  {
    no: '08',
    shortNo: '8',
    title: 'Leaving the register',
    body: 'VAT deregistration is mandatory within 20 business days once a business stops making taxable supplies, or its taxable supplies over 12 months fall below AED 187,500 and are not expected to pass it in the next 30 days. A final return is filed and VAT paid on the business assets still held, which are treated as supplied. Late deregistration costs AED 1,000 a month, up to AED 10,000. For excise, the application is due within 30 days of ceasing to be liable.',
  },
  {
    no: '09',
    shortNo: '9',
    title: 'What the application asks for',
    body: 'The application is made on EmaraTax, which opens only through UAE Pass. It sets out the business, its activities and the figures behind the threshold test, supported by sales and import records, and the FTA can ask for any further information it needs. Once issued, the TRN goes on every tax invoice, credit note and return, and a business may hold only one.',
  },
];

const RULES_LAWS = [
  {
    id: 'vat-law',
    label: 'Federal Decree-Law No. 8 of 2017 (VAT Law, Articles 13–24)',
    cardIds: ['card-1', 'card-2', 'card-3', 'card-4'],
  },
  {
    id: 'vat-exec',
    label: 'Cabinet Decision No. 52 of 2017 (VAT Executive Regulation, Articles 7–15)',
    cardIds: ['card-1', 'card-2', 'card-6'],
  },
  {
    id: 'excise-law',
    label: 'Federal Decree-Law No. 7 of 2017 (Excise Tax Law, Articles 5–11)',
    cardIds: ['card-5', 'card-6'],
  },
  {
    id: 'penalties',
    label: 'Cabinet Decision No. 40 of 2017, as amended by Cabinet Decision No. 129 of 2025, Table 1 Items 3 and 4',
    cardIds: ['card-7'],
  },
];

const RULES_CARDS = [
  {
    id: 'card-1',
    no: '#1',
    lawIds: ['vat-law', 'vat-exec'],
    headline: 'AED 375,000',
    bodyBefore: 'The mandatory VAT registration threshold over 12 months or the next 30 days, with the application due within ',
    highlight: '30 days',
    bodyAfter: '.',
    citation: 'Article 13, Federal Decree-Law No. 8 of 2017',
  },
  {
    id: 'card-2',
    no: '#2',
    lawIds: ['vat-law', 'vat-exec'],
    headline: 'AED 187,500',
    bodyBefore: 'The voluntary registration threshold on taxable supplies or taxable expenses, and the line below which ',
    highlight: 'deregistration',
    bodyAfter: ' is required.',
    citation: 'Article 17 & 21, Federal Decree-Law No. 8 of 2017',
  },
  {
    id: 'card-3',
    no: '#3',
    lawIds: ['vat-law'],
    headline: 'No threshold',
    bodyBefore: 'For a business with no place of residence in the UAE making supplies where ',
    highlight: 'no UAE customer',
    bodyAfter: ' accounts for the VAT under reverse charge.',
    citation: 'Article 13(1)(b), Federal Decree-Law No. 8 of 2017',
  },
  {
    id: 'card-4',
    no: '#4',
    lawIds: ['vat-law'],
    headline: 'Jointly and severally liable',
    bodyBefore: 'Every member of a VAT tax group is ',
    highlight: 'jointly and severally liable',
    bodyAfter: ' for the group’s VAT, though intra-group supplies can be disregarded.',
    citation: 'Article 14, Federal Decree-Law No. 8 of 2017',
  },
  {
    id: 'card-5',
    no: '#5',
    lawIds: ['excise-law'],
    headline: 'Excise pre-registration',
    bodyBefore: 'No business may import, produce, release from a designated zone or stockpile excise goods ',
    highlight: 'before registering',
    bodyAfter: ' for excise tax.',
    citation: 'Article 5, Federal Decree-Law No. 7 of 2017',
  },
  {
    id: 'card-6',
    no: '#6',
    lawIds: ['vat-exec', 'excise-law'],
    headline: '20 business days',
    bodyBefore: 'The FTA’s standard response window on registration, tax group and ',
    highlight: 'deregistration',
    bodyAfter: ' applications.',
    citation: 'Cabinet Decision No. 52 of 2017 & Decree-Law No. 7 of 2017',
  },
  {
    id: 'card-7',
    no: '#7',
    lawIds: ['penalties'],
    headline: 'AED 10,000',
    bodyBefore: 'The administrative penalty for failing to apply for VAT or excise registration within the ',
    highlight: 'statutory timeframe',
    bodyAfter: ', plus AED 1,000/month for late deregistration (up to AED 10,000).',
    citation: 'Cabinet Decision No. 40 of 2017 (amended by CD 129 of 2025)',
  },
];

function TopicVisual({ shortNo }) {
  switch (shortNo) {
    case '1':
      return (
        <div className="rounded-2xl border border-[#105991]/15 bg-[#F4F8FC] p-5">
          <div className="flex items-stretch justify-between gap-4">
            <div className="flex-1 space-y-1.5">
              <div className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#105991]">
                COUNTS
              </div>
              {[
                'Standard-rated supplies',
                'Zero-rated supplies',
                'Imports, reverse charge',
                'A business taken over',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-[#105991]/10 bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#061535]"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#18BDEB]/15 text-[#105991]">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {item}
                </div>
              ))}
              <div className="pt-1.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#061535]/45">
                DOES NOT COUNT
              </div>
              {['Exempt supplies', 'Capital assets sold'].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-[#061535]/10 bg-white/70 px-2.5 py-1.5 text-[11px] text-[#061535]/55 line-through"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#061535]/10 text-[#061535]/45">
                    <X className="h-2.5 w-2.5" />
                  </span>
                  {item}
                </div>
              ))}
            </div>

            <div className="flex w-[64px] shrink-0 flex-col items-center justify-end">
              <span className="mb-1.5 text-[9px] font-bold text-[#105991]">
                AED 375,000
              </span>
              <div className="relative h-[196px] w-7 overflow-hidden rounded-lg border border-[#105991]/15 bg-white p-1">
                <div className="h-full w-full rounded bg-gradient-to-t from-[#061535] via-[#105991] to-[#18BDEB]" />
              </div>
            </div>
          </div>
        </div>
      );

    case '2':
      return (
        <div className="rounded-2xl border border-[#105991]/15 bg-[#F4F8FC] p-5 space-y-5">
          <div>
            <div className="flex items-center justify-between text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#105991]">
              <span>THE PREVIOUS 12 MONTHS</span>
              <MapPin className="h-3.5 w-3.5 text-[#18BDEB]" />
            </div>
            <div className="relative my-2.5 flex items-center">
              <span className="h-2 w-2 rounded-full bg-[#061535]" />
              <div className="h-[2px] flex-1 bg-gradient-to-r from-[#061535] to-[#18BDEB]" />
              <span className="h-2.5 w-2.5 rounded-full border-2 border-[#18BDEB] bg-white" />
            </div>
            <div className="flex justify-between gap-2 text-[10px]">
              <span className="text-[#061535]/60">Over the line at a month’s end</span>
              <span className="font-semibold text-[#105991] text-right">
                From the 1st of the next month
              </span>
            </div>
          </div>

          <div className="border-t border-[#105991]/10 pt-4">
            <div className="flex items-center justify-between text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#105991]">
              <span>THE NEXT 30 DAYS</span>
              <MapPin className="h-3.5 w-3.5 text-[#18BDEB]" />
            </div>
            <div className="relative my-2.5 flex items-center">
              <span className="h-2 w-2 rounded-full bg-[#061535]" />
              <div className="h-[2px] flex-1 bg-gradient-to-r from-[#061535] to-[#18BDEB]" />
              <span className="h-2.5 w-2.5 rounded-full border-2 border-[#18BDEB] bg-white" />
            </div>
            <div className="flex justify-between gap-2 text-[10px]">
              <span className="text-[#061535]/60">Expected to pass it</span>
              <span className="font-semibold text-[#105991] text-right">
                From the date it was expected
              </span>
            </div>
          </div>
        </div>
      );

    case '3':
      return (
        <div className="rounded-2xl border border-[#105991]/15 bg-[#F4F8FC] p-5 flex flex-col justify-center min-h-[150px]">
          <div className="flex justify-between text-[10px] font-bold text-[#061535]">
            <span className="ml-[28%]">AED 187,500</span>
            <span>AED 375,000</span>
          </div>
          <div className="relative mt-2 h-2.5 w-full rounded-full bg-[#061535]/10">
            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#105991] to-[#18BDEB]" />
            <span className="absolute left-[42%] top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#105991] bg-white" />
            <span className="absolute left-[78%] top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#061535] bg-white" />
          </div>
          <div className="mt-2.5 flex justify-between text-[10px]">
            <span className="text-[#061535]/55">Not yet</span>
            <span className="font-semibold text-[#105991]">May register</span>
            <span className="font-bold text-[#061535]">Must register</span>
          </div>
        </div>
      );

    case '4':
      return (
        <div className="rounded-2xl border border-[#105991]/15 bg-[#F4F8FC] p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col items-center gap-1.5 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#105991]/15 bg-white text-[#105991]">
                <Globe className="h-4 w-4" />
              </span>
              <span className="text-[10.5px] font-medium text-[#061535]/75">
                Based abroad
              </span>
            </div>

            <div className="flex flex-1 items-center gap-1">
              <div className="h-[1px] flex-1 border-t border-dashed border-[#105991]/30" />
              <span className="rounded-full bg-[#061535] px-3 py-1 text-[10px] font-semibold text-white whitespace-nowrap">
                No threshold
              </span>
              <div className="h-[1px] flex-1 border-t border-dashed border-[#105991]/30" />
            </div>

            <div className="flex flex-col items-center gap-1.5 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#105991]/15 bg-white text-[#105991]">
                <Building2 className="h-4 w-4" />
              </span>
              <span className="text-[10.5px] font-medium text-[#061535]/75">
                Supplies in the UAE
              </span>
            </div>
          </div>
          <p className="mt-4 border-t border-[#105991]/10 pt-3 text-[10.5px] leading-relaxed text-[#061535]/60">
            Registered from its first supply, unless a UAE business customer accounts for the VAT.
          </p>
        </div>
      );

    case '5':
      return (
        <div className="rounded-2xl border border-[#105991]/15 bg-[#F4F8FC] p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 space-y-2">
              {['Company A', 'Company B', 'Company C'].map((co) => (
                <div
                  key={co}
                  className="flex items-center gap-2 rounded-lg border border-[#105991]/12 bg-white px-3 py-1.5 text-[11px] font-medium text-[#061535]"
                >
                  <Building2 className="h-3.5 w-3.5 text-[#105991]" />
                  {co}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="h-16 w-[2px] rounded-full bg-[#18BDEB]/50" />
              <span className="rounded-lg bg-[#061535] px-3.5 py-2 text-[11px] font-bold text-white shadow-sm whitespace-nowrap">
                One TRN
              </span>
            </div>
          </div>
          <p className="mt-3.5 text-[10.5px] leading-relaxed text-[#061535]/60">
            Related UAE companies, 50% or more common ownership or control.
          </p>
        </div>
      );

    case '6':
      return (
        <div className="rounded-2xl border border-[#105991]/15 bg-[#F4F8FC] p-5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#18BDEB]/45 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#105991]">
            <Check className="h-3 w-3 text-[#18BDEB]" />
            REGISTER FIRST
          </div>
          <div className="mt-3.5 grid grid-cols-2 gap-2">
            {['Import', 'Produce', 'Release from a zone', 'Stockpile'].map((act) => (
              <div
                key={act}
                className="flex items-center gap-2 rounded-lg border border-[#105991]/12 bg-white px-3 py-2 text-[11px] font-medium text-[#061535]"
              >
                <Check className="h-3 w-3 shrink-0 text-[#18BDEB]" />
                <span>{act}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case '7':
      return (
        <div className="rounded-2xl border border-[#105991]/15 bg-[#F4F8FC] p-5">
          <div className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#105991]">
            SWEETENED DRINKS: SUGAR PER 100 ML
          </div>
          <div className="mt-4 grid grid-cols-3 items-end gap-3 text-center">
            <div>
              <div className="text-[10.5px] font-bold text-[#061535]">AED 0</div>
              <div className="mx-auto mt-1 h-2 w-full rounded bg-[#18BDEB]/35" />
              <div className="mt-1.5 text-[9.5px] text-[#061535]/60">Under 5 g</div>
            </div>
            <div>
              <div className="text-[10.5px] font-bold text-[#061535]">AED 0.79 / L</div>
              <div className="mx-auto mt-1 h-9 w-full rounded-t bg-gradient-to-t from-[#105991] to-[#18BDEB]" />
              <div className="mt-1.5 whitespace-nowrap text-[9.5px] text-[#061535]/60">
                5 g to under 8 g
              </div>
            </div>
            <div>
              <div className="text-[10.5px] font-bold text-[#061535]">AED 1.09 / L</div>
              <div className="mx-auto mt-1 h-16 w-full rounded-t bg-gradient-to-t from-[#061535] via-[#105991] to-[#18BDEB]" />
              <div className="mt-1.5 text-[9.5px] text-[#061535]/60">8 g or more</div>
            </div>
          </div>
          <p className="mt-3.5 border-t border-[#105991]/10 pt-2.5 text-[10px] text-[#061535]/60">
            Tobacco, e-liquids, smoking devices, energy drinks: 100%.
          </p>
        </div>
      );

    case '8':
      return (
        <div className="rounded-2xl border border-[#105991]/15 bg-[#F4F8FC] p-5 flex flex-col justify-center min-h-[140px]">
          <div className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#105991]">
            LATE DEREGISTRATION
          </div>
          <div className="mt-3 grid grid-cols-10 gap-1.5">
            {Array.from({ length: 10 }, (_, idx) => (
              <div
                key={idx}
                className="h-7 rounded-[4px]"
                style={{
                  backgroundColor:
                    idx < 4
                      ? '#18BDEB'
                      : idx < 7
                        ? '#105991'
                        : '#061535',
                  opacity: 0.65 + idx * 0.035,
                }}
              />
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[10.5px]">
            <span className="text-[#061535]/60">AED 1,000 a month</span>
            <span className="font-bold text-[#105991]">Up to AED 10,000</span>
          </div>
        </div>
      );

    case '9':
      return (
        <div className="rounded-2xl border border-[#105991]/15 bg-[#F4F8FC] p-4">
          <div className="overflow-hidden rounded-xl border border-[#061535]/15 bg-white shadow-sm">
            <div className="flex items-center gap-2 bg-[#061535] px-3 py-2 text-[10.5px] font-semibold text-white">
              <span className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-white/30" />
                <span className="h-2 w-2 rounded-full bg-white/30" />
                <span className="h-2 w-2 rounded-full bg-white/30" />
              </span>
              <span>EmaraTax</span>
            </div>
            <div className="space-y-1.5 p-3">
              {[
                'Signed in with UAE Pass',
                'The business and its activities',
                'The figures behind the threshold',
                'Sales and import records',
              ].map((row) => (
                <div key={row} className="flex items-center gap-2 text-[10.5px] text-[#061535]/80">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[#18BDEB]/15 text-[#105991]">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {row}
                </div>
              ))}
              <div className="flex justify-end pt-1">
                <span className="rounded-full border border-[#18BDEB]/40 bg-[#F4F8FC] px-3 py-1 font-mono text-[10px] font-bold text-[#105991]">
                  TRN 100 ··· 003
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}

export default function VatExciseRegistration() {
  const [checkedIds, setCheckedIds] = useState([]);
  const [activeTopic, setActiveTopic] = useState('01');

  const toggleItem = (id) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const no = entry.target.getAttribute('data-topic-no');
            if (no) setActiveTopic(no);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 },
    );

    TOPICS.forEach((t) => {
      const el = document.getElementById(`topic-${t.no}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToTopic = (no) => {
    setActiveTopic(no);
    const el = document.getElementById(`topic-${no}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#061535] selection:bg-[#18BDEB]/25 selection:text-[#061535]">
      <Helmet>
        <title>VAT &amp; Excise Registration in Dubai, UAE | CKBS — Chapa Kazi Business Services</title>
        <meta
          name="description"
          content="Get your UAE VAT and Excise Tax registration handled with ease. CKBS assesses your registration eligibility, reviews your business activities, prepares the required documentation and manages your application through EmaraTax."
        />
      </Helmet>

      <Header />

      {/* ── SECTION 1: HERO + ANIMATED THRESHOLD GAUGE ── */}
      <section className="relative overflow-hidden bg-[#061535] pt-28 pb-16 lg:pt-32 lg:pb-20 text-white">
        <DotMatrixCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(24,189,235,0.14),transparent_55%)]"
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <nav
                aria-label="Breadcrumb"
                className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-white/60"
              >
                <Link to="/" className="transition-colors hover:text-[#18BDEB]">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-white/35" />
                <Link
                  to="/services/statutory"
                  className="transition-colors hover:text-[#18BDEB]"
                >
                  Statutory
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-white/35" />
                <span className="text-white/90">VAT and excise registration</span>
              </nav>

              <TextReveal triggerOnScroll={false}>
                <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                  Expert registration support at every step.
                </h1>
              </TextReveal>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                Get your UAE VAT and Excise Tax registration handled with ease. CKBS assesses
                your registration eligibility, reviews your business activities, prepares the
                required documentation and manages your application through EmaraTax.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#105991] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(16,89,145,0.4)] transition-all duration-300 hover:bg-[#18BDEB] hover:text-[#061535]"
                >
                  <span>Book a free consultation</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>

                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#18BDEB] hover:bg-[#18BDEB]/10"
                >
                  <MessageCircle className="h-4 w-4 text-[#18BDEB]" />
                  <span>WhatsApp an accountant</span>
                </a>
              </div>
            </div>

            {/* Right Gauge Widget */}
            <div className="lg:col-span-6">
              <VatRegistrationHeroWidget />
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 2: FOR BUSINESSES AT OR NEAR THE THRESHOLD ── */}
      <section className="bg-white py-20 lg:py-24">
        <Container>
          <ScrollReveal>
            <h2 className="max-w-lg text-3xl font-bold leading-[1.12] tracking-tight text-[#061535] sm:text-4xl lg:text-[42px]">
              For businesses at or near the threshold.
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left: Sound familiar? Sticky Notes */}
            <ScrollReveal className="lg:col-span-7" delay={0.05}>
              <div className="relative overflow-hidden rounded-3xl border border-[#105991]/12 bg-[#F4F8FC] p-6 sm:p-8">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-[#061535]">Sound familiar?</h3>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#105991]">
                    TICK WHAT IS TRUE OF YOUR COMPANY
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {FAMILIAR_ITEMS.map((item) => {
                    const isChecked = checkedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        className={cn(
                          'group relative flex min-h-[155px] cursor-pointer flex-col justify-between rounded-xl border bg-white p-4 pt-6 text-left shadow-[0_8px_22px_rgba(6,21,53,0.06)] transition-all duration-300 hover:-translate-y-1 hover:rotate-0 hover:shadow-[0_14px_28px_rgba(16,89,145,0.14)]',
                          item.tilt,
                          isChecked
                            ? 'border-[#18BDEB] ring-2 ring-[#18BDEB]/25'
                            : 'border-[#105991]/10',
                        )}
                      >
                        {/* Top tape when unticked, 3D pushpin when ticked */}
                        <span
                          className={cn(
                            'absolute -top-2 left-1/2 -translate-x-1/2 transition-all duration-300',
                            isChecked
                              ? 'h-4 w-4 rounded-full bg-gradient-to-br from-[#38BDF8] via-[#105991] to-[#061535] shadow-[0_3px_6px_rgba(6,21,53,0.45)] ring-2 ring-white scale-110'
                              : 'h-4 w-12 rounded-sm bg-[#18BDEB]/45 group-hover:bg-[#18BDEB]/70',
                          )}
                        />

                        <p className="text-[12px] leading-relaxed text-[#061535]/80">
                          {item.text}
                        </p>

                        <div className="mt-3 flex justify-end">
                          <span
                            className={cn(
                              'flex h-5 w-5 items-center justify-center transition-all duration-200',
                              isChecked
                                ? 'scale-100 text-[#105991] opacity-100'
                                : 'scale-75 text-transparent opacity-0',
                            )}
                          >
                            <Check className="h-4 w-4 stroke-[2.5]" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex items-center gap-3 text-sm">
                  <span className="font-bold text-[#061535] tabular-nums">
                    <span className="text-lg">{checkedIds.length}</span>/6
                  </span>
                  <span className="text-[#061535]/70">
                    {checkedIds.length === 0
                      ? 'Nothing ticked yet'
                      : `${checkedIds.length} of 6 true of your company`}
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: What registering late costs Receipt Card */}
            <ScrollReveal className="lg:col-span-5" delay={0.12}>
              <div className="relative rounded-3xl border border-[#105991]/15 bg-white p-7 shadow-[0_18px_45px_rgba(6,21,53,0.08)] sm:p-8">
                <h3 className="text-xl font-bold text-[#061535]">
                  What registering late costs
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#061535]/70">
                  The FTA sets the date a business became liable, whether or not it
                  applies, and the VAT from then on is owed, often never charged to
                  customers. Charging VAT without being registered is worse still: the
                  law treats it as tax evasion.
                </p>

                <div className="mt-6 divide-y divide-dashed divide-[#105991]/20 border-t border-dashed border-[#105991]/20">
                  {LATE_COSTS.map((row) => {
                    const Icon = row.icon;
                    return (
                      <div key={row.title} className="flex items-start gap-3.5 py-4">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#18BDEB]/12 text-[#105991]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="text-[15px] font-bold text-[#061535]">
                            {row.title}
                          </div>
                          <div className="mt-0.5 text-[12.5px] leading-snug text-[#061535]/65">
                            {row.desc}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6">
                  <Link
                    to="/#contact"
                    className={cn(
                      'group inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300',
                      checkedIds.length > 0
                        ? 'border-[#105991] bg-[#105991] text-white shadow-[0_10px_25px_rgba(16,89,145,0.3)] hover:bg-[#18BDEB] hover:border-[#18BDEB] hover:text-[#061535]'
                        : 'border-[#061535]/15 bg-white text-[#061535] hover:border-[#105991] hover:bg-[#F4F8FC]',
                    )}
                  >
                    <span>
                      {checkedIds.length > 0
                        ? 'Then talk to an accountant'
                        : 'Ask an accountant'}
                    </span>
                    <span
                      className={cn(
                        'flex h-6 w-6 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-0.5',
                        checkedIds.length > 0
                          ? 'bg-white text-[#105991]'
                          : 'bg-[#061535] text-white',
                      )}
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </div>

                {/* Subtle serrated receipt edge at bottom */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 -bottom-1.5 h-3 bg-[radial-gradient(circle_at_6px_6px,transparent_4px,#ffffff_4.5px)] bg-[length:12px_12px]"
                />
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* ── SECTION 3: WHO MUST REGISTER, AND FROM WHEN (01–09) ── */}
      <section className="border-t border-[#105991]/10 bg-white py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Sticky Left Index */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 className="text-3xl font-bold leading-[1.12] tracking-tight text-[#061535] sm:text-4xl">
                  Who must register, and from when
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#061535]/65">
                  The registration rules for VAT and excise as they stand in October
                  2026, including the points most often misread.
                </p>

                <div className="mt-8">
                  <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#061535]/45">
                    ON THIS TOPIC
                  </div>
                  <nav aria-label="On this topic" className="space-y-1 border-l border-[#105991]/15">
                    {TOPICS.map((t) => {
                      const isActive = activeTopic === t.no;
                      return (
                        <button
                          key={t.no}
                          type="button"
                          onClick={() => scrollToTopic(t.no)}
                          className={cn(
                            'flex w-full items-center gap-3 rounded-r-lg border-l-2 px-3.5 py-2 text-left text-[12.5px] transition-all',
                            isActive
                              ? 'border-[#18BDEB] bg-[#F4F8FC] font-semibold text-[#061535]'
                              : 'border-transparent text-[#061535]/55 hover:text-[#105991]',
                          )}
                        >
                          <span className="font-mono text-[11px] text-[#105991]">
                            {t.no}
                          </span>
                          <span className="truncate">{t.title}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </div>
            </div>

            {/* Right 01–09 Detailed List + Mini Diagrams */}
            <div className="divide-y divide-[#105991]/12 lg:col-span-8">
              {TOPICS.map((t) => (
                <div
                  key={t.no}
                  id={`topic-${t.no}`}
                  data-topic-no={t.no}
                  className="grid grid-cols-1 items-start gap-6 py-8 first:pt-0 md:grid-cols-12"
                >
                  <div className="flex gap-4 md:col-span-7">
                    <span className="mt-0.5 text-xl font-bold text-[#105991] tabular-nums">
                      {t.shortNo}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#061535]">{t.title}</h3>
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#061535]/70">
                        {t.body}
                      </p>
                    </div>
                  </div>
                  <div className="md:col-span-5">
                    <TopicVisual shortNo={t.shortNo} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 4: THE RULES IN BRIEF ── */}
      <ServiceRulesSection
        laws={RULES_LAWS}
        cards={RULES_CARDS}
        defaultLawId="vat-law"
      />

      {/* ── SECTION 5: PRE-FOOTER CONSULTATION BAND & FOOTER ── */}
      <ServiceConsultationBand />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
