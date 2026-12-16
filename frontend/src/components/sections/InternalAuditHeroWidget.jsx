import { useEffect, useState } from 'react';
import { Check, ShieldCheck, X } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/helpers';

// 6 nodes along the U-turn path (in 440x185 SVG viewBox)
const TRACK_NODES = [
  {
    id: 'request',
    label: 'Request',
    x: 42,
    y: 28,
    labelPos: 'top',
    progressAt: 0.05,
    title: 'Purchase request',
    desc: 'Requisition raised against approved budget',
    rightLabel: 'Budget & vendor checked',
    badgeType: 'EFFECTIVE',
  },
  {
    id: 'approval',
    label: 'Approval',
    x: 205,
    y: 28,
    labelPos: 'top',
    progressAt: 0.24,
    icon: 'check',
    iconLabel: 'Approval limits',
    title: 'Approval limits',
    desc: 'Signed within board delegation of authority',
    rightLabel: 'Dual threshold met',
    badgeType: 'EFFECTIVE',
  },
  {
    id: 'order',
    label: 'Order',
    x: 356,
    y: 28,
    labelPos: 'top',
    progressAt: 0.44,
    icon: 'risk',
    iconLabel: 'Segregation of duties',
    title: 'Segregation of duties',
    desc: 'Same user raised and approved the order',
    rightLabel: 'Control exception logged',
    badgeType: 'HIGH RISK',
  },
  {
    id: 'goods',
    label: 'Goods received',
    x: 356,
    y: 172,
    labelPos: 'bottom',
    progressAt: 0.64,
    title: 'Goods received',
    desc: 'Delivery note matched to physical count',
    rightLabel: 'Warehouse sign-off on file',
    badgeType: 'EFFECTIVE',
  },
  {
    id: 'invoice',
    label: 'Invoice',
    x: 205,
    y: 172,
    labelPos: 'bottom',
    progressAt: 0.80,
    icon: 'shield',
    iconLabel: 'Three-way match',
    title: 'Three-way match',
    desc: 'No invoice paid without a receipt',
    rightLabel: 'Order, receipt and invoice agreed',
    badgeType: 'EFFECTIVE',
  },
  {
    id: 'payment',
    label: 'Payment',
    x: 42,
    y: 172,
    labelPos: 'bottom',
    progressAt: 0.96,
    icon: 'shield',
    iconLabel: 'Payment authorisation',
    title: 'Payment authorisation',
    desc: 'Bank release verified before transfer',
    rightLabel: 'Dual bank sign-off',
    badgeType: 'EFFECTIVE',
  },
];

// Continuous U-turn path: Request -> Approval -> Order -> smooth right semicircle -> Goods received -> Invoice -> Payment
const U_PATH = 'M 42 28 L 356 28 A 72 72 0 0 1 356 172 L 42 172';
const APPROX_PATH_LEN = 854;

/**
 * Animated U-turn procure-to-pay control loop matching EBS Internal Audit hero.
 */
export default function InternalAuditHeroWidget() {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const CYCLE_MS = 7800;
    const HOLD_MS = 3200;
    const TOTAL_MS = CYCLE_MS + HOLD_MS;
    let startTime = 0;
    let rafId = 0;

    const step = (now) => {
      if (!startTime) startTime = now;
      const elapsed = (now - startTime) % TOTAL_MS;
      if (elapsed >= CYCLE_MS) {
        setProgress(1);
      } else {
        setProgress(elapsed / CYCLE_MS);
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const showSummary = hoveredIdx === null && progress >= 0.96;

  // Determine current active node based on hover or progress
  let activeIdx = 0;
  if (hoveredIdx !== null) {
    activeIdx = hoveredIdx;
  } else {
    for (let i = TRACK_NODES.length - 1; i >= 0; i -= 1) {
      if (progress >= TRACK_NODES[i].progressAt) {
        activeIdx = i;
        break;
      }
    }
  }

  const activeNode = TRACK_NODES[activeIdx];
  const dashOffset = APPROX_PATH_LEN * (1 - progress);

  return (
    <div
      className="relative z-10"
      onMouseLeave={() => setHoveredIdx(null)}
    >
      {/* U-Turn SVG Track directly over hero */}
      <div className="relative mx-auto max-w-[460px]">
        <svg
          viewBox="0 0 440 212"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Internal audit procure-to-pay control testing loop"
        >
          <defs>
            <linearGradient id="iaTrackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#18BDEB" />
              <stop offset="55%" stopColor="#6BE2FF" />
              <stop offset="100%" stopColor="#18BDEB" />
            </linearGradient>
            <filter id="iaGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Base Inactive Track */}
          <path
            d={U_PATH}
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Animated Glowing Cyan Progress Track */}
          <path
            d={U_PATH}
            fill="none"
            stroke="url(#iaTrackGrad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeDasharray={APPROX_PATH_LEN}
            strokeDashoffset={dashOffset}
            filter="url(#iaGlow)"
          />

          {/* 6 Interactive Track Nodes */}
          {TRACK_NODES.map((node, idx) => {
            const reached = progress >= node.progressAt;
            const isCurrent = idx === activeIdx;
            const labelY = node.labelPos === 'top' ? node.y - 14 : node.y + 20;

            return (
              <g
                key={node.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(idx)}
              >
                {/* Invisible generous hit target */}
                <circle cx={node.x} cy={node.y} r="18" fill="transparent" />

                <text
                  x={node.x}
                  y={labelY}
                  textAnchor="middle"
                  fill={isCurrent ? '#FFFFFF' : 'rgba(255,255,255,0.7)'}
                  fontSize="9.5"
                  fontWeight={isCurrent ? '800' : '600'}
                  fontFamily="Montserrat, sans-serif"
                >
                  {node.label}
                </text>

                {isCurrent && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="9"
                    fill="#18BDEB"
                    fillOpacity="0.28"
                  />
                )}

                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isCurrent ? '5.2' : '4.2'}
                  fill={reached || isCurrent ? '#6BE2FF' : '#061838'}
                  stroke={isCurrent ? '#FFFFFF' : reached ? '#18BDEB' : 'rgba(255,255,255,0.3)'}
                  strokeWidth="1.8"
                />
              </g>
            );
          })}
        </svg>

        {/* Control Icons Overlay (Approval limits, Segregation of duties, Three-way match, Payment auth) */}
        {/* Top-mid: Approval limits */}
        <div className="pointer-events-none absolute top-[20%] left-[46.5%] -translate-x-1/2 flex flex-col items-center">
          <span
            className={cn(
              'flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300',
              progress >= 0.24
                ? 'border-[#18BDEB]/80 bg-[#18BDEB]/20 text-[#6BE2FF]'
                : 'border-white/20 bg-white/5 text-white/40'
            )}
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.8} aria-hidden="true" />
          </span>
          <span className="mt-1 text-[9px] font-medium text-white/60 whitespace-nowrap">
            Approval limits
          </span>
        </div>

        {/* Top-right: Segregation of duties (Warning X) */}
        <div className="pointer-events-none absolute top-[20%] left-[80.8%] -translate-x-1/2 flex flex-col items-center">
          <span
            className={cn(
              'flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300',
              progress >= 0.44
                ? 'border-[#FF7B7B]/85 bg-[#FF7B7B]/20 text-[#FF8F8F]'
                : 'border-white/20 bg-white/5 text-white/40'
            )}
          >
            <X className="h-3.5 w-3.5" strokeWidth={2.8} aria-hidden="true" />
          </span>
          <span className="mt-1 text-[9px] font-medium text-white/60 whitespace-nowrap">
            Segregation of duties
          </span>
        </div>

        {/* Bottom-left: Payment authorisation */}
        <div className="pointer-events-none absolute bottom-[24%] left-[9.5%] -translate-x-1/2 flex flex-col items-center">
          <span className="mb-1 text-[9px] font-medium text-white/60 whitespace-nowrap">
            Payment authorisation
          </span>
          <span
            className={cn(
              'flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300',
              progress >= 0.96
                ? 'border-[#18BDEB]/80 bg-[#18BDEB]/20 text-[#6BE2FF]'
                : 'border-white/20 bg-white/5 text-white/40'
            )}
          >
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          </span>
        </div>

        {/* Bottom-mid: Three-way match */}
        <div className="pointer-events-none absolute bottom-[24%] left-[46.5%] -translate-x-1/2 flex flex-col items-center">
          <span className="mb-1 text-[9px] font-medium text-white/60 whitespace-nowrap">
            Three-way match
          </span>
          <span
            className={cn(
              'flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300',
              progress >= 0.8
                ? 'border-[#18BDEB]/80 bg-[#18BDEB]/20 text-[#6BE2FF]'
                : 'border-white/20 bg-white/5 text-white/40'
            )}
          >
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* Bottom Readout Card: Step-by-Step Control Status OR Final "Findings, ranked by risk" */}
      <div className="mx-auto mt-4 max-w-[460px] rounded-xl border border-white/14 bg-[#061838]/85 px-4 py-3.5 backdrop-blur-md">
        {showSummary ? (
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11.5px] font-extrabold text-white">
                Findings, ranked by risk
              </span>
              <span className="text-[9.5px] font-medium text-white/50">
                To the audit committee
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              <div className="flex items-center gap-2 text-[10px]">
                <span className="rounded bg-[#FF7B7B]/20 px-1.5 py-0.5 text-[8.5px] font-extrabold text-[#FF9494]">
                  HIGH RISK
                </span>
                <span className="text-white/80">Segregation of duties</span>
              </div>
              <div className="flex items-center gap-2 text-[10px]">
                <span className="rounded bg-[#18BDEB]/18 px-1.5 py-0.5 text-[8.5px] font-extrabold text-[#6BE2FF]">
                  EFFECTIVE
                </span>
                <span className="text-white/80">Three-way match</span>
              </div>
              <div className="flex items-center gap-2 text-[10px]">
                <span className="rounded bg-[#18BDEB]/18 px-1.5 py-0.5 text-[8.5px] font-extrabold text-[#6BE2FF]">
                  EFFECTIVE
                </span>
                <span className="text-white/80">Approval limits</span>
              </div>
              <div className="flex items-center gap-2 text-[10px]">
                <span className="rounded bg-[#18BDEB]/18 px-1.5 py-0.5 text-[8.5px] font-extrabold text-[#6BE2FF]">
                  EFFECTIVE
                </span>
                <span className="text-white/80">Payment authorisation</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-xs font-extrabold text-white">{activeNode.title}</div>
              <div className="mt-0.5 text-[10.5px] text-white/62">{activeNode.desc}</div>
            </div>

            <div className="text-right shrink-0">
              <div className="text-[9.5px] font-medium text-white/50">
                {activeNode.rightLabel}
              </div>
              <span
                className={cn(
                  'mt-1 inline-block rounded px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider',
                  activeNode.badgeType === 'HIGH RISK'
                    ? 'bg-[#FF7B7B]/20 text-[#FF9494]'
                    : 'bg-[#18BDEB]/18 text-[#6BE2FF]'
                )}
              >
                {activeNode.badgeType}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
