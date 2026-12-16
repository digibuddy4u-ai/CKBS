import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/helpers';

const ENTITIES = [
  {
    name: 'Your Holding LLC',
    incorporated: '12 Jan',
    targetPct: 100,
    badge: 'Registered',
    tone: 'cyan',
  },
  {
    name: 'Your Trading LLC',
    incorporated: '3 Mar',
    targetPct: 100,
    badge: 'Registered',
    tone: 'cyan',
  },
  {
    name: 'Your Company FZ-LLC',
    incorporated: '14 Sep',
    targetPct: 68,
    badge: 'Due',
    tone: 'amber',
  },
  {
    name: 'Branch, Abu Dhabi',
    incorporated: '2 Feb',
    targetPct: 100,
    badge: 'AED 10,000',
    tone: 'coral',
  },
];

/**
 * Animated EmaraTax Entity Registration Tracker for /services/corporate-tax-registration hero.
 */
export default function TaxRegistrationHeroWidget() {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const CYCLE_MS = 3200;
    const HOLD_MS = 3400;
    const TOTAL_MS = CYCLE_MS + HOLD_MS;
    let startTime = 0;
    let rafId = 0;

    const step = (now) => {
      if (!startTime) startTime = now;
      const elapsed = (now - startTime) % TOTAL_MS;
      if (elapsed >= CYCLE_MS) {
        setProgress(1);
      } else {
        const t = elapsed / CYCLE_MS;
        setProgress(1 - Math.pow(1 - t, 2.5));
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const filledMonths = Math.min(7, Math.round(progress * 7));

  return (
    <div className="relative z-10 space-y-3">
      {/* Main Entity Deadline Table */}
      <div className="rounded-2xl border border-white/15 bg-[#061838]/92 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md">
        <div className="mb-3 grid grid-cols-[1.2fr_0.75fr_1.4fr] items-center gap-3 text-[9px] font-bold uppercase tracking-[0.12em] text-white/48">
          <span>Entity</span>
          <span>Incorporated</span>
          <span>Three months to register</span>
        </div>

        <div className="divide-y divide-white/[0.06]">
          {ENTITIES.map((ent, idx) => {
            const rowProgress = Math.max(0, Math.min(1, (progress - idx * 0.14) / 0.52));
            const barWidth = `${Math.round(ent.targetPct * rowProgress)}%`;
            const badgeVisible = rowProgress >= 0.85;

            return (
              <div
                key={ent.name}
                className="grid grid-cols-[1.2fr_0.75fr_1.4fr] items-center gap-3 py-3"
              >
                <span className="truncate text-[11.5px] font-bold text-white">
                  {ent.name}
                </span>
                <span className="text-[11px] font-medium text-white/60 tabular-nums">
                  {ent.incorporated}
                </span>

                <div className="flex items-center gap-2.5">
                  <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className={cn(
                        'h-full rounded-full transition-all duration-300',
                        ent.tone === 'amber'
                          ? 'bg-gradient-to-r from-[#C88A20] to-[#F5C04C]'
                          : 'bg-gradient-to-r from-[#105991] via-[#18BDEB] to-[#6BE2FF]'
                      )}
                      style={{ width: barWidth }}
                    />
                  </div>

                  <span
                    className={cn(
                      'shrink-0 rounded-full border px-2.5 py-0.5 text-[9.5px] font-bold transition-opacity duration-300',
                      badgeVisible ? 'opacity-100' : 'opacity-25',
                      ent.tone === 'cyan' &&
                        'border-[#18BDEB]/50 bg-[#18BDEB]/12 text-[#6BE2FF]',
                      ent.tone === 'amber' &&
                        'border-[#F5C04C]/55 bg-[#F5C04C]/12 text-[#F5C04C]',
                      ent.tone === 'coral' &&
                        'border-[#FF7B7B]/60 bg-[#FF7B7B]/12 text-[#FF9494]'
                    )}
                  >
                    {ent.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom 7-Month Waiver Strip */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-white/15 bg-[#061838]/90 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-1">
          {Array.from({ length: 9 }).map((_, i) => {
            const isWaiverWindow = i < 7;
            const active = isWaiverWindow && i < filledMonths;
            return (
              <span
                key={i}
                className={cn(
                  'h-3.5 w-2.5 rounded-[3px] transition-all duration-200',
                  active
                    ? 'bg-gradient-to-b from-[#6BE2FF] to-[#18BDEB]'
                    : 'bg-white/[0.1]'
                )}
              />
            );
          })}
        </div>
        <span className="text-[11px] font-medium text-white/75">
          First return filed within 7 months: penalty waived
        </span>
      </div>
    </div>
  );
}
