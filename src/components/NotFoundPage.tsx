import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { useLocale } from '../context/LocaleContext';
import { LiquidGlassButton } from './LiquidGlass';
import { ParallaxImage } from './ParallaxImage';

const tguNightBackdrop = `${import.meta.env.BASE_URL}assets/honduras/tgu_night_long_exposure.jpg`;

interface NotFoundPageProps {
  onBackHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onBackHome }) => {
  const { language } = useLocale();
  const isEn = language === 'en';
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#080809] px-6 pt-28 pb-20 text-center"
    >
      {/* Full-bleed night Tegucigalpa backdrop with obsidian fallback */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-[#080809] via-[#0e1118] to-[#080809]"
      >
        {!imageFailed && (
          <ParallaxImage
            fill
            mode="hero"
            src={tguNightBackdrop}
            alt=""
            intensity={20}
            loading="eager"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            imgClassName="object-[50%_58%]"
          />
        )}
      </div>

      {/* Measured contrast scrim for crisp WCAG AA legibility across desktop and mobile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#080809]/80 via-[#080809]/55 to-[#080809]/92"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(8,8,9,0.58)_0%,rgba(8,8,9,0.2)_58%,rgba(8,8,9,0.68)_100%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex max-w-xl flex-col items-center"
      >
        <p className="tabular-nums text-[clamp(5.5rem,18vw,10.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-white select-none drop-shadow-[0_10px_36px_rgba(0,0,0,0.65)]">
          404
        </p>

        <h1
          id="not-found-heading"
          className="mt-5 text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold tracking-[-0.025em] leading-[1.15] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
          style={{ textWrap: 'balance' }}
        >
          {isEn ? 'Page not found' : 'No encontramos esta página'}
        </h1>

        <p className="mt-3 max-w-md text-[15px] sm:text-base leading-relaxed text-zinc-200/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
          {isEn
            ? 'The address you looked for doesn’t exist or has moved.'
            : 'La dirección que buscaste no existe o cambió de lugar.'}
        </p>

        <div className="mt-9">
          <LiquidGlassButton
            type="button"
            onClick={onBackHome}
            enabled={true}
            className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold tracking-[0.01em] text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>{isEn ? 'Back to home' : 'Volver al inicio'}</span>
          </LiquidGlassButton>
        </div>
      </motion.div>
    </section>
  );
};
