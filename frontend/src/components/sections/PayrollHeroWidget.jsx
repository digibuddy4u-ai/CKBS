import { useEffect, useState } from 'react';
import { Check, Mail } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const EMPLOYEES = [
  {
    role: 'Operations manager',
    breakdown: 'Basic 18,000 · Allowances 7,000',
    netPay: 25000,
    daysLabel: '188 days of basic',
    accrual: '+2.5',
    barPct: 86,
  },
  {
    role: 'Accountant',
    breakdown: 'Basic 9,500 · Allowances 3,500',
    netPay: 13000,
    daysLabel: '63 days of basic',
    accrual: '+1.75',
    barPct: 62,
  },
  {
    role: 'Sales executive',
    breakdown: 'Basic 7,000 · Allowances 3,000',
    netPay: 10000,
    daysLabel: '42 days of basic',
    accrual: '+1.75',
    barPct: 48,
  },
  {
    role: 'Store keeper',
    breakdown: 'Basic 4,200 · Allowances 1,800',
    netPay: 6000,
    daysLabel: '21 days of basic',
    accrual: '+1.75',
    barPct: 30,
  },
];

// Equal 45° angular spacing along the left arc (from 105° to 240°, clear of "1st" at 270°)
const CYCLE_STEPS = [
  { num: 1, label: 'Changes confirmed', angleDeg: 105, threshold: 0.542 },
  { num: 2, label: 'Payroll approved', angleDeg: 150, threshold: 0.667 },
  { num: 3, label: 'Paid through WPS', angleDeg: 195, threshold: 0.792 },
  { num: 4, label: 'Payslips sent', angleDeg: 240, threshold: 0.917 },
];

const TOTAL_NET_PAY = 54000;

/**
 * Animated WPS Payroll & Monthly Gratuity Accrual widget for /services/payroll-outsourcing hero.
 */
export default function PayrollHeroWidget() {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const CYCLE_MS = 9500;
    const HOLD_MS = 3000;
    const TOTAL_LOOP_MS = CYCLE_MS + HOLD_MS;
    let startTime = 0;
    let rafId = 0;

    const step = (now) => {
      if (!startTime) startTime = now;
      const elapsed = (now - startTime) % TOTAL_LOOP_MS;
      if (elapsed >= CYCLE_MS) {
        // Hold completed circle for 3 seconds before restarting 1 -> 2 -> 3 -> 4
        setProgress(1);
      } else {
        const t = elapsed / CYCLE_MS;
        const eased = t < 0.5 ? 2 * t * t * 0.35 + t * 0.65 : 1 - Math.pow(1 - t, 1.4);
        setProgress(eased);
      }
      rafId = requestAnimationFrame(step);
    };

    const delayTimer = setTimeout(() => {
      rafId = requestAnimationFrame(step);
    }, 450);

    return () => {
      clearTimeout(delayTimer);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  // Step thresholds aligned with exact node angles around the ring (12 o'clock clockwise)
  const step1Done = progress >= CYCLE_STEPS[0].threshold;
  const step2Done = progress >= CYCLE_STEPS[1].threshold;
  const step3Done = progress >= CYCLE_STEPS[2].threshold;
  const step4Done = progress >= CYCLE_STEPS[3].threshold;
  const cycleComplete = progress >= 0.985;

  const completedSteps = step4Done ? 4 : step3Done ? 3 : step2Done ? 2 : step1Done ? 1 : 0;

  // Dynamic center status label matching EBS step progression
  const centerStatusLabel = cycleComplete
    ? 'Paid by the 1st'
    : step3Done
      ? 'Paid through WPS'
      : step2Done
        ? 'Payroll approved'
        : step1Done
          ? 'Changes confirmed'
          : 'Net pay';

  // AED amount stays as "AED —" until Payroll approved (step 2), then counts smoothly to 54,000
  const amountProgress = step2Done
    ? Math.min(1, (progress - CYCLE_STEPS[1].threshold) / (0.97 - CYCLE_STEPS[1].threshold))
    : 0;
  const currentAmount = Math.round(TOTAL_NET_PAY * amountProgress);

  const ringBoxSize = 232;
  const ringRadius = 92;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progress);

  return (
    <div className="relative z-10 grid grid-cols-1 items-center gap-5 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      {/* Left: Employee Payroll & Gratuity Accrual List */}
      <div>
        <div className="mb-2 flex items-center justify-between px-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-white/50">
          <span>Employee</span>
          <span>Net Pay</span>
        </div>

        <div className="space-y-2">
          {EMPLOYEES.map((emp, idx) => {
            const rowReady = progress >= (idx + 1) * 0.22;
            const barWidth = `${Math.round(emp.barPct * Math.min(1, progress * 1.15))}%`;

            return (
              <div
                key={emp.role}
                className="rounded-xl border border-white/15 bg-[#061838]/90 px-3.5 py-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.32)] backdrop-blur-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[12px] font-bold text-white leading-tight">
                      {emp.role}
                    </div>
                    <div className="mt-0.5 text-[9.5px] font-medium text-white/55">
                      {emp.breakdown}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[12.5px] font-extrabold text-white tabular-nums">
                      {emp.netPay.toLocaleString()}
                    </span>
                    <Check
                      className={`h-3 w-3 transition-colors duration-300 ${
                        rowReady ? 'text-[#18BDEB]' : 'text-white/20'
                      }`}
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <Mail
                      className={`h-3 w-3 transition-colors duration-300 ${
                        progress > 0.9 ? 'text-[#6be2ff]' : 'text-white/20'
                      }`}
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Gratuity Accrual Progress Line */}
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#105991] via-[#18BDEB] to-[#6be2ff] transition-all duration-300"
                      style={{ width: barWidth }}
                    />
                  </div>
                  <span className="text-[9px] font-medium text-white/55 tabular-nums whitespace-nowrap">
                    {emp.daysLabel}{' '}
                    <span className="font-bold text-[#6be2ff]">{emp.accrual}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-2.5 px-1 text-[9.5px] font-medium text-white/45">
          21 days&apos; basic a year for the first 5 years, 30 after
        </p>
      </div>

      {/* Right: Large Circular WPS Cycle Ring & Step Legend */}
      <div className="flex flex-col items-center">
        <div
          style={{ width: `${ringBoxSize}px`, height: `${ringBoxSize}px` }}
          className="relative flex items-center justify-center rounded-full bg-[#061838]/75 shadow-[0_18px_45px_rgba(0,0,0,0.4)] backdrop-blur-md"
        >
          {/* 1st of Month Top Pill (at 270 deg / 12 o'clock) */}
          <span
            className={`absolute -top-3 z-20 rounded-full px-3.5 py-0.5 text-xs font-extrabold tracking-wide shadow-md transition-colors duration-500 ${
              progress > 0.96
                ? 'bg-[#F5A623] text-[#061535]'
                : 'border border-white/20 bg-[#0A2552] text-white'
            }`}
          >
            1st
          </span>

          <svg
            className="h-full w-full -rotate-90"
            viewBox={`0 0 ${ringBoxSize} ${ringBoxSize}`}
            aria-hidden="true"
          >
            <circle
              cx={ringBoxSize / 2}
              cy={ringBoxSize / 2}
              r={ringRadius}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="10"
            />
            <circle
              cx={ringBoxSize / 2}
              cy={ringBoxSize / 2}
              r={ringRadius}
              fill="none"
              stroke="url(#ckbsPayrollRing)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
            />
            <defs>
              <linearGradient id="ckbsPayrollRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#105991" />
                <stop offset="55%" stopColor="#18BDEB" />
                <stop offset="100%" stopColor="#6BE2FF" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center Amount Readout with Dynamic Step Label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <span className="text-[10.5px] font-medium text-white/65 transition-opacity duration-300">
              {centerStatusLabel}
            </span>
            <div className="mt-0.5 flex items-baseline gap-1 tabular-nums">
              <span className="text-xs font-bold text-white/65">AED</span>
              <span className="text-[1.75rem] font-extrabold tracking-tight text-white leading-none">
                {step2Done ? currentAmount.toLocaleString() : '—'}
              </span>
            </div>
            <span
              className={`mt-1.5 text-[10px] font-medium text-[#6be2ff]/85 transition-opacity duration-500 ${
                cycleComplete ? 'opacity-100' : 'opacity-0'
              }`}
            >
              Gratuity accrued this month
            </span>
          </div>

          {/* 4 Equally Spaced Step Badges Centered Exactly on Ring Track */}
          {CYCLE_STEPS.map((s) => {
            const rad = (s.angleDeg * Math.PI) / 180;
            const center = ringBoxSize / 2;
            const bx = center + Math.cos(rad) * ringRadius;
            const by = center + Math.sin(rad) * ringRadius;
            const active = completedSteps >= s.num;

            return (
              <span
                key={s.num}
                style={{ left: `${bx - 12}px`, top: `${by - 12}px` }}
                className={`absolute flex h-6 w-6 items-center justify-center rounded-full text-[10.5px] font-extrabold transition-all duration-300 ${
                  active
                    ? 'bg-[#18BDEB] text-[#061535] shadow-[0_0_12px_rgba(24,189,235,0.7)]'
                    : 'border border-white/25 bg-[#061838] text-white/70'
                }`}
              >
                {s.num}
              </span>
            );
          })}
        </div>

        {/* 2x2 Cycle Step Legend (wide enough so no truncation) */}
        <div className="mt-4 grid w-full max-w-[272px] grid-cols-2 gap-x-3 gap-y-2 text-[10px] font-medium text-white/78">
          {CYCLE_STEPS.map((s) => {
            const active = completedSteps >= s.num;
            return (
              <div key={s.num} className="flex items-center gap-1.5">
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[8.5px] font-bold ${
                    active ? 'bg-[#18BDEB] text-[#061535]' : 'bg-white/15 text-white/70'
                  }`}
                >
                  {s.num}
                </span>
                <span className="whitespace-nowrap">{s.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
