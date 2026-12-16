import { lazy, Suspense } from 'react';

const LazyParticleWave = lazy(() => import('./ParticleWave'));

/**
 * Hero ambient deep-navy gradient backdrop + lazy-loaded 3D particle wave layer.
 */
export default function HeroBackground({ bgRef }) {
  return (
    <div
      ref={bgRef}
      aria-hidden="true"
      className="ckbs-hero-surface pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle architectural glow behind right orbital stage */}
      <div
        className="absolute -right-24 top-1/4 h-[520px] w-[520px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(24,189,235,0.28) 0%, rgba(16,89,145,0.12) 50%, transparent 75%)',
        }}
      />

      {/* Lazy Three.js / Canvas particle wave */}
      <Suspense fallback={null}>
        <LazyParticleWave />
      </Suspense>

      {/* Bottom transition vignette into white Achievements shell */}
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(4, 13, 34, 0.55) 100%)',
        }}
      />
    </div>
  );
}
