import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const MIN_PROFIT = 250000;
const MAX_PROFIT = 2500000;
const ENTERTAINMENT_ADDBACK = 40000;
const EXEMPT_THRESHOLD = 375000;

/**
 * Interactive Corporate Tax Computation calculator widget with animated
 * Accounting profit slider for /services/corporate-tax-filing hero.
 */
export default function TaxFilingHeroWidget() {
  const reducedMotion = useReducedMotion();
  const [accountingProfit, setAccountingProfit] = useState(875000);
  const [userControlled, setUserControlled] = useState(false);

  // Smoothly oscillate between AED 875,000 and AED 2,000,000 until user interacts
  useEffect(() => {
    if (reducedMotion || userControlled) return undefined;

    let start = 0;
    let rafId = 0;
    const step = (now) => {
      if (!start) start = now;
      const elapsed = (now - start) / 1000;
      const wave = (1 - Math.cos(elapsed * 0.72)) * 0.5; // 0 -> 1 -> 0 smoothly
      const nextVal = Math.round((875000 + wave * (2000000 - 875000)) / 5000) * 5000;
      setAccountingProfit(nextVal);
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, userControlled]);

  const taxableIncome = accountingProfit + ENTERTAINMENT_ADDBACK;
  const taxableAboveThreshold = Math.max(0, taxableIncome - EXEMPT_THRESHOLD);
  const taxPayable = Math.round(taxableAboveThreshold * 0.09);

  const zeroPctWidth = Math.min(100, Math.round((EXEMPT_THRESHOLD / taxableIncome) * 100));
  const ninePctWidth = Math.max(0, 100 - zeroPctWidth);

  return (
    <div className="relative z-10 flex flex-col items-center lg:items-end">
      <div className="w-full max-w-[440px] rounded-2xl border border-white/15 bg-white p-5 text-[#061535] shadow-[0_28px_65px_rgba(0,0,0,0.45)] sm:p-6">
        <div className="border-b border-[#061535]/12 pb-3 text-[15px] font-extrabold text-[#061535]">
          Corporate tax computation
        </div>

        <div className="mt-3.5 divide-y divide-[#061535]/8 text-[12px]">
          <div className="flex items-center justify-between py-2">
            <span className="text-[#061535]/60">Accounting profit</span>
            <span className="font-bold text-[#061535] tabular-nums">
              {accountingProfit.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center justify-between py-2">
            <span className="text-[#061535]/60">
              + Entertainment: half not deductible
            </span>
            <span className="font-bold text-[#061535] tabular-nums">
              {ENTERTAINMENT_ADDBACK.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center justify-between py-2.5 font-bold text-[#061535]">
            <span>Taxable income</span>
            <span className="tabular-nums">{taxableIncome.toLocaleString()}</span>
          </div>

          <div className="flex items-center justify-between py-2">
            <span className="text-[#061535]/60">First AED 375,000 at 0%</span>
            <span className="font-bold text-[#105991] tabular-nums">0</span>
          </div>

          <div className="flex items-center justify-between py-2">
            <span className="text-[#061535]/60">Above it at 9%</span>
            <span className="font-bold text-[#061535] tabular-nums">
              {taxPayable.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Highlighted Corporate Tax Payable Bar */}
        <div className="mt-3 flex items-center justify-between rounded-xl bg-[#061535] px-4 py-3 text-white">
          <span className="text-xs font-bold">Corporate tax payable</span>
          <span className="text-base font-extrabold tabular-nums">
            AED {taxPayable.toLocaleString()}
          </span>
        </div>

        {/* 0% vs 9% Proportion Split Bar */}
        <div className="mt-3.5 flex h-6 w-full overflow-hidden rounded-lg bg-[#F4F8FC] text-[10px] font-bold">
          <div
            style={{ width: `${Math.max(14, zeroPctWidth)}%` }}
            className="flex items-center justify-center bg-[#061535]/8 text-[#061535]/70 border-r border-[#061535]/20 transition-all duration-150"
          >
            0%
          </div>
          <div
            style={{ width: `${ninePctWidth}%` }}
            className="flex items-center justify-center bg-gradient-to-r from-[#105991] to-[#18BDEB] text-white transition-all duration-150"
          >
            {ninePctWidth > 10 ? '9%' : ''}
          </div>
        </div>

        {/* Interactive Profit Slider */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-[10.5px] font-semibold text-[#061535]/55">
            <label htmlFor="ckbs-ct-profit-slider">Accounting profit</label>
            <span className="tabular-nums text-[#105991]">
              AED {accountingProfit.toLocaleString()}
            </span>
          </div>
          <input
            id="ckbs-ct-profit-slider"
            type="range"
            min={MIN_PROFIT}
            max={MAX_PROFIT}
            step={25000}
            value={accountingProfit}
            onChange={(e) => {
              setUserControlled(true);
              setAccountingProfit(Number(e.target.value));
            }}
            className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#061535]/12 accent-[#105991]"
          />
        </div>
      </div>

      {/* Bottom Pill Note */}
      <div className="mt-3 flex w-full max-w-[440px] justify-start">
        <span className="rounded-full border border-white/15 bg-[#061838]/90 px-3.5 py-1 text-[10px] font-semibold text-white/75 backdrop-blur-md">
          File and pay within 9 months of year end
        </span>
      </div>
    </div>
  );
}
