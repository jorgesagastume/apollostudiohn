import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { HondurasFlag, USFlag, useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';
import { useLiquidGlassPill } from './LiquidGlass';

interface LocaleDropdownProps {
  forceDarkText?: boolean;
}

export const LocaleDropdown: React.FC<LocaleDropdownProps> = ({ forceDarkText }) => {
  const { language, currency, setLanguage, setCurrency } = useLocale();
  const { isLight } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { ref: menuGlassRef, style: menuGlassStyle, hasLiveRefraction: menuHasLive } =
    useLiquidGlassPill<HTMLDivElement>(open, 'lens');

  const useDarkText = forceDarkText !== undefined ? forceDarkText : isLight;

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const isEn = language === 'en';

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={
          isEn
            ? `Language and currency: ${currency} / EN`
            : `Idioma y moneda: ${currency} / ES`
        }
        className={`inline-flex min-h-[40px] items-center gap-1.5 sm:gap-2 bg-transparent px-1.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
          useDarkText
            ? 'text-zinc-950 hover:text-zinc-700'
            : 'text-zinc-100 hover:text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]'
        }`}
      >
        {language === 'es' ? <HondurasFlag /> : <USFlag />}
        <span className="font-mono tracking-tight">
          {currency}/{language.toUpperCase()}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 shrink-0 ${
            useDarkText
              ? open
                ? 'rotate-180 text-zinc-950'
                : 'text-zinc-700'
              : open
                ? 'rotate-180 text-white'
                : 'text-zinc-300'
          }`}
        />
      </button>

      {open && (
        <div
          ref={menuGlassRef}
          style={menuGlassStyle}
          data-liquid-live={menuHasLive ? 'true' : undefined}
          role="menu"
          className={`absolute right-0 mt-2.5 w-60 rounded-2xl p-3 z-50 space-y-3 ${
            isLight
              ? 'liquid-glass-lens-panel-light'
              : 'liquid-glass-lens-panel'
          }`}
        >
          {/* Language Section */}
          <div>
            <p
              className={`px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                isLight ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              {isEn ? 'Language' : 'Idioma'}
            </p>
            <div className="space-y-1">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={language === 'es'}
                onClick={() => setLanguage('es')}
                className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  language === 'es'
                    ? isLight
                      ? 'bg-zinc-950 text-white'
                      : 'bg-white/15 text-white'
                    : isLight
                      ? 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                      : 'text-zinc-300 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <HondurasFlag />
                  <span>Español (ES)</span>
                </span>
                {language === 'es' && <Check className="h-3.5 w-3.5 text-white shrink-0" />}
              </button>

              <button
                type="button"
                role="menuitemradio"
                aria-checked={language === 'en'}
                onClick={() => setLanguage('en')}
                className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  language === 'en'
                    ? isLight
                      ? 'bg-zinc-950 text-white'
                      : 'bg-white/15 text-white'
                    : isLight
                      ? 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                      : 'text-zinc-300 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <USFlag />
                  <span>English (EN)</span>
                </span>
                {language === 'en' && <Check className="h-3.5 w-3.5 text-white shrink-0" />}
              </button>
            </div>
          </div>

          <div
            className={`h-px ${isLight ? 'bg-zinc-200' : 'bg-white/10'}`}
            aria-hidden="true"
          />

          {/* Currency Section */}
          <div>
            <p
              className={`px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                isLight ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              {isEn ? 'Currency' : 'Moneda'}
            </p>
            <div className="space-y-1">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={currency === 'HNL'}
                onClick={() => setCurrency('HNL')}
                className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  currency === 'HNL'
                    ? isLight
                      ? 'bg-zinc-950 text-white'
                      : 'bg-white/15 text-white'
                    : isLight
                      ? 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                      : 'text-zinc-300 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <HondurasFlag />
                  <span>{isEn ? 'Lempiras (HNL)' : 'Lempiras (HNL)'}</span>
                </span>
                {currency === 'HNL' && <Check className="h-3.5 w-3.5 text-white shrink-0" />}
              </button>

              <button
                type="button"
                role="menuitemradio"
                aria-checked={currency === 'USD'}
                onClick={() => setCurrency('USD')}
                className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  currency === 'USD'
                    ? isLight
                      ? 'bg-zinc-950 text-white'
                      : 'bg-white/15 text-white'
                    : isLight
                      ? 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                      : 'text-zinc-300 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <USFlag />
                  <span>{isEn ? 'US Dollars (USD)' : 'Dólares (USD)'}</span>
                </span>
                {currency === 'USD' && <Check className="h-3.5 w-3.5 text-white shrink-0" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
