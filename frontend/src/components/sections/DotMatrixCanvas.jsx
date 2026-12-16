import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Water-ripple halftone dot-matrix canvas for service detail heroes.
 * Keeps the dot grid at very low opacity when idle and spawns smooth,
 * expanding liquid water ripples and a soft cursor wake on pointer movement.
 */
export default function DotMatrixCanvas() {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      targetActive: 0,
      active: 0,
      lastRippleX: -9999,
      lastRippleY: -9999,
      lastRippleTime: 0,
    };

    /** Ring of expanding water-drop ripples spawned by pointer motion */
    const ripples = [];
    const RIPPLE_DURATION = 1900; // ms
    const MAX_RIPPLES = 12;

    const spawnRipple = (rx, ry, strength = 1) => {
      ripples.push({ x: rx, y: ry, birth: performance.now(), strength });
      if (ripples.length > MAX_RIPPLES) {
        ripples.shift();
      }
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (event) => {
      const rect = parent.getBoundingClientRect();
      const nx = event.clientX - rect.left;
      const ny = event.clientY - rect.top;
      pointer.targetX = nx;
      pointer.targetY = ny;
      if (pointer.x < -5000) {
        pointer.x = nx;
        pointer.y = ny;
      }
      pointer.targetActive = 1;

      const now = performance.now();
      const moveDist = Math.hypot(nx - pointer.lastRippleX, ny - pointer.lastRippleY);
      if (moveDist > 26 || now - pointer.lastRippleTime > 140) {
        spawnRipple(nx, ny, Math.min(1, 0.65 + moveDist / 120));
        pointer.lastRippleX = nx;
        pointer.lastRippleY = ny;
        pointer.lastRippleTime = now;
      }
    };

    const handlePointerDown = (event) => {
      const rect = parent.getBoundingClientRect();
      spawnRipple(event.clientX - rect.left, event.clientY - rect.top, 1.25);
    };

    const handlePointerLeave = () => {
      pointer.targetActive = 0;
    };

    const smoothStep = (t) => t * t * (3 - 2 * t);

    const drawFrame = (now) => {
      const t = now * 0.0015;
      pointer.x += (pointer.targetX - pointer.x) * 0.11;
      pointer.y += (pointer.targetY - pointer.y) * 0.11;
      pointer.active += (pointer.targetActive - pointer.active) * 0.07;

      // Prune expired water ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        if (now - ripples[i].birth > RIPPLE_DURATION) {
          ripples.splice(i, 1);
        }
      }

      ctx.clearRect(0, 0, width, height);

      const spacing = width < 640 ? 19 : 16;
      const influenceRadius = width < 640 ? 190 : 270;

      for (let y = spacing * 0.5; y < height; y += spacing) {
        for (let x = spacing * 0.5; x < width; x += spacing) {
          // Very low opacity quiet water surface when idle
          let radius = 1.2;
          let alpha = 0.04;
          let waterEnergy = 0;
          let displaceX = 0;
          let displaceY = 0;

          // 1. Soft liquid cursor wake around current pointer position
          if (pointer.active > 0.005) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < influenceRadius) {
              const linear = 1 - dist / influenceRadius;
              const curved = smoothStep(linear);
              const fluidWave = 0.84 + 0.16 * Math.sin(dist * 0.045 - t * 2.6);
              const wake = curved * fluidWave * pointer.active;
              waterEnergy += wake * 0.72;

              if (dist > 1) {
                const push = Math.sin(dist * 0.05 - t * 3.0) * curved * pointer.active * 1.6;
                displaceX += (dx / dist) * push;
                displaceY += (dy / dist) * push;
              }
            }
          }

          // 2. Expanding concentric water ripples from cursor movement/clicks
          for (let i = 0; i < ripples.length; i += 1) {
            const r = ripples[i];
            const age = (now - r.birth) / RIPPLE_DURATION;
            const waveRadius = age * 340;
            const dx = x - r.x;
            const dy = y - r.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const delta = dist - waveRadius;

            if (Math.abs(delta) < 110) {
              const fade = (1 - age) * (1 - age);
              // Primary water crest + secondary trailing wave
              const crest = Math.exp(-(delta * delta) / (54 * 54));
              const harmonic = 0.65 + 0.35 * Math.cos(delta * 0.095);
              const wave = crest * harmonic * fade * r.strength;
              waterEnergy += wave * 0.85;

              if (dist > 1) {
                const push = Math.sin(delta * 0.08) * crest * fade * 2.4;
                displaceX += (dx / dist) * push;
                displaceY += (dy / dist) * push;
              }
            }
          }

          waterEnergy = Math.min(1, waterEnergy);
          radius += waterEnergy * 5.2;
          alpha += waterEnergy * 0.28;

          // Clamp max radius cleanly below spacing/2 so dots stay crisp circles
          radius = Math.min(spacing * 0.44, radius);

          // Soft, muted royal-to-cyan tone so ripples stay understated behind text
          const rCol = Math.round(22 + waterEnergy * 28);
          const gCol = Math.round(138 + waterEnergy * 52);
          const bCol = Math.round(200 + waterEnergy * 35);

          ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x + displaceX, y + displaceY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    resize();

    if (reducedMotion) {
      drawFrame(0);
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    const loop = (now) => {
      drawFrame(now);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    parent.addEventListener('pointermove', handlePointerMove, { passive: true });
    parent.addEventListener('pointerdown', handlePointerDown, { passive: true });
    parent.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(rafId);
      parent.removeEventListener('pointermove', handlePointerMove);
      parent.removeEventListener('pointerdown', handlePointerDown);
      parent.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
