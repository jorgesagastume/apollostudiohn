import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, Download, ExternalLink } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';

interface LogosPageProps {
  onBackHome: () => void;
}

interface LogoAsset {
  id: string;
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  formatLabel: string;
  src: string;
  downloadName: string;
  previewClass: string;
  aspectClass: string;
}

const LOGO_ASSETS: LogoAsset[] = [
  {
    id: 'horizontal-navy',
    titleEs: 'Logo horizontal (azul marino)',
    titleEn: 'Horizontal logo (navy blue)',
    descriptionEs:
      'Versión principal como la del encabezado del sitio web, con el isotipo a la izquierda y Apollo Studio en una línea.',
    descriptionEn:
      'Primary version matching the website header, with the mark on the left and Apollo Studio on a single line.',
    formatLabel: 'PNG · 16:9 · Fondo #0b1329',
    src: `${import.meta.env.BASE_URL}assets/apollo-logo-navy-horizontal.png?v=9`,
    downloadName: 'apollo-studio-logo-horizontal.png',
    previewClass: 'bg-[#0b1329]',
    aspectClass: 'aspect-video',
  },
  {
    id: 'square-navy',
    titleEs: 'Logo cuadrado (azul marino)',
    titleEn: 'Square logo (navy blue)',
    descriptionEs:
      'Ideal para fotos de perfil, redes sociales y avatares, con APOLLO en una línea y STUDIO en otra.',
    descriptionEn:
      'Ideal for profile pictures, social media, and avatars, with APOLLO on one line and STUDIO on the next.',
    formatLabel: 'PNG · 1:1 · Fondo #0b1329',
    src: `${import.meta.env.BASE_URL}assets/aistudio/apollo_instagram__1__a3e9d68d.png`,
    downloadName: 'apollo-studio-logo-cuadrado.png',
    previewClass: 'bg-[#0b1329]',
    aspectClass: 'aspect-square',
  },
  {
    id: 'mark-transparent',
    titleEs: 'Isotipo (fondo transparente)',
    titleEn: 'Brand mark (transparent)',
    descriptionEs:
      'Símbolo de Apollo Studio sin fondo en amarillo oficial #fbbf24, listo para superponer en cualquier pieza.',
    descriptionEn:
      'Apollo Studio bust mark without background in official #fbbf24 yellow, ready to overlay on any design.',
    formatLabel: 'PNG · Transparente · #fbbf24',
    src: `${import.meta.env.BASE_URL}assets/apollo-logo-mark.png?v=9`,
    downloadName: 'apollo-studio-isotipo.png',
    previewClass: 'bg-[#0b1329] p-8',
    aspectClass: 'aspect-square',
  },
];

const BRAND_COLORS = [
  {
    nameEs: 'Amarillo Apollo',
    nameEn: 'Apollo Yellow',
    hex: '#fbbf24',
  },
  {
    nameEs: 'Azul marino',
    nameEn: 'Navy Blue',
    hex: '#0b1329',
  },
];

export const LogosPage: React.FC<LogosPageProps> = ({ onBackHome }) => {
  const { language } = useLocale();
  const { isLight } = useTheme();
  const isEn = language === 'en';
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  const getPublicUrl = (src: string) => {
    if (typeof window === 'undefined') return src;
    return `${window.location.origin}${src.startsWith('/') ? src : `/${src}`}`;
  };

  return (
    <section
      aria-label={isEn ? 'Apollo Studio Official Logos' : 'Logotipos oficiales de Apollo Studio'}
      className={`min-h-screen pt-28 pb-20 sm:pt-32 sm:pb-24 transition-colors duration-200 ${
        isLight ? 'bg-[#fafafa] text-zinc-950' : 'bg-[#080809] text-zinc-100'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <button
          type="button"
          onClick={onBackHome}
          className={`group inline-flex items-center gap-2 text-xs sm:text-sm font-medium transition-colors mb-8 cursor-pointer ${
            isLight ? 'text-zinc-500 hover:text-zinc-950' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
          <span>{isEn ? 'Back to home' : 'Volver al inicio'}</span>
        </button>

        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.22em] font-semibold mb-2 text-amber-400">
            {isEn ? 'Brand Assets' : 'Identidad visual'}
          </p>
          <h1
            className={`text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] ${
              isLight ? 'text-zinc-950' : 'text-white'
            }`}
          >
            {isEn ? 'Official Apollo Studio Logos' : 'Logotipos oficiales de Apollo Studio'}
          </h1>
          <p
            className={`mt-4 text-sm sm:text-base leading-relaxed ${
              isLight ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            {isEn
              ? 'Public download page with the unified yellow (#fbbf24) and navy blue (#0b1329) brand files.'
              : 'Página pública de descarga con el amarillo unificado (#fbbf24) y fondo azul marino (#0b1329).'}
          </p>
        </div>

        {/* Horizontal featured logo */}
        <div className="space-y-8">
          {LOGO_ASSETS.slice(0, 1).map((asset) => {
            const publicUrl = getPublicUrl(asset.src);
            const isCopied = copiedId === asset.id;
            return (
              <article
                key={asset.id}
                className={`rounded-3xl border overflow-hidden transition-colors ${
                  isLight
                    ? 'bg-white border-zinc-200/90 shadow-sm'
                    : 'bg-[#101013] border-white/[0.08]'
                }`}
              >
                <div className={`w-full overflow-hidden ${asset.previewClass}`}>
                  <img
                    src={asset.src}
                    alt={isEn ? asset.titleEn : asset.titleEs}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain max-h-[520px] mx-auto"
                  />
                </div>
                <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="max-w-xl">
                    <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-amber-400">
                      {asset.formatLabel}
                    </span>
                    <h2
                      className={`mt-1 text-xl sm:text-2xl font-semibold tracking-tight ${
                        isLight ? 'text-zinc-950' : 'text-white'
                      }`}
                    >
                      {isEn ? asset.titleEn : asset.titleEs}
                    </h2>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isLight ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      {isEn ? asset.descriptionEn : asset.descriptionEs}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <a
                      href={asset.src}
                      download={asset.downloadName}
                      className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs sm:text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <Download className="h-4 w-4" />
                      <span>{isEn ? 'Download' : 'Descargar'}</span>
                    </a>
                    <a
                      href={asset.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors ${
                        isLight
                          ? 'border-zinc-300 text-zinc-800 hover:border-zinc-950'
                          : 'border-white/15 text-zinc-200 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>{isEn ? 'Open' : 'Abrir'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(asset.id, publicUrl)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        isLight
                          ? 'border-zinc-300 text-zinc-800 hover:border-zinc-950'
                          : 'border-white/15 text-zinc-200 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {isCopied ? (
                        <Check className="h-4 w-4 text-amber-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      <span>
                        {isCopied
                          ? isEn
                            ? 'Copied'
                            : 'Copiado'
                          : isEn
                            ? 'Copy link'
                            : 'Copiar enlace'}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Square navy logo + transparent mark */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LOGO_ASSETS.slice(1).map((asset) => {
              const publicUrl = getPublicUrl(asset.src);
              const isCopied = copiedId === asset.id;
              return (
                <article
                  key={asset.id}
                  className={`rounded-3xl border overflow-hidden flex flex-col transition-colors ${
                    isLight
                      ? 'bg-white border-zinc-200/90 shadow-sm'
                      : 'bg-[#101013] border-white/[0.08]'
                  }`}
                >
                  <div
                    className={`w-full ${asset.aspectClass} overflow-hidden flex items-center justify-center ${asset.previewClass}`}
                  >
                    <img
                      src={asset.src}
                      alt={isEn ? asset.titleEn : asset.titleEs}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-amber-400">
                        {asset.formatLabel}
                      </span>
                      <h2
                        className={`mt-1 text-xl font-semibold tracking-tight ${
                          isLight ? 'text-zinc-950' : 'text-white'
                        }`}
                      >
                        {isEn ? asset.titleEn : asset.titleEs}
                      </h2>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isLight ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        {isEn ? asset.descriptionEn : asset.descriptionEs}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={asset.src}
                        download={asset.downloadName}
                        className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-xs sm:text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <Download className="h-4 w-4" />
                        <span>{isEn ? 'Download' : 'Descargar'}</span>
                      </a>
                      <a
                        href={asset.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                          isLight
                            ? 'border-zinc-300 text-zinc-800 hover:border-zinc-950'
                            : 'border-white/15 text-zinc-200 hover:border-white/40 hover:text-white'
                        }`}
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{isEn ? 'Open' : 'Abrir'}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(asset.id, publicUrl)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                          isLight
                            ? 'border-zinc-300 text-zinc-800 hover:border-zinc-950'
                            : 'border-white/15 text-zinc-200 hover:border-white/40 hover:text-white'
                        }`}
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-amber-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {isCopied
                            ? isEn
                              ? 'Copied'
                              : 'Copiado'
                            : isEn
                              ? 'Copy link'
                              : 'Copiar'}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Official Brand Colors */}
        <div
          className={`mt-10 rounded-3xl border p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 ${
            isLight
              ? 'bg-white border-zinc-200/90 shadow-sm'
              : 'bg-[#101013] border-white/[0.08]'
          }`}
        >
          <div>
            <h3
              className={`text-base sm:text-lg font-semibold ${
                isLight ? 'text-zinc-950' : 'text-white'
              }`}
            >
              {isEn ? 'Official palette' : 'Paleta oficial'}
            </h3>
            <p
              className={`mt-1 text-xs sm:text-sm ${
                isLight ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              {isEn
                ? 'Click any swatch to copy the exact hex code.'
                : 'Haz clic en un color para copiar el código hexadecimal exacto.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {BRAND_COLORS.map((swatch) => {
              const isCopied = copiedId === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopy(swatch.hex, swatch.hex)}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-2.5 text-left transition-colors cursor-pointer ${
                    isLight
                      ? 'border-zinc-200 bg-zinc-50 hover:border-zinc-400'
                      : 'border-white/[0.1] bg-[#080809] hover:border-white/30'
                  }`}
                >
                  <span
                    className="h-8 w-8 rounded-lg border border-white/15 shrink-0"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div>
                    <div
                      className={`text-xs font-medium ${
                        isLight ? 'text-zinc-900' : 'text-zinc-100'
                      }`}
                    >
                      {isEn ? swatch.nameEn : swatch.nameEs}
                    </div>
                    <div className="text-[11px] font-mono text-amber-400 flex items-center gap-1">
                      <span>{swatch.hex}</span>
                      {isCopied && <Check className="h-3 w-3" />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
