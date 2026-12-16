import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/helpers';

const WEEKS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

const SCENARIOS = {
  base: {
    id: 'base',
    label: 'Base case',
    revenue: 'AED 4.2m',
    margin: '38%',
    lowestCash: 'AED 1.1m',
    accent: '#18BDEB',
    gradientTop: 'rgba(24, 189, 235, 0.36)',
    gradientBottom: 'rgba(24, 189, 235, 0.02)',
    // Cash trajectory in AED millions across Weeks 1..13 (lowest at Week 8 = 1.12m)
    points: [1.58, 1.49, 1.39, 1.28, 1.32, 1.23, 1.16, 1.12, 1.18, 1.26, 1.36, 1.46, 1.58],
    highlightWeekIdx: 7, // Week 8
    highlightLabel: 'Week 8 · AED 1.12m',
  },
  downside: {
    id: 'downside',
    label: 'Downside',
    revenue: 'AED 3.6m',
    margin: '33%',
    lowestCash: 'AED 0.42m',
    accent: '#F5A623',
    gradientTop: 'rgba(245, 166, 35, 0.34)',
    gradientBottom: 'rgba(245, 166, 35, 0.02)',
    // Cash trajectory in AED millions across Weeks 1..13 (lowest at Week 10 = 0.42m)
    points: [1.58, 1.40, 1.24, 1.07, 1.01, 0.87, 0.72, 0.59, 0.48, 0.42, 0.47, 0.57, 0.68],
    highlightWeekIdx: 9, // Week 10
    highlightLabel: 'Week 10 · AED 0.42m',
  },
};

const SVG_W = 420;
const SVG_H = 165;
const PAD_L = 34;
const PAD_R = 12;
const PAD_T = 18;
const PAD_B = 18;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = SVG_H - PAD_T - PAD_B;
const Y_MIN = 0.25;
const Y_MAX = 1.7;

function mapX(idx) {
  return PAD_L + (idx / (WEEKS.length - 1)) * PLOT_W;
}

function mapY(val) {
  const norm = (val - Y_MIN) / (Y_MAX - Y_MIN);
  return PAD_T + (1 - norm) * PLOT_H;
}

function buildLinePath(points) {
  return points
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${mapX(i).toFixed(1)} ${mapY(v).toFixed(1)}`)
    .join(' ');
}

function buildAreaPath(points) {
  const line = buildLinePath(points);
  const lastX = mapX(points.length - 1).toFixed(1);
  const firstX = mapX(0).toFixed(1);
  const baseY = (PAD_T + PLOT_H).toFixed(1);
  return `${line} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
}

/**
 * Interactive Board Pack 13-Week Cash Chart with Base case / Downside toggle
 * and smooth morphing SVG transitions for /services/cfo-services hero.
 */
export default function CfoHeroWidget() {
  const reducedMotion = useReducedMotion();
  const [scenarioId, setScenarioId] = useState('base');
  const [userLocked, setUserLocked] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    if (reducedMotion || userLocked) return undefined;
    const timer = setInterval(() => {
      setScenarioId((prev) => (prev === 'base' ? 'downside' : 'base'));
    }, 4600);
    return () => clearInterval(timer);
  }, [reducedMotion, userLocked]);

  const active = SCENARIOS[scenarioId];
  const linePath = buildLinePath(active.points);
  const areaPath = buildAreaPath(active.points);
  const minCashY = mapY(0.4);

  const focusIdx = hoveredIdx !== null ? hoveredIdx : active.highlightWeekIdx;
  const focusVal = active.points[focusIdx];
  const focusX = mapX(focusIdx);
  const focusY = mapY(focusVal);
  const focusLabel =
    hoveredIdx !== null
      ? `Week ${WEEKS[focusIdx]} · AED ${focusVal.toFixed(2)}m`
      : active.highlightLabel;

  const handleSelectScenario = (id) => {
    setUserLocked(true);
    setScenarioId(id);
  };

  return (
    <div className="relative z-10 rounded-2xl border border-white/15 bg-[#061838]/90 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-6">
      {/* Header Row: Title + Base case / Downside Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#6be2ff]">
          Board Pack · 13-Week Cash
        </span>

        <div
          role="tablist"
          aria-label="Cash forecast scenario"
          className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={scenarioId === 'base'}
            onClick={() => handleSelectScenario('base')}
            className={cn(
              'rounded-md px-2.5 py-1 text-[10.5px] font-bold transition-all duration-250 cursor-pointer',
              scenarioId === 'base'
                ? 'bg-[#18BDEB] text-[#061535] shadow-sm'
                : 'text-white/65 hover:text-white'
            )}
          >
            Base case
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scenarioId === 'downside'}
            onClick={() => handleSelectScenario('downside')}
            className={cn(
              'rounded-md px-2.5 py-1 text-[10.5px] font-bold transition-all duration-250 cursor-pointer',
              scenarioId === 'downside'
                ? 'bg-[#F5A623] text-[#061535] shadow-sm'
                : 'text-white/65 hover:text-white'
            )}
          >
            Downside
          </button>
        </div>
      </div>

      {/* 3 KPI Stat Boxes */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
          <div className="text-[9.5px] font-medium text-white/55">Revenue this quarter</div>
          <div className="mt-1 text-sm sm:text-base font-extrabold text-white tabular-nums">
            {active.revenue}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
          <div className="text-[9.5px] font-medium text-white/55">Gross margin</div>
          <div className="mt-1 text-sm sm:text-base font-extrabold text-white tabular-nums">
            {active.margin}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
          <div className="text-[9.5px] font-medium text-white/55">Lowest cash</div>
          <div className="mt-1 text-sm sm:text-base font-extrabold text-white tabular-nums">
            {active.lowestCash}
          </div>
        </div>
      </div>

      {/* Interactive Morphing 13-Week Cash Area Chart */}
      <div className="mt-4">
        <div className="mb-1 text-[9.5px] font-semibold text-white/45">AED m</div>

        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label={`13-week cash forecast chart showing ${active.label}`}
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="cfoCashFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={active.gradientTop} />
              <stop offset="100%" stopColor={active.gradientBottom} />
            </linearGradient>
          </defs>

          {/* Horizontal Y-Axis Gridlines */}
          {[1.5, 1.0, 0.5].map((tick) => {
            const ty = mapY(tick);
            return (
              <g key={tick}>
                <line
                  x1={PAD_L}
                  y1={ty}
                  x2={SVG_W - PAD_R}
                  y2={ty}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />
                <text
                  x={PAD_L - 8}
                  y={ty + 3}
                  textAnchor="end"
                  fill="rgba(255,255,255,0.45)"
                  fontSize="9"
                  fontFamily="Montserrat, sans-serif"
                >
                  {tick.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Minimum Cash Dashed Threshold (AED 0.40m) */}
          <line
            x1={PAD_L}
            y1={minCashY}
            x2={SVG_W - PAD_R}
            y2={minCashY}
            stroke="#FF7B7B"
            strokeOpacity="0.75"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <text
            x={PAD_L + 4}
            y={minCashY + 12}
            fill="rgba(255,255,255,0.65)"
            fontSize="8.5"
            fontWeight="600"
            fontFamily="Montserrat, sans-serif"
          >
            Minimum cash · AED 0.40m
          </text>

          {/* Morphing Gradient Area Fill */}
          <motion.path
            d={areaPath}
            fill="url(#cfoCashFill)"
            animate={{ d: areaPath }}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Morphing Cash Curve Line */}
          <motion.path
            d={linePath}
            fill="none"
            stroke={active.accent}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ d: linePath, stroke: active.accent }}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Vertical Guide Line at Focus Week */}
          <motion.line
            x1={focusX}
            y1={PAD_T}
            x2={focusX}
            y2={PAD_T + PLOT_H}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
            strokeDasharray="3 3"
            animate={{ x1: focusX, x2: focusX }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Focus Point Marker */}
          <motion.circle
            cx={focusX}
            cy={focusY}
            r="4.2"
            fill="#FFFFFF"
            stroke={active.accent}
            strokeWidth="2.2"
            animate={{ cx: focusX, cy: focusY }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* White Pill Tooltip Above Focus Point */}
          <motion.g
            animate={{ x: Math.min(Math.max(focusX, 76), SVG_W - 60), y: Math.max(focusY - 22, 14) }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <rect
              x="-52"
              y="-11"
              width="104"
              height="20"
              rx="10"
              fill="#FFFFFF"
              filter="drop-shadow(0 4px 10px rgba(0,0,0,0.35))"
            />
            <text
              x="0"
              y="2.5"
              textAnchor="middle"
              fill="#061535"
              fontSize="8.5"
              fontWeight="800"
              fontFamily="Montserrat, sans-serif"
            >
              {focusLabel}
            </text>
          </motion.g>

          {/* Invisible Interactive Hover Columns for Weeks 1..13 */}
          {WEEKS.map((wk, idx) => (
            <rect
              key={wk}
              x={mapX(idx) - PLOT_W / 26}
              y={PAD_T}
              width={PLOT_W / 13}
              height={PLOT_H}
              fill="transparent"
              className="cursor-crosshair"
              onMouseEnter={() => setHoveredIdx(idx)}
            />
          ))}
        </svg>

        {/* Bottom Weeks Axis Labels */}
        <div className="mt-1 flex items-center justify-between text-[9px] font-medium text-white/45 pl-2 pr-1">
          <span>Weeks</span>
          <div className="flex flex-1 justify-between pl-4">
            {WEEKS.map((wk) => (
              <span
                key={wk}
                className={cn(
                  'tabular-nums transition-colors',
                  focusIdx + 1 === wk ? 'font-bold text-white' : ''
                )}
              >
                {wk}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
