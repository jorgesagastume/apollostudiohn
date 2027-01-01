import React, { useEffect, useRef, useState } from 'react';
import { PortfolioProject } from '../data/portfolioData';

interface PortfolioSlideArtProps {
  project: PortfolioProject;
  isActive: boolean;
  compact?: boolean;
  interactive?: boolean;
  viewMode?: 'desktop' | 'mobile';
  staticOnly?: boolean;
  isLight?: boolean;
  onLoadChange?: (loaded: boolean) => void;
}

interface LiveSitePreviewProps {
  url: string;
  title: string;
  fallbackSrc?: string;
  fallbackAlt?: string;
  isMobileView?: boolean;
  interactive?: boolean;
  staticOnly?: boolean;
  bgClass?: string;
  isLight?: boolean;
  onLoadChange?: (loaded: boolean) => void;
}

const LiveSitePreview: React.FC<LiveSitePreviewProps> = ({
  url,
  title,
  fallbackSrc,
  fallbackAlt = '',
  isMobileView = false,
  interactive = false,
  staticOnly = false,
  bgClass = 'bg-[#040814]',
  isLight = false,
  onLoadChange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const onLoadChangeRef = useRef(onLoadChange);
  onLoadChangeRef.current = onLoadChange;
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    onLoadChangeRef.current?.(staticOnly);
  }, [url, isMobileView, staticOnly]);

  useEffect(() => {
    if (staticOnly) return;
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
  }, [staticOnly]);

  // Mobile uses true iPhone 15/16 Pro width (393px) so the full responsive page
  // fits edge-to-edge inside the outlined iPhone border without clipping.
  // Desktop uses 1024px (lg breakpoint) so full desktop layouts fill the entire
  // preview width edge-to-edge with no empty side borders.
  const virtualWidth = isMobileView ? 393 : 1024;
  const hasMeasured = size.w > 0 && size.h > 0;
  const scale = hasMeasured ? size.w / virtualWidth : 1;
  const virtualHeight =
    hasMeasured && scale > 0 ? size.h / scale : isMobileView ? 852 : 640;
  const showFallback = Boolean(fallbackSrc) && (!isMobileView || staticOnly);

  const handleIframeLoad = () => {
    setLoaded(true);
    onLoadChangeRef.current?.(true);
  };

  return (
    <div ref={containerRef} className={`relative h-full w-full overflow-hidden ${bgClass} select-none`}>
      {/* Show fallback screenshot only when explicitly provided */}
      {showFallback && (
        <img
          src={fallbackSrc}
          alt={fallbackAlt}
          draggable={false}
          className={`pointer-events-none h-full w-full object-cover object-top transition-opacity duration-500 ${
            !staticOnly && loaded ? 'opacity-0' : 'opacity-100'
          }`}
        />
      )}

      {/* Smooth shimmer skeleton while live site loads */}
      {!showFallback && !staticOnly && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-500 ${
            isLight ? 'bg-zinc-100' : bgClass
          } ${loaded ? 'opacity-0' : 'opacity-100'}`}
        >
          <div
            className={`h-full w-full ${
              isLight ? 'skeleton-shimmer-light' : 'skeleton-shimmer'
            }`}
          />
        </div>
      )}

      {!staticOnly && hasMeasured && (
        <iframe
          src={url}
          title={title}
          loading="eager"
          scrolling={interactive ? 'yes' : 'no'}
          onLoad={handleIframeLoad}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          style={{
            width: `${virtualWidth}px`,
            height: `${Math.ceil(virtualHeight)}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className={`absolute left-0 top-0 border-0 transition-opacity duration-500 ${
            interactive ? 'pointer-events-auto' : 'pointer-events-none'
          } ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
};

interface StaticImagePreviewProps {
  src: string;
  alt: string;
  bgClass?: string;
  imgClassName?: string;
  onLoadChange?: (loaded: boolean) => void;
}

const StaticImagePreview: React.FC<StaticImagePreviewProps> = ({
  src,
  alt,
  bgClass = 'bg-[#080809]',
  imgClassName = 'object-cover object-center',
  onLoadChange,
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const onLoadChangeRef = useRef(onLoadChange);
  onLoadChangeRef.current = onLoadChange;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      onLoadChangeRef.current?.(true);
    } else {
      onLoadChangeRef.current?.(false);
    }
  }, [src]);

  return (
    <div className={`relative h-full w-full overflow-hidden ${bgClass} select-none flex items-center justify-center`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        draggable={false}
        onLoad={() => onLoadChangeRef.current?.(true)}
        onError={() => onLoadChangeRef.current?.(true)}
        className={`pointer-events-none h-full w-full ${imgClassName}`}
      />
    </div>
  );
};

export const PortfolioSlideArt: React.FC<PortfolioSlideArtProps> = ({
  project,
  interactive = false,
  viewMode = 'desktop',
  staticOnly = false,
  isLight = false,
  onLoadChange,
}) => {
  const isMobileView = viewMode === 'mobile';

  switch (project.id) {
    case 'steel-home':
      if (isMobileView) {
        return (
          <LiveSitePreview
            url={project.liveUrl || 'https://www.steelhomehnd.net/'}
            title="Vista previa móvil de Steel Home Honduras"
            fallbackSrc={`${import.meta.env.BASE_URL}assets/steel-home-1.jpg`}
            fallbackAlt="Primera página móvil de Steel Home Honduras"
            isMobileView={true}
            interactive={interactive}
            staticOnly={staticOnly}
            bgClass="bg-[#131210]"
            isLight={isLight}
            onLoadChange={onLoadChange}
          />
        );
      }
      return (
        <StaticImagePreview
          src={`${import.meta.env.BASE_URL}assets/steel-home-desktop.jpg`}
          alt="Vista previa desktop de Steel Home Honduras"
          bgClass="bg-[#131210]"
          imgClassName="object-cover object-top"
          onLoadChange={onLoadChange}
        />
      );

    case 'franco-ligue':
      return (
        <LiveSitePreview
          url={project.liveUrl || 'https://franco-ligue.netlify.app/'}
          title={
            isMobileView
              ? 'Vista previa móvil de UEFA Franco Ligue'
              : 'Vista previa desktop de UEFA Franco Ligue'
          }
          isMobileView={isMobileView}
          interactive={interactive}
          staticOnly={staticOnly}
          bgClass="bg-[#040814]"
          isLight={isLight}
          onLoadChange={onLoadChange}
        />
      );

    /* APPLE.COM — AirPods Pro 3 */
    case 'apple-web':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#080809] select-none flex items-center justify-center">
          <img
            src={`${import.meta.env.BASE_URL}assets/apple-desktop.png`}
            alt="AirPods Pro 3 en Apple"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-center transform-gpu [image-rendering:-webkit-optimize-contrast]"
          />
        </div>
      );

    /* PORSCHE.COM — Porsche 911 GT3 */
    case 'porsche-web':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#080809] select-none flex items-center justify-center">
          <img
            src={`${import.meta.env.BASE_URL}assets/porsche-desktop.png`}
            alt="Porsche 911 GT3"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-center transform-gpu [image-rendering:-webkit-optimize-contrast]"
          />
        </div>
      );

    /* ROLEX.COM — Rolex */
    case 'rolex-web':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#080809] select-none flex items-center justify-center">
          <img
            src={`${import.meta.env.BASE_URL}assets/rolex-desktop.png`}
            alt="Rolex"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-center transform-gpu [image-rendering:-webkit-optimize-contrast]"
          />
        </div>
      );

    /* SPOTIFY.COM — Captura real del reproductor web oficial de Spotify */
    case 'spotify-web':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#121212] select-none">
          <img
            src={`${import.meta.env.BASE_URL}assets/spotify-desktop.png`}
            alt="Captura real de escritorio de la aplicación web oficial de Spotify (open.spotify.com)"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-top"
          />
        </div>
      );

    default:
      return null;
  }
};
