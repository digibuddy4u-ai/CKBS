import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Water-ripple halftone dot-matrix canvas for service detail heroes.
 * Batches idle dots into a single draw call and pauses the rAF loop
 * when idle or scrolled out of view for 60fps performance.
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
    let isRunning = false;
    let isVisible = true;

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

    const ripples = [];
    const RIPPLE_DURATION = 1650;
    const MAX_RIPPLES = 8;

    const smoothStep = (t) => t * t * (3 - 2 * t);

    const drawFrame = (now) => {
      const t = now * 0.0015;
      pointer.x += (pointer.targetX - pointer.x) * 0.14;
      pointer.y += (pointer.targetY - pointer.y) * 0.14;
      pointer.active += (pointer.targetActive - pointer.active) * 0.09;

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        if (now - ripples[i].birth > RIPPLE_DURATION) {
          ripples.splice(i, 1);
        }
      }

      ctx.clearRect(0, 0, width, height);

      const spacing = width < 640 ? 22 : 19;
      const influenceRadius = width < 640 ? 180 : 250;
      const influenceSq = influenceRadius * influenceRadius;
      const hasPointer = pointer.active > 0.008;

      // Batch all quiet idle dots in one path for minimal CPU/GPU cost
      ctx.fillStyle = 'rgba(22, 138, 200, 0.045)';
      ctx.beginPath();

      const activeDots = [];

      for (let y = spacing * 0.5; y < height; y += spacing) {
        for (let x = spacing * 0.5; x < width; x += spacing) {
          let waterEnergy = 0;
          let displaceX = 0;
          let displaceY = 0;

          if (hasPointer) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < influenceSq) {
              const dist = Math.sqrt(distSq);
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

          for (let i = 0; i < ripples.length; i += 1) {
            const r = ripples[i];
            const age = (now - r.birth) / RIPPLE_DURATION;
            const waveRadius = age * 320;
            const dx = x - r.x;
            const dy = y - r.y;
            const maxReach = waveRadius + 105;
            if (Math.abs(dx) > maxReach || Math.abs(dy) > maxReach) continue;

            const dist = Math.sqrt(dx * dx + dy * dy);
            const delta = dist - waveRadius;

            if (Math.abs(delta) < 105) {
              const fade = (1 - age) * (1 - age);
              const crest = Math.exp(-(delta * delta) / (50 * 50));
              const harmonic = 0.65 + 0.35 * Math.cos(delta * 0.095);
              const wave = crest * harmonic * fade * r.strength;
              waterEnergy += wave * 0.85;

              if (dist > 1) {
                const push = Math.sin(delta * 0.08) * crest * fade * 2.2;
                displaceX += (dx / dist) * push;
                displaceY += (dy / dist) * push;
              }
            }
          }

          if (waterEnergy <= 0.005) {
            ctx.moveTo(x + 1.2, y);
            ctx.arc(x, y, 1.2, 0, Math.PI * 2);
          } else {
            const clamped = Math.min(1, waterEnergy);
            activeDots.push({
              x: x + displaceX,
              y: y + displaceY,
              radius: Math.min(spacing * 0.44, 1.2 + clamped * 5.0),
              energy: clamped,
            });
          }
        }
      }

      ctx.fill();

      // Draw only the energized ripple dots individually
      for (let i = 0; i < activeDots.length; i += 1) {
        const d = activeDots[i];
        const rCol = Math.round(22 + d.energy * 28);
        const gCol = Math.round(138 + d.energy * 52);
        const bCol = Math.round(200 + d.energy * 35);
        const alpha = (0.045 + d.energy * 0.28).toFixed(3);
        ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const startLoop = () => {
      if (isRunning || !isVisible || reducedMotion) return;
      isRunning = true;
      const loop = (now) => {
        if (!isVisible) {
          isRunning = false;
          return;
        }
        drawFrame(now);
        const stillActive = ripples.length > 0 || pointer.active > 0.008 || pointer.targetActive > 0;
        if (stillActive) {
          rafId = requestAnimationFrame(loop);
        } else {
          isRunning = false;
        }
      };
      rafId = requestAnimationFrame(loop);
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(performance.now());
    };

    const spawnRipple = (rx, ry, strength = 1) => {
      ripples.push({ x: rx, y: ry, birth: performance.now(), strength });
      if (ripples.length > MAX_RIPPLES) {
        ripples.shift();
      }
      startLoop();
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
      if (moveDist > 28 || now - pointer.lastRippleTime > 150) {
        spawnRipple(nx, ny, Math.min(1, 0.65 + moveDist / 120));
        pointer.lastRippleX = nx;
        pointer.lastRippleY = ny;
        pointer.lastRippleTime = now;
      } else {
        startLoop();
      }
    };

    const handlePointerDown = (event) => {
      const rect = parent.getBoundingClientRect();
      spawnRipple(event.clientX - rect.left, event.clientY - rect.top, 1.25);
    };

    const handlePointerLeave = () => {
      pointer.targetActive = 0;
    };

    resize();

    if (reducedMotion) {
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && (ripples.length > 0 || pointer.targetActive > 0)) {
          startLoop();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(parent);

    parent.addEventListener('pointermove', handlePointerMove, { passive: true });
    parent.addEventListener('pointerdown', handlePointerDown, { passive: true });
    parent.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', resize);

    return () => {
      isRunning = false;
      cancelAnimationFrame(rafId);
      observer.disconnect();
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
