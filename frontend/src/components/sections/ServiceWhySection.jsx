import { useEffect, useRef, useState } from 'react';
import { Building2, Check, Globe, MapPin, ShieldCheck } from 'lucide-react';
import Container from '../ui/Container';
import { cn } from '../../utils/helpers';

function WhyDiagramCard({ index }) {
  if (index === 0) {
    return (
      <div className="rounded-2xl border border-[#18bdeb]/20 bg-gradient-to-br from-[#F4F8FC] to-[#E6F4FC] p-4 sm:p-5 transition-all duration-300 group-hover:border-[#18bdeb]/45 group-hover:shadow-md">
        <div className="space-y-4">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold tracking-[0.12em] text-[#061535]/60 uppercase">
              <span>Record copies</span>
              <MapPin className="h-3.5 w-3.5 text-[#105991]" aria-hidden="true" />
            </div>
            <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#061535]/10">
              <div className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#061535] via-[#105991] to-[#18bdeb] transition-transform duration-700 group-hover:scale-x-105" />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[10.5px]">
              <span className="text-[#061535]/65">New standards</span>
              <span className="font-semibold text-[#105991]">From 30 July 2026</span>
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold tracking-[0.12em] text-[#061535]/60 uppercase">
              <span>Input VAT</span>
              <MapPin className="h-3.5 w-3.5 text-[#105991]" aria-hidden="true" />
            </div>
            <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#061535]/10">
              <div className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#061535] via-[#105991] to-[#18bdeb] transition-transform duration-700 group-hover:scale-x-105" />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[10.5px]">
              <span className="text-[#061535]/65">Supplier checks before claiming</span>
              <span className="font-semibold text-[#105991]">From 1 October 2026</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="rounded-2xl border border-[#18bdeb]/20 bg-gradient-to-br from-[#F4F8FC] to-[#E6F4FC] p-4 sm:p-5 transition-all duration-300 group-hover:border-[#18bdeb]/45 group-hover:shadow-md">
        <div className="grid grid-cols-[1fr_36px_auto] items-center gap-1">
          <div className="space-y-1.5">
            {['Salaries', 'Leave cover', 'Training', 'Turnover'].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-lg border border-[#061535]/8 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#061535] shadow-2xs transition-transform duration-300 group-hover:translate-x-0.5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#18bdeb]" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Converging SVG paths */}
          <svg viewBox="0 0 36 120" className="h-24 w-9 text-[#105991]" fill="none" aria-hidden="true">
            <path d="M0 16 C18 16, 18 60, 36 60" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.55" />
            <path d="M0 45 C18 45, 18 60, 36 60" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.55" />
            <path d="M0 75 C18 75, 18 60, 36 60" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.55" />
            <path d="M0 104 C18 104, 18 60, 36 60" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.55" />
          </svg>

          <div className="rounded-xl bg-[#061535] px-3 py-2 text-[11px] font-bold text-white shadow-md whitespace-nowrap transition-transform duration-300 group-hover:scale-105">
            One package
          </div>
        </div>
        <p className="mt-3 text-[10.5px] leading-snug text-[#061535]/60">
          Fixed and monthly; move up a package as the company grows.
        </p>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="rounded-2xl border border-[#18bdeb]/20 bg-gradient-to-br from-[#F4F8FC] to-[#E6F4FC] p-4 sm:p-5 transition-all duration-300 group-hover:border-[#18bdeb]/45 group-hover:shadow-md">
        <div className="flex items-center justify-between gap-2 py-2">
          <div className="flex flex-col items-center gap-1.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#18bdeb]/35 bg-white text-[#105991] shadow-xs transition-transform duration-300 group-hover:scale-105">
              <Globe className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-[10.5px] font-semibold text-[#061535]/75">Your team</span>
          </div>

          <div className="relative flex-1 flex items-center justify-center">
            <div className="absolute inset-x-0 border-t border-dashed border-[#105991]/40" />
            <span className="relative z-10 rounded-full bg-[#061535] px-3 py-1 text-[10.5px] font-bold text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              Hours each week
            </span>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#18bdeb]/35 bg-white text-[#105991] shadow-xs transition-transform duration-300 group-hover:scale-105">
              <Building2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-[10.5px] font-semibold text-[#061535]/75">CKBS</span>
          </div>
        </div>
        <p className="mt-2.5 text-[10.5px] leading-snug text-[#061535]/60">
          Posting and reconciling handed over, and that time back for decisions.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#18bdeb]/20 bg-gradient-to-br from-[#F4F8FC] to-[#E6F4FC] p-4 sm:p-5 transition-all duration-300 group-hover:border-[#18bdeb]/45 group-hover:shadow-md">
      <div className="overflow-hidden rounded-xl border border-[#061535]/10 bg-white shadow-xs">
        <div className="flex items-center gap-2 bg-[#061535] px-3 py-2 text-white">
          <span className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#18bdeb]" />
          </span>
          <span className="text-[10.5px] font-bold">Cloud accounting</span>
        </div>

        <div className="space-y-2 p-3">
          {[
            'Set up properly',
            'A chart of accounts that fits',
            'Your team trained',
          ].map((line) => (
            <div key={line} className="flex items-center gap-2 text-[11px] font-medium text-[#061535]">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[#105991] text-white">
                <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
              </span>
              <span>{line}</span>
            </div>
          ))}

          <div className="flex justify-end pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#18bdeb]/45 bg-[#F4F8FC] px-2.5 py-1 text-[10px] font-bold text-[#105991] transition-colors group-hover:bg-[#18bdeb]/15">
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              <span>Reports on closing day</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Sticky left topic index + right animated diagram cards section
 * inspired by ebs.ae ("Why companies outsource bookkeeping").
 */
export default function ServiceWhySection({ detail }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef([]);

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);
    if (!cards.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-why-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.1 }
    );

    cards.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [detail.slug]);

  const scrollToCard = (idx) => {
    setActiveIndex(idx);
    const target = cardRefs.current[idx];
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-white py-16 sm:py-22 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
          {/* Left Sticky Header & Topic Index */}
          <div className="lg:sticky lg:top-[116px]">
            <h2 className="max-w-[15ch] text-[2rem] sm:text-[2.65rem] lg:text-[3rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061535]">
              {detail.whyHeading}
            </h2>

            {detail.whyIntro && (
              <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.68] text-[#061535]/72">
                {detail.whyIntro}
              </p>
            )}

            <div className="mt-8">
              <p className="mb-3 text-[11px] font-bold tracking-[0.16em] text-[#061535]/48 uppercase">
                On this topic
              </p>

              <nav aria-label="On this topic" className="border-l border-[#061535]/12">
                {detail.whyPillars.map((pillar, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={pillar.no}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => scrollToCard(idx)}
                      className={cn(
                        'relative flex w-full items-center gap-3 py-2.5 pr-4 pl-4 text-left text-[13.5px] transition-all duration-300 cursor-pointer rounded-r-xl',
                        isActive
                          ? 'bg-[#18bdeb]/12 font-bold text-[#061535]'
                          : 'font-medium text-[#061535]/55 hover:bg-[#F4F8FC] hover:text-[#061535]'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute left-[-1px] top-0 bottom-0 w-[2.5px] bg-[#105991] transition-transform duration-300 origin-top',
                          isActive ? 'scale-y-100' : 'scale-y-0'
                        )}
                      />
                      <span
                        className={cn(
                          'text-[11px] font-bold tabular-nums',
                          isActive ? 'text-[#105991]' : 'text-[#061535]/40'
                        )}
                      >
                        {pillar.no}
                      </span>
                      <span>{pillar.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Right Scrolling Numbered Cards with Diagrams */}
          <div className="divide-y divide-[#061535]/10 border-t border-b border-[#061535]/10">
            {detail.whyPillars.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={pillar.no}
                  data-why-index={idx}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={cn(
                    'group grid grid-cols-1 items-start gap-6 py-9 sm:py-11 sm:grid-cols-[42px_minmax(0,1fr)_minmax(0,0.92fr)] sm:gap-6 px-3 -mx-3 rounded-2xl transition-colors duration-300',
                    isActive ? 'bg-[#F4F8FC]/55' : 'hover:bg-[#F4F8FC]/40'
                  )}
                >
                  <span className="text-[28px] font-bold leading-none text-[#105991] tabular-nums">
                    {pillar.num || idx + 1}
                  </span>

                  <div>
                    <h3 className="text-[19px] font-bold tracking-tight text-[#061535]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#061535]/72">
                      {pillar.text}
                    </p>
                  </div>

                  <div>
                    <WhyDiagramCard index={idx} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
