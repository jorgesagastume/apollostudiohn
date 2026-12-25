import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';
import { LiquidGlassButton } from './LiquidGlass';
import { FloatingCard } from './FloatingCard';
import { PROCESS_STAGES, SERVICES } from '../data/portfolioData';
import { EN_PROCESS_STAGES, EN_SERVICES } from '../data/translations';
const serviceWebImg = `${import.meta.env.BASE_URL}assets/pexels/574071.jpg`;
const serviceMobileImg = `${import.meta.env.BASE_URL}assets/aistudio/pexels-doouglasma-14666028_7dec0506.jpg`;
const serviceSystemImg = `${import.meta.env.BASE_URL}assets/pexels/196644.jpg`;
const serviceAuditImg = `${import.meta.env.BASE_URL}assets/pexels/1181263.jpg`;
const processBriefingImg = `${import.meta.env.BASE_URL}assets/pexels/3183150.jpg`;
const processDesignImg = `${import.meta.env.BASE_URL}assets/pexels/374074.jpg`;
const processDevImg = `${import.meta.env.BASE_URL}assets/pexels/1181244.jpg`;
const processLaunchImg = `${import.meta.env.BASE_URL}assets/pexels/3184291.jpg`;
const ctaOfficeImg = `${import.meta.env.BASE_URL}assets/honduras/tgu_skyline_2020s.jpg`;

const SERVICE_IMAGES: Record<string, string> = {
  '01.': serviceWebImg,
  '02.': serviceMobileImg,
  '03.': serviceSystemImg,
  '04.': serviceAuditImg,
};

const SERVICE_IMG_POSITIONS: Record<string, string> = {
  '02.': 'object-[50%_58%]',
  '04.': 'object-[50%_35%]',
};

const STAGE_IMAGES: Record<string, string> = {
  '01': processBriefingImg,
  '02': processDesignImg,
  '03': processDevImg,
  '04': processLaunchImg,
};

const STAGE_IMG_POSITIONS: Record<string, string> = {
  '01': 'object-center',
  '02': 'object-[50%_35%]',
  '03': 'object-[50%_40%]',
  '04': 'object-[50%_26%]',
};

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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-11">
            {SERVICES.map((service, idx) => {
              const enService = isEn ? EN_SERVICES[service.number] : undefined;
              const tag = enService?.tag ?? service.tag;
              const duration = enService?.duration ?? service.duration;
              const title = enService?.title ?? service.title;
              const description = enService?.description ?? service.description;
              const highlights = enService?.highlights ?? service.highlights;
              const ctaLabel = enService?.ctaLabel ?? service.ctaLabel;
              const coverImg = SERVICE_IMAGES[service.number] ?? serviceWebImg;

              return (
                <FloatingCard
                  key={service.number}
                  as="article"
                  delayIndex={idx}
                  tiltStrength={6}
                  innerClassName={`rounded-[28px] border overflow-hidden flex flex-col justify-between ${
                    isLight
                      ? 'bg-white border-zinc-200/90 hover:border-zinc-400'
                      : 'bg-gradient-to-br from-[#16161b] to-[#0c0c0f] border-white/[0.12] hover:border-white/30'
                  }`}
                >
                  <div>
                    <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                      <img
                        src={coverImg}
                        alt={title}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                          SERVICE_IMG_POSITIONS[service.number] ?? 'object-center'
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-0 h-16 pointer-events-none ${
                          isLight
                            ? 'bg-gradient-to-t from-black/15 to-transparent'
                            : 'bg-gradient-to-t from-[#121216] to-transparent'
                        }`}
                      />
                    </div>

                    <div className="p-6 sm:p-8 pb-5">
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
                  </div>

                  <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                    <LiquidGlassButton
                      type="button"
                      enabled={!isLight}
                      onClick={() => onSelectQuoteType(service.quoteTypeId)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        isLight
                          ? 'border border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                          : 'text-white'
                      }`}
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </LiquidGlassButton>
                  </div>
                </FloatingCard>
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
            <FloatingCard
              className="lg:col-span-7"
              delayIndex={1}
              tiltStrength={5}
              innerClassName={`rounded-[28px] border overflow-hidden flex flex-col justify-between ${
                isLight
                  ? 'bg-white border-zinc-200/90'
                  : 'bg-gradient-to-br from-[#16161b] to-[#0c0c0f] border-white/[0.12]'
              }`}
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-60 w-full overflow-hidden bg-zinc-900">
                <img
                  key={activeStage.id}
                  src={STAGE_IMAGES[activeStage.id] ?? processBriefingImg}
                  alt={translatedStage?.title ?? activeStage.title}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-opacity duration-300 ${
                    STAGE_IMG_POSITIONS[activeStage.id] ?? 'object-center'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-16 pointer-events-none ${
                    isLight
                      ? 'bg-gradient-to-t from-black/15 to-transparent'
                      : 'bg-gradient-to-t from-[#131317] to-transparent'
                  }`}
                />
              </div>

              <div className="p-6 sm:p-9 flex flex-col justify-between gap-6 flex-1">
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
            </FloatingCard>
          </div>
        </div>

        {/* Disponible para nuevos proyectos — Executive Photo CTA Banner */}
        <FloatingCard
          delayIndex={2}
          amberGlow
          tiltStrength={3}
          innerClassName={`relative rounded-[32px] border overflow-hidden p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 ${
            isLight ? 'border-zinc-200/90' : 'border-amber-400/25'
          }`}
        >
          <img
            src={ctaOfficeImg}
            alt={
              isEn
                ? 'Nighttime twilight panorama of Tegucigalpa, Honduras'
                : 'Panorámica nocturna de Tegucigalpa, Honduras al anochecer'
            }
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#080809]/92 via-[#080809]/78 to-[#080809]/45"
          />

          <div className="relative z-10 max-w-xl">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-amber-300/90">
              {isEn ? 'Available for new projects' : 'Disponible para nuevos proyectos'}
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {isEn
                ? 'Ready for your custom project?'
                : '¿Listo para tu proyecto a medida?'}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-zinc-300">
              {isEn
                ? 'Quote only what your business needs, with zero mandatory monthly fees.'
                : 'Cotiza exactamente lo que tu negocio necesita, sin mensualidades obligatorias.'}
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <LiquidGlassButton
              type="button"
              enabled={true}
              onClick={() => onSelectQuoteType('amedida')}
              className="inline-flex items-center justify-center rounded-full px-6 py-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer text-white"
            >
              {isEn ? 'Custom quote' : 'Cotizar a medida'}
            </LiquidGlassButton>
          </div>
        </FloatingCard>
      </div>
    </section>
  );
};
