import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Right-column animated BANK FEED -> POSTED TO live ledger widget
 * inside ServiceDetail Hero (inspired by ebs.ae/bookkeeping-services-in-dubai/).
 */
export default function ServiceHeroLedger({ liveFeed }) {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || isPaused) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % liveFeed.rows.length);
    }, 1800);

    return () => clearInterval(timer);
  }, [liveFeed.rows.length, reducedMotion, isPaused]);

  const activeRow = liveFeed.rows[activeIndex] || liveFeed.rows[0];

  return (
    <div
      className="ckbs-bankfeed-card p-4 sm:p-5 lg:p-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="grid grid-cols-1 sm:grid-cols-[1.15fr_0.85fr] gap-5">
        {/* Left: Live Bank Feed / Audit / Tax Rows */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10.5px] font-bold tracking-[0.16em] text-[#6be2ff] uppercase">
              {liveFeed.feedTitle}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-white/55">
              <span className="h-1.5 w-1.5 rounded-full bg-[#18bdeb] animate-pulse" />
              Live sync
            </span>
          </div>

          <div className="space-y-1.5">
            {liveFeed.rows.map((row, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={`${row.date}-${row.label}`}
                  data-active={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="ckbs-feed-row flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold text-white/45 tabular-nums">
                        {row.date}
                      </span>
                      <span className="truncate text-[12px] font-semibold text-white">
                        {row.label}
                      </span>
                    </div>
                    <span className="mt-1 inline-block rounded-md bg-[#18bdeb]/15 px-1.5 py-0.5 text-[9.5px] font-semibold text-[#6be2ff]">
                      {row.tag}
                    </span>
                  </div>

                  <span
                    className={
                      row.positive
                        ? 'shrink-0 text-[12px] font-bold text-[#6be2ff] tabular-nums'
                        : 'shrink-0 text-[12px] font-semibold text-white/85 tabular-nums'
                    }
                  >
                    {row.amount}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Posted To Accounts + Reconciled Checks + Month Grid & Stamp */}
        <div className="relative flex flex-col justify-between border-t sm:border-t-0 sm:border-l border-white/10 pt-4 sm:pt-0 sm:pl-5">
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[10.5px] font-bold tracking-[0.16em] text-[#6be2ff] uppercase">
                {liveFeed.postedTitle}
              </span>
            </div>

            {/* Active journal entry pill */}
            <div className="mb-3 rounded-lg border border-[#18bdeb]/35 bg-[#18bdeb]/12 px-2.5 py-1.5 text-[10.5px] font-semibold text-[#6be2ff] transition-all duration-300">
              {activeRow.tooltip}
            </div>

            {/* Account Totals */}
            <div className="space-y-1.5">
              {liveFeed.postedAccounts.map((acc) => (
                <div
                  key={acc.name}
                  className="flex items-center justify-between text-[11.5px]"
                >
                  <span className="text-white/70">{acc.name}</span>
                  <span className="font-bold text-white tabular-nums">{acc.amount}</span>
                </div>
              ))}
            </div>

            {/* Checkmarks */}
            <div className="mt-3.5 space-y-1.5 border-t border-white/10 pt-3">
              {liveFeed.checks.map((check) => (
                <div key={check} className="flex items-center gap-1.5 text-[10.5px] text-white/80">
                  <Check className="h-3 w-3 shrink-0 text-[#18bdeb]" strokeWidth={2.6} />
                  <span>{check}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 12-Month Grid & Tilted CLOSED Stamp */}
          <div className="relative mt-4">
            <div
              className="pointer-events-none absolute -top-3 right-1 rotate-[-8deg] rounded-md border-[1.5px] border-[#18bdeb] bg-[#061535]/90 px-2 py-0.5 text-[9.5px] font-extrabold tracking-[0.12em] text-[#6be2ff] shadow-md"
            >
              {liveFeed.stamp}
            </div>

            <div className="grid grid-cols-6 gap-1">
              {MONTHS.map((m, i) => {
                const isOct = m === 'Oct';
                const isClosed = i <= 9;
                return (
                  <span
                    key={m}
                    className={
                      isOct
                        ? 'rounded border border-[#18bdeb] bg-[#18bdeb]/20 py-0.5 text-center text-[9px] font-bold text-[#6be2ff]'
                        : isClosed
                          ? 'rounded border border-white/12 bg-white/[0.06] py-0.5 text-center text-[9px] font-medium text-white/80'
                          : 'rounded border border-white/6 py-0.5 text-center text-[9px] font-medium text-white/30'
                    }
                  >
                    {m}
                  </span>
                );
              })}
            </div>

            <p className="mt-2.5 text-[9.5px] leading-snug text-white/48">
              {liveFeed.caption}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
