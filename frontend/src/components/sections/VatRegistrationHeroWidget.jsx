import { useEffect, useRef, useState } from 'react';

const MONTHS = [
  { label: 'Oct', full: 'Oct 2025', amount: 8200, cumulative: 8200 },
  { label: 'Nov', full: 'Nov 2025', amount: 9800, cumulative: 18000 },
  { label: 'Dec', full: 'Dec 2025', amount: 11519, cumulative: 29519 },
  { label: 'Jan', full: 'Jan 2026', amount: 21500, cumulative: 51019 },
  { label: 'Feb', full: 'Feb 2026', amount: 22400, cumulative: 73419 },
  { label: 'Mar', full: 'Mar 2026', amount: 24800, cumulative: 98219 },
  { label: 'Apr', full: 'Apr 2026', amount: 27300, cumulative: 125519 },
  { label: 'May', full: 'May 2026', amount: 29172, cumulative: 154691 },
  { label: 'Jun', full: 'Jun 2026', amount: 48200, cumulative: 202891 },
  { label: 'Jul', full: 'Jul 2026', amount: 54600, cumulative: 257491 },
  { label: 'Aug', full: 'Aug 2026', amount: 61900, cumulative: 319391 },
  { label: 'Sep', full: 'Sep 2026', amount: 65109, cumulative: 384500 },
];

const MAX_GAUGE_AED = 470000;
const VOLUNTARY_AED = 187500;
const MANDATORY_AED = 375000;

const START_DEG = 135;
const SWEEP_DEG = 270;

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArcFlag} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

export default function VatRegistrationHeroWidget() {
  const [activeIndex, setActiveIndex] = useState(3);
  const [displayAmount, setDisplayAmount] = useState(51019);
  const [showTrnCard, setShowTrnCard] = useState(false);
  const [hoveredMonth, setHoveredMonth] = useState(null);
  const amountRef = useRef(51019);

  // Automatic progression through the 12-month rolling threshold test
  useEffect(() => {
    let cancelled = false;
    let timerId = null;

    const stepSequence = [3, 4, 5, 6, 7, 8, 9, 10, 11];
    let seqPos = 0;

    const advance = () => {
      if (cancelled) return;
      const monthIdx = stepSequence[seqPos];
      setActiveIndex(monthIdx);

      if (monthIdx === 11) {
        // Show TRN card shortly after crossing 375,000 in Sep
        timerId = setTimeout(() => {
          if (cancelled) return;
          setShowTrnCard(true);
          // Hold on final state with TRN card before resetting
          timerId = setTimeout(() => {
            if (cancelled) return;
            setShowTrnCard(false);
            seqPos = 0;
            setActiveIndex(0);
            timerId = setTimeout(advance, 650);
          }, 3400);
        }, 700);
      } else {
        seqPos += 1;
        timerId = setTimeout(advance, monthIdx === 7 ? 1150 : 720);
      }
    };

    timerId = setTimeout(advance, 900);

    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  // Smoothly animate the AED counter & gauge arc toward activeIndex cumulative
  useEffect(() => {
    const target = MONTHS[activeIndex].cumulative;
    const start = amountRef.current;
    const diff = target - start;
    if (diff === 0) return undefined;

    const duration = Math.abs(diff) > 100000 ? 500 : 600;
    let rafId = null;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(start + diff * eased);
      amountRef.current = current;
      setDisplayAmount(current);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [activeIndex]);

  const progressRatio = Math.min(1, displayAmount / MAX_GAUGE_AED);
  const currentAngle = START_DEG + progressRatio * SWEEP_DEG;
  const knobPos = polarToCartesian(170, 170, 114, currentAngle);

  const volAngle = START_DEG + (VOLUNTARY_AED / MAX_GAUGE_AED) * SWEEP_DEG;
  const mandAngle = START_DEG + (MANDATORY_AED / MAX_GAUGE_AED) * SWEEP_DEG;
  const volPt = polarToCartesian(170, 170, 114, volAngle);
  const mandPt = polarToCartesian(170, 170, 114, mandAngle);

  const hasPassedMandatory = displayAmount >= MANDATORY_AED;
  const hasPassedVoluntary = displayAmount >= VOLUNTARY_AED;
  const activeMonth = MONTHS[activeIndex];
  const maxBarAmount = 66000;

  // Generate 54 radial ticks around the 270° arc
  const ticks = Array.from({ length: 55 }, (_, i) => {
    const angle = START_DEG + (i / 54) * SWEEP_DEG;
    const isMajor = i % 9 === 0;
    const p1 = polarToCartesian(170, 170, 123, angle);
    const p2 = polarToCartesian(170, 170, isMajor ? 131 : 127, angle);
    return { p1, p2, isMajor, key: i };
  });

  return (
    <div className="relative mx-auto w-full max-w-[440px] select-none">
      {/* Main Circular Gauge */}
      <div className="relative mx-auto flex items-center justify-center">
        <svg
          viewBox="0 0 340 315"
          className="w-full max-w-[375px] overflow-visible"
          aria-label="Rolling 12-month taxable supplies threshold gauge"
        >
          <defs>
            <linearGradient id="vatGaugeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#105991" />
              <stop offset="55%" stopColor="#18BDEB" />
              <stop offset="100%" stopColor={hasPassedMandatory ? '#F43F5E' : '#5EEAD4'} />
            </linearGradient>
            <filter id="vatKnobGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer subtle radial ticks */}
          {ticks.map((t) => (
            <line
              key={t.key}
              x1={t.p1.x}
              y1={t.p1.y}
              x2={t.p2.x}
              y2={t.p2.y}
              stroke={t.isMajor ? 'rgba(24,189,235,0.45)' : 'rgba(148,163,184,0.22)'}
              strokeWidth={t.isMajor ? 1.5 : 1}
              strokeLinecap="round"
            />
          ))}

          {/* Background track arc */}
          <path
            d={describeArc(170, 170, 114, START_DEG, START_DEG + SWEEP_DEG)}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Inner concentric hairline ring */}
          <circle
            cx="170"
            cy="170"
            r="98"
            fill="rgba(6, 21, 53, 0.55)"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />

          {/* Active progress arc */}
          {progressRatio > 0.01 && (
            <path
              d={describeArc(170, 170, 114, START_DEG, currentAngle)}
              fill="none"
              stroke="url(#vatGaugeGrad)"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
          )}

          {/* AED 187,500 May register marker */}
          <line
            x1={volPt.x}
            y1={volPt.y}
            x2={volPt.x - 26}
            y2={volPt.y - 26}
            stroke="rgba(24,189,235,0.55)"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <circle
            cx={volPt.x}
            cy={volPt.y}
            r="3.5"
            fill={hasPassedVoluntary ? '#18BDEB' : '#0B2447'}
            stroke="#18BDEB"
            strokeWidth="1.5"
          />
          <text
            x={volPt.x - 30}
            y={volPt.y - 34}
            textAnchor="end"
            className="fill-[#7DD3FC] text-[10px] font-semibold"
          >
            AED 187,500
          </text>
          <text
            x={volPt.x - 30}
            y={volPt.y - 22}
            textAnchor="end"
            className="fill-white/55 text-[9px]"
          >
            May register
          </text>

          {/* AED 375,000 Must register marker */}
          <line
            x1={mandPt.x}
            y1={mandPt.y}
            x2={mandPt.x + 26}
            y2={mandPt.y - 12}
            stroke={hasPassedMandatory ? 'rgba(244,63,94,0.75)' : 'rgba(255,255,255,0.35)'}
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <circle
            cx={mandPt.x}
            cy={mandPt.y}
            r={hasPassedMandatory ? 7 : 4}
            fill={hasPassedMandatory ? 'rgba(244,63,94,0.22)' : 'transparent'}
            stroke={hasPassedMandatory ? '#F43F5E' : 'rgba(255,255,255,0.55)'}
            strokeWidth="1.5"
          />
          <text
            x={mandPt.x + 30}
            y={mandPt.y - 16}
            textAnchor="start"
            className={`text-[10px] font-semibold ${
              hasPassedMandatory ? 'fill-[#FDA4AF]' : 'fill-white/75'
            }`}
          >
            AED 375,000
          </text>
          <text
            x={mandPt.x + 30}
            y={mandPt.y - 4}
            textAnchor="start"
            className="fill-white/55 text-[9px]"
          >
            Must register
          </text>

          {/* Active knob */}
          <g filter="url(#vatKnobGlow)">
            <circle
              cx={knobPos.x}
              cy={knobPos.y}
              r="7.5"
              fill={hasPassedMandatory ? '#FFF1F2' : '#FFFFFF'}
              stroke={hasPassedMandatory ? '#F43F5E' : '#18BDEB'}
              strokeWidth="2.5"
            />
          </g>

          {/* Monthly increment callout near knob while climbing */}
          {!showTrnCard && activeIndex >= 3 && activeIndex <= 8 && (
            <text
              x={knobPos.x - 14}
              y={knobPos.y - 12}
              textAnchor="end"
              className="fill-[#7DD3FC] text-[10px] font-medium tabular-nums opacity-85"
            >
              +{activeMonth.amount.toLocaleString('en-US')}
            </text>
          )}
        </svg>

        {/* Center Readout Overlay */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-5 text-center">
          <span className="max-w-[140px] text-[10.5px] font-medium leading-tight tracking-wide text-white/60">
            Taxable supplies, last 12 months
          </span>
          <div className="mt-1.5 flex items-baseline justify-center gap-1.5">
            <span className="text-[11px] font-semibold tracking-wider text-[#18BDEB]">
              AED
            </span>
            <span className="text-[34px] font-bold leading-none tracking-tight text-white tabular-nums">
              {displayAmount.toLocaleString('en-US')}
            </span>
          </div>

          <div
            className={`mt-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-all duration-300 ${
              hasPassedMandatory
                ? 'border-[#F43F5E]/45 bg-[#F43F5E]/15 text-[#FECDD3]'
                : 'border-white/15 bg-white/[0.06] text-white/90'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                hasPassedMandatory ? 'bg-[#FB7185] animate-pulse' : 'bg-[#18BDEB]'
              }`}
            />
            {hasPassedMandatory ? 'Must register' : 'Not required yet'}
          </div>

          <span className="mt-1.5 text-[10px] text-white/50">
            {hasPassedMandatory
              ? 'Apply within 30 days'
              : 'Tested again at every month end'}
          </span>
        </div>
      </div>

      {/* 12-Month Rolling Bar Chart */}
      <div className="relative mx-auto mt-1 max-w-[330px] px-2">
        <div className="flex h-[54px] items-end justify-between gap-1.5 border-b border-white/10 pb-1.5">
          {MONTHS.map((m, idx) => {
            const isFilled = idx <= activeIndex;
            const isCurrent = idx === activeIndex;
            const isHovered = hoveredMonth === idx;
            const barHeightPct = Math.max(14, Math.round((m.amount / maxBarAmount) * 100));

            return (
              <div
                key={m.label}
                onMouseEnter={() => setHoveredMonth(idx)}
                onMouseLeave={() => setHoveredMonth(null)}
                className="group relative flex h-full flex-1 cursor-pointer flex-col items-center justify-end"
              >
                {isHovered && (
                  <div className="pointer-events-none absolute -top-11 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-[#061535]/95 px-2.5 py-1 text-center shadow-lg backdrop-blur-md">
                    <div className="text-[9px] text-white/60">{m.full}</div>
                    <div className="text-[10px] font-bold text-white tabular-nums">
                      AED {m.amount.toLocaleString('en-US')}
                    </div>
                  </div>
                )}

                <div
                  style={{ height: `${barHeightPct}%` }}
                  className={`w-full rounded-t-[3px] transition-all duration-300 ${
                    isHovered
                      ? 'bg-white shadow-[0_0_12px_rgba(255,255,255,0.6)]'
                      : isCurrent
                        ? 'bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.5)]'
                        : isFilled
                          ? 'bg-[#18BDEB]/80'
                          : 'border border-white/10 bg-white/[0.04]'
                  }`}
                />
              </div>
            );
          })}
        </div>

        <div className="mt-1.5 flex justify-between gap-1.5">
          {MONTHS.map((m, idx) => (
            <span
              key={m.label}
              className={`flex-1 text-center text-[9.5px] font-medium transition-colors ${
                idx <= activeIndex ? 'text-white/75' : 'text-white/35'
              }`}
            >
              {m.label}
            </span>
          ))}
        </div>

        {/* Floating VAT REGISTRATION TRN Card */}
        <div
          className={`pointer-events-none absolute -top-16 right-0 z-10 w-[205px] rounded-xl border border-[#18BDEB]/35 bg-[#061535]/90 p-3.5 shadow-[0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-500 ${
            showTrnCard
              ? 'translate-y-0 scale-100 opacity-100'
              : 'translate-y-3 scale-95 opacity-0'
          }`}
        >
          <div className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#18BDEB]">
            VAT REGISTRATION
          </div>
          <div className="mt-2 flex items-center justify-between gap-2 text-[11px]">
            <span className="text-white/55">TRN</span>
            <span className="font-mono font-bold tracking-wider text-white">
              100 3451 5296 0741
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between gap-2 text-[10.5px]">
            <span className="text-white/55">Effective from</span>
            <span className="font-semibold text-white">1 Oct 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}
