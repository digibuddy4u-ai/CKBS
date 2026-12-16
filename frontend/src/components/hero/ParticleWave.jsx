import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { animationConfig } from '../../config/animationConfig';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { supportsWebGL } from '../../utils/helpers';

/**
 * Custom Three.js ShaderMaterial Points grid forming an undulating
 * cyan-and-royal-blue 3D wave with subtle desktop pointer parallax.
 */
function WavePoints({ cols, rows, mouseRef, reducedMotion }) {
  const pointsRef = useRef(null);
  const materialRef = useRef(null);

  const { geometry, material } = useMemo(() => {
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const colorMix = new Float32Array(count);

    const width = 18.0;
    const depth = 12.0;

    let i = 0;
    for (let ix = 0; ix < cols; ix += 1) {
      const u = ix / (cols - 1);
      for (let iz = 0; iz < rows; iz += 1) {
        const v = iz / (rows - 1);
        const x = (u - 0.5) * width;
        const z = (v - 0.5) * depth;

        positions[i * 3] = x;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = z;

        scales[i] = 0.72 + (1 - v) * 0.85;
        colorMix[i] = Math.min(1, Math.max(0, u * 0.65 + (1 - v) * 0.45));
        i += 1;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aColorMix', new THREE.BufferAttribute(colorMix, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, animationConfig.particleWave.maxDpr) },
        uColorBlue: { value: new THREE.Color('#105991') },
        uColorCyan: { value: new THREE.Color('#18BDEB') },
      },
      vertexShader: /* glsl */ `
        attribute float aScale;
        attribute float aColorMix;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uPixelRatio;
        varying float vColorMix;
        varying float vAlpha;

        void main() {
          vec3 pos = position;
          float waveA = sin(pos.x * 0.58 + uTime * 0.75) * 0.65;
          float waveB = cos(pos.z * 0.85 - uTime * 0.55) * 0.5;
          float waveC = sin((pos.x + pos.z) * 0.42 + uTime * 0.42) * 0.36;
          float pointerLift = (uMouse.x * pos.x * 0.03) + (uMouse.y * pos.z * 0.03);

          pos.y += waveA + waveB + waveC + pointerLift;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          float dist = max(1.0, -mvPosition.z);
          gl_PointSize = (28.0 * aScale * uPixelRatio) / dist;

          float edgeFade = smoothstep(-8.5, 4.5, pos.x) * smoothstep(6.2, -4.5, pos.z);
          vAlpha = clamp(0.34 + edgeFade * 0.66, 0.1, 0.95);
          vColorMix = clamp(aColorMix + (pos.y * 0.16), 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColorBlue;
        uniform vec3 uColorCyan;
        varying float vColorMix;
        varying float vAlpha;

        void main() {
          vec2 cxy = 2.0 * gl_PointCoord - 1.0;
          float r = dot(cxy, cxy);
          if (r > 1.0) discard;

          float soft = pow(1.0 - r, 1.75);
          vec3 col = mix(uColorBlue, uColorCyan, vColorMix);
          gl_FragColor = vec4(col, soft * vAlpha);
        }
      `,
    });

    return { geometry: geo, material: mat };
  }, [cols, rows]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    if (!reducedMotion) {
      mat.uniforms.uTime.value += delta * animationConfig.particleWave.waveSpeed * 2.2;
    }

    mat.uniforms.uMouse.value.x = THREE.MathUtils.lerp(
      mat.uniforms.uMouse.value.x,
      mouseRef.current.x,
      0.06
    );
    mat.uniforms.uMouse.value.y = THREE.MathUtils.lerp(
      mat.uniforms.uMouse.value.y,
      mouseRef.current.y,
      0.06
    );
  });

  return (
    <points
      ref={pointsRef}
      geometry={geometry}
      position={[2.4, -1.65, -1.7]}
      rotation={[-0.24, -0.34, 0.08]}
    >
      <primitive object={material} ref={materialRef} attach="material" />
    </points>
  );
}

/**
 * Lightweight 2D Canvas fallback when WebGL is unavailable or disabled.
 */
function Canvas2DFallbackWave({ reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const cols = 38;
      const rows = 20;

      for (let ix = 0; ix < cols; ix += 1) {
        for (let iy = 0; iy < rows; iy += 1) {
          const u = ix / (cols - 1);
          const v = iy / (rows - 1);
          const px = w * (0.28 + u * 0.78);
          const py =
            h * (0.48 + v * 0.5) +
            Math.sin(u * 6 + time) * 14 +
            Math.cos(v * 5 - time * 0.7) * 10;

          const alpha = Math.max(0.06, Math.min(0.72, u * 0.6 * (1 - v * 0.4)));
          ctx.fillStyle = u > 0.55 ? `rgba(24, 189, 235, ${alpha})` : `rgba(16, 89, 145, ${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, 1.3 + (1 - v) * 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        time += 0.015;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full pointer-events-none"
    />
  );
}

/**
 * Three.js / R3F Digital Particle Wave Background with WebGL capability check
 * and lightweight 2D Canvas fallback.
 */
export default function ParticleWave() {
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const mouseRef = useRef({ x: 0, y: 0 });
  const [webglReady] = useState(() => supportsWebGL());

  useEffect(() => {
    if (isMobile || reducedMotion) return undefined;

    const handlePointerMove = (event) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -(event.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current = {
        x: nx * animationConfig.particleWave.mouseInfluence,
        y: ny * animationConfig.particleWave.mouseInfluence,
      };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [isMobile, reducedMotion]);

  const cols = isMobile
    ? animationConfig.particleWave.colsMobile
    : animationConfig.particleWave.colsDesktop;
  const rows = isMobile
    ? animationConfig.particleWave.rowsMobile
    : animationConfig.particleWave.rowsDesktop;

  return (
    <div
      aria-hidden="true"
      className="ckbs-particle-mask pointer-events-none absolute inset-0 overflow-hidden"
    >
      {webglReady ? (
        <Canvas
          dpr={[1, animationConfig.particleWave.maxDpr]}
          camera={{ position: [0, 2.2, 8.2], fov: 46, near: 0.1, far: 40 }}
          gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
          style={{ pointerEvents: 'none' }}
        >
          <WavePoints
            cols={cols}
            rows={rows}
            mouseRef={mouseRef}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      ) : (
        <Canvas2DFallbackWave reducedMotion={reducedMotion} />
      )}
    </div>
  );
}
