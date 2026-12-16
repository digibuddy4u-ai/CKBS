import { useEffect, useMemo, useRef, useState } from 'react';
import { animationConfig } from '../../config/animationConfig';
import { heroOrbitServices } from '../../data/services';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { lerp } from '../../utils/animationUtils';
import CenterLogo from './CenterLogo';
import OrbitParticles from './OrbitParticles';
import OrbitRing from './OrbitRing';
import OrbitServiceCard from './OrbitServiceCard';

/**
 * Interactive dual-ring orbital service ecosystem.
 * - On desktop (>=1024px): outer ring rotates clockwise (54s) and inner ring rotates
 *   counter-clockwise (38s), with continuous particle/comet flow and hover slowdown.
 * - On tablet/mobile (<1024px): uses a simpler, collision-free synchronized harmonic
 *   motion on staggered radii so service pills never overlap, clip, or touch the hub.
 */
export default function HeroOrbit({ stageRef }) {
  const containerRef = useRef(null);
  const outerRefs = useRef([]);
  const innerRefs = useRef([]);
  const sparkRefs = useRef([]);
  const cometRefs = useRef([]);

  const isHoverHoveredRef = useRef(false);
  const [hoveredService, setHoveredService] = useState(null);
  const [stageSize, setStageSize] = useState({ width: 640, height: 600 });

  const reducedMotion = useReducedMotion();
  const isCompact = useMediaQuery('(max-width: 639px)');
  const isSmallScreen = useMediaQuery('(max-width: 1023px)');

  const sparkCount = isCompact
    ? animationConfig.orbit.sparkCountMobile
    : animationConfig.orbit.sparkCountDesktop;
  const cometCount = isCompact
    ? animationConfig.orbit.cometCountMobile
    : animationConfig.orbit.cometCountDesktop;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const geometry = useMemo(() => {
    const { width, height } = stageSize;
    const cx = width / 2;
    const cy = height / 2;

    if (isCompact) {
      // Safe mobile ellipse leaving full horizontal clearance around hub and between rings
      const outerRx = Math.max(82, Math.min(cx - 56, 140));
      const outerRy = Math.max(142, Math.min(cy - 18, 174));
      const innerRx = Math.max(76, Math.min(outerRx * 0.84, 112));
      const innerRy = Math.max(78, outerRy * 0.52);
      const accentR = Math.max(38, Math.min(innerRx, innerRy) * 0.68);
      return { width, height, cx, cy, outerRx, outerRy, innerRx, innerRy, accentR };
    }

    const minSide = Math.min(width, height);
    const outerR = Math.min(minSide * 0.46, width / 2 - 62);
    const innerR = outerR * 0.47;
    const accentR = Math.max(58, innerR * 0.65);

    return {
      width,
      height,
      cx,
      cy,
      outerRx: outerR,
      outerRy: outerR,
      innerRx: innerR,
      innerRy: innerR,
      accentR,
    };
  }, [stageSize, isCompact]);

  useEffect(() => {
    const { width, cx, cy, outerRx, outerRy, innerRx, innerRy } = geometry;
    const {
      outerDurationSeconds,
      innerDurationSeconds,
      hoverSlowFactor,
      floatAmplitudePx,
    } = animationConfig.orbit;

    const outerDegPerSec = 360 / outerDurationSeconds;
    const innerDegPerSec = -360 / innerDurationSeconds;

    let outerAngleOffset = 0;
    let innerAngleOffset = 0;
    let speedMultiplier = 1;
    let lastTime = performance.now();
    let rafId = 0;

    // On mobile/tablet, keep outer & inner pills in staggered non-overlapping quadrants.
    const isUltraCompact = width < 340;
    const compactOuterAngles = isUltraCompact ? [-90, 42, 90, -138] : [-56, 56, 124, 236];
    const compactInnerAngles = isUltraCompact ? [-34, 38, 144, -144] : [0, 90, 180, -90];

    const placePositions = (now, dtSec) => {
      const targetSpeed = isHoverHoveredRef.current ? hoverSlowFactor : 1;
      speedMultiplier = lerp(speedMultiplier, targetSpeed, 0.08);

      const elapsedSec = now * 0.001;
      const floatAmp = reducedMotion ? 0 : isCompact ? 1.5 : floatAmplitudePx;

      if (!reducedMotion) {
        if (isSmallScreen) {
          const sway = Math.sin(elapsedSec * 0.45) * (isUltraCompact ? 3 : 6);
          outerAngleOffset = sway;
          innerAngleOffset = sway;
        } else {
          outerAngleOffset += outerDegPerSec * dtSec * speedMultiplier;
          innerAngleOffset += innerDegPerSec * dtSec * speedMultiplier;
        }
      }

      heroOrbitServices.outerRing.forEach((service, idx) => {
        const el = outerRefs.current[idx];
        if (!el) return;
        const baseAngle = isSmallScreen
          ? compactOuterAngles[idx]
          : service.initialAngleDeg - 18;
        const rad = ((baseAngle + outerAngleOffset) * Math.PI) / 180;
        const floatY = Math.sin(elapsedSec * 1.4 + idx * 1.6) * floatAmp;
        const rawX = cx + Math.cos(rad) * outerRx;
        const clampedX = isCompact
          ? Math.max(66, Math.min(width - 66, rawX))
          : rawX;
        const y = cy + Math.sin(rad) * outerRy + floatY;
        el.style.transform = `translate3d(${clampedX.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      });

      heroOrbitServices.innerRing.forEach((service, idx) => {
        const el = innerRefs.current[idx];
        if (!el) return;
        const baseAngle = isSmallScreen
          ? compactInnerAngles[idx]
          : service.initialAngleDeg + 18;
        const rad = ((baseAngle + innerAngleOffset) * Math.PI) / 180;
        const floatY = Math.cos(elapsedSec * 1.6 + idx * 1.4) * (floatAmp * 0.7);
        const rawX = cx + Math.cos(rad) * innerRx;
        const clampedX = isCompact
          ? Math.max(48, Math.min(width - 48, rawX))
          : rawX;
        const y = cy + Math.sin(rad) * innerRy + floatY;
        el.style.transform = `translate3d(${clampedX.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      });

      if (!reducedMotion) {
        const sparkBase = elapsedSec * 18;
        for (let i = 0; i < sparkCount; i += 1) {
          const el = sparkRefs.current[i];
          if (!el) continue;
          const isOuterSpark = i % 2 === 0;
          const baseDeg = i * (360 / sparkCount);
          const angle = baseDeg + (isOuterSpark ? sparkBase : -sparkBase * 1.25);
          const rad = (angle * Math.PI) / 180;
          const rx = isOuterSpark ? outerRx : innerRx;
          const ry = isOuterSpark ? outerRy : innerRy;
          const x = cx + Math.cos(rad) * rx;
          const y = cy + Math.sin(rad) * ry;
          el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        }

        for (let c = 0; c < cometCount; c += 1) {
          const beads = cometRefs.current[c];
          if (!beads) continue;
          const isOuterComet = c === 0;
          const baseAngle = isOuterComet ? sparkBase * 1.3 + 25 : -sparkBase * 1.5 + 140;
          const dir = isOuterComet ? -1 : 1;
          const rx = isOuterComet ? outerRx : innerRx;
          const ry = isOuterComet ? outerRy : innerRy;

          beads.forEach((bead, stepIdx) => {
            if (!bead) return;
            const rad = ((baseAngle + dir * stepIdx * 2.4) * Math.PI) / 180;
            const x = cx + Math.cos(rad) * rx;
            const y = cy + Math.sin(rad) * ry;
            bead.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
          });
        }
      }
    };

    placePositions(lastTime, 0);

    if (reducedMotion) {
      return undefined;
    }

    const tick = (now) => {
      const dtSec = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      placePositions(now, dtSec);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [geometry, reducedMotion, isCompact, isSmallScreen, sparkCount, cometCount]);

  const handleHover = (service) => {
    isHoverHoveredRef.current = Boolean(service);
    setHoveredService(service);
  };

  return (
    <div
      ref={stageRef}
      className="relative flex w-full flex-col items-center justify-center"
      onMouseEnter={() => {
        isHoverHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoverHoveredRef.current = false;
        setHoveredService(null);
      }}
    >
      <div
        ref={containerRef}
        className="relative w-full max-w-[360px] sm:max-w-[580px] lg:max-w-[680px] xl:max-w-[740px] h-[410px] min-[360px]:h-[370px] sm:h-[520px] lg:h-[580px] xl:h-[620px] select-none"
        aria-label="CKBS Integrated Services Orbital Ecosystem"
      >
        {/* Wide transparent Dubai skyline wireframe backdrop */}
        <img
          data-orbit-skyline
          src="/images/hero/dubai-skyline.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[3%] left-[-20%] z-0 h-[106%] w-[140%] max-w-none object-contain object-bottom opacity-[0.22] sm:opacity-[0.28] select-none will-change-transform"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 88% 92% at 50% 56%, #000 58%, transparent 96%)',
            maskImage:
              'radial-gradient(ellipse 88% 92% at 50% 56%, #000 58%, transparent 96%)',
          }}
        />

        <div data-orbit-rings className="absolute inset-0">
          <OrbitRing
            width={geometry.width}
            height={geometry.height}
            cx={geometry.cx}
            cy={geometry.cy}
            outerRx={geometry.outerRx}
            outerRy={geometry.outerRy}
            innerRx={geometry.innerRx}
            innerRy={geometry.innerRy}
            accentR={geometry.accentR}
            reducedMotion={reducedMotion}
          />
        </div>

        {!reducedMotion && (
          <OrbitParticles
            sparkCount={sparkCount}
            cometCount={cometCount}
            sparkRefs={sparkRefs}
            cometRefs={cometRefs}
          />
        )}

        <div
          data-orbit-center
          className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
        >
          <CenterLogo compact={isCompact} />
        </div>

        {heroOrbitServices.outerRing.map((service, idx) => (
          <OrbitServiceCard
            key={service.id}
            service={service}
            variant="outer"
            compact={isCompact}
            isHot={hoveredService?.id === service.id}
            onHoverChange={handleHover}
            wrapperRef={(el) => {
              outerRefs.current[idx] = el;
            }}
          />
        ))}

        {heroOrbitServices.innerRing.map((service, idx) => (
          <OrbitServiceCard
            key={service.id}
            service={service}
            variant="inner"
            compact={isCompact}
            isHot={hoveredService?.id === service.id}
            onHoverChange={handleHover}
            wrapperRef={(el) => {
              innerRefs.current[idx] = el;
            }}
          />
        ))}
      </div>

      <div className="mt-1 hidden h-6 items-center justify-center sm:flex">
        <p
          aria-live="polite"
          className="text-center text-xs font-medium tracking-wide text-[#6be2ff]/90 transition-opacity duration-200"
          style={{ opacity: hoveredService ? 1 : 0 }}
        >
          {hoveredService
            ? `${hoveredService.label} — ${hoveredService.summary}`
            : 'Hover any service to explore'}
        </p>
      </div>
    </div>
  );
}
