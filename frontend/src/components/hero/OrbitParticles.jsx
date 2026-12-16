/**
 * Renders lightweight DOM spark dots and comet-tail beads in glowing cyan
 * driven directly via refs in HeroOrbit's single rAF loop.
 */
export default function OrbitParticles({
  sparkCount = 6,
  cometCount = 2,
  sparkRefs,
  cometRefs,
}) {
  const trailSteps = [1, 0.85, 0.7, 0.55, 0.4];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* Ambient sparks travelling along rings */}
      {Array.from({ length: sparkCount }).map((_, idx) => (
        <span
          key={`spark-${idx}`}
          ref={(el) => {
            sparkRefs.current[idx] = el;
          }}
          className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#6be2ff] shadow-[0_0_12px_3px_rgba(24,189,235,0.75)] will-change-transform"
        />
      ))}

      {/* Comet trails along orbital paths */}
      {Array.from({ length: cometCount }).map((_, cometIdx) =>
        trailSteps.map((scale, stepIdx) => (
          <span
            key={`comet-${cometIdx}-${stepIdx}`}
            ref={(el) => {
              if (!cometRefs.current[cometIdx]) {
                cometRefs.current[cometIdx] = [];
              }
              cometRefs.current[cometIdx][stepIdx] = el;
            }}
            className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e8fbff] will-change-transform"
            style={{
              width: `${6 * scale}px`,
              height: `${6 * scale}px`,
              opacity: Math.max(0.18, scale * 0.92),
              boxShadow:
                stepIdx === 0
                  ? '0 0 12px 3px rgba(24, 189, 235, 0.9)'
                  : '0 0 6px 1px rgba(24, 189, 235, 0.45)',
            }}
          />
        ))
      )}
    </div>
  );
}
