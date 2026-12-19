import React, { useEffect, useRef, useState } from 'react';

interface FilterEntry {
  id: string;
  w: number;
  h: number;
  r: number;
  mapUrl: string;
  baseScale: number;
  caOffset: number;
}

type RegistryListener = () => void;

const filterRegistry = new Map<string, FilterEntry>();
const registryListeners = new Set<RegistryListener>();

let cachedSupportsLiveSvgBackdrop: boolean | null = null;
let sharedGlCanvas: HTMLCanvasElement | null = null;
let sharedGl: WebGLRenderingContext | null = null;
let sharedGlProgram: WebGLProgram | null = null;
let sharedGlUniforms: {
  uRes: WebGLUniformLocation | null;
  uHalf: WebGLUniformLocation | null;
  uRadius: WebGLUniformLocation | null;
} | null = null;
let glInitAttempted = false;

function notifyRegistry() {
  registryListeners.forEach((listener) => listener());
}

/**
 * Detects whether live SVG backdrop-filter refraction is reliably supported.
 * Non-Chromium engines fall back cleanly to CSS backdrop-filter.
 */
function supportsLiveSvgBackdrop(): boolean {
  if (cachedSupportsLiveSvgBackdrop !== null) return cachedSupportsLiveSvgBackdrop;
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }
  const ua = navigator.userAgent;
  const isChromium =
    /Chrome|Chromium|Edg\//.test(ua) &&
    !/Firefox|FxiOS/.test(ua) &&
    !(/Safari/.test(ua) && !/Chrome|Chromium|Edg\//.test(ua));
  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  cachedSupportsLiveSvgBackdrop = isChromium && !prefersReduced;
  return cachedSupportsLiveSvgBackdrop;
}

/**
 * Lazily creates a single shared offscreen WebGL context executing the exact
 * capsule SDF normal + outer-rim refraction shader (0% distortion in center).
 */
function ensureWebGL(): boolean {
  if (glInitAttempted) return sharedGl !== null && sharedGlProgram !== null;
  glInitAttempted = true;
  if (typeof document === 'undefined') return false;

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      preserveDrawingBuffer: true,
    });
    if (!gl) return false;

    const vsSource = `
      attribute vec2 a_pos;
      void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
    `;

    // Exact SDF capsule math with flat clean center and outer-rim refraction only
    const fsSource = `
      precision highp float;
      uniform vec2 u_res;
      uniform vec2 u_half;
      uniform float u_radius;

      float sdCapsule(vec2 p, vec2 b, float r) {
        vec2 d = abs(p) - b;
        return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
      }

      vec2 capsuleNormal(vec2 p, vec2 b, float r) {
        float e = 1.5;
        float dx = sdCapsule(p + vec2(e, 0.0), b, r) - sdCapsule(p - vec2(e, 0.0), b, r);
        float dy = sdCapsule(p + vec2(0.0, e), b, r) - sdCapsule(p - vec2(0.0, e), b, r);
        vec2 g = vec2(dx, dy);
        return length(g) > 0.0001 ? normalize(g) : vec2(0.0);
      }

      void main() {
        vec2 px = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);
        vec2 center = u_res * 0.5;
        float r = clamp(u_radius, 1.0, min(u_half.x, u_half.y));
        vec2 b = max(u_half - vec2(r), vec2(0.0));
        vec2 rel = px - center;
        float dist = sdCapsule(rel, b, r);

        // Strictly 0.0 displacement in the interior for razor-sharp text/icons
        float rimWidth = r * 0.42;
        float rimMask = smoothstep(-rimWidth, -1.0, dist);
        float edgeCurve = pow(rimMask, 2.4);

        vec2 n = capsuleNormal(rel, b, r);
        // Stronger lateral bending like a thick lens edge, normalized to [0..1]
        vec2 rawBend = n * vec2(1.15, 0.45) * edgeCurve;
        vec2 clampedBend = clamp(rawBend, vec2(-1.0), vec2(1.0));
        vec2 encoded = vec2(0.5) + clampedBend * 0.49;

        gl_FragColor = vec4(encoded.x, encoded.y, 0.5, 1.0);
      }
    `;

    const compile = (type: number, src: string): WebGLShader | null => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return false;

    const program = gl.createProgram();
    if (!program) return false;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return false;
    }

    gl.useProgram(program);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    sharedGlCanvas = canvas;
    sharedGl = gl;
    sharedGlProgram = program;
    sharedGlUniforms = {
      uRes: gl.getUniformLocation(program, 'u_res'),
      uHalf: gl.getUniformLocation(program, 'u_half'),
      uRadius: gl.getUniformLocation(program, 'u_radius'),
    };
    return true;
  } catch {
    sharedGlCanvas = null;
    sharedGl = null;
    sharedGlProgram = null;
    sharedGlUniforms = null;
    return false;
  }
}

/**
 * Pure 2D-canvas fallback matching the exact GLSL SDF math if WebGL is unavailable.
 */
function renderDisplacementMap2D(texW: number, texH: number, radiusPx: number): string {
  const canvas = document.createElement('canvas');
  canvas.width = texW;
  canvas.height = texH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const img = ctx.createImageData(texW, texH);
  const data = img.data;
  const cx = texW * 0.5;
  const cy = texH * 0.5;
  const halfX = texW * 0.5;
  const halfY = texH * 0.5;
  const r = Math.max(1, Math.min(radiusPx, Math.min(halfX, halfY)));
  const bx = Math.max(0, halfX - r);
  const by = Math.max(0, halfY - r);
  const rimWidth = r * 0.42;

  const sdCapsule = (px: number, py: number) => {
    const dx = Math.abs(px) - bx;
    const dy = Math.abs(py) - by;
    const mx = Math.max(dx, 0);
    const my = Math.max(dy, 0);
    return Math.hypot(mx, my) + Math.min(Math.max(dx, dy), 0) - r;
  };

  const smoothstep = (e0: number, e1: number, x: number) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  for (let y = 0; y < texH; y++) {
    for (let x = 0; x < texW; x++) {
      const rx = x + 0.5 - cx;
      const ry = y + 0.5 - cy;
      const dist = sdCapsule(rx, ry);
      const rimMask = smoothstep(-rimWidth, -1.0, dist);
      const edgeCurve = Math.pow(rimMask, 2.4);

      let red = 128;
      let green = 128;

      if (edgeCurve > 0.0001) {
        const e = 1.5;
        const gx = sdCapsule(rx + e, ry) - sdCapsule(rx - e, ry);
        const gy = sdCapsule(rx, ry + e) - sdCapsule(rx, ry - e);
        const glen = Math.hypot(gx, gy);
        if (glen > 0.0001) {
          const nx = gx / glen;
          const ny = gy / glen;
          const bendX = Math.max(-1, Math.min(1, nx * 1.15 * edgeCurve));
          const bendY = Math.max(-1, Math.min(1, ny * 0.45 * edgeCurve));
          red = Math.round((0.5 + bendX * 0.49) * 255);
          green = Math.round((0.5 + bendY * 0.49) * 255);
        }
      }

      const idx = (y * texW + x) * 4;
      data[idx] = red;
      data[idx + 1] = green;
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

function getOrCreateFilter(rawW: number, rawH: number, rawR: number): FilterEntry | null {
  if (typeof window === 'undefined' || !supportsLiveSvgBackdrop()) return null;

  // Quantize to 4px buckets so matching pills share a single cached SDF texture
  const w = Math.max(24, Math.round(rawW / 4) * 4);
  const h = Math.max(20, Math.round(rawH / 4) * 4);
  const r = Math.max(4, Math.min(Math.round(rawR / 2) * 2, Math.floor(Math.min(w, h) * 0.5)));
  const id = `lg-sdf-${w}x${h}-r${r}`;

  const existing = filterRegistry.get(id);
  if (existing) return existing;

  // Respect devicePixelRatio capped at 2 and keep textures crisp & compact
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const texW = Math.min(512, Math.round(w * dpr));
  const texH = Math.min(512, Math.round(h * dpr));
  const scaleRatio = texW / w;
  const texR = r * scaleRatio;

  let mapUrl = '';

  if (ensureWebGL() && sharedGl && sharedGlCanvas && sharedGlProgram && sharedGlUniforms) {
    sharedGlCanvas.width = texW;
    sharedGlCanvas.height = texH;
    sharedGl.viewport(0, 0, texW, texH);
    sharedGl.useProgram(sharedGlProgram);
    if (sharedGlUniforms.uRes) sharedGl.uniform2f(sharedGlUniforms.uRes, texW, texH);
    if (sharedGlUniforms.uHalf) sharedGl.uniform2f(sharedGlUniforms.uHalf, texW * 0.5, texH * 0.5);
    if (sharedGlUniforms.uRadius) sharedGl.uniform1f(sharedGlUniforms.uRadius, texR);
    sharedGl.drawArrays(sharedGl.TRIANGLES, 0, 6);
    try {
      mapUrl = sharedGlCanvas.toDataURL('image/png');
    } catch {
      mapUrl = '';
    }
  }

  if (!mapUrl) {
    mapUrl = renderDisplacementMap2D(texW, texH, texR);
  }
  if (!mapUrl) return null;

  // Proportional rim refraction & very subtle RGB chromatic aberration strictly on outer edge
  const baseScale = Math.max(8, Math.min(30, Math.round(h * 0.36)));
  const caOffset = Math.max(1.2, Number((baseScale * 0.2).toFixed(1)));

  const entry: FilterEntry = {
    id,
    w,
    h,
    r,
    mapUrl,
    baseScale,
    caOffset,
  };

  filterRegistry.set(id, entry);
  notifyRegistry();
  return entry;
}

/**
 * Mount once at application root. Renders the deduplicated SVG <filter> definitions
 * backed by the shared WebGL SDF displacement maps.
 */
export const LiquidGlassFilterRegistry: React.FC = () => {
  const [filters, setFilters] = useState<FilterEntry[]>([]);

  useEffect(() => {
    const sync = () => setFilters(Array.from(filterRegistry.values()));
    sync();
    registryListeners.add(sync);
    return () => {
      registryListeners.delete(sync);
    };
  }, []);

  if (filters.length === 0) return null;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      className="pointer-events-none fixed left-0 top-0 h-0 w-0 overflow-hidden"
    >
      <defs>
        {filters.map((f) => (
          <filter
            key={f.id}
            id={f.id}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            filterUnits="objectBoundingBox"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={f.mapUrl}
              x="0"
              y="0"
              width="100%"
              height="100%"
              preserveAspectRatio="none"
              result="sdfMap"
            />

            {/* Rim-only lateral refraction with subtle RGB dispersion (0% in center) */}
            <feDisplacementMap
              in="SourceGraphic"
              in2="sdfMap"
              scale={f.baseScale + f.caOffset}
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispR"
            />
            <feColorMatrix
              in="dispR"
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="red"
            />

            <feDisplacementMap
              in="SourceGraphic"
              in2="sdfMap"
              scale={f.baseScale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispG"
            />
            <feColorMatrix
              in="dispG"
              type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="green"
            />

            <feDisplacementMap
              in="SourceGraphic"
              in2="sdfMap"
              scale={Math.max(0, f.baseScale - f.caOffset)}
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispB"
            />
            <feColorMatrix
              in="dispB"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="blue"
            />

            <feBlend in="red" in2="green" mode="screen" result="rg" />
            <feBlend in="rg" in2="blue" mode="screen" />
          </filter>
        ))}
      </defs>
    </svg>
  );
};

/**
 * Reusable hook attaching exact capsule SDF Liquid Glass refraction to any button/pill/panel.
 * - Observes real element geometry (width, height, border-radius) via ResizeObserver.
 * - Pauses/skips filter work for elements outside the viewport via IntersectionObserver.
 * - Falls back cleanly to CSS backdrop-filter if WebGL/SVG backdrop refraction is unavailable.
 */
export function useLiquidGlassPill<T extends HTMLElement = HTMLButtonElement>(enabled = true) {
  const ref = useRef<T | null>(null);
  const [filterId, setFilterId] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || !supportsLiveSvgBackdrop()) {
      setFilterId(null);
      return;
    }

    const el = ref.current;
    if (!el) return;

    let isVisible = false;
    let resizeObserver: ResizeObserver | null = null;
    let rafId: number | null = null;

    const measure = () => {
      if (!isVisible || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.width < 12 || rect.height < 12) return;
      const computed = window.getComputedStyle(ref.current);
      const rawRadius = parseFloat(computed.borderTopLeftRadius) || rect.height * 0.5;
      const entry = getOrCreateFilter(rect.width, rect.height, rawRadius);
      setFilterId(entry ? entry.id : null);
    };

    const scheduleMeasure = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        measure();
      });
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isVisible = entry.isIntersecting;
              if (isVisible) {
                scheduleMeasure();
              }
            },
            { rootMargin: '80px 0px' }
          )
        : null;

    if (observer) {
      observer.observe(el);
    } else {
      isVisible = true;
      scheduleMeasure();
    }

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (isVisible) scheduleMeasure();
      });
      resizeObserver.observe(el);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer?.disconnect();
      resizeObserver?.disconnect();
    };
  }, [enabled]);

  const style: React.CSSProperties | undefined =
    enabled && filterId
      ? {
          backdropFilter: `url(#${filterId})`,
          WebkitBackdropFilter: `url(#${filterId})`,
        }
      : undefined;

  return { ref, style, hasLiveRefraction: Boolean(enabled && filterId) };
}

interface LiquidGlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  enabled?: boolean;
}

/**
 * Drop-in capsule Liquid Glass button adapting SDF refraction to its real size and radius.
 */
export const LiquidGlassButton: React.FC<LiquidGlassButtonProps> = ({
  enabled = true,
  className = '',
  style,
  children,
  ...rest
}) => {
  const { ref, style: glassStyle, hasLiveRefraction } = useLiquidGlassPill<HTMLButtonElement>(enabled);

  return (
    <button
      ref={ref}
      style={glassStyle ? { ...style, ...glassStyle } : style}
      data-liquid-live={hasLiveRefraction ? 'true' : undefined}
      className={`${enabled ? 'liquid-glass-pill' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
};
