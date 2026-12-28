import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { siteConfig } from '../../config/siteConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap } from '../../utils/animationUtils';

const RECEIPT_ITEMS = [
  { label: 'Books', status: 'closed' },
  { label: 'Accounts', status: 'audited' },
  { label: 'VAT return', status: 'filed' },
  { label: 'Corporate tax', status: 'filed' },
];

/**
 * Thermal Receipt Printer Intro Transition inspired by ebs.ae.
 * Plays cleanly on every initial visit and every page refresh (unless prefers-reduced-motion),
 * styled in CKBS's white & minimal warm-orange theme with original logo.
 */
export default function ReceiptPreloader({ onHeroStart, onComplete }) {
  const reducedMotion = useReducedMotion();
  const isBackForward =
    typeof performance !== 'undefined' &&
    performance.getEntriesByType?.('navigation')?.[0]?.type === 'back_forward';
  const shouldSkip = reducedMotion || isBackForward;
  const [dismissed, setDismissed] = useState(() => shouldSkip);
  const [torn, setTorn] = useState(false);

  const rootRef = useRef(null);
  const slotRef = useRef(null);
  const wrapRef = useRef(null);
  const paperRef = useRef(null);
  const stampRef = useRef(null);
  const pathRef = useRef(null);
  const totalPctRef = useRef(null);
  const checkRefs = useRef([]);

  const { dateStr, timeStr } = useMemo(() => {
    const now = new Date();
    const dateFormatter = new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      timeZone: 'Asia/Dubai',
    });
    const timeFormatter = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Dubai',
    });
    return {
      dateStr: dateFormatter.format(now),
      timeStr: `${timeFormatter.format(now)} GST`,
    };
  }, []);

  useEffect(() => {
    if (shouldSkip) {
      onHeroStart?.();
      onComplete?.();
    }
  }, [shouldSkip, onHeroStart, onComplete]);

  useLayoutEffect(() => {
    if (shouldSkip || dismissed) return undefined;

    const wrap = wrapRef.current;
    const paper = paperRef.current;
    const slot = slotRef.current;
    const stamp = stampRef.current;
    const path = pathRef.current;
    if (!wrap || !paper || !slot || !stamp || !path) return undefined;

    let cancelled = false;
    let rafId = 0;

    // Pause Lenis/scroll cleanly while curtain plays
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const fullHeight = paper.scrollHeight;
      const lines = [...paper.querySelectorAll('[data-line]')];
      const lineCount = lines.length;
      const checks = checkRefs.current.filter(Boolean);

      const lineThresholds = lines.map((el) => el.offsetTop + el.offsetHeight - 6);
      const checkThresholds = checks.map((el) => {
        const row = el.closest('[data-line]');
        return row ? row.offsetTop + 14 : 0;
      });

      const navType = performance.getEntriesByType?.('navigation')?.[0]?.type;
      const isRefresh = navType === 'reload';
      // Keep the preloader fast on both refresh and initial load
      const holdAfterStamp = isRefresh ? 0 : 0.45;

      const tl = gsap.timeline({ paused: true });

      // Stage 1: Fast pulsed thermal receipt feed downward
      const feedState = { progress: 0 };
      tl.to(
        feedState,
        {
          progress: 1,
          duration: 0.42,
          ease: 'none',
          onUpdate: () => {
            const p = feedState.progress;
            const pulse =
              p - (Math.sin(p * lineCount * Math.PI * 2) / (lineCount * Math.PI * 2)) * 0.85;
            const currentH = Math.max(0, Math.min(fullHeight, fullHeight * pulse));
            wrap.style.height = `${currentH.toFixed(1)}px`;

            lineThresholds.forEach((th, idx) => {
              const lineEl = lines[idx];
              if (lineEl) {
                lineEl.setAttribute('data-on', currentH >= th ? 'true' : 'false');
              }
            });

            checkThresholds.forEach((th, idx) => {
              const checkEl = checks[idx];
              if (checkEl) {
                checkEl.setAttribute('data-on', currentH >= th ? 'true' : 'false');
              }
            });

            if (totalPctRef.current) {
              const pct = Math.min(100, Math.round(p * 100));
              totalPctRef.current.textContent = `${String(pct).padStart(3, '0')}%`;
            }
          },
        },
        0.05
      );

      // Stage 2: "IN ORDER" stamp slam
      tl.fromTo(
        stamp,
        { autoAlpha: 0, scale: 1.6, rotate: -14 },
        { autoAlpha: 1, scale: 1, rotate: -6, duration: 0.16, ease: 'back.out(2.4)' },
        0.48
      );

      // Stage 3: Paper nudge + serrated tear
      tl.to(
        paper,
        { y: 10, rotate: -2.2, duration: 0.06, ease: 'power2.out' },
        0.65 + holdAfterStamp
      );
      tl.call(() => setTorn(true), null, 0.68 + holdAfterStamp);

      // Stage 4: Receipt drops down off screen & printer slot fades up
      tl.to(
        wrap,
        { y: '110vh', rotate: 7, duration: 0.28, ease: 'power2.in' },
        0.7 + holdAfterStamp
      );
      tl.to(
        slot,
        { autoAlpha: 0, y: -10, duration: 0.16, ease: 'power2.in' },
        0.74 + holdAfterStamp
      );

      // Stage 5: Curved curtain arch wipe upward
      const curveArch = { v: 100, q: 100 };
      tl.to(
        curveArch,
        {
          v: 55,
          q: 105,
          duration: 0.18,
          ease: 'power3.in',
          onUpdate: () => {
            path.setAttribute(
              'd',
              `M0 0 V${curveArch.v.toFixed(1)} Q50 ${curveArch.q.toFixed(1)} 100 ${curveArch.v.toFixed(1)} V0 Z`
            );
          },
        },
        0.78 + holdAfterStamp
      );

      // Trigger Hero entrance right as curtain arch clears across viewport
      tl.call(
        () => {
          document.body.style.overflow = '';
          onHeroStart?.();
        },
        null,
        1.28 + holdAfterStamp
      );

      tl.to(
        curveArch,
        {
          v: 0,
          q: 0,
          duration: 0.24,
          ease: 'power3.out',
          onUpdate: () => {
            path.setAttribute(
              'd',
              `M0 0 V${curveArch.v.toFixed(1)} Q50 ${curveArch.q.toFixed(1)} 100 ${curveArch.v.toFixed(1)} V0 Z`
            );
          },
        },
        1.22 + holdAfterStamp
      );

      tl.call(
        () => {
          setDismissed(true);
          onComplete?.();
        },
        null,
        1.48 + holdAfterStamp
      );

      // Wait briefly for fonts (max 250ms), then drive timeline smoothly with rAF
      const startDriver = () => {
        if (cancelled) return;
        const startTime = performance.now();
        const totalDur = tl.duration();

        const step = (now) => {
          if (cancelled) return;
          const elapsed = (now - startTime) / 1000;
          tl.time(Math.min(elapsed, totalDur));
          if (elapsed < totalDur) {
            rafId = requestAnimationFrame(step);
          }
        };

        rafId = requestAnimationFrame(step);
      };

      const fontWait = document.fonts?.ready || Promise.resolve();
      Promise.race([
        fontWait,
        new Promise((resolve) => setTimeout(resolve, 100)),
      ]).then(startDriver);
    }, rootRef);

    // Safety fallback so content is never trapped
    const navEntry = performance.getEntriesByType?.('navigation')?.[0]?.type;
    const safetyTimer = setTimeout(() => {
      document.body.style.overflow = '';
      onHeroStart?.();
      setDismissed(true);
      onComplete?.();
    }, navEntry === 'reload' ? 3200 : 5200);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(safetyTimer);
      document.body.style.overflow = '';
      ctx.revert();
    };
  }, [shouldSkip, dismissed, onHeroStart, onComplete]);

  if (dismissed || shouldSkip) {
    return null;
  }

  return (
    <div ref={rootRef} className="ckbs-preloader-root" aria-hidden="true">
      {/* Curved Deep Navy Backdrop Curtain */}
      <svg
        className="ckbs-preloader-panel"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ckbs-pl-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#09204A" />
            <stop offset="55%" stopColor="#061535" />
            <stop offset="100%" stopColor="#040D22" />
          </linearGradient>
        </defs>
        <path
          ref={pathRef}
          d="M0 0 V100 Q50 100 100 100 V0 Z"
          fill="url(#ckbs-pl-grad)"
        />
      </svg>

      {/* Receipt Printer Stage */}
      <div className="ckbs-preloader-stage">
        {/* Printer Slot Housing */}
        <div ref={slotRef} className="ckbs-preloader-slot">
          <span className="ckbs-preloader-brandmark">ckbs</span>
          <span className="ckbs-preloader-led" />
        </div>

        {/* Expanding Receipt Feed */}
        <div ref={wrapRef} className="ckbs-preloader-wrap">
          <div
            ref={paperRef}
            data-torn={torn ? 'true' : 'false'}
            className="ckbs-preloader-paper"
          >
            {/* Header Logo */}
            <div data-line className="ckbs-preloader-line flex justify-center pb-2">
              <img
                src={siteConfig.branding.logoDarkSrc}
                alt=""
                className="h-10 w-auto object-contain"
              />
            </div>

            <div data-line className="ckbs-preloader-line text-center font-bold text-[#061535]">
              Chapa Kazi Business Services
            </div>
            <div data-line className="ckbs-preloader-line text-center text-[10.5px] tracking-[0.12em] text-[#4B5D73]">
              ACCOUNTING · TAX · ADVISORY
            </div>

            <div data-line className="ckbs-preloader-line">
              <div className="ckbs-preloader-rule" />
            </div>

            {/* Live Date & GST Time */}
            <div data-line className="ckbs-preloader-line flex items-center justify-between text-[12px] text-[#4B5D73]">
              <span>{dateStr}</span>
              <span>{timeStr}</span>
            </div>

            <div data-line className="ckbs-preloader-line">
              <div className="ckbs-preloader-rule" />
            </div>

            {/* Ledger Status Lines */}
            {RECEIPT_ITEMS.map((item, idx) => (
              <div
                key={item.label}
                data-line
                className="ckbs-preloader-line flex items-baseline"
              >
                <span className="text-[#4B5D73]">{item.label}</span>
                <span className="ckbs-preloader-dots" />
                <span
                  ref={(el) => {
                    checkRefs.current[idx] = el;
                  }}
                  className="ckbs-preloader-check"
                >
                  {item.status}
                </span>
              </div>
            ))}

            <div data-line className="ckbs-preloader-line">
              <div className="ckbs-preloader-rule" />
            </div>

            {/* Total 100% */}
            <div data-line className="ckbs-preloader-line flex items-center justify-between text-[15px] font-extrabold text-[#061535]">
              <span>TOTAL</span>
              <span ref={totalPctRef} className="tabular-nums">
                000%
              </span>
            </div>

            <div data-line className="ckbs-preloader-line">
              <div className="ckbs-preloader-rule" />
            </div>

            {/* IN ORDER Stamp */}
            <div data-line className="ckbs-preloader-line flex justify-center py-2.5">
              <span ref={stampRef} className="ckbs-preloader-stamp">
                IN ORDER
              </span>
            </div>

            {/* Thank you & Barcode */}
            <div data-line className="ckbs-preloader-line text-center text-[11px] tracking-[0.12em] text-[#4B5D73]">
              THANK YOU FOR VISITING
            </div>

            <div data-line className="ckbs-preloader-line">
              <div className="ckbs-preloader-barcode" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
