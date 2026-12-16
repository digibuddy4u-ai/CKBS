import { useMemo, useState } from 'react';
import { BookOpen, FileText, MessageCircle } from 'lucide-react';
import Container from '../ui/Container';
import ScrollReveal from '../animations/ScrollReveal';
import { siteConfig } from '../../config/siteConfig';
import { cn } from '../../utils/helpers';

const LAW_LIST = [
  { id: 'law-28-2022', label: 'Federal Decree-Law No. 28 of 2022', cardIds: ['rule-1'] },
  { id: 'law-47-2022', label: 'Federal Decree-Law No. 47 of 2022', cardIds: ['rule-2'] },
  { id: 'cab-74-2023', label: 'Cabinet Decision No. 74 of 2023', cardIds: ['rule-3'] },
  { id: 'cab-52-2017', label: 'Cabinet Decision No. 52 of 2017', cardIds: ['rule-3'] },
  { id: 'fta-4-2026', label: 'FTA Decision No. 4 of 2026', cardIds: ['rule-4', 'rule-5'] },
  {
    id: 'cab-40-2017',
    label: 'Cabinet Decision No. 40 of 2017, as amended by Cabinet Decision No. 129 of 2025',
    cardIds: ['rule-6'],
  },
  { id: 'cab-75-2023', label: 'Cabinet Decision No. 75 of 2023', cardIds: ['rule-6'] },
];

const RULE_CARDS = [
  {
    id: 'rule-1',
    no: '#1',
    headline: null,
    bodyBefore: 'Every person conducting business in the UAE must keep accounting records and commercial books.',
    highlight: null,
    bodyAfter: '',
    citation: 'Federal Decree-Law No. 28 of 2022, Art. 4',
    lawIds: ['law-28-2022'],
  },
  {
    id: 'rule-2',
    no: '#2',
    headline: '7 years',
    bodyBefore: 'Corporate tax records must be kept for ',
    highlight: '7 years',
    bodyAfter: ' after the end of the tax period.',
    citation: 'Federal Decree-Law No. 47 of 2022, Art. 56(1)',
    lawIds: ['law-47-2022'],
  },
  {
    id: 'rule-3',
    no: '#3',
    headline: '5 years',
    bodyBefore: 'Other tax records: at least ',
    highlight: '5 years',
    bodyAfter: ' after the tax period, and 15 years for VAT records on real estate.',
    citation: 'Cabinet Decision No. 74 of 2023, Art. 3; Cabinet Decision No. 52 of 2017, Art. 71(2)',
    lawIds: ['cab-74-2023', 'cab-52-2017'],
  },
  {
    id: 'rule-4',
    no: '#4',
    headline: null,
    bodyBefore:
      'Copies must be complete, every page in its original order, and legible; the FTA may ask for access to the system that holds them.',
    highlight: null,
    bodyAfter: '',
    citation: 'FTA Decision No. 4 of 2026, Arts. 2 and 3',
    lawIds: ['fta-4-2026'],
  },
  {
    id: 'rule-5',
    no: '#5',
    headline: null,
    bodyBefore:
      'A business may engage a third party to keep its records, but remains legally responsible for them.',
    highlight: null,
    bodyAfter: '',
    citation: 'FTA Decision No. 4 of 2026, Art. 4',
    lawIds: ['fta-4-2026'],
  },
  {
    id: 'rule-6',
    no: '#6',
    headline: 'AED 10,000',
    bodyBefore: 'Not keeping the required records: ',
    highlight: 'AED 10,000',
    bodyAfter: ' per violation, and AED 20,000 for a repeat within 24 months.',
    citation: 'Cabinet Decision No. 40 of 2017, as amended by Cabinet Decision No. 129 of 2025; Cabinet Decision No. 75 of 2023',
    lawIds: ['cab-40-2017', 'cab-75-2023'],
  },
];

/**
 * Interactive "The rules in brief" section with bidirectional law-to-card hover/click
 * highlighting and live Dubai "Ask an accountant" chat widget.
 */
export default function ServiceRulesSection({
  laws = LAW_LIST,
  cards = RULE_CARDS,
  defaultLawId = 'fta-4-2026',
}) {
  const [activeLawId, setActiveLawId] = useState(defaultLawId);
  const [hoveredCardId, setHoveredCardId] = useState(null);

  const dubaiTime = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Dubai',
      }).format(new Date());
    } catch {
      return 'GST';
    }
  }, []);

  const activeLaw = laws.find((l) => l.id === activeLawId) || laws[0];

  return (
    <section
      id="detail-cta"
      aria-labelledby="rules-brief-heading"
      className="bg-[#F4F8FC] py-16 sm:py-22 lg:py-28 text-[#061535]"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-14">
          {/* Left Sticky Column: Heading, Laws List & Ask an Accountant Card */}
          <div className="lg:sticky lg:top-[114px]">
            <h2
              id="rules-brief-heading"
              className="text-[2rem] sm:text-[2.65rem] lg:text-[3rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]"
            >
              The rules in brief
            </h2>

            <p className="mt-7 mb-3 text-[11px] font-bold tracking-[0.16em] text-[#061535]/48 uppercase">
              The law behind these rules
            </p>

            <div className="border-l border-[#061535]/12">
              {laws.map((law) => {
                const isSelected =
                  hoveredCardId
                    ? cards.find((c) => c.id === hoveredCardId)?.lawIds.includes(law.id)
                    : activeLawId === law.id;

                return (
                  <button
                    key={law.id}
                    type="button"
                    onMouseEnter={() => {
                      setHoveredCardId(null);
                      setActiveLawId(law.id);
                    }}
                    onClick={() => {
                      setHoveredCardId(null);
                      setActiveLawId(law.id);
                    }}
                    className={cn(
                      'relative flex w-full items-start gap-2.5 py-2.5 pr-4 pl-4 text-left text-[13px] leading-snug transition-all duration-300 cursor-pointer rounded-r-xl',
                      isSelected
                        ? 'bg-[#18bdeb]/14 font-bold text-[#061535]'
                        : 'font-medium text-[#061535]/60 hover:bg-white/70 hover:text-[#061535]'
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute left-[-1px] top-0 bottom-0 w-[2.5px] bg-[#105991] transition-transform duration-300 origin-top',
                        isSelected ? 'scale-y-100' : 'scale-y-0'
                      )}
                    />
                    <FileText
                      className={cn(
                        'mt-0.5 h-3.5 w-3.5 shrink-0',
                        isSelected ? 'text-[#105991]' : 'text-[#061535]/35'
                      )}
                      aria-hidden="true"
                    />
                    <span>{law.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Ask an Accountant Chat Widget */}
            <div className="mt-8 rounded-2xl border border-[#061535]/10 bg-white p-5 shadow-[0_24px_48px_-32px_rgba(16,89,145,0.35)]">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#061535] text-[10.5px] font-black tracking-wider text-white">
                  CKBS
                </span>
                <div>
                  <div className="text-sm font-bold text-[#061535]">Ask an accountant</div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#061535]/60">
                    <span className="h-2 w-2 rounded-full bg-[#18bdeb] animate-pulse" />
                    <span>Office open now · {dubaiTime} in Dubai</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-sm border border-[#18bdeb]/25 bg-[#18bdeb]/12 px-3.5 py-2 text-[12px] font-medium text-[#061535]">
                  Which of these rules apply to my company?
                </div>
                <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-[#F4F8FC] px-3.5 py-2.5 text-[12px] leading-relaxed text-[#061535]/80">
                  That depends on what your company does. Tell us, and we will go through them with you.
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#105991] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#18bdeb] hover:text-[#061535]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp · {siteConfig.contact.whatsappDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right 2-Column Grid of Interactive Rule Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {cards.map((card, idx) => {
              const isHighlighted = hoveredCardId
                ? hoveredCardId === card.id
                : activeLaw?.cardIds.includes(card.id);

              return (
                <ScrollReveal
                  key={card.id}
                  delay={idx * 0.05}
                  y={16}
                  className="h-full"
                >
                  <article
                    onMouseEnter={() => setHoveredCardId(card.id)}
                    onMouseLeave={() => setHoveredCardId(null)}
                    data-highlighted={isHighlighted}
                    className={cn(
                      'group relative flex h-full flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-350',
                      isHighlighted
                        ? 'border-[#18bdeb] ring-2 ring-[#18bdeb]/20 shadow-[0_24px_48px_-28px_rgba(16,89,145,0.4)] -translate-y-1'
                        : 'border-[#061535]/10 shadow-2xs hover:border-[#18bdeb]/60 hover:-translate-y-0.5 hover:shadow-md'
                    )}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        {card.headline ? (
                          <div className="text-[1.45rem] font-extrabold tracking-tight text-[#105991]">
                            {card.headline}
                          </div>
                        ) : (
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#18bdeb]/15 text-[#105991] transition-transform duration-300 group-hover:scale-110">
                            <BookOpen className="h-4 w-4" aria-hidden="true" />
                          </span>
                        )}

                        <span
                          className={cn(
                            'text-[11px] font-bold tracking-wider transition-colors',
                            isHighlighted ? 'text-[#105991]' : 'text-[#061535]/35'
                          )}
                        >
                          {card.no}
                        </span>
                      </div>

                      <p className="mt-4 text-[13.5px] leading-[1.68] text-[#061535]/80">
                        {card.bodyBefore}
                        {card.highlight && (
                          <span className="rounded bg-[#18bdeb]/18 px-1.5 py-0.5 font-bold text-[#061535]">
                            {card.highlight}
                          </span>
                        )}
                        {card.bodyAfter}
                      </p>
                    </div>

                    <div className="mt-5 flex items-start gap-2 border-t border-[#061535]/8 pt-3.5 text-[11px] leading-snug text-[#061535]/52">
                      <FileText className="mt-0.5 h-3 w-3 shrink-0 text-[#105991]/70" aria-hidden="true" />
                      <span>{card.citation}</span>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
