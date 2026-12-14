import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';
import { PROCESS_STAGES, SERVICES } from '../data/portfolioData';
import { EN_PROCESS_STAGES, EN_SERVICES } from '../data/translations';

interface ServicesSectionProps {
  onSelectQuoteType: (quoteTypeId?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectQuoteType }) => {
  const { language } = useLocale();
  const { isLight } = useTheme();
  const isEn = language === 'en';
  const [activeStageId, setActiveStageId] = useState<string>('01');
  const activeStageIndex = Math.max(
    0,
    PROCESS_STAGES.findIndex((stage) => stage.id === activeStageId)
  );
  const activeStage = PROCESS_STAGES[activeStageIndex] ?? PROCESS_STAGES[0];
  const translatedStage = isEn ? EN_PROCESS_STAGES[activeStage.id] : undefined;
  const nextStage = PROCESS_STAGES[(activeStageIndex + 1) % PROCESS_STAGES.length];
  const nextStageLabel = isEn
    ? (EN_PROCESS_STAGES[nextStage.id]?.label ?? nextStage.label)
    : nextStage.label;

  return (
    <section
      id="servicios"
      className={`py-16 sm:py-22 transition-colors duration-200 ${
        isLight ? 'bg-[#fafafa] text-zinc-950' : 'bg-[#080809] text-zinc-100'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 space-y-16 sm:space-y-20">
        {/* Qué hacemos — 4 Service Cards */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p
                className={`text-xs uppercase tracking-[0.2em] font-semibold mb-2.5 ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}
              >
                {isEn ? 'What we do' : 'Qué hacemos'}
              </p>
              <h2
                className={`text-3xl sm:text-4xl font-extrabold tracking-tight max-w-2xl leading-[1.08] ${
                  isLight ? 'text-zinc-950' : 'text-white'
                }`}
                style={{ textWrap: 'balance' }}
              >
                {isEn
                  ? 'Result-driven design and engineering'
                  : 'Diseño y desarrollo orientado a resultados'}
              </h2>
            </div>
            <p
              className={`max-w-md text-sm sm:text-base leading-relaxed ${
                isLight ? 'text-zinc-600' : 'text-zinc-300'
              }`}
            >
              {isEn
                ? 'Websites, mobile apps, and systems ready to operate.'
                : 'Sitios web, apps móviles y sistemas listos para operar.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SERVICES.map((service) => {
              const enService = isEn ? EN_SERVICES[service.number] : undefined;
              const tag = enService?.tag ?? service.tag;
              const duration = enService?.duration ?? service.duration;
              const title = enService?.title ?? service.title;
              const description = enService?.description ?? service.description;
              const highlights = enService?.highlights ?? service.highlights;
              const ctaLabel = enService?.ctaLabel ?? service.ctaLabel;

              return (
                <article
                  key={service.number}
                  className={`rounded-[28px] border p-6 sm:p-8 flex flex-col justify-between gap-7 transition-colors ${
                    isLight
                      ? 'bg-white border-zinc-200/90 hover:border-zinc-300 shadow-[0_14px_34px_rgba(0,0,0,0.05)]'
                      : 'bg-gradient-to-br from-[#141418] to-[#0c0c0f] border-white/[0.08] hover:border-white/20 shadow-[0_18px_45px_rgba(0,0,0,0.35)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs">
                      <span
                        className={`font-mono tabular-nums font-semibold ${
                          isLight ? 'text-zinc-700' : 'text-zinc-300'
                        }`}
                      >
                        {service.number} {tag}
                      </span>
                      <span
                        className={`font-mono tabular-nums shrink-0 ${
                          isLight ? 'text-zinc-500' : 'text-zinc-400'
                        }`}
                      >
                        {duration}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 text-xl sm:text-2xl font-bold tracking-tight ${
                        isLight ? 'text-zinc-950' : 'text-white'
                      }`}
                    >
                      {title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isLight ? 'text-zinc-600' : 'text-zinc-300'
                      }`}
                    >
                      {description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {highlights.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed ${
                            isLight ? 'text-zinc-700' : 'text-zinc-300'
                          }`}
                        >
                          <span
                            className={`shrink-0 ${isLight ? 'text-zinc-400' : 'text-zinc-500'}`}
                            aria-hidden="true"
                          >
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectQuoteType(service.quoteTypeId)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        isLight
                          ? 'border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                          : 'border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/20 hover:border-white/40 text-white'
                      }`}
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Proceso — Cómo trabajamos */}
        <div id="proceso">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p
                className={`text-xs uppercase tracking-[0.2em] font-semibold mb-2.5 ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}
              >
                {isEn ? 'How we work' : 'Cómo trabajamos'}
              </p>
              <h2
                className={`text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.08] ${
                  isLight ? 'text-zinc-950' : 'text-white'
                }`}
                style={{ textWrap: 'balance' }}
              >
                {isEn
                  ? 'From your quote form to launch'
                  : 'Desde tu formulario hasta el lanzamiento'}
              </h2>
            </div>
            <p
              className={`max-w-sm text-sm leading-relaxed ${
                isLight ? 'text-zinc-600' : 'text-zinc-400'
              }`}
            >
              {isEn
                ? 'Send the estimator below, we review it before our briefing call, and build step by step.'
                : 'Envías el cotizador de abajo, lo revisamos antes del briefing y avanzamos paso a paso.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Stage Selector List */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {PROCESS_STAGES.map((stage) => {
                const isActive = stage.id === activeStage.id;
                const stageLabel = isEn
                  ? (EN_PROCESS_STAGES[stage.id]?.label ?? stage.label)
                  : stage.label;
                const stageDuration = isEn
                  ? (EN_PROCESS_STAGES[stage.id]?.duration ?? stage.duration)
                  : stage.duration;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageId(stage.id)}
                    className={`rounded-2xl md:rounded-full px-5 py-4 text-left transition-all flex items-center justify-between gap-3 cursor-pointer border ${
                      isActive
                        ? isLight
                          ? 'bg-zinc-950 border-zinc-950 text-white shadow-[0_12px_28px_rgba(0,0,0,0.12)]'
                          : 'bg-gradient-to-r from-[#1a1a20] to-[#131317] border-white/25 text-white shadow-[0_10px_24px_rgba(0,0,0,0.3)]'
                        : isLight
                          ? 'bg-white border-zinc-200/90 text-zinc-600 hover:text-zinc-950 hover:border-zinc-300'
                          : 'bg-[#101013] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-[#141418]'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-bold tracking-tight truncate">
                      <span
                        className={`font-mono tabular-nums mr-2 ${
                          isActive
                            ? isLight
                              ? 'text-zinc-300'
                              : 'text-zinc-400'
                            : isLight
                              ? 'text-zinc-400'
                              : 'text-zinc-400'
                        }`}
                      >
                        {stage.number}
                      </span>
                      {stageLabel}
                    </span>
                    <span className="flex items-center gap-2 shrink-0">
                      <span
                        className={`hidden sm:inline font-mono tabular-nums text-[11px] ${
                          isActive
                            ? 'text-zinc-300'
                            : isLight
                              ? 'text-zinc-400'
                              : 'text-zinc-500'
                        }`}
                      >
                        {stageDuration}
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-opacity ${
                          isActive ? 'opacity-100 text-white' : 'opacity-0'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Detail Card */}
            <div
              className={`lg:col-span-7 rounded-[28px] border p-6 sm:p-9 flex flex-col justify-between gap-6 ${
                isLight
                  ? 'bg-white border-zinc-200/90 shadow-[0_16px_40px_rgba(0,0,0,0.06)]'
                  : 'bg-gradient-to-br from-[#141418] to-[#0c0c0f] border-white/[0.08] shadow-[0_18px_45px_rgba(0,0,0,0.35)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p
                    className={`font-mono tabular-nums text-xs ${
                      isLight ? 'text-zinc-500' : 'text-zinc-400'
                    }`}
                  >
                    {isEn ? 'Step' : 'Paso'} {activeStageIndex + 1} / 4 ·{' '}
                    {translatedStage?.duration ?? activeStage.duration}
                  </p>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {PROCESS_STAGES.map((stage) => (
                      <span
                        key={stage.id}
                        className={`h-1.5 rounded-full transition-all ${
                          stage.id === activeStage.id
                            ? isLight
                              ? 'w-5 bg-zinc-950'
                              : 'w-5 bg-white'
                            : isLight
                              ? 'w-1.5 bg-zinc-300'
                              : 'w-1.5 bg-white/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <h3
                  className={`mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  {activeStage.number} {translatedStage?.title ?? activeStage.title}
                </h3>
                <p
                  className={`mt-3 text-sm sm:text-base leading-relaxed max-w-xl ${
                    isLight ? 'text-zinc-600' : 'text-zinc-300'
                  }`}
                >
                  {translatedStage?.description ?? activeStage.description}
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <p
                    className={`text-xs uppercase tracking-[0.18em] font-semibold mb-3 ${
                      isLight ? 'text-zinc-500' : 'text-zinc-400'
                    }`}
                  >
                    {isEn ? 'What happens here' : 'Qué entregamos'}
                  </p>
                  <ul className="space-y-2.5">
                    {(translatedStage?.deliverables ?? activeStage.deliverables).map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 text-sm ${
                          isLight ? 'text-zinc-700' : 'text-zinc-200'
                        }`}
                      >
                        <span
                          className={`shrink-0 ${isLight ? 'text-zinc-400' : 'text-zinc-500'}`}
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
                    isLight ? 'border-zinc-200/80' : 'border-white/[0.07]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveStageId(nextStage.id)}
                    className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isLight
                        ? 'text-zinc-700 hover:text-zinc-950'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    <span>
                      {activeStageIndex === PROCESS_STAGES.length - 1
                        ? isEn
                          ? `Back to 01. ${nextStageLabel}`
                          : `Volver a 01. ${nextStageLabel}`
                        : isEn
                          ? `Next: ${nextStage.number} ${nextStageLabel}`
                          : `Siguiente: ${nextStage.number} ${nextStageLabel}`}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectQuoteType()}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isLight
                        ? 'border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                        : 'border-white/20 bg-white/10 hover:bg-white/20 text-white'
                    }`}
                  >
                    <span>{isEn ? 'Quote project' : 'Cotizar proyecto'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disponible para nuevos proyectos — CTA Banner */}
        <div
          className={`rounded-[32px] border p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 ${
            isLight
              ? 'bg-white border-zinc-200/90 shadow-[0_16px_42px_rgba(0,0,0,0.06)]'
              : 'bg-gradient-to-r from-[#141418] via-[#111115] to-[#0c0c0f] border-white/[0.09] shadow-[0_20px_50px_rgba(0,0,0,0.4)]'
          }`}
        >
          <div>
            <p
              className={`text-xs uppercase tracking-[0.18em] font-semibold ${
                isLight ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              {isEn ? 'Available for new projects' : 'Disponible para nuevos proyectos'}
            </p>
            <h3
              className={`mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight ${
                isLight ? 'text-zinc-950' : 'text-white'
              }`}
            >
              {isEn
                ? 'Ready for your custom project?'
                : '¿Listo para tu proyecto a medida?'}
            </h3>
            <p
              className={`mt-2 text-sm sm:text-base ${
                isLight ? 'text-zinc-600' : 'text-zinc-300'
              }`}
            >
              {isEn
                ? 'Build your scope freely with no rigid bundles or monthly fees.'
                : 'Arma tu alcance libremente sin paquetes ni mensualidades.'}
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onSelectQuoteType('amedida')}
              className={`inline-flex items-center justify-center rounded-full border px-6 py-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                isLight
                  ? 'border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                  : 'border-white/25 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-white/45'
              }`}
            >
              {isEn ? 'Custom quote' : 'Cotizar a medida'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
