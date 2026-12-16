import { useMemo, useRef, useState } from 'react';
import { MONTHS_SHORT } from '../../data/deadlines';
import { siteConfig } from '../../config/siteConfig';

const CENTER = 320;
const ARC_RADIUS = 238;

function polarToXY(angleDeg, radius) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER + radius * Math.sin(rad),
  };
}

function describeArc(startDeg, spanDeg, radius) {
  const safeSpan = Math.max(1, Math.min(359.5, spanDeg));
  const start = polarToXY(startDeg, radius);
  const end = polarToXY(startDeg + safeSpan, radius);
  const largeArc = safeSpan > 180 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

const KNURL_TICKS = Array.from({ length: 120 }, (_, i) => i * 3);
const SUB_TICKS = Array.from({ length: 60 }, (_, i) => i * 6);
const HOUR_MARKS = Array.from({ length: 12 }, (_, i) => i * 30);
const WEEK_TICKS = Array.from({ length: 52 }, (_, i) => (i * 360) / 52);

/**
 * Interactive Chronograph Compliance Watch inspired by ebs.ae in CKBS Blue Palette.
 */
export default function DeadlineClock({
  schedule,
  yearEndMonth,
  activeDeadlineId,
  onSelectDeadline,
  onYearEndChange,
  isInView,
}) {
  const wrapRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragDeltaDeg, setDragDeltaDeg] = useState(0);
  const dragRef = useRef({
    active: false,
    startPointerDeg: 0,
    lastDelta: 0,
  });

  // Sync hand negative delays to real local wall-clock time on mount
  const handTiming = useMemo(() => {
    const now = new Date();
    const s = now.getSeconds() + now.getMilliseconds() / 1000;
    const m = now.getMinutes() + s / 60;
    const h = (now.getHours() % 12) + m / 60;
    return {
      secDelay: `-${s.toFixed(2)}s`,
      minDelay: `-${(m * 60).toFixed(2)}s`,
      hourDelay: `-${(h * 3600).toFixed(2)}s`,
    };
  }, []);

  const activeItem =
    schedule.jewels.find((j) => j.id === activeDeadlineId) || schedule.primary;

  const getPointerAngle = (clientX, clientY) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
  };

  const handleBezelPointerDown = (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      active: true,
      startPointerDeg: getPointerAngle(event.clientX, event.clientY),
      lastDelta: 0,
    };
    setIsDragging(true);
    setDragDeltaDeg(0);
  };

  const handleBezelPointerMove = (event) => {
    if (!dragRef.current.active) return;
    const current = getPointerAngle(event.clientX, event.clientY);
    let delta = current - dragRef.current.startPointerDeg;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    dragRef.current.lastDelta = delta;
    setDragDeltaDeg(delta);
  };

  const handleBezelPointerUp = () => {
    if (!dragRef.current.active) return;
    const finalRot = schedule.bezelRotationDeg + dragRef.current.lastDelta;
    dragRef.current.active = false;
    setIsDragging(false);
    setDragDeltaDeg(0);

    // Snap rotation (-k * 30deg) back to closest month (1..12)
    const fyStartIdx = ((Math.round(-finalRot / 30) % 12) + 12) % 12;
    const nextYearEndMonth = fyStartIdx === 0 ? 12 : fyStartIdx;
    if (nextYearEndMonth !== yearEndMonth) {
      onYearEndChange(nextYearEndMonth);
    }
  };

  const currentRotation = schedule.bezelRotationDeg + (isDragging ? dragDeltaDeg : 0);
  const elapsedPath = describeArc(0, schedule.elapsedDeg, ARC_RADIUS);
  const remainingPath = describeArc(
    schedule.todayDisplayDeg,
    schedule.remainingSpanDeg,
    ARC_RADIUS
  );

  return (
    <div
      ref={wrapRef}
      className="ckbs-watch-wrap"
      data-dragging={isDragging}
      data-run={isInView}
    >
      <span className="ckbs-watch-shadow" aria-hidden="true" />
      <span className="ckbs-watch-case" aria-hidden="true" />
      <span className="ckbs-watch-crown" aria-hidden="true" />
      <span className="ckbs-watch-bezel" aria-hidden="true" />
      <span className="ckbs-watch-dial" aria-hidden="true" />

      <svg
        className="ckbs-watch-svg"
        viewBox="0 0 640 640"
        role="img"
        aria-label={`CKBS annual tax and compliance dial. Next deadline: ${schedule.primary.cardTitle} on ${schedule.primary.fullDateLabel}, ${schedule.primary.daysLeft} days remaining.`}
      >
        <defs>
          <linearGradient id="ckbs-yw-steel" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#eef5f9" />
            <stop offset="50.5%" stopColor="#9ab0bc" />
            <stop offset="100%" stopColor="#c9d9e2" />
          </linearGradient>

          <linearGradient id="ckbs-yw-teal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6be2ff" />
            <stop offset="100%" stopColor="#18bdeb" />
          </linearGradient>

          <filter id="ckbs-yw-lume" x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="ckbs-yw-hand" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="3" dy="5" stdDeviation="3.2" floodColor="#020b1d" floodOpacity="0.6" />
          </filter>

          <clipPath id="ckbs-yw-window">
            <rect x="-31" y="-14" width="62" height="28" rx="2.5" />
          </clipPath>
        </defs>

        {/* Outer Steel Bezel Knurling */}
        <g stroke="rgba(6, 21, 53, 0.25)" strokeWidth="1.2">
          {KNURL_TICKS.map((deg) => (
            <line
              key={deg}
              x1="320"
              y1="1.5"
              x2="320"
              y2="7.5"
              transform={`rotate(${deg} 320 320)`}
            />
          ))}
        </g>

        {/* Center Dial Branding: Original White CKBS Logo */}
        <g pointerEvents="none">
          <image
            href={siteConfig.branding.logoLightSrc}
            x="248"
            y="134"
            width="144"
            height="52"
            preserveAspectRatio="xMidYMid meet"
            opacity="0.94"
          />
          <text
            x="320"
            y="198"
            textAnchor="middle"
            fill="rgba(255, 255, 255, 0.78)"
            fontSize="7.4"
            fontWeight="700"
            letterSpacing="2.2"
          >
            ACCOUNTING · TAX · ADVISORY
          </text>
          <text
            x="320"
            y="211"
            textAnchor="middle"
            fill="rgba(107, 226, 255, 0.72)"
            fontSize="6.4"
            fontWeight="600"
            letterSpacing="1.8"
          >
            DUBAI · UNITED ARAB EMIRATES
          </text>
        </g>

        {/* 3 o'clock Date Window */}
        <g transform="translate(466 320)">
          <rect
            x="-34"
            y="-17"
            width="68"
            height="34"
            rx="5"
            fill="#b7c8d2"
            stroke="#596d79"
            strokeWidth="1"
          />
          <rect x="-31" y="-14" width="62" height="28" rx="2.5" fill="#f7fafc" />
          <g clipPath="url(#ckbs-yw-window)">
            <text
              key={activeItem.windowLabel}
              data-roll="true"
              x="0"
              y="4.5"
              textAnchor="middle"
              fill="#061535"
              fontSize="12.5"
              fontWeight="800"
              letterSpacing="0.8"
              className="ckbs-watch-date-text"
            >
              {activeItem.windowLabel}
            </text>
          </g>
        </g>

        {/* 6 o'clock Mechanical Seconds Sub-dial */}
        <g transform="translate(320 462)">
          <circle
            r="49"
            fill="rgba(4, 13, 34, 0.56)"
            stroke="rgba(107, 226, 255, 0.25)"
            strokeWidth="1.2"
          />
          {SUB_TICKS.map((deg, idx) => {
            const major = idx % 5 === 0;
            return (
              <line
                key={deg}
                x1="0"
                y1={major ? -46 : -46}
                x2="0"
                y2={major ? -40 : -42.5}
                stroke={major ? 'rgba(255,255,255,0.68)' : 'rgba(255,255,255,0.28)'}
                strokeWidth={major ? '1.3' : '0.8'}
                transform={`rotate(${deg})`}
              />
            );
          })}
          <text
            x="0"
            y="-28"
            textAnchor="middle"
            fill="rgba(255,255,255,0.72)"
            fontSize="8.5"
            fontWeight="700"
          >
            60
          </text>
          <text
            x="30"
            y="4"
            textAnchor="middle"
            fill="rgba(255,255,255,0.62)"
            fontSize="8.5"
            fontWeight="700"
          >
            20
          </text>
          <text
            x="-30"
            y="4"
            textAnchor="middle"
            fill="rgba(255,255,255,0.62)"
            fontSize="8.5"
            fontWeight="700"
          >
            40
          </text>

          {/* Sweeping Sub-dial Seconds Hand */}
          <g className="ckbs-watch-seconds" style={{ animationDelay: handTiming.secDelay }}>
            <circle r="46" fill="none" />
            <line
              x1="0"
              y1="10"
              x2="0"
              y2="-43"
              stroke="#18bdeb"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle r="3.4" fill="#e9fbff" stroke="#105991" strokeWidth="1" />
          </g>
        </g>

        {/* 12 o'clock Glowing Pip */}
        <path
          d="M320 17l9 15h-18z"
          fill="#e6fcff"
          filter="url(#ckbs-yw-lume)"
        />

        {/* Rotating 12-Month Fiscal Bezel & Dial Indices */}
        <g className="ckbs-watch-year-arrive">
          <g
            className="ckbs-watch-year"
            style={{ '--rot': `${currentRotation}deg` }}
          >
            {MONTHS_SHORT.map((month, idx) => {
              const centerDeg = idx * 30 + 15;
              const isStartMonth = idx === schedule.fyStartMonthIndex;
              const textPos = polarToXY(centerDeg, 285);
              const dotPos = polarToXY(idx * 30, 285);
              return (
                <g key={month}>
                  {idx > 0 && (
                    <circle
                      cx={dotPos.x}
                      cy={dotPos.y}
                      r="1.9"
                      fill="rgba(255, 255, 255, 0.34)"
                    />
                  )}
                  <text
                    x={textPos.x}
                    y={textPos.y + 5}
                    textAnchor="middle"
                    fill={isStartMonth ? '#18bdeb' : 'rgba(255, 255, 255, 0.86)'}
                    fontSize="14.5"
                    fontWeight={isStartMonth ? '800' : '600'}
                    letterSpacing="1.6"
                    transform={`rotate(${centerDeg} ${textPos.x} ${textPos.y})`}
                  >
                    {month}
                  </text>
                </g>
              );
            })}

            {/* 52 Weekly Micro Ticks */}
            <g stroke="rgba(255, 255, 255, 0.22)" strokeWidth="1">
              {WEEK_TICKS.map((deg) => (
                <line
                  key={deg}
                  x1="320"
                  y1="67"
                  x2="320"
                  y2="74"
                  transform={`rotate(${deg} 320 320)`}
                />
              ))}
            </g>

            {/* 12 Applied Steel Hour Indices with Cyan Lume */}
            {HOUR_MARKS.map((deg) => (
              <g key={deg} transform={`rotate(${deg} 320 320)`}>
                <rect
                  x="316.6"
                  y="68"
                  width="6.8"
                  height="26"
                  rx="1.6"
                  fill="url(#ckbs-yw-steel)"
                />
                <rect
                  x="318.6"
                  y="72"
                  width="2.8"
                  height="16"
                  rx="1"
                  fill="#cef8ff"
                />
              </g>
            ))}
          </g>
        </g>

        {/* Live Progress Arcs, Today Triangle & Interactive Deadline Jewels */}
        <g className="ckbs-watch-live">
          {/* Elapsed Fiscal Year Track */}
          <path
            d={elapsedPath}
            pathLength="1"
            fill="none"
            stroke="rgba(255, 255, 255, 0.28)"
            strokeWidth="3"
            strokeLinecap="round"
            className="ckbs-watch-arc-gone"
          />

          {/* Remaining Until Next Deadline Glowing Cyan Arc */}
          <path
            d={remainingPath}
            pathLength="1"
            fill="none"
            stroke="url(#ckbs-yw-teal)"
            strokeWidth="11"
            strokeLinecap="round"
            className="ckbs-watch-arc-left"
            style={{ filter: 'drop-shadow(0 0 7px rgba(24, 189, 235, 0.72))' }}
          />

          {/* Interactive Deadline Jewels */}
          {schedule.jewels.map((jewel) => {
            const pos = polarToXY(jewel.displayDeg, ARC_RADIUS);
            const isSelected = activeItem.id === jewel.id;

            return (
              <g
                key={jewel.id}
                className="ckbs-watch-jewel"
                data-on={isSelected}
                transform={`translate(${pos.x.toFixed(2)} ${pos.y.toFixed(2)})`}
                onMouseEnter={() => onSelectDeadline(jewel.id)}
                onClick={() => onSelectDeadline(jewel.id)}
                role="button"
                tabIndex={0}
                aria-label={`${jewel.cardTitle} due ${jewel.fullDateLabel}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectDeadline(jewel.id);
                  }
                }}
              >
                <circle r="15" fill="transparent" />
                <g
                  className="ckbs-watch-jewel-in"
                  style={{ '--i': jewel.orderIndex }}
                  filter={isSelected ? 'url(#ckbs-yw-lume)' : undefined}
                >
                  {jewel.kind === 'close' && (
                    <rect
                      x="-5.5"
                      y="-5.5"
                      width="11"
                      height="11"
                      rx="2"
                      fill="#dceaf2"
                      stroke="#061535"
                      strokeWidth="1.2"
                    />
                  )}
                  {jewel.kind === 'einvoice' && (
                    <rect
                      x="-5"
                      y="-5"
                      width="10"
                      height="10"
                      rx="1.5"
                      fill="#ffffff"
                      stroke="#105991"
                      strokeWidth="1.2"
                      transform="rotate(45)"
                    />
                  )}
                  {jewel.kind === 'vat' && (
                    <circle
                      r="5.5"
                      fill="#18bdeb"
                      stroke="#061535"
                      strokeWidth="1.2"
                    />
                  )}
                  {jewel.kind === 'ct' && (
                    <circle
                      r="5.5"
                      fill="#061535"
                      stroke="#6be2ff"
                      strokeWidth="2.4"
                    />
                  )}
                </g>
              </g>
            );
          })}

          {/* Today Pointer Triangle */}
          <path
            d="M320 86l-9 -17h18z"
            fill="#ffffff"
            className="ckbs-watch-today"
            filter="url(#ckbs-yw-lume)"
            transform={`rotate(${schedule.todayDisplayDeg.toFixed(2)} 320 320)`}
          />
        </g>

        {/* Faceted Hour Hand */}
        <g
          className="ckbs-watch-hand-set"
          style={{ '--from': '-140deg' }}
        >
          <g
            className="ckbs-watch-hand-hour"
            style={{ animationDelay: handTiming.hourDelay }}
            filter="url(#ckbs-yw-hand)"
          >
            <polygon
              points="320,164 329,320 320,342 311,320"
              fill="url(#ckbs-yw-steel)"
            />
            <rect
              x="317.8"
              y="186"
              width="4.4"
              height="96"
              rx="2"
              fill="#d9fbff"
            />
          </g>
        </g>

        {/* Faceted Minute Hand */}
        <g
          className="ckbs-watch-hand-set"
          style={{ '--from': '-520deg' }}
        >
          <g
            className="ckbs-watch-hand-minute"
            style={{ animationDelay: handTiming.minDelay }}
            filter="url(#ckbs-yw-hand)"
          >
            <polygon
              points="320,104 327.5,320 320,346 312.5,320"
              fill="url(#ckbs-yw-steel)"
            />
            <rect
              x="318.2"
              y="124"
              width="3.6"
              height="152"
              rx="1.8"
              fill="#d9fbff"
            />
          </g>
        </g>

        {/* Center Cap & Pin */}
        <circle
          cx="320"
          cy="320"
          r="13"
          fill="url(#ckbs-yw-steel)"
          stroke="#4d626f"
          strokeWidth="1.2"
        />
        <circle cx="320" cy="320" r="4.5" fill="#061535" />

        {/* Interactive Bezel Drag Ring */}
        <circle
          cx="320"
          cy="320"
          r="285.5"
          fill="none"
          stroke="transparent"
          strokeWidth="48"
          className="ckbs-watch-grip"
          onPointerDown={handleBezelPointerDown}
          onPointerMove={handleBezelPointerMove}
          onPointerUp={handleBezelPointerUp}
          onPointerCancel={handleBezelPointerUp}
        />
      </svg>

      <span className="ckbs-watch-crystal" aria-hidden="true" />
    </div>
  );
}
