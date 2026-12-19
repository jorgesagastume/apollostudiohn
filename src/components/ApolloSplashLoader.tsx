import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import * as THREE from 'three';
import { useLocale } from '../context/LocaleContext';

interface ApolloSplashLoaderProps {
  onComplete: () => void;
}

const SPHERE_HOLD_MS = 1800;
const MORPH_DURATION_MS = 2050;
const REVEAL_READY_MS = SPHERE_HOLD_MS + MORPH_DURATION_MS;
const EXIT_DISPERSE_MS = 2300;
const EXIT_FADE_MS = 650;
const MAX_PARTICLES = 15500;
const INITIAL_CAM_Z = 9.0;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Crisp pinpoint star-glow sprite so thousands of particles read like fine stardust
 * instead of soft blurry blobs.
 */
function createPinpointTexture(): THREE.CanvasTexture {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    g.addColorStop(0.18, 'rgba(255, 255, 255, 0.92)');
    g.addColorStop(0.42, 'rgba(255, 255, 255, 0.28)');
    g.addColorStop(0.75, 'rgba(255, 255, 255, 0.05)');
    g.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Deterministic multi-frequency pseudo-noise displacement creating energetic,
 * chaotic undulating folds, creases, and rippling ridges on the sphere shell.
 */
function sphereWarp(ux: number, uy: number, uz: number, t: number): number {
  const n1 = Math.sin(ux * 3.4 + t * 1.9) * Math.cos(uy * 3.1 - t * 1.55);
  const n2 = Math.sin(uy * 5.2 + uz * 3.9 + t * 2.4) * 0.58;
  const n3 = Math.cos(uz * 6.8 - ux * 5.6 + t * 2.95) * 0.34;
  const n4 = Math.sin((ux - uy + uz) * 9.5 - t * 3.6) * 0.18;
  const pulse = Math.sin(t * 2.75) * 0.08;
  return (n1 * 0.52 + n2 * 0.42 + n3 * 0.28 + n4 * 0.18) * 0.46 + pulse;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

interface SampledPoint {
  x: number;
  y: number;
  z: number;
  r: number;
  g: number;
  b: number;
}

/**
 * Samples the exact official Apollo Studio logo (bust + laurel + APOLLO STUDIO wordmark)
 * pixel-by-pixel from the local workspace asset for 100% silhouette fidelity.
 */
async function sampleOfficialApolloLogo(maxParticles: number): Promise<SampledPoint[]> {
  const baseUrl = import.meta.env.BASE_URL;
  const logoImg = await loadImage(`${baseUrl}assets/aistudio/logo_e71be6e5.jpeg`);

  const sampleSize = 512;
  const canvas = document.createElement('canvas');
  canvas.width = sampleSize;
  canvas.height = sampleSize;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return [];

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, sampleSize, sampleSize);

  const imgAspect = logoImg.width / Math.max(1, logoImg.height);
  let drawW = sampleSize;
  let drawH = sampleSize;
  if (imgAspect > 1) {
    drawH = sampleSize / imgAspect;
  } else {
    drawW = sampleSize * imgAspect;
  }
  const offsetX = (sampleSize - drawW) / 2;
  const offsetY = (sampleSize - drawH) / 2;
  ctx.drawImage(logoImg, offsetX, offsetY, drawW, drawH);

  const data = ctx.getImageData(0, 0, sampleSize, sampleSize).data;
  const candidates: SampledPoint[] = [];

  // Tight bounds tracking so the sampled emblem centers perfectly in world space
  let minX = sampleSize;
  let maxX = 0;
  let minY = sampleSize;
  let maxY = 0;

  for (let y = 0; y < sampleSize; y++) {
    for (let x = 0; x < sampleSize; x++) {
      const idx = (y * sampleSize + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      // Isolate exact golden logo strokes from the dark navy background
      const goldSignal = r * 0.55 + g * 0.45 - b * 0.85;
      if (goldSignal > 42 && r > 85 && g > 68) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        const luma = THREE.MathUtils.clamp((r * 0.35 + g * 0.5 + b * 0.15) / 255, 0, 1);
        candidates.push({
          x,
          y,
          z: (luma - 0.5) * 0.28 + (Math.random() - 0.5) * 0.14,
          r: r / 255,
          g: g / 255,
          b: b / 255,
        });
      }
    }
  }

  if (candidates.length === 0) return [];

  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);
  const centerX = (minX + maxX) * 0.5;
  const centerY = (minY + maxY) * 0.5;
  const targetWorldHeight = 5.4;
  const worldScale = targetWorldHeight / spanY;
  // Slightly lift logo vertically so the "Comenzar" button sits cleanly beneath
  const verticalLift = 0.28;

  // Shuffle uniformly so subsampling keeps uniform detail on both bust & lettering
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = candidates[i];
    candidates[i] = candidates[j];
    candidates[j] = tmp;
  }

  const chosen = candidates.length > maxParticles ? candidates.slice(0, maxParticles) : candidates;

  // Keep proportions exact (same scale on X and Y, capped if extra wide)
  const effectiveScale = spanX * worldScale > 6.8 ? 6.8 / spanX : worldScale;

  const brandColor = new THREE.Color('#fbbf24');
  for (let i = 0; i < chosen.length; i++) {
    const p = chosen[i];
    p.x = (p.x - centerX) * effectiveScale;
    p.y = -(p.y - centerY) * effectiveScale + verticalLift;
    // Exact single Apollo Studio yellow/amber (#fbbf24 / amber-400) across every pixel
    p.r = brandColor.r;
    p.g = brandColor.g;
    p.b = brandColor.b;
  }

  return chosen;
}

export const ApolloSplashLoader: React.FC<ApolloSplashLoaderProps> = ({ onComplete }) => {
  const { language } = useLocale();
  const isEn = language === 'en';
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  const dismissedRef = useRef(false);
  const exitStartRef = useRef<number | null>(null);
  const [readyToStart, setReadyToStart] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const handleStart = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    exitStartRef.current = performance.now();
    setExiting(true);
    window.setTimeout(() => {
      setFadingOut(true);
    }, Math.max(0, EXIT_DISPERSE_MS - EXIT_FADE_MS));
    window.setTimeout(() => {
      onCompleteRef.current();
    }, EXIT_DISPERSE_MS);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      document.body.style.overflow = prevOverflow;
      onCompleteRef.current();
      return;
    }

    const container = mountRef.current;
    if (!container) {
      document.body.style.overflow = prevOverflow;
      return;
    }

    let disposed = false;
    let frameId = 0;
    let readyTimer = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let particleGeo: THREE.BufferGeometry | null = null;
    let particleMat: THREE.PointsMaterial | null = null;
    let particleTexture: THREE.CanvasTexture | null = null;
    let handleResize: (() => void) | null = null;
    let handlePointerMove: ((e: PointerEvent) => void) | null = null;
    let handlePointerDown: ((e: PointerEvent) => void) | null = null;
    let handlePointerUp: (() => void) | null = null;
    let handleKeyDown: ((e: KeyboardEvent) => void) | null = null;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const init = async () => {
      let targets: SampledPoint[] = [];
      try {
        targets = await sampleOfficialApolloLogo(MAX_PARTICLES);
      } catch {
        targets = [];
      }

      if (disposed || !mountRef.current) return;

      // Fallback safeguard if image failed to decode
      if (targets.length === 0) {
        onCompleteRef.current();
        return;
      }

      let currentWidth = window.innerWidth;
      const height = window.innerHeight;
      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(42, currentWidth / height, 0.1, 100);
      const getResponsiveCamZ = (w: number, h: number) => {
        const aspect = w / Math.max(1, h);
        if (aspect < 0.7) return 12.6;
        if (aspect < 1.0) return 10.6;
        return INITIAL_CAM_Z;
      };
      camera.position.set(0, 0, getResponsiveCamZ(currentWidth, height));

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(currentWidth, height);
      container.appendChild(renderer.domElement);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      particleTexture = createPinpointTexture();

      const count = targets.length;
      const sphereUnit = new Float32Array(count * 3);
      const sphereRadius = new Float32Array(count);
      const sphereIntensity = new Float32Array(count);
      const sphereColors = new Float32Array(count * 3);

      const targetPos = new Float32Array(count * 3);
      const logoColors = new Float32Array(count * 3);
      const dispersePos = new Float32Array(count * 3);

      const currentPos = new Float32Array(count * 3);
      const currentColors = new Float32Array(count * 3);
      const delays = new Float32Array(count);
      const phases = new Float32Array(count);

      // Cluster hotspot direction mirroring the luminous bottom-right fold in the reference image
      const hotspotA = new THREE.Vector3(0.42, -0.78, 0.46).normalize();
      const hotspotB = new THREE.Vector3(-0.35, 0.48, 0.8).normalize();
      // Single canonical brand color (#fbbf24 / Tailwind amber-400) for sphere, morph, logo & exit
      const brandAmber = new THREE.Color('#fbbf24');

      const BASE_SPHERE_R = 2.08;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const t = targets[i];

        targetPos[i3] = t.x;
        targetPos[i3 + 1] = t.y;
        targetPos[i3 + 2] = t.z;

        logoColors[i3] = t.r;
        logoColors[i3 + 1] = t.g;
        logoColors[i3 + 2] = t.b;

        // Concentrate particles naturally along thin rippled ridges & luminous knots
        const useHotspotA = Math.random() < 0.14;
        const useHotspotB = !useHotspotA && Math.random() < 0.08;
        let ux: number;
        let uy: number;
        let uz: number;

        if (useHotspotA || useHotspotB) {
          const anchor = useHotspotA ? hotspotA : hotspotB;
          const spread = useHotspotA ? 0.34 : 0.45;
          ux = anchor.x + (Math.random() - 0.5) * spread;
          uy = anchor.y + (Math.random() - 0.5) * spread;
          uz = anchor.z + (Math.random() - 0.5) * spread;
          const len = Math.hypot(ux, uy, uz) || 1;
          ux /= len;
          uy /= len;
          uz /= len;
        } else {
          // Uniform spherical shell with slight organic streak perturbation
          const theta = Math.random() * Math.PI * 2;
          const cosPhi = 2 * Math.random() - 1;
          const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));
          ux = sinPhi * Math.cos(theta);
          uy = cosPhi;
          uz = sinPhi * Math.sin(theta);
        }

        sphereUnit[i3] = ux;
        sphereUnit[i3 + 1] = uy;
        sphereUnit[i3 + 2] = uz;

        // Thin shell with subtle internal dust spread
        const shellJitter = (Math.random() - 0.5) * (Math.random() < 0.85 ? 0.09 : 0.38);
        sphereRadius[i] = BASE_SPHERE_R + shellJitter;

        // Brighter along ridges & clustered knots
        const dotHotA = Math.max(0, ux * hotspotA.x + uy * hotspotA.y + uz * hotspotA.z);
        const dotHotB = Math.max(0, ux * hotspotB.x + uy * hotspotB.y + uz * hotspotB.z);
        const ridge = Math.abs(Math.sin(ux * 6.5 + uy * 4.2 + uz * 3.1));
        const hotBoost = Math.pow(dotHotA, 8) * 1.15 + Math.pow(dotHotB, 6) * 0.55;
        const depthFade = 0.36 + (uz * 0.5 + 0.5) * 0.64;

        sphereIntensity[i] = THREE.MathUtils.clamp(
          (0.38 + ridge * 0.34 + hotBoost) * depthFade,
          0.16,
          1.45
        );

        sphereColors[i3] = brandAmber.r * sphereIntensity[i];
        sphereColors[i3 + 1] = brandAmber.g * sphereIntensity[i];
        sphereColors[i3 + 2] = brandAmber.b * sphereIntensity[i];

        const warp = sphereWarp(ux, uy, uz, 0);
        const r0 = sphereRadius[i] + warp;
        currentPos[i3] = ux * r0;
        currentPos[i3 + 1] = uy * r0;
        currentPos[i3 + 2] = uz * r0;

        // Precompute outward 3D dispersion target for clicking "Comenzar"
        const dispDist = 4.6 + Math.random() * 8.4;
        const dTheta = Math.random() * Math.PI * 2;
        const dCosPhi = 2 * Math.random() - 1;
        const dSinPhi = Math.sqrt(Math.max(0, 1 - dCosPhi * dCosPhi));
        dispersePos[i3] = t.x * 1.35 + dSinPhi * Math.cos(dTheta) * dispDist;
        dispersePos[i3 + 1] = t.y * 1.35 + dCosPhi * dispDist;
        dispersePos[i3 + 2] = t.z + dSinPhi * Math.sin(dTheta) * dispDist * 0.85;

        currentColors[i3] = sphereColors[i3];
        currentColors[i3 + 1] = sphereColors[i3 + 1];
        currentColors[i3 + 2] = sphereColors[i3 + 2];

        // Staggered organic departure across the sphere surface
        delays[i] = Math.random() * 0.34;
        phases[i] = Math.random() * Math.PI * 2;
      }

      particleGeo = new THREE.BufferGeometry();
      const posAttr = new THREE.BufferAttribute(currentPos, 3);
      const colAttr = new THREE.BufferAttribute(currentColors, 3);
      particleGeo.setAttribute('position', posAttr);
      particleGeo.setAttribute('color', colAttr);

      particleMat = new THREE.PointsMaterial({
        size: currentWidth < 640 ? 0.058 : 0.05,
        map: particleTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.96,
        blending: THREE.NormalBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });

      const points = new THREE.Points(particleGeo, particleMat);
      rootGroup.add(points);

      let targetRotY = 0;
      let targetRotX = 0;
      let currentRotY = 0;
      let currentRotX = 0;
      let isDragging = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragRotY = 0;
      let dragRotX = 0;
      let autoRotY = 0;
      let lastTickMs = performance.now();
      let ctaShown = false;

      handlePointerMove = (e: PointerEvent) => {
        if (isDragging) {
          dragRotY += (e.clientX - dragStartX) * 0.0045;
          dragRotX += (e.clientY - dragStartY) * 0.003;
          dragRotX = THREE.MathUtils.clamp(dragRotX, -0.5, 0.5);
          dragStartX = e.clientX;
          dragStartY = e.clientY;
        } else {
          const nx = (e.clientX / window.innerWidth) * 2 - 1;
          const ny = (e.clientY / window.innerHeight) * 2 - 1;
          targetRotY = nx * 0.14;
          targetRotX = ny * 0.08;
        }
      };

      handlePointerDown = (e: PointerEvent) => {
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
      };

      handlePointerUp = () => {
        isDragging = false;
      };

      handleKeyDown = (e: KeyboardEvent) => {
        if (ctaShown && (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape')) {
          e.preventDefault();
          handleStart();
        }
      };

      handleResize = () => {
        if (!renderer) return;
        currentWidth = window.innerWidth;
        const h = window.innerHeight;
        camera.aspect = currentWidth / Math.max(1, h);
        camera.position.z = getResponsiveCamZ(currentWidth, h);
        camera.updateProjectionMatrix();
        renderer.setSize(currentWidth, h);
        if (particleMat) {
          particleMat.size = currentWidth < 640 ? 0.056 : 0.048;
        }
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      container.addEventListener('pointerdown', handlePointerDown);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('resize', handleResize);
      window.addEventListener('keydown', handleKeyDown);

      const startTime = performance.now();

      const afterDraw = (cb: () => void) => {
        if (!renderer) return;
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (typeof gl.fenceSync !== 'function') {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      };

      const activeRenderer = renderer;

      const tick = () => {
        if (disposed) return;

        const now = performance.now();
        const dt = Math.min(0.05, Math.max(0, (now - lastTickMs) * 0.001));
        lastTickMs = now;
        const elapsedMs = now - startTime;
        const tSec = elapsedMs * 0.001;
        const exitStart = exitStartRef.current;
        const exitRaw =
          exitStart !== null ? THREE.MathUtils.clamp((now - exitStart) / EXIT_DISPERSE_MS, 0, 1) : 0;
        const exitEased = easeOutCubic(exitRaw);
        const morphRaw = THREE.MathUtils.clamp(
          (elapsedMs - SPHERE_HOLD_MS) / MORPH_DURATION_MS,
          0,
          1
        );

        // Reveal the "Comenzar" CTA smoothly once the exact logo finishes locking in
        if (!ctaShown && exitStart === null && elapsedMs >= REVEAL_READY_MS) {
          ctaShown = true;
          setReadyToStart(true);
        }

        const sphereSpin = tSec * 0.88 * (1 - easeInOutCubic(morphRaw));
        const spinCos = Math.cos(sphereSpin);
        const spinSin = Math.sin(sphereSpin);

        for (let i = 0; i < count; i++) {
          const i3 = i * 3;
          const phase = phases[i];

          // Live energetic chaotic undulating amber sphere coordinate
          const ux = sphereUnit[i3];
          const uy = sphereUnit[i3 + 1];
          const uz = sphereUnit[i3 + 2];
          const warp = sphereWarp(ux, uy, uz, tSec * 1.25);
          const jitter = Math.sin(tSec * 5.2 + phase * 3.1) * 0.055;
          const r = sphereRadius[i] + warp + jitter;

          const rx0 = ux * r;
          const ry0 = uy * r;
          const rz0 = uz * r;

          const sx = rx0 * spinCos - rz0 * spinSin;
          const sz = rx0 * spinSin + rz0 * spinCos;

          if (exitStart !== null) {
            // Smooth 3D dispersion burst outward from the exact logo into amber stardust
            const localExit = THREE.MathUtils.clamp(
              (exitRaw - delays[i] * 0.45) / (1 - delays[i] * 0.45),
              0,
              1
            );
            const easedOut = easeOutCubic(localExit);
            const invOut = 1 - easedOut;

            const dx = targetPos[i3] * invOut + dispersePos[i3] * easedOut;
            const dy = targetPos[i3 + 1] * invOut + dispersePos[i3 + 1] * easedOut;
            const dz = targetPos[i3 + 2] * invOut + dispersePos[i3 + 2] * easedOut;

            // Gentle swirling outward ribbon across the black canvas
            const swirlFactor = Math.sin(easedOut * Math.PI * 0.5) * 1.15;
            const sCos = Math.cos(swirlFactor);
            const sSin = Math.sin(swirlFactor);
            currentPos[i3] = dx * sCos - dz * sSin;
            currentPos[i3 + 1] = dy + Math.sin(tSec * 1.8 + phase) * 0.1 * easedOut;
            currentPos[i3 + 2] = dx * sSin + dz * sCos;

            // Hold exact #fbbf24 brightness through most of the burst, only softening in final 28%
            const fadeGlow = localExit < 0.72 ? 1.0 : Math.max(0, 1 - (localExit - 0.72) / 0.28);
            currentColors[i3] = logoColors[i3] * fadeGlow;
            currentColors[i3 + 1] = logoColors[i3 + 1] * fadeGlow;
            currentColors[i3 + 2] = logoColors[i3 + 2] * fadeGlow;
          } else if (morphRaw <= 0) {
            currentPos[i3] = sx;
            currentPos[i3 + 1] = ry0;
            currentPos[i3 + 2] = sz;

            const flicker = 0.72 + 0.28 * Math.sin(tSec * 5.8 + phase);
            currentColors[i3] = sphereColors[i3] * flicker;
            currentColors[i3 + 1] = sphereColors[i3 + 1] * flicker;
            currentColors[i3 + 2] = sphereColors[i3 + 2] * flicker;
          } else {
            const localP = THREE.MathUtils.clamp((morphRaw - delays[i]) / (1 - delays[i]), 0, 1);
            const eased = easeInOutCubic(localP);
            const inv = 1 - eased;

            // Dynamic swirling bridge arc while transitioning from chaotic amber sphere -> logo
            const swirlArc = Math.sin(eased * Math.PI) * 1.55;
            const arcCos = Math.cos(swirlArc);
            const arcSin = Math.sin(swirlArc);
            const mx = sx * arcCos - sz * arcSin;
            const mz = sx * arcSin + sz * arcCos;

            // Continuous subtle living drift so the formed logo keeps shimmering & breathing
            const driftAmp = 0.022 * eased;
            const driftX = Math.sin(tSec * 1.65 + phase * 1.3) * driftAmp;
            const driftY = Math.cos(tSec * 1.35 + phase * 1.7) * driftAmp;
            const driftZ = Math.sin(tSec * 1.15 + phase * 2.1) * driftAmp * 2.4;

            currentPos[i3] = mx * inv + targetPos[i3] * eased + driftX;
            currentPos[i3 + 1] = ry0 * inv + targetPos[i3 + 1] * eased + driftY;
            currentPos[i3 + 2] = mz * inv + targetPos[i3 + 2] * eased + driftZ;

            // Keep shimmer capped <= 1.0 so the exact #fbbf24 hue never clips or shifts
            const shimmer = 0.86 + 0.14 * Math.sin(tSec * 3.6 + phase);
            currentColors[i3] = (sphereColors[i3] * inv + logoColors[i3] * eased) * shimmer;
            currentColors[i3 + 1] =
              (sphereColors[i3 + 1] * inv + logoColors[i3 + 1] * eased) * shimmer;
            currentColors[i3 + 2] =
              (sphereColors[i3 + 2] * inv + logoColors[i3 + 2] * eased) * shimmer;
          }
        }

        posAttr.needsUpdate = true;
        colAttr.needsUpdate = true;

        // Slightly larger points once locked into the logo, staying crisp during the dispersion burst
        const sizeProgress = easeInOutCubic(morphRaw);
        const baseSize = currentWidth < 640 ? 0.062 : 0.054;
        const logoSize = currentWidth < 640 ? 0.074 : 0.066;
        const exitScale = exitStart !== null ? 1 - exitEased * 0.12 : 1;
        particleMat!.size = (baseSize + (logoSize - baseSize) * sizeProgress) * exitScale;

        // Smooth continuous automatic 3D rotation once the logo is formed (yields while dragging)
        if (morphRaw >= 1 && !isDragging && exitStart === null) {
          autoRotY += dt * 0.28;
        }

        // Subtle interactive parallax & drag orbit combined with smooth auto-rotation
        const desiredY =
          targetRotY +
          dragRotY +
          autoRotY +
          (exitStart !== null
            ? 0
            : morphRaw >= 1
              ? 0
              : Math.sin(tSec * 0.9) * 0.12);
        const desiredX =
          targetRotX +
          dragRotX +
          (exitStart !== null
            ? 0
            : morphRaw >= 1
              ? Math.sin(tSec * 0.55) * 0.06
              : Math.cos(tSec * 0.75) * 0.08);
        currentRotY += (desiredY - currentRotY) * 0.08;
        currentRotX += (desiredX - currentRotX) * 0.08;
        rootGroup.rotation.y = currentRotY;
        rootGroup.rotation.x = currentRotX;

        activeRenderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = window.requestAnimationFrame(tick);
        }
      };

      tick();

      // Guarantee button reveal even if browser throttled background rAF briefly
      readyTimer = window.setTimeout(() => {
        if (!ctaShown && !disposed) {
          ctaShown = true;
          setReadyToStart(true);
        }
      }, REVEAL_READY_MS + 150);
    };

    init();

    return () => {
      disposed = true;
      document.body.style.overflow = prevOverflow;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.clearTimeout(readyTimer);
      if (handleResize) window.removeEventListener('resize', handleResize);
      if (handlePointerMove) window.removeEventListener('pointermove', handlePointerMove);
      if (handlePointerDown && container) {
        container.removeEventListener('pointerdown', handlePointerDown);
      }
      if (handlePointerUp) window.removeEventListener('pointerup', handlePointerUp);
      if (handleKeyDown) window.removeEventListener('keydown', handleKeyDown);

      particleGeo?.dispose();
      particleMat?.dispose();
      particleTexture?.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Apollo Studio welcome' : 'Bienvenida a Apollo Studio'}
      className={`fixed inset-0 z-[100] bg-black select-none touch-none transition-opacity ease-[cubic-bezier(0.22,1,0.36,1)] ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        transitionDuration: `${EXIT_FADE_MS}ms`,
        backgroundColor: '#000000',
      }}
    >
      {/* Isolated WebGL mount container on pure black */}
      <div
        ref={mountRef}
        className="fixed inset-0 z-[1] h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Zero text shown during loading; only fades in once the Apollo Studio logo finishes forming, hides immediately on dispersion */}
      <div
        className={`fixed inset-x-0 bottom-12 sm:bottom-16 z-10 flex justify-center px-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          readyToStart && !exiting
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={handleStart}
          tabIndex={readyToStart && !exiting ? 0 : -1}
          className="group relative inline-flex items-center gap-3 py-2 text-xs sm:text-[13px] font-medium uppercase tracking-[0.26em] text-[#fbbf24] transition-opacity duration-300 hover:opacity-80 active:scale-95 cursor-pointer"
        >
          <span>{isEn ? 'Begin' : 'Comenzar'}</span>
          <ArrowRight className="h-4 w-4 stroke-[1.6] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5" />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#fbbf24] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
          />
        </button>
      </div>
    </div>
  );
};
