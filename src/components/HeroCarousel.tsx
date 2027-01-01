import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { HERO_CAROUSEL_PROJECTS } from '../data/portfolioData';
import { LiquidGlassButton } from './LiquidGlass';
import { ParallaxImage } from './ParallaxImage';
import { PortfolioSlideArt } from './PortfolioSlideArt';

interface HeroCarouselProps {
  onOpenPortfolio: () => void;
  onQuoteClick: () => void;
}

function normalizeAngle(deg: number): number {
  let a = deg % 360;
  if (a > 180) a -= 360;
  if (a < -180) a += 360;
  return a;
}

const HERO_VIDEOS = [
  {
    src: `${import.meta.env.BASE_URL}assets/aistudio/hero_1_opt.mp4`,
    playbackRate: 0.9,
    clipMs: 10000,
  },
  {
    src: `${import.meta.env.BASE_URL}assets/aistudio/hero_2_opt.mp4`,
    playbackRate: 0.9,
    clipMs: 10000,
  },
  {
    src: `${import.meta.env.BASE_URL}assets/aistudio/hero_3_opt.mp4`,
    playbackRate: 0.85,
    clipMs: 10000,
  },
  {
    src: `${import.meta.env.BASE_URL}assets/aistudio/hero_4_opt.mp4`,
    playbackRate: 0.9,
    clipMs: 10000,
  },
] as const;

const HERO_POSTER = `${import.meta.env.BASE_URL}assets/apollo-hero-poster.jpg`;

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  onOpenPortfolio,
  onQuoteClick,
}) => {
  const { language } = useLocale();
  const isEn = language === 'en';
  const total = HERO_CAROUSEL_PROJECTS.length; // 6 cards
  const stepDeg = 360 / total; // 60deg

  const [rotationY, setRotationY] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [viewportWidth, setViewportWidth] = useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );
  const [activeVideoIdx, setActiveVideoIdx] = useState<number>(0);

  const rotationRef = useRef<number>(0);
  const targetRotationRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const animFrameRef = useRef<number | null>(null);
  const lastScrollYRef = useRef<number>(
    typeof window !== 'undefined' ? window.scrollY : 0
  );
  const scrollSettleTimerRef = useRef<number | null>(null);

  const dragStartX = useRef<number | null>(null);
  const dragStartRot = useRef<number>(0);
  const lastPointerX = useRef<number>(0);
  const lastPointerTime = useRef<number>(0);
  const dragVelocityRef = useRef<number>(0);
  const didDragMove = useRef<boolean>(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const isHeroVisibleRef = useRef<boolean>(true);
  const [isHeroActive, setIsHeroActive] = useState<boolean>(true);

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Pause hero video playback when scrolled off-screen or when tab is hidden
  useEffect(() => {
    const syncPlayback = () => {
      const shouldRun = isHeroVisibleRef.current && !document.hidden;
      setIsHeroActive(shouldRun);
      const activeEl = videoRefs.current[activeVideoIdx];
      if (!activeEl) return;
      if (!shouldRun) {
        activeEl.pause();
      } else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        activeEl.play().catch(() => {});
      }
    };

    const el = sectionRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isHeroVisibleRef.current = entries[0]?.isIntersecting ?? true;
          syncPlayback();
        },
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [activeVideoIdx]);

  // Loop cleanly through optimized videos with smooth 1s crossfades (only when hero is visible)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const activeClip = HERO_VIDEOS[activeVideoIdx];
    const activeEl = videoRefs.current[activeVideoIdx];

    if (activeEl) {
      activeEl.muted = true;
      activeEl.defaultMuted = true;
      activeEl.playsInline = true;
      activeEl.playbackRate = activeClip.playbackRate;
      if (prefersReducedMotion || !isHeroActive) {
        activeEl.pause();
      } else {
        if (activeEl.currentTime > 0.25 && activeEl.ended) {
          try {
            activeEl.currentTime = 0;
          } catch {
            // Ignore seek before metadata loads
          }
        }
        activeEl.play().catch(() => {});
      }
    }

    if (prefersReducedMotion || !isHeroActive) return;

    const pauseOutgoingTimer = window.setTimeout(() => {
      videoRefs.current.forEach((el, idx) => {
        if (!el || idx === activeVideoIdx) return;
        el.pause();
        try {
          el.currentTime = 0;
        } catch {
          // Ignore seek error
        }
      });
    }, 1050);

    const advanceTimer = window.setTimeout(() => {
      setActiveVideoIdx((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, activeClip.clipMs);

    return () => {
      window.clearTimeout(pauseOutgoingTimer);
      window.clearTimeout(advanceTimer);
    };
  }, [activeVideoIdx, isHeroActive]);

  // Track responsive sizing for 3D ring radius and horizontal card dimensions
  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Preload lightweight WebP carousel artwork while the initial splash animation runs
  useEffect(() => {
    const base = import.meta.env.BASE_URL;
    const assetsToPreload = [
      `${base}assets/steel-home-desktop.webp`,
      `${base}assets/apple-desktop.webp`,
      `${base}assets/porsche-desktop.webp`,
      `${base}assets/rolex-desktop.webp`,
      `${base}assets/spotify-desktop.webp`,
    ];
    assetsToPreload.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });
  }, []);

  const startAnimationToTarget = useCallback(() => {
    if (animFrameRef.current !== null) return;
    let lastTime = performance.now();

    const stiffness = 38;
    const damping = 12.6;
    const maxSpeed = 245;

    const step = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const current = rotationRef.current;
      const target = targetRotationRef.current;
      const vel = velocityRef.current;

      const force = (target - current) * stiffness;
      const accel = force - vel * damping;
      let nextVel = vel + accel * dt;
      if (nextVel > maxSpeed) nextVel = maxSpeed;
      if (nextVel < -maxSpeed) nextVel = -maxSpeed;
      const nextPos = current + nextVel * dt;

      if (Math.abs(target - nextPos) < 0.05 && Math.abs(nextVel) < 0.15) {
        rotationRef.current = target;
        velocityRef.current = 0;
        setRotationY(target);
        animFrameRef.current = null;
        return;
      }

      velocityRef.current = nextVel;
      rotationRef.current = nextPos;
      setRotationY(nextPos);
      animFrameRef.current = requestAnimationFrame(step);
    };

    animFrameRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
      if (scrollSettleTimerRef.current !== null) {
        window.clearTimeout(scrollSettleTimerRef.current);
      }
    };
  }, []);

  const scheduleSoftCardSettle = useCallback(() => {
    if (scrollSettleTimerRef.current !== null) {
      window.clearTimeout(scrollSettleTimerRef.current);
    }
    scrollSettleTimerRef.current = window.setTimeout(() => {
      const snappedIndex = Math.round(-targetRotationRef.current / stepDeg);
      targetRotationRef.current = -snappedIndex * stepDeg;
      startAnimationToTarget();
    }, 150);
  }, [stepDeg, startAnimationToTarget]);

  // Rotate 3D carousel smoothly on page scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - lastScrollYRef.current;
      lastScrollYRef.current = currentScrollY;

      if (currentScrollY <= 1100 || currentScrollY - deltaY <= 1100) {
        targetRotationRef.current -= deltaY * 0.28;
        startAnimationToTarget();
        scheduleSoftCardSettle();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [startAnimationToTarget, scheduleSoftCardSettle]);

  const frontIndex = (() => {
    let bestIdx = 0;
    let bestAbs = Infinity;
    for (let i = 0; i < total; i++) {
      const cardWorldAngle = Math.abs(normalizeAngle(rotationY + i * stepDeg));
      if (cardWorldAngle < bestAbs) {
        bestAbs = cardWorldAngle;
        bestIdx = i;
      }
    }
    return bestIdx;
  })();

  const activeProject = HERO_CAROUSEL_PROJECTS[frontIndex];

  const rotateBySteps = useCallback(
    (deltaSteps: number) => {
      if (scrollSettleTimerRef.current !== null) {
        window.clearTimeout(scrollSettleTimerRef.current);
      }
      const currentBase = targetRotationRef.current;
      const snappedIndex = Math.round(-currentBase / stepDeg);
      const nextIndex = snappedIndex + deltaSteps;
      targetRotationRef.current = -nextIndex * stepDeg;
      startAnimationToTarget();
    },
    [stepDeg, startAnimationToTarget]
  );

  const rotateToIndex = useCallback(
    (index: number) => {
      if (scrollSettleTimerRef.current !== null) {
        window.clearTimeout(scrollSettleTimerRef.current);
      }
      const currentRot = targetRotationRef.current;
      const currentAngleForIdx = normalizeAngle(currentRot + index * stepDeg);
      targetRotationRef.current = currentRot - currentAngleForIdx;
      startAnimationToTarget();
    },
    [stepDeg, startAnimationToTarget]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft') rotateBySteps(-1);
      if (e.key === 'ArrowRight') rotateBySteps(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [rotateBySteps]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (scrollSettleTimerRef.current !== null) {
      window.clearTimeout(scrollSettleTimerRef.current);
    }
    dragStartX.current = e.clientX;
    dragStartRot.current = rotationRef.current;
    lastPointerX.current = e.clientX;
    lastPointerTime.current = performance.now();
    dragVelocityRef.current = 0;
    velocityRef.current = 0;
    didDragMove.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartX.current === null) return;
    const now = performance.now();
    const dt = Math.max(0.004, (now - lastPointerTime.current) / 1000);
    const stepDx = e.clientX - lastPointerX.current;
    const instantVel = (stepDx * 0.28) / dt;
    dragVelocityRef.current = dragVelocityRef.current * 0.55 + instantVel * 0.45;
    lastPointerX.current = e.clientX;
    lastPointerTime.current = now;

    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 6) {
      didDragMove.current = true;
    }
    const next = dragStartRot.current + dx * 0.28;
    rotationRef.current = next;
    targetRotationRef.current = next;
    setRotationY(next);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    dragStartX.current = null;
    setIsDragging(false);

    if (didDragMove.current) {
      const releaseVel = Math.max(-245, Math.min(245, dragVelocityRef.current));
      velocityRef.current = releaseVel;
      const projected = rotationRef.current + releaseVel * 0.26;
      const snappedIndex = Math.round(-projected / stepDeg);
      targetRotationRef.current = -snappedIndex * stepDeg;
      startAnimationToTarget();
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      targetRotationRef.current -= e.deltaX * 0.28;
      startAnimationToTarget();
      scheduleSoftCardSettle();
    }
  };

  const isLargeDesktop = viewportWidth >= 1400;
  const isMediumDesktop = viewportWidth >= 1200 && viewportWidth < 1400;
  const isDesktop = viewportWidth >= 1024;
  const isLaptopOrTabletWide = viewportWidth >= 768 && viewportWidth < 1024;
  const isSmallTablet = viewportWidth >= 640 && viewportWidth < 768;

  const cardWidth = isLargeDesktop
    ? 740
    : isMediumDesktop
      ? 640
      : isDesktop
        ? 540
        : isLaptopOrTabletWide
          ? 440
          : isSmallTablet
            ? 304
            : 224;
  const cardHeight = isLargeDesktop
    ? 416
    : isMediumDesktop
      ? 360
      : isDesktop
        ? 304
        : isLaptopOrTabletWide
          ? 248
          : isSmallTablet
            ? 171
            : 126;
  const ringRadius = isLargeDesktop
    ? 795
    : isMediumDesktop
      ? 690
      : isDesktop
        ? 580
        : isLaptopOrTabletWide
          ? 475
          : isSmallTablet
            ? 330
            : 225;
  const stagePerspective = isLargeDesktop
    ? '1500px'
    : isMediumDesktop
      ? '1360px'
      : isDesktop
        ? '1180px'
        : isLaptopOrTabletWide
          ? '980px'
          : isSmallTablet
            ? '780px'
            : '620px';

  return (
    <section
      ref={sectionRef}
      id="portafolio"
      aria-label="Portafolio 3D interactivo de Apollo Studio"
      className="relative overflow-x-clip bg-[#080809] pb-16 sm:pb-20"
    >
      {/* Top 3D Carousel + Video Stage (Video exclusive to carousel & 2 nav buttons) */}
      <div className="relative w-full pt-24 sm:pt-28 md:pt-32 lg:pt-36 pb-10 sm:pb-12 md:pb-14">
        {/* Seamless Crossfading Cinema Backdrop with Progressive Preloading */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden transform-gpu select-none"
          style={{
            maskImage:
              'linear-gradient(180deg, #000000 0%, #000000 68%, rgba(0,0,0,0.68) 84%, rgba(0,0,0,0.18) 93%, transparent 99%)',
            WebkitMaskImage:
              'linear-gradient(180deg, #000000 0%, #000000 68%, rgba(0,0,0,0.68) 84%, rgba(0,0,0,0.18) 93%, transparent 99%)',
          }}
        >
          {HERO_VIDEOS.map((clip, idx) => {
            const isClipActive = activeVideoIdx === idx;
            const isNextClip = (activeVideoIdx + 1) % HERO_VIDEOS.length === idx;
            const preloadMode = isClipActive ? 'auto' : isNextClip ? 'metadata' : 'none';
            return (
              <video
                key={clip.src}
                ref={(el) => {
                  videoRefs.current[idx] = el;
                  if (el) {
                    el.muted = true;
                    el.defaultMuted = true;
                    el.playsInline = true;
                  }
                }}
                src={clip.src}
                poster={idx === 0 ? HERO_POSTER : undefined}
                autoPlay={idx === 0}
                muted
                playsInline
                preload={preloadMode}
                onCanPlay={(e) => {
                  if (isClipActive && isHeroActive) {
                    const v = e.currentTarget;
                    v.playbackRate = clip.playbackRate;
                    if (v.paused && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                      v.play().catch(() => {});
                    }
                  }
                }}
                onEnded={() => {
                  setActiveVideoIdx((prev) =>
                    prev === idx ? (prev + 1) % HERO_VIDEOS.length : prev
                  );
                }}
                className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out transform-gpu ${
                  isClipActive ? 'z-[1] opacity-95' : 'z-0 opacity-0'
                }`}
              />
            );
          })}

          {/* Subtle warm radial spotlight */}
          <div
            className="pointer-events-none absolute top-12 left-1/2 z-[2] -translate-x-1/2 h-[500px] w-[1040px] rounded-full opacity-20 blur-3xl transition-colors duration-500"
            style={{
              background: `radial-gradient(circle, ${activeProject.accentHex}28 0%, transparent 68%)`,
            }}
          />
        </div>

        {/* Level 3D 6-Card Orbital Carousel Wrapper */}
        <div className="relative z-10 isolate w-full">
          <div
            onMouseLeave={handlePointerUp}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onWheel={handleWheel}
            className={`relative z-10 isolate flex w-full items-center justify-center select-none touch-pan-y ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            style={{
              height: `${cardHeight + 48}px`,
              perspective: stagePerspective,
              perspectiveOrigin: '50% 50%',
            }}
          >
          {/* Level 3D Ring centered so front card sits at z=0 and sides/rear curve smoothly away */}
          <div
            style={{
              width: `${cardWidth}px`,
              height: `${cardHeight}px`,
              transformStyle: 'preserve-3d',
              transform: `translateZ(-${ringRadius}px) rotateY(${rotationY}deg)`,
            }}
            className="relative"
          >
            {HERO_CAROUSEL_PROJECTS.map((project, index) => {
              const cardAngle = index * stepDeg;
              const worldAngleDeg = normalizeAngle(rotationY + cardAngle);
              const depthFactor = (Math.cos((worldAngleDeg * Math.PI) / 180) + 1) / 2; // 1 front, 0 back
              const isFront = index === frontIndex;

              return (
                <div
                  key={project.id}
                  onClick={() => {
                    if (didDragMove.current) return;
                    if (!isFront) {
                      rotateToIndex(index);
                    }
                  }}
                  style={{
                    width: `${cardWidth}px`,
                    height: `${cardHeight}px`,
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${cardAngle}deg) translateZ(${ringRadius}px)`,
                  }}
                  className={`absolute inset-0 ${isFront ? '' : 'cursor-pointer'}`}
                >
                  {/* FRONT FACE: Clean Edge-to-Edge Horizontal Card */}
                  <div
                    style={{ backfaceVisibility: 'hidden' }}
                    className="absolute inset-0 overflow-hidden rounded-xl bg-[#0a0a0c] shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                  >
                    <PortfolioSlideArt
                      project={project}
                      isActive={isFront}
                      viewMode="desktop"
                      staticOnly={project.id === 'franco-ligue' ? false : !isFront}
                    />
                    {/* Subtle 3D depth shading as card curves away from center */}
                    <div
                      aria-hidden="true"
                      style={{ opacity: Math.max(0, (1 - depthFactor) * 0.45) }}
                      className="pointer-events-none absolute inset-0 bg-black"
                    />
                  </div>

                  {/* BACK FACE: Mirrored Glass Reflection of Each Card */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                    className="absolute inset-0 overflow-hidden rounded-xl bg-[#0a0a0c] shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
                  >
                    {/* Horizontally mirrored card artwork */}
                    <div className="h-full w-full scale-x-[-1] opacity-45 blur-[0.5px]">
                      <PortfolioSlideArt
                        project={project}
                        isActive={false}
                        viewMode="desktop"
                        staticOnly={true}
                      />
                    </div>

                    {/* Smoked glass depth tint + diagonal mirror reflection sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(125deg, rgba(255,255,255,0.14) 0%, rgba(10,10,12,0.35) 38%, rgba(8,8,10,0.62) 100%)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          </div>

          {/* Desktop & Laptop (>= 768px): Floating Liquid Glass Anterior / Siguiente Capsules */}
          <div className="pointer-events-none hidden md:flex absolute inset-x-0 bottom-11 z-30 items-center justify-center gap-3 px-4">
            <LiquidGlassButton
              type="button"
              mode="lens"
              onClick={() => rotateBySteps(-1)}
              aria-label={isEn ? 'Previous project' : 'Proyecto anterior'}
              className="pointer-events-auto inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>{isEn ? 'Previous' : 'Anterior'}</span>
            </LiquidGlassButton>

            <LiquidGlassButton
              type="button"
              mode="lens"
              onClick={() => rotateBySteps(1)}
              aria-label={isEn ? 'Next project' : 'Proyecto siguiente'}
              className="pointer-events-auto inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{isEn ? 'Next' : 'Siguiente'}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </LiquidGlassButton>
          </div>
        </div>

        {/* Mobile (< 768px): Liquid Glass Anterior / Siguiente Capsules Below the Carousel */}
        <div className="relative z-10 mt-3 flex md:hidden items-center justify-center gap-3 px-6">
          <LiquidGlassButton
            type="button"
            mode="lens"
            onClick={() => rotateBySteps(-1)}
            aria-label={isEn ? 'Previous project' : 'Proyecto anterior'}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>{isEn ? 'Previous' : 'Anterior'}</span>
          </LiquidGlassButton>

          <LiquidGlassButton
            type="button"
            mode="lens"
            onClick={() => rotateBySteps(1)}
            aria-label={isEn ? 'Next project' : 'Proyecto siguiente'}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{isEn ? 'Next' : 'Siguiente'}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </LiquidGlassButton>
        </div>
      </div>

      {/* Centered Large White Headline + Short Description + Stacked CTAs + 4 Trust Guarantees on Solid Black */}
      <div className="relative z-10 mx-auto mt-4 sm:mt-6 max-w-4xl px-6 text-center">
        <h1
          className="mx-auto max-w-3xl text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.03em] text-white leading-[1.06]"
          style={{ textWrap: 'balance' }}
        >
          {isEn
            ? 'Stop losing sales by being invisible'
            : 'Deja de perder ventas por ser invisible'}
        </h1>

        {/* 3 Minimalist Metric Boxes */}
        <div className="mx-auto mt-7 sm:mt-8 grid max-w-2xl grid-cols-3 gap-2.5 sm:gap-4">
          {[
            {
              value: isEn ? '1 wk+' : '1 sem+',
              label: isEn ? 'Delivery' : 'Entrega',
            },
            {
              value: '100%',
              label: isEn ? 'Code is yours' : 'Código tuyo',
            },
            {
              value: '4.7/5',
              label: isEn ? 'Average rating' : 'Valoración promedio',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl md:rounded-3xl border border-white/[0.09] bg-gradient-to-b from-white/[0.04] to-[#0c0c0f] px-2.5 sm:px-5 py-4 sm:py-5 text-center flex flex-col items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
            >
              <div className="text-lg sm:text-[26px] font-extrabold tracking-tight text-white tabular-nums leading-none whitespace-nowrap">
                {stat.value}
              </div>
              <div className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs font-medium text-zinc-400 leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <p
          className="mx-auto mt-5 max-w-md text-sm sm:text-base text-zinc-300 leading-relaxed"
          style={{ textWrap: 'balance' }}
        >
          {isEn
            ? 'Custom websites, apps, and systems.'
            : 'Webs, apps y sistemas a medida.'}
        </p>

        {/* Primary Large Translucent CTA + Secondary Portfolio Link Underneath */}
        <div className="mt-6 flex flex-col items-center justify-center gap-4">
          <LiquidGlassButton
            type="button"
            onClick={onQuoteClick}
            className="inline-flex items-center justify-center rounded-full px-9 sm:px-11 py-3.5 sm:py-4 text-sm sm:text-base font-semibold text-white whitespace-nowrap cursor-pointer"
          >
            {isEn ? 'Quote project' : 'Cotizar proyecto'}
          </LiquidGlassButton>

          <a
            href={`${import.meta.env.BASE_URL}portfolio`}
            onClick={(e) => {
              e.preventDefault();
              onOpenPortfolio();
            }}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 hover:text-white transition-colors whitespace-nowrap"
          >
            <span>{isEn ? 'View portfolio' : 'Ver portfolio'}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* 2 Fluid Interleaved Showcase Cards (Curved on desktop, seamless on mobile) */}
      <div className="relative z-10 mx-auto mt-16 sm:mt-24 max-w-[1360px] px-0 sm:px-6 space-y-0 md:space-y-6">
        {/* Row 1: Modern Tegucigalpa city architecture photo Left / Text Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 md:rounded-[32px] md:overflow-hidden md:border md:border-white/[0.08] md:bg-gradient-to-br md:from-[#121216] md:to-[#09090b] md:shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
          <div className="relative block w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/10] overflow-hidden bg-[#000000] order-1 md:order-1">
            <ParallaxImage
              src={`${import.meta.env.BASE_URL}assets/honduras/tgu_centro_civico.jpg`}
              alt={
                isEn
                  ? 'Modern glass towers and plaza at Centro Cívico Gubernamental in Tegucigalpa, Honduras'
                  : 'Torres modernas de cristal y plaza del Centro Cívico Gubernamental en Tegucigalpa, Honduras'
              }
              intensity={20}
              loading="eager"
              imgClassName="object-[50%_58%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080809]/40 via-transparent to-[#080809]/15"
            />
          </div>

          <div className="flex flex-col justify-center bg-[#080809] md:bg-transparent px-7 py-9 sm:px-10 sm:py-12 lg:px-14 xl:px-16 text-left order-2 md:order-2">
            <h2
              className="text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] font-extrabold uppercase tracking-[-0.02em] text-white leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? 'Grow your business' : 'Haz crecer tu negocio'}
            </h2>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-sm">
              {isEn
                ? 'Digital storefronts designed to turn visits into sales.'
                : 'Vitrinas digitales diseñadas para convertir visitas en ventas.'}
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={onOpenPortfolio}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-200 hover:text-white transition-colors cursor-pointer"
              >
                <span>{isEn ? 'View portfolio' : 'Ver portfolio'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: Text Left / Studio Image Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 md:rounded-[32px] md:overflow-hidden md:border md:border-white/[0.08] md:bg-gradient-to-br md:from-[#121216] md:to-[#09090b] md:shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
          <div className="flex flex-col justify-center bg-[#080809] md:bg-transparent px-7 py-9 sm:px-10 sm:py-12 lg:px-14 xl:px-16 text-left order-2 md:order-1">
            <h2
              className="text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] font-extrabold uppercase tracking-[-0.02em] text-white leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? 'Take your brand further' : 'Lleva tu marca más lejos'}
            </h2>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-sm">
              {isEn
                ? 'Custom design and engineering to close more clients.'
                : 'Diseño e ingeniería a medida para cerrar más clientes.'}
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={onQuoteClick}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-200 hover:text-white transition-colors cursor-pointer"
              >
                <span>{isEn ? 'Quote now' : 'Cotizar ahora'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="relative block w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/10] overflow-hidden bg-[#080809] order-1 md:order-2">
            <ParallaxImage
              src={`${import.meta.env.BASE_URL}assets/aistudio/zz95pe7c3yx61_d597d614.jpg`}
              alt="Vista nocturna de torres modernas en Tegucigalpa, Honduras — Apollo Studio"
              intensity={20}
              imgClassName="object-[50%_65%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080809]/40 via-transparent to-[#080809]/25"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
