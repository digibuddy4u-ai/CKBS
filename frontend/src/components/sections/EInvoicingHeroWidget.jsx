import { useEffect, useState } from 'react';
import { CheckCircle2, FileCode2, Landmark, Send, ShieldCheck } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const STAGES = [
  {
    id: 'validation',
    label: 'Validation',
    detail: 'Structured XML fields & tax IDs verified',
    icon: ShieldCheck,
  },
  {
    id: 'transmission',
    label: 'Transmission',
    detail: 'Routed via Supplier ASP to Peppol network',
    icon: Send,
  },
  {
    id: 'delivery',
    label: 'Delivery',
    detail: 'Received inside buyer accounting system',
    icon: CheckCircle2,
  },
  {
    id: 'reporting',
    label: 'Tax Data Reporting',
    detail: 'Required data reported to UAE tax authorities',
    icon: Landmark,
  },
];

/**
 * Animated Electronic Invoice Hero Widget for /services/e-invoicing.
 * Cycles through Validation -> Transmission -> Delivery -> Tax Data Reporting.
 */
export default function EInvoicingHeroWidget() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(reducedMotion ? 3 : 0);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  return (
    <div className="relative mx-auto w-full max-w-[520px] rounded-3xl border border-white/14 bg-white/[0.045] p-5 sm:p-6 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.6)] backdrop-blur-md">
      {/* Subtle cyan ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#18BDEB]/20 blur-[60px]"
      />

      {/* Invoice Card Header */}
      <div className="relative flex items-start justify-between gap-4 border-b border-white/12 pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#18BDEB] to-[#105991] text-white shadow-md">
            <FileCode2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
              Electronic Invoice · XML
            </p>
            <p className="text-sm font-bold text-white">INV-2027-00418</p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#18BDEB]/35 bg-[#18BDEB]/12 px-3 py-1 text-[11px] font-bold text-[#7DD3FC]">
          <span
            className={
              reducedMotion
                ? 'h-1.5 w-1.5 rounded-full bg-[#18BDEB]'
                : 'h-1.5 w-1.5 rounded-full bg-[#18BDEB] animate-pulse'
            }
            aria-hidden="true"
          />
          PINT AE
        </span>
      </div>

      {/* Compact Structured Preview Fields */}
      <div className="relative mt-4 grid grid-cols-2 gap-2.5 text-xs">
        <div className="rounded-xl border border-white/10 bg-[#041028]/70 px-3 py-2.5">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-white/45">
            Transaction Type
          </span>
          <span className="mt-0.5 block font-bold text-white">B2B Tax Invoice</span>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#041028]/70 px-3 py-2.5">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-white/45">
            Format
          </span>
          <span className="mt-0.5 block font-bold text-[#7DD3FC]">Structured XML</span>
        </div>
      </div>

      {/* Animated Processing Lifecycle */}
      <ol className="relative mt-5 space-y-2.5" aria-label="Electronic invoice lifecycle">
        {STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isCompleted = reducedMotion || idx < activeIndex;
          const isActive = !reducedMotion && idx === activeIndex;

          return (
            <li
              key={stage.id}
              className={
                isActive
                  ? 'flex items-center justify-between gap-3 rounded-2xl border border-[#18BDEB]/60 bg-[#105991]/32 px-3.5 py-3 transition-all duration-300'
                  : isCompleted
                    ? 'flex items-center justify-between gap-3 rounded-2xl border border-emerald-400/25 bg-white/[0.04] px-3.5 py-3 transition-all duration-300'
                    : 'flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.02] px-3.5 py-3 opacity-65 transition-all duration-300'
              }
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={
                    isActive
                      ? 'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#18BDEB] text-[#061535]'
                      : isCompleted
                        ? 'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-400/20 text-emerald-300'
                        : 'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/8 text-white/55'
                  }
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-[13px] font-bold text-white leading-tight">
                    {stage.label}
                  </p>
                  <p className="truncate text-[11px] text-white/62">{stage.detail}</p>
                </div>
              </div>

              <span
                className={
                  isActive
                    ? 'shrink-0 rounded-full bg-[#18BDEB]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7DD3FC]'
                    : isCompleted
                      ? 'shrink-0 rounded-full bg-emerald-400/18 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300'
                      : 'shrink-0 text-[10px] font-semibold uppercase tracking-wider text-white/40'
                }
              >
                {isActive ? 'Active' : isCompleted ? 'Done' : 'Queued'}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Subtle Progress Bar */}
      <div className="relative mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#105991] via-[#18BDEB] to-emerald-400 transition-all duration-500"
          style={{ width: `${((activeIndex + 1) / STAGES.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
