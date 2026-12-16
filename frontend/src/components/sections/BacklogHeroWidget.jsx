import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const MONTH_LETTERS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

// Exact 43-month ledger backlog map matching reference: 2023 (10), 2024 (12), 2025 (12), 2026 (9)
const YEARS = [
  { year: '2023', startCol: 2, activeCount: 10, rebuiltCount: 10, rebuiltOffset: 0, closed: true },
  { year: '2024', startCol: 0, activeCount: 12, rebuiltCount: 12, rebuiltOffset: 10, closed: true },
  { year: '2025', startCol: 0, activeCount: 12, rebuiltCount: 4, rebuiltOffset: 22, closed: false },
  { year: '2026', startCol: 0, activeCount: 9, rebuiltCount: 0, rebuiltOffset: 26, closed: false },
];

const TARGET_REBUILT = 26;
const TOTAL_MONTHS = 43;

/**
 * Right-column animated 43-month backlog reconstruction grid & penalty stats
 * in the Hero of /services/backlog-accounting.
 */
export default function BacklogHeroWidget() {
  const reducedMotion = useReducedMotion();
  const [filledCount, setFilledCount] = useState(reducedMotion ? TARGET_REBUILT : 0);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const startTime = performance.now();
    const duration = 1650;
    let rafId = 0;

    const step = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setFilledCount(Math.round(TARGET_REBUILT * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    const delayTimer = setTimeout(() => {
      rafId = requestAnimationFrame(step);
    }, 350);

    return () => {
      clearTimeout(delayTimer);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <div className="relative z-10 grid grid-cols-1 items-center gap-5 sm:grid-cols-[minmax(0,1.28fr)_minmax(0,0.78fr)]">
      {/* Left: 4-Year Month Grid Card */}
      <div className="rounded-2xl border border-white/15 bg-[#061838]/90 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-6">
        <div className="mb-3 grid grid-cols-[38px_repeat(12,minmax(0,1fr))_22px] items-center gap-1.5 text-center text-[10px] font-bold text-white/55">
          <span />
          {MONTH_LETTERS.map((letter, idx) => (
            <span key={`${letter}-${idx}`}>{letter}</span>
          ))}
          <span />
        </div>

        <div className="space-y-2">
          {YEARS.map((row) => {
            const yearComplete =
              row.closed && row.rebuiltOffset + row.rebuiltCount <= filledCount;

            return (
              <div
                key={row.year}
                className="grid grid-cols-[38px_repeat(12,minmax(0,1fr))_22px] items-center gap-1.5"
              >
                <span className="text-[11px] font-bold text-white/80 tabular-nums">
                  {row.year}
                </span>

                {MONTH_LETTERS.map((_, colIdx) => {
                  const inScope =
                    colIdx >= row.startCol && colIdx < row.startCol + row.activeCount;
                  if (!inScope) {
                    return <span key={colIdx} className="aspect-square rounded-[3px] bg-white/[0.03]" />;
                  }

                  const localIdx = colIdx - row.startCol;
                  const isTargetRebuilt = localIdx < row.rebuiltCount;

                  if (isTargetRebuilt) {
                    const orderIdx = row.rebuiltOffset + localIdx;
                    const isNowFilled = orderIdx < filledCount;

                    return (
                      <span
                        key={colIdx}
                        className={
                          isNowFilled
                            ? 'aspect-square rounded-[3px] bg-gradient-to-br from-[#6be2ff] to-[#18bdeb] shadow-[0_0_8px_rgba(24,189,235,0.45)] transition-all duration-300'
                            : 'aspect-square rounded-[3px] border border-white/15 bg-white/5 transition-all duration-300'
                        }
                      />
                    );
                  }

                  return (
                    <span
                      key={colIdx}
                      className="aspect-square rounded-[3px] border border-[#ff7b7b]/35"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(135deg, rgba(255,123,123,0.22) 0 2px, transparent 2px 5px)',
                      }}
                    />
                  );
                })}

                <span className="flex justify-end">
                  {row.closed && (
                    <span
                      className={
                        yearComplete
                          ? 'flex h-4 w-4 items-center justify-center rounded-full bg-[#18bdeb] text-[#061535] transition-all duration-300'
                          : 'flex h-4 w-4 items-center justify-center rounded-full border border-white/20 text-transparent transition-all duration-300'
                      }
                    >
                      <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/10 pt-3 text-[10px] font-medium text-white/65">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-[2px] border border-[#ff7b7b]/45"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(135deg, rgba(255,123,123,0.28) 0 2px, transparent 2px 4px)',
              }}
            />
            <span>Missing</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#18bdeb]" />
            <span>Rebuilt</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="flex h-3 w-3 items-center justify-center rounded-full bg-[#18bdeb] text-[#061535]">
              <Check className="h-2 w-2" strokeWidth={3} />
            </span>
            <span>Year closed</span>
          </span>
        </div>
      </div>

      {/* Right: Months Rebuilt Counter & Penalty Exposure Cards */}
      <div className="space-y-2.5">
        <div className="pb-1">
          <div className="text-[11.5px] font-medium text-white/75">Months rebuilt</div>
          <div className="mt-0.5 flex items-baseline gap-0.5 tabular-nums">
            <span className="text-[2.75rem] font-extrabold leading-none tracking-tight text-white drop-shadow-[0_2px_12px_rgba(6,21,53,0.9)]">
              {filledCount}
            </span>
            <span className="text-lg font-bold text-white/55">/{TOTAL_MONTHS}</span>
          </div>
        </div>

        <div className="rounded-xl border border-white/15 bg-[#061838]/90 px-4 py-3 shadow-[0_10px_28px_rgba(0,0,0,0.32)] backdrop-blur-md">
          <div className="text-[11px] font-medium text-white/65">Late VAT return</div>
          <div className="mt-0.5 text-[12.5px] font-bold text-white">
            AED 1,000 · AED 2,000 repeated
          </div>
        </div>

        <div className="rounded-xl border border-white/15 bg-[#061838]/90 px-4 py-3 shadow-[0_10px_28px_rgba(0,0,0,0.32)] backdrop-blur-md">
          <div className="text-[11px] font-medium text-white/65">Late corporate tax return</div>
          <div className="mt-0.5 text-[12.5px] font-bold text-white">
            AED 500 a month, first 12 months
          </div>
        </div>

        <div className="rounded-xl border border-white/15 bg-[#061838]/90 px-4 py-3 shadow-[0_10px_28px_rgba(0,0,0,0.32)] backdrop-blur-md">
          <div className="text-[11px] font-medium text-white/65">Corrected before an audit</div>
          <div className="mt-0.5 text-[12.5px] font-bold text-white">1% a month</div>
        </div>
      </div>
    </div>
  );
}
