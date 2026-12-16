import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const HERO_ERAS = [
  {
    year: '2017',
    tag: 'Excise Tax',
    title: 'Foundation of UAE Taxation',
    detail: 'Federal excise framework launched on tobacco, energy & carbonated drinks.',
    stat: 'Oct 2017',
  },
  {
    year: '2018',
    tag: '5% VAT',
    title: 'Introduction of Value Added Tax',
    detail: 'Standard 5% VAT introduced with AED 375,000 mandatory registration threshold.',
    stat: '1 Jan 2018',
  },
  {
    year: '2022',
    tag: 'EmaraTax',
    title: 'Corporate Tax Law & Digital Portal',
    detail: 'Federal Corporate Tax Law issued alongside the integrated EmaraTax platform.',
    stat: 'Dec 2022',
  },
  {
    year: '2023',
    tag: '9% Corporate Tax',
    title: 'Corporate Tax & Small Business Relief',
    detail: '0% up to AED 375,000 taxable income, 9% above, plus AED 3M SME relief.',
    stat: '1 Jun 2023',
  },
  {
    year: '2026',
    tag: 'E-Invoicing Pilot',
    title: 'Digital Tax & Extended SME Support',
    detail: 'E-invoicing pilot began 1 July 2026; SME relief extended through 31 Dec 2029.',
    stat: '1 Jul 2026',
  },
  {
    year: '2027',
    tag: 'E-Invoicing',
    title: 'Mandatory E-Invoicing Rollout',
    detail: 'Phased transition to structured digital invoices via Accredited Service Providers.',
    stat: 'Upcoming',
  },
];

const EASE = [0.22, 1, 0.36, 1];

export default function InsightsHeroWidget({ onSelectYear }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_ERAS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const active = HERO_ERAS[activeIdx];
  const progressPct = ((activeIdx + 1) / HERO_ERAS.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto w-full max-w-[470px] select-none"
    >
      {/* Ambient cyan glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_50%_35%,rgba(24,189,235,0.2),transparent_68%)] blur-xl"
      />

      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#071B42]/90 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-7">
        {/* Header bar */}
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#18BDEB]/30 bg-[#18BDEB]/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
            <Sparkles className="h-3 w-3 text-[#18BDEB]" />
            <span>UAE Tax Timeline</span>
          </div>
          <span className="font-mono text-[11px] font-semibold text-white/55">
            2017 — 2027
          </span>
        </div>

        {/* Animated Curved Trajectory SVG */}
        <div className="relative mt-5">
          <svg
            viewBox="0 0 400 96"
            className="w-full overflow-visible"
            aria-label="UAE taxation evolution curve from 2017 to 2027"
          >
            <defs>
              <linearGradient id="insightsCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#105991" />
                <stop offset="50%" stopColor="#18BDEB" />
                <stop offset="100%" stopColor="#7DD3FC" />
              </linearGradient>
              <filter id="insightsDotGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Base curve */}
            <path
              d="M 20 68 Q 200 10 380 42"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Active progress curve */}
            <motion.path
              d="M 20 68 Q 200 10 380 42"
              fill="none"
              stroke="url(#insightsCurveGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: (activeIdx + 1) / HERO_ERAS.length }}
              transition={{ duration: 0.7, ease: EASE }}
            />

            {/* 6 Era Nodes along the curve */}
            {HERO_ERAS.map((era, idx) => {
              const t = idx / (HERO_ERAS.length - 1);
              const x = (1 - t) * (1 - t) * 20 + 2 * (1 - t) * t * 200 + t * t * 380;
              const y = (1 - t) * (1 - t) * 68 + 2 * (1 - t) * t * 10 + t * t * 42;
              const isCurrent = idx === activeIdx;
              const isPast = idx < activeIdx;

              return (
                <g
                  key={era.year}
                  onClick={() => setActiveIdx(idx)}
                  className="cursor-pointer"
                >
                  {isCurrent && (
                    <motion.circle
                      cx={x}
                      cy={y}
                      initial={{ r: 6, opacity: 0.55 }}
                      animate={{ r: [7, 15, 7], opacity: [0.5, 0.1, 0.5] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      fill="rgba(24,189,235,0.3)"
                    />
                  )}
                  <motion.circle
                    cx={x}
                    cy={y}
                    r={4}
                    initial={{ r: 4 }}
                    animate={{
                      r: isCurrent ? 6.5 : 4,
                      fill: isCurrent ? '#FFFFFF' : isPast ? '#18BDEB' : '#0B2447',
                    }}
                    transition={{ duration: 0.35, ease: EASE }}
                    stroke={isCurrent || isPast ? '#18BDEB' : 'rgba(255,255,255,0.35)'}
                    strokeWidth={isCurrent ? 2.5 : 1.5}
                    filter={isCurrent ? 'url(#insightsDotGlow)' : undefined}
                  />
                  <text
                    x={x}
                    y={y + 22}
                    textAnchor="middle"
                    className={`font-mono text-[10px] font-bold transition-colors duration-300 ${
                      isCurrent ? 'fill-white' : 'fill-white/45'
                    }`}
                  >
                    {era.year}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Active Era Spotlight Card with AnimatePresence */}
        <div className="mt-3 min-h-[164px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.year}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="rounded-2xl border border-white/12 bg-white/[0.05] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#18BDEB]/20 px-2.5 py-0.5 text-[10.5px] font-bold text-[#7DD3FC]">
                  {active.tag}
                </span>
                <span className="font-mono text-[11px] text-white/55">{active.stat}</span>
              </div>

              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="font-mono text-2xl font-bold text-[#18BDEB]">
                  {active.year}
                </span>
                <h3 className="text-base font-bold leading-snug text-white">
                  {active.title}
                </h3>
              </div>

              <p className="mt-2 text-[13px] leading-relaxed text-white/75">
                {active.detail}
              </p>

              {onSelectYear && (
                <button
                  type="button"
                  onClick={() => onSelectYear(active.year)}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-semibold text-[#7DD3FC] transition-colors hover:text-white"
                >
                  <span>Explore {active.year} in timeline</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Progress & Clickable Era Pills */}
        <div className="mt-4">
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#105991] to-[#18BDEB]"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.55, ease: EASE }}
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5">
            {HERO_ERAS.map((era, idx) => (
              <button
                key={era.year}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative cursor-pointer rounded-md px-2 py-1 font-mono text-[10.5px] font-semibold transition-colors duration-200 ${
                  idx === activeIdx
                    ? 'text-[#061535]'
                    : 'text-white/50 hover:bg-white/10 hover:text-white'
                }`}
              >
                {idx === activeIdx && (
                  <motion.span
                    layoutId="heroEraPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-md bg-[#18BDEB]"
                  />
                )}
                <span className="relative z-10">{era.year}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
