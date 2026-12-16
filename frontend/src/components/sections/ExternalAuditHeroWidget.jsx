import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/helpers';

const AUDIT_ROWS = [
  {
    id: 'cash',
    refCode: 'A1',
    label: 'Cash and bank',
    amount: '1,240,000',
    higherRisk: false,
    evidenceTitle: 'Bank confirmation',
    evidenceSub: 'Matched to year-end bank letter',
  },
  {
    id: 'receivables',
    refCode: 'B1',
    label: 'Trade receivables',
    amount: '2,860,000',
    higherRisk: true,
    evidenceTitle: 'Customer confirmations',
    evidenceSub: 'Direct balance letters & ageing',
  },
  {
    id: 'inventory',
    refCode: 'C1',
    label: 'Inventory',
    amount: '1,450,000',
    higherRisk: true,
    evidenceTitle: 'Stock count',
    evidenceSub: 'Physical count & NRV tested',
  },
  {
    id: 'prepayments',
    refCode: 'D1',
    label: 'Prepayments',
    amount: '210,000',
    higherRisk: false,
    evidenceTitle: 'Contracts and invoices',
    evidenceSub: 'Tested to the documents',
  },
  {
    id: 'ppe',
    refCode: 'E1',
    label: 'Property and equipment',
    amount: '3,400,000',
    higherRisk: false,
    evidenceTitle: null,
    evidenceSub: null,
  },
];

// Evidence cards in exact visual order on the right stack
const EVIDENCE_STACK = [
  { rowIdx: 1, title: 'Customer confirmations', refCode: 'B1', sub: 'Direct balance letters & ageing' },
  { rowIdx: 2, title: 'Stock count', refCode: 'C1', sub: 'Physical count & NRV tested' },
  { rowIdx: 0, title: 'Bank confirmation', refCode: 'A1', sub: 'Matched to year-end bank letter' },
  { rowIdx: 3, title: 'Contracts and invoices', refCode: 'D1', sub: 'Tested to the documents' },
];

/**
 * Interactive Statement of Financial Position with gliding Magnifying Glass Lens
 * and synced audit evidence stack for /services/external-audit hero.
 */
export default function ExternalAuditHeroWidget() {
  const reducedMotion = useReducedMotion();
  const [activeRowIdx, setActiveRowIdx] = useState(3); // Start on D1 Prepayments like reference
  const [userHovering, setUserHovering] = useState(false);

  useEffect(() => {
    if (reducedMotion || userHovering) return undefined;
    const cycle = [0, 1, 2, 3];
    const timer = setInterval(() => {
      setActiveRowIdx((prev) => {
        const nextPos = (cycle.indexOf(prev) + 1) % cycle.length;
        return cycle[nextPos];
      });
    }, 2600);
    return () => clearInterval(timer);
  }, [reducedMotion, userHovering]);

  const activeRow = AUDIT_ROWS[activeRowIdx];
  // Vertical offset (px) for magnifying glass aligned to each row inside the table body
  const lensTopPx = 88 + activeRowIdx * 42;

  return (
    <div
      className="relative z-10 grid grid-cols-1 items-center gap-4 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]"
      onMouseLeave={() => setUserHovering(false)}
    >
      {/* Left: Statement of Financial Position Card + Animated Magnifying Lens */}
      <div className="relative rounded-2xl border border-white/15 bg-[#061838]/92 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-[13px] font-extrabold text-white">
              Statement of financial position
            </div>
            <div className="mt-0.5 text-[10px] font-medium text-white/50">
              Your Company LLC · 31 Dec 2025
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold text-white/65">
            <span className="h-2 w-2 rounded-full bg-[#FF6B6B]" aria-hidden="true" />
            <span>Higher risk</span>
          </span>
        </div>

        <div className="mt-4 flex items-center justify-end gap-4 border-b border-white/10 pb-1.5 text-[8.5px] font-bold uppercase tracking-[0.12em] text-white/45">
          <span>AED</span>
          <span>Tested</span>
        </div>

        {/* Line Items */}
        <div className="divide-y divide-white/[0.06]">
          {AUDIT_ROWS.map((row, idx) => {
            const isFocused = idx === activeRowIdx;
            return (
              <button
                key={row.id}
                type="button"
                onMouseEnter={() => {
                  setUserHovering(true);
                  setActiveRowIdx(idx);
                }}
                onClick={() => {
                  setUserHovering(true);
                  setActiveRowIdx(idx);
                }}
                className={cn(
                  'relative flex h-[42px] w-full items-center justify-between gap-2 px-2 text-left transition-colors duration-250 cursor-pointer rounded-lg',
                  isFocused ? 'bg-[#18BDEB]/12' : 'hover:bg-white/[0.03]'
                )}
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={cn(
                      'h-1.5 w-1.5 shrink-0 rounded-full',
                      row.higherRisk ? 'bg-[#FF6B6B]' : 'bg-transparent'
                    )}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      'truncate text-[11.5px] transition-colors',
                      isFocused ? 'font-bold text-white' : 'font-medium text-white/75'
                    )}
                  >
                    {row.label}
                  </span>
                </span>

                <span className="flex items-center gap-3 shrink-0 tabular-nums">
                  <span
                    className={cn(
                      'text-[11.5px] font-bold transition-transform duration-300',
                      isFocused ? 'scale-110 text-white' : 'text-white/80'
                    )}
                  >
                    {row.amount}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#18BDEB]">
                    <Check className="h-3 w-3" strokeWidth={2.8} aria-hidden="true" />
                    <span>{row.refCode}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Total Assets Footer */}
        <div className="mt-2 flex items-center justify-between border-t border-white/15 pt-3 px-2">
          <span className="text-[11.5px] font-extrabold text-white">Total assets</span>
          <span className="text-[12px] font-extrabold text-white tabular-nums pr-7">
            9,160,000
          </span>
        </div>

        {/* Animated Gliding Magnifying Glass Lens */}
        <motion.div
          aria-hidden="true"
          animate={{ top: lensTopPx }}
          transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute right-[48px] z-20 hidden sm:block"
        >
          <div className="relative flex h-[92px] w-[92px] -translate-y-1/2 items-center justify-center rounded-full border-[2.5px] border-[#18BDEB] bg-gradient-to-br from-[#18BDEB]/22 via-[#061838]/75 to-[#061535]/95 shadow-[0_0_28px_rgba(24,189,235,0.45),inset_0_0_16px_rgba(107,226,255,0.2)] backdrop-blur-[2px]">
            <div className="text-center">
              <div className="text-[17px] font-extrabold tracking-tight text-white tabular-nums leading-none">
                {activeRow.amount}
              </div>
              <div className="mt-1 text-[8.5px] font-bold uppercase tracking-wider text-[#6BE2FF]">
                Ref {activeRow.refCode}
              </div>
            </div>
            {/* Magnifier Handle */}
            <span className="absolute -right-5 -bottom-4 h-3 w-8 rotate-45 rounded-full bg-gradient-to-r from-[#18BDEB] to-[#105991] shadow-md" />
          </div>
        </motion.div>
      </div>

      {/* Right: Synced Audit Evidence Stack */}
      <div className="space-y-2">
        {EVIDENCE_STACK.map((card) => {
          const isActive = card.rowIdx === activeRowIdx;
          return (
            <button
              key={card.refCode}
              type="button"
              onMouseEnter={() => {
                setUserHovering(true);
                setActiveRowIdx(card.rowIdx);
              }}
              onClick={() => {
                setUserHovering(true);
                setActiveRowIdx(card.rowIdx);
              }}
              className={cn(
                'w-full rounded-xl border px-3.5 py-2.5 text-left transition-all duration-300 cursor-pointer backdrop-blur-md',
                isActive
                  ? 'border-[#18BDEB] bg-[#0B2859]/95 shadow-[0_14px_30px_-16px_rgba(24,189,235,0.5)] translate-x-1'
                  : 'border-white/12 bg-[#061838]/85 hover:border-white/25'
              )}
            >
              <div className="text-[11px] font-bold text-white">{card.title}</div>
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.2 }}
                  className="mt-1"
                >
                  <div className="text-[10px] text-white/68">{card.sub}</div>
                  <div className="mt-1 inline-flex items-center gap-1 text-[9.5px] font-bold text-[#18BDEB]">
                    <Check className="h-3 w-3" strokeWidth={2.8} aria-hidden="true" />
                    <span>{card.refCode}</span>
                  </div>
                </motion.div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
