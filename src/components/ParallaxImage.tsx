import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface ParallaxImageProps {
  src: string;
  alt: string;
  /** CSS object-position classes or Tailwind object-* utility */
  imgClassName?: string;
  /** Additional classes on the outer clipping wrapper */
  className?: string;
  /** Vertical travel in % of container height per side (e.g. 16 travels from -16% to +16%) */
  intensity?: number;
  /** Position wrapper as absolute inset-0 for background banner layers */
  fill?: boolean;
  /** Use top-anchored downward drift for hero / page-top backdrops */
  mode?: 'centered' | 'hero';
  loading?: 'lazy' | 'eager';
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
  onError?: React.ReactEventHandler<HTMLImageElement>;
}

export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  imgClassName = '',
  className = '',
  intensity = 16,
  fill = false,
  mode = 'centered',
  loading = 'eager',
  referrerPolicy,
  onError,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: mode === 'hero' ? ['start start', 'end start'] : ['start end', 'end start'],
  });

  // Clamp travel to a bold yet well-framed range (% of container height)
  const travel = Math.max(0, Math.min(intensity, 28));
  const buffer = 2.5;

  // Taller inner track avoids excessive horizontal zoom while giving dramatic vertical parallax
  const centeredHeightPct = 100 + travel * 2 + buffer * 2;
  const centeredTopPct = -(travel + buffer);
  const centeredShiftInnerPct = (travel / centeredHeightPct) * 100;

  const heroHeightPct = 100 + travel * 1.6 + buffer;
  const heroTopPct = -(travel * 1.6 + buffer);
  const heroShiftInnerPct = ((travel * 1.6) / heroHeightPct) * 100;

  const centeredY = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${centeredShiftInnerPct}%`, `${centeredShiftInnerPct}%`]
  );
  const heroY = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', `${heroShiftInnerPct}%`]
  );

  const trackStyle = prefersReducedMotion
    ? {
        top: 0,
        height: '100%',
      }
    : mode === 'hero'
      ? {
          top: `${heroTopPct}%`,
          height: `${heroHeightPct}%`,
          y: heroY,
          willChange: 'transform' as const,
        }
      : {
          top: `${centeredTopPct}%`,
          height: `${centeredHeightPct}%`,
          y: centeredY,
          willChange: 'transform' as const,
        };

  return (
    <div
      ref={containerRef}
      className={`${fill ? 'absolute inset-0' : 'relative h-full w-full'} overflow-hidden ${className}`}
    >
      <motion.div
        style={trackStyle}
        className="absolute inset-x-0 w-full"
      >
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          referrerPolicy={referrerPolicy}
          onError={onError}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </motion.div>
    </div>
  );
};
