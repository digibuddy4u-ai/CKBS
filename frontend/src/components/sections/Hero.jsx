import { useEffect, useLayoutEffect, useRef } from 'react';
import { animationConfig } from '../../config/animationConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap } from '../../utils/animationUtils';
import HeroBackground from '../hero/HeroBackground';
import HeroContent from '../hero/HeroContent';
import HeroOrbit from '../hero/HeroOrbit';
import Container from '../ui/Container';

/**
 * Panel 02 — Full-width animated Hero Section with coordinated GSAP entrance timeline,
 * triggered seamlessly right as the ReceiptPreloader curtain clears.
 */
export default function Hero({ headerRef, introReady = true }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const orbitStageRef = useRef(null);
  const hasPlayedRef = useRef(false);
  const reducedMotion = useReducedMotion();

  // Pre-hide hero elements underneath the preloader curtain so they reveal cleanly bottom-to-up
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion || hasPlayedRef.current) return undefined;

    const ctx = gsap.context(() => {
      const eyebrow = section.querySelector('[data-hero-eyebrow]');
      const lines = section.querySelectorAll('[data-hero-line]');
      const desc = section.querySelector('[data-hero-desc]');
      const ctaGroup = section.querySelector('[data-hero-cta]');
      const orbitCenter = section.querySelector('[data-orbit-center]');
      const orbitRings = section.querySelector('[data-orbit-rings]');
      const orbitSkyline = section.querySelector('[data-orbit-skyline]');
      const orbitPills = section.querySelectorAll('[data-orbit-pill]');

      if (bgRef.current) gsap.set(bgRef.current, { opacity: 0 });
      if (eyebrow) gsap.set(eyebrow, { yPercent: 120, opacity: 0 });
      if (lines.length) gsap.set(lines, { yPercent: 120, skewY: 2.2, opacity: 0 });
      if (desc) gsap.set(desc, { yPercent: 105, opacity: 0 });
      if (ctaGroup) gsap.set(ctaGroup.children, { y: 36, opacity: 0 });
      if (orbitSkyline) gsap.set(orbitSkyline, { y: 44, scale: 0.96, opacity: 0 });
      if (orbitCenter) gsap.set(orbitCenter, { scale: 0.72, opacity: 0 });
      if (orbitRings) gsap.set(orbitRings, { scale: 0.88, opacity: 0 });
      if (orbitPills.length) gsap.set(orbitPills, { opacity: 0 });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion || !introReady || hasPlayedRef.current) {
      return undefined;
    }

    hasPlayedRef.current = true;

    const {
      bgDuration,
      headerDuration,
      orbitLogoDuration,
      orbitRingDuration,
      orbitPillStagger,
    } = animationConfig.heroEntrance;

    const ctx = gsap.context(() => {
      const eyebrow = section.querySelector('[data-hero-eyebrow]');
      const lines = section.querySelectorAll('[data-hero-line]');
      const desc = section.querySelector('[data-hero-desc]');
      const ctaGroup = section.querySelector('[data-hero-cta]');
      const orbitCenter = section.querySelector('[data-orbit-center]');
      const orbitRings = section.querySelector('[data-orbit-rings]');
      const orbitSkyline = section.querySelector('[data-orbit-skyline]');
      const orbitPills = section.querySelectorAll('[data-orbit-pill]');

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (bgRef.current) {
        tl.to(bgRef.current, { opacity: 1, duration: bgDuration }, 0);
      }

      if (headerRef?.current) {
        tl.fromTo(
          headerRef.current,
          { y: -16, opacity: 0 },
          { y: 0, opacity: 1, duration: Math.max(headerDuration, 0.75), clearProps: 'transform' },
          0.08
        );
      }

      if (eyebrow) {
        tl.to(
          eyebrow,
          { yPercent: 0, opacity: 1, duration: 0.85, ease: 'power3.out', clearProps: 'transform' },
          0.1
        );
      }

      if (lines.length) {
        tl.to(
          lines,
          {
            yPercent: 0,
            skewY: 0,
            opacity: 1,
            duration: 1.18,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.2
        );
      }

      if (desc) {
        tl.to(
          desc,
          { yPercent: 0, opacity: 1, duration: 1.05, ease: 'power3.out', clearProps: 'transform' },
          0.62
        );
      }

      if (ctaGroup) {
        tl.to(
          ctaGroup.children,
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.14, ease: 'power3.out', clearProps: 'transform' },
          0.84
        );
      }

      if (orbitSkyline) {
        const targetOpacity = window.innerWidth < 640 ? 0.22 : 0.28;
        tl.to(
          orbitSkyline,
          { y: 0, scale: 1, opacity: targetOpacity, duration: 1.45, ease: 'power3.out', clearProps: 'transform' },
          0.18
        );
      }

      if (orbitCenter) {
        tl.to(
          orbitCenter,
          { scale: 1, opacity: 1, duration: orbitLogoDuration, ease: 'back.out(1.4)' },
          0.46
        );
      }

      if (orbitRings) {
        tl.to(
          orbitRings,
          { scale: 1, opacity: 1, duration: orbitRingDuration },
          0.6
        );
      }

      if (orbitPills.length) {
        tl.to(
          orbitPills,
          { opacity: 1, duration: 0.48, stagger: orbitPillStagger },
          0.74
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [headerRef, introReady, reducedMotion]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[88svh] w-full items-center overflow-hidden bg-[#061535] pt-[92px] pb-14 sm:pt-[106px] sm:pb-18 lg:pt-[114px] lg:pb-20"
    >
      {/* Background gradient + Three.js digital particle wave */}
      <HeroBackground bgRef={bgRef} />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-6 xl:gap-10">
          {/* Left Column (~45%): Headline, Description, CTAs */}
          <HeroContent />

          {/* Right Column (~55%): Orbital Service Ecosystem */}
          <div className="flex w-full items-center justify-center">
            <HeroOrbit stageRef={orbitStageRef} />
          </div>
        </div>
      </Container>
    </section>
  );
}
