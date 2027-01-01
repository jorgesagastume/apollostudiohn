import React, { useEffect, useRef, useState } from 'react';
import { useLocale } from '../context/LocaleContext';
import { PortfolioProject, ProjectId } from '../data/portfolioData';

interface PortfolioSlideArtProps {
  project: PortfolioProject;
  isActive: boolean;
  compact?: boolean;
  interactive?: boolean;
  viewMode?: 'desktop' | 'mobile';
  staticOnly?: boolean;
  /** Only mounts an external live iframe when explicitly requested. */
  liveMode?: boolean;
  /** Controls how the desktop screenshot scales inside its container. */
  desktopFit?: 'cover' | 'contain';
}

interface ScreenshotConfig {
  bgClass: string;
  desktopSrc: string;
  desktopAltEs: string;
  desktopAltEn: string;
  desktopObjectPosition?: 'top' | 'center';
  desktopAspectClass: string;
  /** Real portrait mobile screenshot captured at phone aspect ratio. */
  mobileSrc?: string;
  mobileAltEs?: string;
  mobileAltEn?: string;
  mobileAspectClass?: string;
}

const BASE = import.meta.env.BASE_URL;

const PROJECT_SCREENSHOTS: Record<ProjectId, ScreenshotConfig> = {
  'steel-home': {
    bgClass: 'bg-[#131210]',
    desktopSrc: `${BASE}assets/steel-home-desktop.jpg`,
    desktopAltEs: 'Vista previa de escritorio de Steel Home Honduras',
    desktopAltEn: 'Desktop preview of Steel Home Honduras',
    desktopObjectPosition: 'top',
    desktopAspectClass: 'aspect-[1440/928]',
    mobileSrc: `${BASE}assets/steel-home-mobile.png`,
    mobileAltEs: 'Vista previa móvil de Steel Home Honduras',
    mobileAltEn: 'Mobile preview of Steel Home Honduras',
    mobileAspectClass: 'aspect-[520/1127]',
  },
  'franco-ligue': {
    bgClass: 'bg-[#040814]',
    desktopSrc: `${BASE}assets/aistudio/franco_ligue_escritorio_16x10_80779772.png`,
    desktopAltEs: 'Vista previa de escritorio de UEFA Franco Ligue',
    desktopAltEn: 'Desktop preview of UEFA Franco Ligue',
    desktopObjectPosition: 'top',
    desktopAspectClass: 'aspect-[16/10]',
    mobileSrc: `${BASE}assets/aistudio/franco_ligue_movil_393x852_f5b064c1.png`,
    mobileAltEs: 'Vista previa móvil de UEFA Franco Ligue',
    mobileAltEn: 'Mobile preview of UEFA Franco Ligue',
    mobileAspectClass: 'aspect-[393/852]',
  },
  'apple-web': {
    bgClass: 'bg-[#080809]',
    desktopSrc: `${BASE}assets/apple-desktop.png`,
    desktopAltEs: 'AirPods Pro 3 en Apple',
    desktopAltEn: 'AirPods Pro 3 on Apple',
    desktopObjectPosition: 'center',
    desktopAspectClass: 'aspect-[1672/941]',
  },
  'porsche-web': {
    bgClass: 'bg-[#080809]',
    desktopSrc: `${BASE}assets/porsche-desktop.png`,
    desktopAltEs: 'Porsche 911 GT3',
    desktopAltEn: 'Porsche 911 GT3',
    desktopObjectPosition: 'center',
    desktopAspectClass: 'aspect-[1672/941]',
  },
  'rolex-web': {
    bgClass: 'bg-[#080809]',
    desktopSrc: `${BASE}assets/rolex-desktop.png`,
    desktopAltEs: 'Rolex GMT-Master II',
    desktopAltEn: 'Rolex GMT-Master II',
    desktopObjectPosition: 'center',
    desktopAspectClass: 'aspect-[1672/941]',
  },
  'spotify-web': {
    bgClass: 'bg-[#121212]',
    desktopSrc: `${BASE}assets/spotify-desktop.png`,
    desktopAltEs: 'Captura de escritorio del reproductor web oficial de Spotify',
    desktopAltEn: 'Desktop screenshot of the official Spotify web player',
    desktopObjectPosition: 'top',
    desktopAspectClass: 'aspect-[1280/768]',
  },
  'pulp-web': {
    bgClass: 'bg-[#ffcc00]',
    desktopSrc: `${BASE}assets/pulp-desktop.jpg`,
    desktopAltEs: 'Vista previa de Pulp Beverage Co.',
    desktopAltEn: 'Pulp Beverage Co. preview',
    desktopObjectPosition: 'center',
    desktopAspectClass: 'aspect-[1280/720]',
  },
  'brand-web': {
    bgClass: 'bg-[#fafaf9]',
    desktopSrc: `${BASE}assets/brand-desktop.png`,
    desktopAltEs: 'Vista previa de Brand Design Studio',
    desktopAltEn: 'Brand Design Studio preview',
    desktopObjectPosition: 'center',
    desktopAspectClass: 'aspect-[1280/720]',
  },
  'outnoon-web': {
    bgClass: 'bg-[#18181b]',
    desktopSrc: `${BASE}assets/outnoon-desktop.jpg`,
    desktopAltEs: 'Vista previa de Outnoon Store',
    desktopAltEn: 'Outnoon Store preview',
    desktopObjectPosition: 'center',
    desktopAspectClass: 'aspect-[1280/720]',
  },
  'material-web': {
    bgClass: 'bg-[#eef2ec]',
    desktopSrc: `${BASE}assets/material-desktop.png`,
    desktopAltEs: 'Vista previa de Material Bottle',
    desktopAltEn: 'Material Bottle preview',
    desktopObjectPosition: 'center',
    desktopAspectClass: 'aspect-[590/338]',
  },
};

export function getProjectFrameMeta(projectId: ProjectId): {
  bgClass: string;
  desktopAspectClass: string;
  mobileAspectClass: string;
} {
  const cfg = PROJECT_SCREENSHOTS[projectId];
  return {
    bgClass: cfg?.bgClass ?? 'bg-[#080809]',
    desktopAspectClass: cfg?.desktopAspectClass ?? 'aspect-video',
    mobileAspectClass: cfg?.mobileAspectClass ?? 'aspect-[393/852]',
  };
}

interface LiveSitePreviewProps {
  url: string;
  title: string;
  fallbackSrc: string;
  fallbackAlt: string;
  isMobileView?: boolean;
  interactive?: boolean;
  bgClass?: string;
}

const LiveSitePreview: React.FC<LiveSitePreviewProps> = ({
  url,
  title,
  fallbackSrc,
  fallbackAlt,
  isMobileView = false,
  interactive = false,
  bgClass = 'bg-[#040814]',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [url, isMobileView]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      setSize({ w: el.clientWidth, h: el.clientHeight });
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const virtualWidth = isMobileView ? 393 : 1024;
  const hasMeasured = size.w > 0 && size.h > 0;
  const scale = hasMeasured ? size.w / virtualWidth : 1;
  const virtualHeight =
    hasMeasured && scale > 0 ? size.h / scale : isMobileView ? 852 : 640;

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden ${bgClass} select-none`}
    >
      <img
        src={fallbackSrc}
        alt={fallbackAlt}
        draggable={false}
        className={`pointer-events-none h-full w-full object-cover object-top transition-opacity duration-500 ${
          loaded ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {!loaded && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30"
        >
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/25 border-t-white/80" />
        </div>
      )}

      {hasMeasured && (
        <iframe
          src={url}
          title={title}
          loading="eager"
          scrolling={interactive ? 'yes' : 'no'}
          onLoad={() => setLoaded(true)}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          style={{
            width: `${virtualWidth}px`,
            height: `${Math.ceil(virtualHeight)}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className={`absolute left-0 top-0 border-0 transition-opacity duration-300 ${
            interactive ? 'pointer-events-auto' : 'pointer-events-none'
          } ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
};

export const PortfolioSlideArt: React.FC<PortfolioSlideArtProps> = ({
  project,
  interactive = false,
  viewMode = 'desktop',
  staticOnly = false,
  liveMode = false,
  desktopFit = 'cover',
}) => {
  const { language } = useLocale();
  const isEn = language === 'en';
  const isMobileView = viewMode === 'mobile';

  const config = PROJECT_SCREENSHOTS[project.id];
  if (!config) return null;

  const fallbackSrc = isMobileView && config.mobileSrc ? config.mobileSrc : config.desktopSrc;
  const fallbackAlt =
    isMobileView && config.mobileSrc
      ? (isEn ? config.mobileAltEn : config.mobileAltEs) ?? config.desktopAltEs
      : isEn
        ? config.desktopAltEn
        : config.desktopAltEs;

  // Only load live external iframe when explicitly requested by user
  if (liveMode && !staticOnly && project.liveUrl) {
    return (
      <LiveSitePreview
        url={project.liveUrl}
        title={
          isMobileView
            ? isEn
              ? `Live mobile preview of ${project.title}`
              : `Vista previa móvil en vivo de ${project.title}`
            : isEn
              ? `Live desktop preview of ${project.title}`
              : `Vista previa desktop en vivo de ${project.title}`
        }
        fallbackSrc={fallbackSrc}
        fallbackAlt={fallbackAlt}
        isMobileView={isMobileView}
        interactive={interactive}
        bgClass={config.bgClass}
      />
    );
  }

  // Mobile view: show the single real portrait phone screenshot filling its matching frame
  if (isMobileView) {
    if (config.mobileSrc) {
      return (
        <div className={`relative h-full w-full overflow-hidden ${config.bgClass} select-none`}>
          <img
            src={config.mobileSrc}
            alt={fallbackAlt}
            loading="eager"
            decoding="async"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-top"
          />
        </div>
      );
    }

    // Reference brands without a mobile URL show their single capture cleanly centered
    return (
      <div
        className={`relative h-full w-full overflow-hidden ${config.bgClass} flex items-center justify-center px-2.5 select-none`}
      >
        <img
          src={config.desktopSrc}
          alt={fallbackAlt}
          loading="eager"
          decoding="async"
          draggable={false}
          className="pointer-events-none block h-auto w-full rounded-lg border border-white/10 object-contain shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
        />
      </div>
    );
  }

  // Desktop view: full uncropped screenshot when desktopFit='contain', or edge-to-edge cover
  const isDesktopContain = desktopFit === 'contain';
  const objectPosClass = isDesktopContain
    ? 'object-center'
    : config.desktopObjectPosition === 'center'
      ? 'object-center'
      : 'object-top';

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${config.bgClass} select-none flex items-center justify-center`}
    >
      <img
        src={config.desktopSrc}
        alt={fallbackAlt}
        loading="eager"
        decoding="async"
        draggable={false}
        className={`pointer-events-none h-full w-full ${
          isDesktopContain ? 'object-contain' : 'object-cover'
        } ${objectPosClass} transform-gpu [image-rendering:-webkit-optimize-contrast]`}
      />
    </div>
  );
};
