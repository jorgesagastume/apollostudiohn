import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useLocale } from '../context/LocaleContext';

interface ApolloSplashLoaderProps {
  onComplete: () => void;
  onRevealStart?: () => void;
}

const SPHERE_HOLD_MS = 1550;
const MORPH_DURATION_MS = 1850;
const LOGO_HOLD_MS = 2100;
const LOGO_TARGET_ROT_Y = THREE.MathUtils.degToRad(15);
const AUTO_EXIT_START_MS = SPHERE_HOLD_MS + MORPH_DURATION_MS + LOGO_HOLD_MS;
const HERO_MORPH_MS = 1500;
const HERO_HOLD_MS = 520;
const EXIT_FADE_MS = 560;
const EXIT_TOTAL_MS = HERO_MORPH_MS + HERO_HOLD_MS + EXIT_FADE_MS;
const SKIP_FADE_MS = 520;
const SKIP_TOTAL_MS = 560;
const MAX_PARTICLES = 15500;
const INITIAL_CAM_Z = 9.0;
const FOV_DEG = 42;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Shortest angular distance so the rotating logo gently aligns face-on (0 rad)
 * before settling into the Hero skeleton layout.
 */
function nearestAngleZero(angle: number): number {
  const twoPi = Math.PI * 2;
  const wrapped = ((angle % twoPi) + twoPi) % twoPi;
  return wrapped > Math.PI ? wrapped - twoPi : wrapped;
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
  const verticalLift = 0.28;

  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = candidates[i];
    candidates[i] = candidates[j];
    candidates[j] = tmp;
  }

  const chosen = candidates.length > maxParticles ? candidates.slice(0, maxParticles) : candidates;
  const effectiveScale = spanX * worldScale > 6.8 ? 6.8 / spanX : worldScale;
  const brandColor = new THREE.Color('#fbbf24');

  for (let i = 0; i < chosen.length; i++) {
    const p = chosen[i];
    p.x = (p.x - centerX) * effectiveScale;
    p.y = -(p.y - centerY) * effectiveScale + verticalLift;
    p.r = brandColor.r;
    p.g = brandColor.g;
    p.b = brandColor.b;
  }

  return chosen;
}

/**
 * Writes minimalist Hero skeleton layout coordinates into existing Float32Arrays
 * so clicking "Comenzar" disperses the logo particles and cleanly assembles them
 * into a simple skeleton wireframe matching the Apollo Studio Hero section.
 */
function fillHeroSkeletonTargets(
  outPos: Float32Array,
  outBrightness: Float32Array,
  count: number,
  width: number,
  height: number,
  camZ: number
): void {
  const aspect = width / Math.max(1, height);
  const isMobile = aspect < 0.85;
  const halfH = Math.tan(THREE.MathUtils.degToRad(FOV_DEG * 0.5)) * camZ;
  const halfW = halfH * aspect;

  // Deterministic LCG so skeleton layout looks crisp & balanced on every resize
  let seed = 133791;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  let cursor = 0;
  const writePoint = (x: number, y: number, z: number, brightness: number) => {
    if (cursor >= count) return;
    const i3 = cursor * 3;
    outPos[i3] = x;
    outPos[i3 + 1] = y;
    outPos[i3 + 2] = z;
    outBrightness[cursor] = brightness;
    cursor++;
  };

  // Rounded rectangle outline with optional subtle interior skeleton dust fill
  const addRoundedRect = (
    cx: number,
    cy: number,
    z: number,
    w: number,
    h: number,
    radius: number,
    borderCount: number,
    fillCount: number,
    borderBright: number,
    fillBright: number
  ) => {
    const hw = w * 0.5;
    const hh = h * 0.5;
    const r = Math.min(radius, hw, hh);
    const straightX = Math.max(0, w - 2 * r);
    const straightY = Math.max(0, h - 2 * r);
    const arcLen = Math.PI * 0.5 * r;
    const perimeter = Math.max(0.0001, 2 * straightX + 2 * straightY + 4 * arcLen);

    for (let i = 0; i < borderCount && cursor < count; i++) {
      let s = (i / Math.max(1, borderCount)) * perimeter;
      const jitter = (rand() - 0.5) * 0.014;
      let px = cx;
      let py = cy;

      if (s < straightX) {
        px = cx - hw + r + s;
        py = cy + hh;
      } else if ((s -= straightX) < arcLen) {
        const a = Math.PI * 0.5 - (s / Math.max(0.0001, arcLen)) * Math.PI * 0.5;
        px = cx + hw - r + Math.cos(a) * r;
        py = cy + hh - r + Math.sin(a) * r;
      } else if ((s -= arcLen) < straightY) {
        px = cx + hw;
        py = cy + hh - r - s;
      } else if ((s -= straightY) < arcLen) {
        const a = -(s / Math.max(0.0001, arcLen)) * Math.PI * 0.5;
        px = cx + hw - r + Math.cos(a) * r;
        py = cy - hh + r + Math.sin(a) * r;
      } else if ((s -= arcLen) < straightX) {
        px = cx + hw - r - s;
        py = cy - hh;
      } else if ((s -= straightX) < arcLen) {
        const a = -Math.PI * 0.5 - (s / Math.max(0.0001, arcLen)) * Math.PI * 0.5;
        px = cx - hw + r + Math.cos(a) * r;
        py = cy - hh + r + Math.sin(a) * r;
      } else if ((s -= arcLen) < straightY) {
        px = cx - hw;
        py = cy - hh + r + s;
      } else {
        s -= straightY;
        const a = Math.PI - (s / Math.max(0.0001, arcLen)) * Math.PI * 0.5;
        px = cx - hw + r + Math.cos(a) * r;
        py = cy + hh - r + Math.sin(a) * r;
      }

      writePoint(px + jitter, py + jitter, z + (rand() - 0.5) * 0.03, borderBright);
    }

    for (let i = 0; i < fillCount && cursor < count; i++) {
      const fx = cx + (rand() - 0.5) * (w - 0.06);
      const fy = cy + (rand() - 0.5) * (h - 0.06);
      writePoint(fx, fy, z + (rand() - 0.5) * 0.04, fillBright);
    }
  };

  // Rounded capsule outline (border only, no interior shimmer fill) for skeleton bars
  const addBar = (
    cx: number,
    cy: number,
    z: number,
    w: number,
    h: number,
    n: number,
    brightness: number
  ) => {
    addRoundedRect(cx, cy, z, w, h, Math.min(h * 0.5, w * 0.5), n, 0, brightness, 0);
  };

  const addCircle = (
    cx: number,
    cy: number,
    z: number,
    radius: number,
    n: number,
    brightness: number
  ) => {
    for (let i = 0; i < n && cursor < count; i++) {
      const a = (i / Math.max(1, n)) * Math.PI * 2;
      const radial = radius + (rand() - 0.5) * 0.012;
      writePoint(
        cx + Math.cos(a) * radial,
        cy + Math.sin(a) * radial,
        z + (rand() - 0.5) * 0.018,
        brightness
      );
    }
  };

  // --- Allocate particle budgets strictly on crisp wireframe outlines matching HeroCarousel + Navbar ---
  const unit = (f: number) => Math.max(1, Math.round(count * f));

  // 1. Minimalist Top Navbar
  const navY = halfH * 0.82;
  const navMarginX = isMobile ? halfW * 0.76 : halfW * 0.84;
  addCircle(-navMarginX + 0.14, navY, 0.1, isMobile ? 0.16 : 0.14, unit(0.022), 0.92);
  addBar(
    -navMarginX + (isMobile ? 0.72 : 0.78),
    navY,
    0.1,
    isMobile ? 0.75 : 0.95,
    isMobile ? 0.095 : 0.085,
    unit(0.028),
    0.78
  );

  if (!isMobile) {
    const navWidths = [0.34, 0.46, 0.44, 0.48, 0.54];
    const totalW = 3.55;
    let curX = -totalW * 0.5;
    const perLink = unit(0.012);
    for (let k = 0; k < navWidths.length; k++) {
      const nw = navWidths[k];
      addBar(curX + nw * 0.5, navY, 0.08, nw, 0.055, perLink, 0.6);
      curX += nw + 0.32;
    }
  }
  // Right locale capsule outline
  addRoundedRect(
    navMarginX - (isMobile ? 0.4 : 0.45),
    navY,
    0.1,
    isMobile ? 0.78 : 0.88,
    isMobile ? 0.28 : 0.26,
    0.13,
    unit(0.028),
    0,
    0.7,
    0
  );

  // 2. Hero 3D Carousel Stage (pure outline of center card + flanking recessed cards on desktop)
  const cardCenterY = isMobile ? halfH * 0.34 : halfH * 0.31;
  const centerCardW = isMobile ? halfW * 1.62 : Math.min(halfW * 0.76, 4.9);
  const centerCardH = isMobile ? centerCardW * 0.58 : Math.min(halfH * 0.58, centerCardW * 0.54);

  addRoundedRect(
    0,
    cardCenterY,
    0.25,
    centerCardW,
    centerCardH,
    0.24,
    unit(isMobile ? 0.28 : 0.21),
    0,
    0.96,
    0
  );
  // Subtle minimalist outline placeholders inside the center showcase card
  addBar(
    -centerCardW * 0.22,
    cardCenterY - centerCardH * 0.18,
    0.26,
    centerCardW * 0.34,
    centerCardH * 0.09,
    unit(0.032),
    0.5
  );
  addBar(
    -centerCardW * 0.28,
    cardCenterY - centerCardH * 0.31,
    0.26,
    centerCardW * 0.22,
    centerCardH * 0.055,
    unit(0.018),
    0.38
  );

  if (!isMobile) {
    const sideCardW = centerCardW * 0.64;
    const sideCardH = centerCardH * 0.8;
    const sideOffsetX = centerCardW * 0.5 + sideCardW * 0.5 + 0.38;
    addRoundedRect(
      -sideOffsetX,
      cardCenterY,
      -0.38,
      sideCardW,
      sideCardH,
      0.2,
      unit(0.085),
      0,
      0.46,
      0
    );
    addRoundedRect(
      sideOffsetX,
      cardCenterY,
      -0.38,
      sideCardW,
      sideCardH,
      0.2,
      unit(0.085),
      0,
      0.46,
      0
    );

    const navPillY = cardCenterY - centerCardH * 0.5 - 0.1;
    addRoundedRect(-0.74, navPillY, 0.35, 1.24, 0.34, 0.17, unit(0.028), 0, 0.74, 0);
    addRoundedRect(0.74, navPillY, 0.35, 1.24, 0.34, 0.17, unit(0.028), 0, 0.74, 0);
  } else {
    const navPillY = cardCenterY - centerCardH * 0.5 - 0.42;
    addRoundedRect(-0.84, navPillY, 0.2, 1.4, 0.36, 0.18, unit(0.036), 0, 0.74, 0);
    addRoundedRect(0.84, navPillY, 0.2, 1.4, 0.36, 0.18, unit(0.036), 0, 0.74, 0);
  }

  // 3. Centered Bold Headline (2 clean outline capsules)
  const headY = isMobile ? -halfH * 0.08 : -halfH * 0.15;
  const headW1 = isMobile ? halfW * 1.48 : Math.min(halfW * 0.86, 5.2);
  const headW2 = headW1 * 0.74;
  const headH = isMobile ? 0.24 : 0.26;
  addBar(0, headY, 0.14, headW1, headH, unit(0.095), 0.94);
  addBar(0, headY - (isMobile ? 0.34 : 0.38), 0.14, headW2, headH, unit(0.075), 0.9);

  // 4. Three Minimalist Metric Boxes (clean outline boxes + inner outline bars)
  const metricsY = isMobile ? -halfH * 0.36 : -halfH * 0.4;
  const metricsSpan = isMobile ? halfW * 1.66 : Math.min(halfW * 0.88, 5.15);
  const metricGap = isMobile ? 0.18 : 0.3;
  const metricW = (metricsSpan - metricGap * 2) / 3;
  const metricH = isMobile ? 0.86 : 0.82;

  for (let m = 0; m < 3; m++) {
    const mx = -metricsSpan * 0.5 + metricW * 0.5 + m * (metricW + metricGap);
    addRoundedRect(mx, metricsY, 0.12, metricW, metricH, 0.18, unit(0.056), 0, 0.78, 0);
    addBar(mx, metricsY + metricH * 0.13, 0.14, metricW * 0.5, 0.13, unit(0.019), 0.86);
    addBar(mx, metricsY - metricH * 0.18, 0.14, metricW * 0.62, 0.06, unit(0.012), 0.54);
  }

  // 5. Subtitle outline + Primary Pill CTA outline + Secondary link outline
  const subY = isMobile ? -halfH * 0.56 : -halfH * 0.58;
  addBar(0, subY, 0.1, isMobile ? halfW * 1.1 : 2.9, 0.085, unit(0.032), 0.6);

  const ctaY = isMobile ? -halfH * 0.7 : -halfH * 0.72;
  const ctaW = isMobile ? 2.55 : 2.45;
  const ctaH = isMobile ? 0.58 : 0.54;
  addRoundedRect(0, ctaY, 0.18, ctaW, ctaH, ctaH * 0.5, unit(0.056), 0, 0.96, 0);
  addBar(0, ctaY, 0.2, ctaW * 0.55, 0.085, unit(0.018), 0.9);

  // Place any remaining particles cleanly along the center card border & secondary link outline
  const remaining = Math.max(0, count - cursor);
  if (remaining > 0) {
    const linkCount = Math.round(remaining * 0.45);
    const linkY = isMobile ? -halfH * 0.82 : -halfH * 0.84;
    addBar(0, linkY, 0.12, 1.35, 0.065, linkCount, 0.58);
    const borderExtra = Math.max(0, count - cursor);
    if (borderExtra > 0) {
      addRoundedRect(0, cardCenterY, 0.25, centerCardW, centerCardH, 0.24, borderExtra, 0, 0.94, 0);
    }
  }
}

export const ApolloSplashLoader: React.FC<ApolloSplashLoaderProps> = ({
  onComplete,
  onRevealStart,
}) => {
  const { language } = useLocale();
  const isEn = language === 'en';
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  const onRevealStartRef = useRef(onRevealStart);
  const exitStartRef = useRef<number | null>(null);
  const skipStartRef = useRef<number | null>(null);
  const triggerSkipRef = useRef<(() => void) | null>(null);
  const exitTimersRef = useRef<number[]>([]);
  const [fadingOut, setFadingOut] = useState(false);
  const [isSkipping, setIsSkipping] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    onRevealStartRef.current = onRevealStart;
  }, [onRevealStart]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      document.body.style.overflow = prevOverflow;
      onRevealStartRef.current?.();
      onCompleteRef.current();
      return;
    }

    const container = mountRef.current;
    if (!container) {
      document.body.style.overflow = prevOverflow;
      onRevealStartRef.current?.();
      return;
    }

    let disposed = false;
    let finished = false;
    let frameId = 0;
    let autoExitTimer = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let particleGeo: THREE.BufferGeometry | null = null;
    let particleMat: THREE.PointsMaterial | null = null;
    let particleTexture: THREE.CanvasTexture | null = null;
    let handleResize: (() => void) | null = null;
    let handlePointerMove: ((e: PointerEvent) => void) | null = null;
    let handlePointerDown: ((e: PointerEvent) => void) | null = null;
    let handlePointerUp: (() => void) | null = null;
    let handleWheel: ((e: WheelEvent) => void) | null = null;

    const clearExitTimers = () => {
      exitTimersRef.current.forEach((id) => window.clearTimeout(id));
      exitTimersRef.current = [];
    };

    const triggerAutoExit = () => {
      if (disposed || finished || exitStartRef.current !== null || skipStartRef.current !== null) {
        return;
      }
      exitStartRef.current = performance.now();

      const fadeTimer = window.setTimeout(() => {
        if (!disposed && skipStartRef.current === null) {
          onRevealStartRef.current?.();
          setFadingOut(true);
        }
      }, HERO_MORPH_MS + HERO_HOLD_MS);

      const doneTimer = window.setTimeout(() => {
        if (!disposed && !finished && skipStartRef.current === null) {
          finished = true;
          onCompleteRef.current();
        }
      }, EXIT_TOTAL_MS);

      exitTimersRef.current.push(fadeTimer, doneTimer);
    };

    const triggerSkip = () => {
      if (disposed || finished || skipStartRef.current !== null) return;
      skipStartRef.current = performance.now();
      window.clearTimeout(autoExitTimer);
      clearExitTimers();
      onRevealStartRef.current?.();
      setIsSkipping(true);
      setFadingOut(true);

      const skipDoneTimer = window.setTimeout(() => {
        if (!disposed && !finished) {
          finished = true;
          onCompleteRef.current();
        }
      }, SKIP_TOTAL_MS);

      exitTimersRef.current.push(skipDoneTimer);
    };

    triggerSkipRef.current = triggerSkip;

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

      if (targets.length === 0) {
        onCompleteRef.current();
        return;
      }

      let currentWidth = window.innerWidth;
      let currentHeight = window.innerHeight;
      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(FOV_DEG, currentWidth / Math.max(1, currentHeight), 0.1, 100);
      const getResponsiveCamZ = (w: number, h: number) => {
        const aspect = w / Math.max(1, h);
        if (aspect < 0.7) return 12.6;
        if (aspect < 1.0) return 10.6;
        return INITIAL_CAM_Z;
      };
      camera.position.set(0, 0, getResponsiveCamZ(currentWidth, currentHeight));

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(currentWidth, currentHeight);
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

      // Outward burst vectors for the airy dispersion arc between Logo -> Hero Skeleton
      const burstOffset = new Float32Array(count * 3);
      // Hero skeleton target positions + per-element brightness (recomputed cleanly on resize)
      const heroPos = new Float32Array(count * 3);
      const heroBrightness = new Float32Array(count);

      const currentPos = new Float32Array(count * 3);
      const currentColors = new Float32Array(count * 3);
      const skipFromPos = new Float32Array(count * 3);
      const skipFromColors = new Float32Array(count * 3);
      const delays = new Float32Array(count);
      const phases = new Float32Array(count);

      const hotspotA = new THREE.Vector3(0.42, -0.78, 0.46).normalize();
      const hotspotB = new THREE.Vector3(-0.35, 0.48, 0.8).normalize();
      // Exact single brand yellow/amber (#fbbf24 / amber-400)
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

        const shellJitter = (Math.random() - 0.5) * (Math.random() < 0.85 ? 0.09 : 0.38);
        sphereRadius[i] = BASE_SPHERE_R + shellJitter;

        const dotHotA = Math.max(0, ux * hotspotA.x + uy * hotspotA.y + uz * hotspotA.z);
        const dotHotB = Math.max(0, ux * hotspotB.x + uy * hotspotB.y + uz * hotspotB.z);
        const ridge = Math.abs(Math.sin(ux * 6.5 + uy * 4.2 + uz * 3.1));
        const hotBoost = Math.pow(dotHotA, 8) * 1.15 + Math.pow(dotHotB, 6) * 0.55;
        const depthFade = 0.36 + (uz * 0.5 + 0.5) * 0.64;

        sphereIntensity[i] = THREE.MathUtils.clamp(
          (0.38 + ridge * 0.34 + hotBoost) * depthFade,
          0.16,
          1.0
        );

        sphereColors[i3] = brandAmber.r * sphereIntensity[i];
        sphereColors[i3 + 1] = brandAmber.g * sphereIntensity[i];
        sphereColors[i3 + 2] = brandAmber.b * sphereIntensity[i];

        const warp = sphereWarp(ux, uy, uz, 0);
        const r0 = sphereRadius[i] + warp;
        currentPos[i3] = ux * r0;
        currentPos[i3 + 1] = uy * r0;
        currentPos[i3 + 2] = uz * r0;

        // Precompute airy 3D dispersion arc vector peaking mid-transition into the Hero skeleton
        const bDist = 1.6 + Math.random() * 3.2;
        const bTheta = Math.random() * Math.PI * 2;
        const bCosPhi = 2 * Math.random() - 1;
        const bSinPhi = Math.sqrt(Math.max(0, 1 - bCosPhi * bCosPhi));
        burstOffset[i3] = bSinPhi * Math.cos(bTheta) * bDist;
        burstOffset[i3 + 1] = bCosPhi * bDist * 0.85;
        burstOffset[i3 + 2] = bSinPhi * Math.sin(bTheta) * bDist * 0.7;

        currentColors[i3] = sphereColors[i3];
        currentColors[i3 + 1] = sphereColors[i3 + 1];
        currentColors[i3 + 2] = sphereColors[i3 + 2];

        delays[i] = Math.random() * 0.34;
        phases[i] = Math.random() * Math.PI * 2;
      }

      fillHeroSkeletonTargets(
        heroPos,
        heroBrightness,
        count,
        currentWidth,
        currentHeight,
        camera.position.z
      );

      particleGeo = new THREE.BufferGeometry();
      const posAttr = new THREE.BufferAttribute(currentPos, 3);
      const colAttr = new THREE.BufferAttribute(currentColors, 3);
      particleGeo.setAttribute('position', posAttr);
      particleGeo.setAttribute('color', colAttr);

      particleMat = new THREE.PointsMaterial({
        size: currentWidth < 640 ? 0.056 : 0.048,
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
      let exitOriginCaptured = false;
      let skipOriginCaptured = false;
      let lastTickMs = performance.now();

      handlePointerMove = (e: PointerEvent) => {
        if (isDragging) {
          dragRotY += (e.clientX - dragStartX) * 0.0045;
          dragRotX += (e.clientY - dragStartY) * 0.003;
          dragRotX = THREE.MathUtils.clamp(dragRotX, -0.5, 0.5);
          dragStartX = e.clientX;
          dragStartY = e.clientY;
        } else {
          const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
          const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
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

      // Desktop wheel / trackpad gesture triggers the exact same graceful skip transition
      handleWheel = (e: WheelEvent) => {
        if (Math.abs(e.deltaY) >= 4 || Math.abs(e.deltaX) >= 4) {
          triggerSkip();
        }
      };

      handleResize = () => {
        if (!renderer) return;
        currentWidth = window.innerWidth;
        currentHeight = window.innerHeight;
        camera.aspect = currentWidth / Math.max(1, currentHeight);
        camera.position.z = getResponsiveCamZ(currentWidth, currentHeight);
        camera.updateProjectionMatrix();
        renderer.setSize(currentWidth, currentHeight);
        fillHeroSkeletonTargets(
          heroPos,
          heroBrightness,
          count,
          currentWidth,
          currentHeight,
          camera.position.z
        );
        if (particleMat) {
          particleMat.size = currentWidth < 640 ? 0.056 : 0.048;
        }
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      container.addEventListener('pointerdown', handlePointerDown);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('wheel', handleWheel, { passive: true });
      window.addEventListener('resize', handleResize);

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
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTickMs) * 0.001));
        lastTickMs = now;
        const elapsedMs = now - startTime;
        const tSec = elapsedMs * 0.001;
        const exitStart = exitStartRef.current;
        const skipStart = skipStartRef.current;
        const skipRaw =
          skipStart !== null ? THREE.MathUtils.clamp((now - skipStart) / SKIP_FADE_MS, 0, 1) : 0;
        const skipEased = easeOutCubic(skipRaw);
        const exitElapsed = exitStart !== null ? now - exitStart : 0;
        const exitRaw = exitStart !== null ? THREE.MathUtils.clamp(exitElapsed / HERO_MORPH_MS, 0, 1) : 0;
        const exitEased = easeInOutCubic(exitRaw);
        const morphRaw = THREE.MathUtils.clamp(
          (elapsedMs - SPHERE_HOLD_MS) / MORPH_DURATION_MS,
          0,
          1
        );

        // Snapshot live particle positions & colors when skip triggers so there is zero hard cut
        if (skipStart !== null && !skipOriginCaptured) {
          skipOriginCaptured = true;
          skipFromPos.set(currentPos);
          skipFromColors.set(currentColors);
          currentRotY = nearestAngleZero(currentRotY);
          currentRotX = nearestAngleZero(currentRotX);
          autoRotY = 0;
          dragRotY = 0;
          dragRotX = 0;
          targetRotY = 0;
          targetRotX = 0;
        }

        // Snap current rotation to shortest equivalent angle around 0 when exit starts
        if (exitStart !== null && skipStart === null && !exitOriginCaptured) {
          exitOriginCaptured = true;
          currentRotY = nearestAngleZero(currentRotY);
          currentRotX = nearestAngleZero(currentRotX);
          autoRotY = 0;
          dragRotY = 0;
          dragRotX = 0;
          targetRotY = 0;
          targetRotX = 0;
        }

        if (exitStart === null && skipStart === null && elapsedMs >= AUTO_EXIT_START_MS) {
          triggerAutoExit();
        }

        const sphereSpin = tSec * 0.88 * (1 - easeInOutCubic(morphRaw));
        const spinCos = Math.cos(sphereSpin);
        const spinSin = Math.sin(sphereSpin);

        for (let i = 0; i < count; i++) {
          const i3 = i * 3;
          const phase = phases[i];

          if (skipStart !== null) {
            // Accelerated graceful dissolve: glide gently upward/outward into the rising Hero
            const inv = 1 - skipEased;
            currentPos[i3] = skipFromPos[i3] + burstOffset[i3] * skipEased * 0.52;
            currentPos[i3 + 1] =
              skipFromPos[i3 + 1] + skipEased * 0.65 + burstOffset[i3 + 1] * skipEased * 0.25;
            currentPos[i3 + 2] = skipFromPos[i3 + 2] + burstOffset[i3 + 2] * skipEased * 0.35;

            currentColors[i3] = skipFromColors[i3] * inv;
            currentColors[i3 + 1] = skipFromColors[i3 + 1] * inv;
            currentColors[i3 + 2] = skipFromColors[i3 + 2] * inv;
          } else if (exitStart !== null) {
            // Staggered disperse-and-reassemble wave from Apollo logo -> minimalist Hero skeleton
            const localExit = THREE.MathUtils.clamp(
              (exitRaw - delays[i] * 0.32) / (1 - delays[i] * 0.32),
              0,
              1
            );
            const eased = easeInOutCubic(localExit);
            const inv = 1 - eased;

            // Mid-flight outward dispersion arc (0 at logo, peak mid-flight, 0 when locked on skeleton)
            const arc = Math.sin(localExit * Math.PI);
            const hx = heroPos[i3];
            const hy = heroPos[i3 + 1];
            const hz = heroPos[i3 + 2];

            // Very subtle living skeleton shimmer & breathing drift once settled
            const driftAmp = 0.008 * eased;
            currentPos[i3] =
              targetPos[i3] * inv +
              hx * eased +
              burstOffset[i3] * arc +
              Math.sin(tSec * 1.8 + phase) * driftAmp;
            currentPos[i3 + 1] =
              targetPos[i3 + 1] * inv +
              hy * eased +
              burstOffset[i3 + 1] * arc +
              Math.cos(tSec * 1.4 + phase) * driftAmp;
            currentPos[i3 + 2] = targetPos[i3 + 2] * inv + hz * eased + burstOffset[i3 + 2] * arc;

            // Pure steady particle outline color (no shimmer sweep wave)
            const b = Math.min(1.0, inv * 0.94 + eased * heroBrightness[i]);

            currentColors[i3] = brandAmber.r * b;
            currentColors[i3 + 1] = brandAmber.g * b;
            currentColors[i3 + 2] = brandAmber.b * b;
          } else {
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

            if (morphRaw <= 0) {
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

              const swirlArc = Math.sin(eased * Math.PI) * 1.55;
              const arcCos = Math.cos(swirlArc);
              const arcSin = Math.sin(swirlArc);
              const mx = sx * arcCos - sz * arcSin;
              const mz = sx * arcSin + sz * arcCos;

              const driftAmp = 0.022 * eased;
              const driftX = Math.sin(tSec * 1.65 + phase * 1.3) * driftAmp;
              const driftY = Math.cos(tSec * 1.35 + phase * 1.7) * driftAmp;
              const driftZ = Math.sin(tSec * 1.15 + phase * 2.1) * driftAmp * 2.4;

              currentPos[i3] = mx * inv + targetPos[i3] * eased + driftX;
              currentPos[i3 + 1] = ry0 * inv + targetPos[i3 + 1] * eased + driftY;
              currentPos[i3 + 2] = mz * inv + targetPos[i3 + 2] * eased + driftZ;

              const shimmer = 0.86 + 0.14 * Math.sin(tSec * 3.6 + phase);
              currentColors[i3] = (sphereColors[i3] * inv + logoColors[i3] * eased) * shimmer;
              currentColors[i3 + 1] =
                (sphereColors[i3 + 1] * inv + logoColors[i3 + 1] * eased) * shimmer;
              currentColors[i3 + 2] =
                (sphereColors[i3 + 2] * inv + logoColors[i3 + 2] * eased) * shimmer;
            }
          }
        }

        posAttr.needsUpdate = true;
        colAttr.needsUpdate = true;

        // Crisp fine wireframe dots once assembled into the Hero skeleton
        const sizeProgress = easeInOutCubic(morphRaw);
        const baseSize = currentWidth < 640 ? 0.062 : 0.054;
        const logoSize = currentWidth < 640 ? 0.072 : 0.064;
        const skeletonSize = currentWidth < 640 ? 0.054 : 0.044;
        if (skipStart !== null) {
          particleMat!.size = (currentWidth < 640 ? 0.056 : 0.048) * (1 - skipEased * 0.35);
          particleMat!.opacity = Math.max(0, 0.96 * (1 - skipEased));
        } else if (exitStart !== null) {
          particleMat!.size = logoSize + (skeletonSize - logoSize) * easeOutCubic(exitRaw);
        } else {
          particleMat!.size = baseSize + (logoSize - baseSize) * sizeProgress;
        }

        // Smoothly rotate the formed Apollo Studio logo ~15 degrees automatically
        if (morphRaw >= 1 && !isDragging && exitStart === null && skipStart === null) {
          const logoHoldP = THREE.MathUtils.clamp(
            (elapsedMs - (SPHERE_HOLD_MS + MORPH_DURATION_MS)) / LOGO_HOLD_MS,
            0,
            1
          );
          autoRotY = LOGO_TARGET_ROT_Y * easeInOutCubic(logoHoldP);
        }

        // Smoothly settle rotation straight face-on (0,0) as the Hero skeleton forms or skips
        const settling = exitStart !== null || skipStart !== null;
        const desiredY = settling
          ? 0
          : targetRotY + dragRotY + autoRotY + (morphRaw >= 1 ? 0 : Math.sin(tSec * 0.9) * 0.12);
        const desiredX = settling
          ? 0
          : targetRotX +
            dragRotX +
            (morphRaw >= 1 ? Math.sin(tSec * 0.55) * 0.06 : Math.cos(tSec * 0.75) * 0.08);
        const rotLerp = settling ? 1 - Math.exp(-6.5 * dt) : 0.08;
        currentRotY += (desiredY - currentRotY) * rotLerp;
        currentRotX += (desiredX - currentRotX) * rotLerp;
        const rotScale = skipStart !== null ? 1 - skipEased : exitStart !== null ? 1 - exitEased : 1;
        rootGroup.rotation.y = currentRotY * rotScale;
        rootGroup.rotation.x = currentRotX * rotScale;

        activeRenderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = window.requestAnimationFrame(tick);
        }
      };

      tick();

      // Guarantee autoplay advances even if browser throttles background rAF briefly
      autoExitTimer = window.setTimeout(() => {
        triggerAutoExit();
      }, AUTO_EXIT_START_MS + 100);
    };

    init();

    return () => {
      disposed = true;
      triggerSkipRef.current = null;
      clearExitTimers();
      document.body.style.overflow = prevOverflow;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.clearTimeout(autoExitTimer);
      if (handleResize) window.removeEventListener('resize', handleResize);
      if (handlePointerMove) window.removeEventListener('pointermove', handlePointerMove);
      if (handlePointerDown && container) {
        container.removeEventListener('pointerdown', handlePointerDown);
      }
      if (handlePointerUp) window.removeEventListener('pointerup', handlePointerUp);
      if (handleWheel) window.removeEventListener('wheel', handleWheel);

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
        transitionDuration: `${isSkipping ? SKIP_FADE_MS : EXIT_FADE_MS}ms`,
        backgroundColor: '#000000',
      }}
    >
      {/* Isolated WebGL mount container on pure black */}
      <div
        ref={mountRef}
        className="fixed inset-0 z-[1] h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Mobile-only corner Skip capsule: borderless, backgroundless, low opacity until hover/tap */}
      <div className="fixed bottom-6 right-6 z-10 pointer-events-none md:hidden">
        <button
          type="button"
          onClick={() => triggerSkipRef.current?.()}
          tabIndex={fadingOut ? -1 : 0}
          className={`inline-flex items-center rounded-full px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#fbbf24] bg-transparent border-0 transition-opacity duration-250 cursor-pointer ${
            fadingOut
              ? 'opacity-0 pointer-events-none'
              : 'opacity-[0.45] hover:opacity-100 focus-visible:opacity-100 active:opacity-100 pointer-events-auto'
          }`}
        >
          {isEn ? 'Skip' : 'Saltar'}
        </button>
      </div>
    </div>
  );
};
