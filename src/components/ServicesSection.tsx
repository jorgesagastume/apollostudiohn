import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';
import { LiquidGlassButton } from './LiquidGlass';
import { FloatingCard } from './FloatingCard';
import { ParallaxImage } from './ParallaxImage';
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
  const prevStage =
    activeStageIndex > 0 ? PROCESS_STAGES[activeStageIndex - 1] : null;
  const nextStage = PROCESS_STAGES[(activeStageIndex + 1) % PROCESS_STAGES.length];
  const nextStageLabel = isEn
    ? (EN_PROCESS_STAGES[nextStage.id]?.label ?? nextStage.label)
    : nextStage.label;

  return (
    <>
      <section
        id="servicios"
        className={`py-18 sm:py-24 lg:py-28 transition-colors duration-200 ${
          isLight ? 'bg-[#fafafa] text-zinc-950' : 'bg-[#080809] text-zinc-100'
        }`}
      >
        <div className="mx-auto max-w-6xl px-6">
          {/* Qué hacemos — Asymmetric Desktop Bento Grid */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div>
              <p
                className={`text-xs uppercase tracking-[0.22em] font-semibold mb-3 ${
                  isLight ? 'text-amber-700' : 'text-amber-400'
                }`}
              >
                {isEn ? 'What we do' : 'Qué hacemos'}
              </p>
              <h2
                className={`text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.03em] max-w-2xl leading-[1.06] ${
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
              className={`max-w-md lg:max-w-[440px] text-sm sm:text-base leading-relaxed md:text-right text-pretty ${
                isLight ? 'text-zinc-600' : 'text-zinc-400'
              }`}
            >
              {isEn ? (
                <>
                  Websites, mobile apps, and systems{' '}
                  <span className="sm:whitespace-nowrap">ready to operate.</span>
                </>
              ) : (
                <>
                  Sitios web, apps móviles y sistemas{' '}
                  <span className="sm:whitespace-nowrap">listos para operar.</span>
                </>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
            {SERVICES.map((service, idx) => {
              const enService = isEn ? EN_SERVICES[service.number] : undefined;
              const tag = enService?.tag ?? service.tag;
              const duration = enService?.duration ?? service.duration;
              const title = enService?.title ?? service.title;
              const description = enService?.description ?? service.description;
              const highlights = enService?.highlights ?? service.highlights;
              const ctaLabel = enService?.ctaLabel ?? service.ctaLabel;
              const coverImg = SERVICE_IMAGES[service.number] ?? serviceWebImg;
              const isFlagship = idx === 0;
              const isHorizontalTail = idx === SERVICES.length - 1;

              if (isFlagship) {
                return (
                  <FloatingCard
                    key={service.number}
                    as="article"
                    className="lg:col-span-12"
                    delayIndex={idx}
                    tiltStrength={4}
                    innerClassName={`rounded-[30px] border overflow-hidden grid grid-cols-1 lg:grid-cols-12 ${
                      isLight
                        ? 'bg-white border-zinc-300/90 shadow-[0_24px_60px_rgba(0,0,0,0.06)] hover:border-zinc-500'
                        : 'bg-gradient-to-br from-[#191920] via-[#131318] to-[#0d0d11] border-white/[0.16] shadow-[0_28px_72px_rgba(0,0,0,0.5)] hover:border-amber-400/40'
                    }`}
                  >
                    <div className="relative lg:col-span-7 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[400px] w-full overflow-hidden bg-zinc-900">
                      <ParallaxImage
                        src={coverImg}
                        alt={title}
                        intensity={18}
                        imgClassName={`transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                          SERVICE_IMG_POSITIONS[service.number] ?? 'object-center'
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className={`hidden lg:block absolute inset-y-0 right-0 w-24 pointer-events-none ${
                          isLight
                            ? 'bg-gradient-to-l from-white/30 to-transparent'
                            : 'bg-gradient-to-l from-[#15151b] to-transparent'
                        }`}
                      />
                    </div>

                    <div className="lg:col-span-5 p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-7">
                      <div>
                        <div className="flex items-center justify-between gap-4 text-xs">
                          <span
                            className={`uppercase tracking-[0.16em] font-semibold ${
                              isLight ? 'text-amber-700' : 'text-amber-400'
                            }`}
                          >
                            {tag}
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
                          className={`mt-4 text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.1] ${
                            isLight ? 'text-zinc-950' : 'text-white'
                          }`}
                        >
                          {title}
                        </h3>
                        <p
                          className={`mt-3.5 text-sm sm:text-[15px] leading-relaxed ${
                            isLight ? 'text-zinc-600' : 'text-zinc-300'
                          }`}
                        >
                          {description}
                        </p>

                        <ul
                          className={`mt-6 pt-5 border-t space-y-2.5 ${
                            isLight ? 'border-zinc-200' : 'border-white/[0.08]'
                          }`}
                        >
                          {highlights.slice(0, 3).map((item) => (
                            <li
                              key={item}
                              className={`flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed ${
                                isLight ? 'text-zinc-800' : 'text-zinc-200'
                              }`}
                            >
                              <span
                                className={`shrink-0 ${
                                  isLight ? 'text-amber-700' : 'text-amber-400'
                                }`}
                                aria-hidden="true"
                              >
                                —
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={() => onSelectQuoteType(service.quoteTypeId)}
                          className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition-all cursor-pointer ${
                            isLight
                              ? 'bg-zinc-950 text-white hover:bg-zinc-800 shadow-[0_8px_20px_rgba(0,0,0,0.14)]'
                              : 'bg-amber-400 text-zinc-950 hover:bg-amber-300 shadow-[0_10px_28px_rgba(251,191,36,0.22)]'
                          }`}
                        >
                          <span>{ctaLabel}</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </FloatingCard>
                );
              }

              if (isHorizontalTail) {
                return (
                  <FloatingCard
                    key={service.number}
                    as="article"
                    className="lg:col-span-12"
                    delayIndex={idx}
                    tiltStrength={4}
                    innerClassName={`rounded-[28px] border overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch ${
                      isLight
                        ? 'bg-white border-zinc-200/90 hover:border-zinc-400'
                        : 'bg-gradient-to-r from-[#131317] to-[#0e0e12] border-white/[0.1] hover:border-white/25'
                    }`}
                  >
                    <div className="relative lg:col-span-4 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[250px] w-full overflow-hidden bg-zinc-900">
                      <ParallaxImage
                        src={coverImg}
                        alt={title}
                        intensity={14}
                        imgClassName={`transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                          SERVICE_IMG_POSITIONS[service.number] ?? 'object-center'
                        }`}
                      />
                    </div>

                    <div className="lg:col-span-8 p-6 sm:p-8 lg:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
                      <div className="max-w-xl">
                        <div className="flex items-center gap-3 text-xs">
                          <span
                            className={`uppercase tracking-[0.16em] font-semibold ${
                              isLight ? 'text-zinc-700' : 'text-amber-400/85'
                            }`}
                          >
                            {tag}
                          </span>
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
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
                          className={`mt-3 text-xl sm:text-2xl font-bold tracking-tight ${
                            isLight ? 'text-zinc-950' : 'text-white'
                          }`}
                        >
                          {title}
                        </h3>
                        <p
                          className={`mt-2 text-sm leading-relaxed ${
                            isLight ? 'text-zinc-600' : 'text-zinc-300'
                          }`}
                        >
                          {description}
                        </p>
                        <div
                          className={`mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs ${
                            isLight ? 'text-zinc-600' : 'text-zinc-400'
                          }`}
                        >
                          {highlights.slice(0, 3).map((item) => (
                            <span key={item} className="inline-flex items-center gap-1.5">
                              <span
                                aria-hidden="true"
                                className={isLight ? 'text-zinc-400' : 'text-zinc-500'}
                              >
                                —
                              </span>
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="shrink-0">
                        <LiquidGlassButton
                          type="button"
                          enabled={!isLight}
                          onClick={() => onSelectQuoteType(service.quoteTypeId)}
                          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            isLight
                              ? 'border border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                              : 'text-white'
                          }`}
                        >
                          <span>{ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </LiquidGlassButton>
                      </div>
                    </div>
                  </FloatingCard>
                );
              }

              return (
                <FloatingCard
                  key={service.number}
                  as="article"
                  className="lg:col-span-6"
                  delayIndex={idx}
                  tiltStrength={5}
                  innerClassName={`rounded-[28px] border overflow-hidden flex flex-col justify-between ${
                    isLight
                      ? 'bg-white border-zinc-200/90 hover:border-zinc-400'
                      : 'bg-gradient-to-br from-[#15151a] to-[#0c0c0f] border-white/[0.11] hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                      <ParallaxImage
                        src={coverImg}
                        alt={title}
                        intensity={16}
                        imgClassName={`transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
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
                          className={`uppercase tracking-[0.16em] font-semibold ${
                            isLight ? 'text-zinc-700' : 'text-amber-400/85'
                          }`}
                        >
                          {tag}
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
      </section>

      {/* Proceso — Dedicated Tonal Band with Connected Desktop Stepper */}
      <section
        id="proceso"
        className={`py-18 sm:py-24 lg:py-28 border-y transition-colors duration-200 ${
          isLight
            ? 'bg-[#f2f2f5] border-zinc-200/90 text-zinc-950'
            : 'bg-[#0d0d11] border-white/[0.07] text-zinc-100'
        }`}
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <div className="max-w-2xl">
              <p
                className={`text-xs uppercase tracking-[0.22em] font-semibold mb-3 ${
                  isLight ? 'text-amber-700' : 'text-amber-400'
                }`}
              >
                {isEn ? 'How we work' : 'Cómo trabajamos'}
              </p>
              <h2
                className={`text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.08] ${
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
              className={`max-w-md lg:max-w-[460px] text-sm leading-relaxed md:text-right text-pretty ${
                isLight ? 'text-zinc-600' : 'text-zinc-400'
              }`}
            >
              {isEn ? (
                <>
                  Send the estimator below, we review it before our briefing call, and build{' '}
                  <span className="sm:whitespace-nowrap">step by step.</span>
                </>
              ) : (
                <>
                  Envías el cotizador de abajo, lo revisamos antes del briefing y avanzamos{' '}
                  <span className="sm:whitespace-nowrap">paso a paso.</span>
                </>
              )}
            </p>
          </div>

          {/* Single Sequential Step Card — advance with Siguiente */}
          <FloatingCard
            delayIndex={1}
            tiltStrength={3}
            innerClassName={`rounded-[30px] border overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch ${
              isLight
                ? 'bg-white border-zinc-200/90 shadow-[0_24px_60px_rgba(0,0,0,0.06)]'
                : 'bg-gradient-to-br from-[#191920] to-[#101014] border-white/[0.14] shadow-[0_28px_68px_rgba(0,0,0,0.5)]'
            }`}
          >
            <div className="relative lg:col-span-5 aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[400px] w-full overflow-hidden bg-zinc-900">
              <ParallaxImage
                key={activeStage.id}
                src={STAGE_IMAGES[activeStage.id] ?? processBriefingImg}
                alt={translatedStage?.title ?? activeStage.title}
                intensity={16}
                imgClassName={`transition-opacity duration-300 ${
                  STAGE_IMG_POSITIONS[activeStage.id] ?? 'object-center'
                }`}
              />
              <div
                aria-hidden="true"
                className={`hidden lg:block absolute inset-y-0 right-0 w-20 pointer-events-none ${
                  isLight
                    ? 'bg-gradient-to-l from-white/25 to-transparent'
                    : 'bg-gradient-to-l from-[#141419] to-transparent'
                }`}
              />
              <div
                aria-hidden="true"
                className={`lg:hidden absolute inset-x-0 bottom-0 h-20 pointer-events-none ${
                  isLight
                    ? 'bg-gradient-to-t from-black/20 to-transparent'
                    : 'bg-gradient-to-t from-[#141419] to-transparent'
                }`}
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p
                    className={`font-mono tabular-nums text-xs font-semibold ${
                      isLight ? 'text-amber-700' : 'text-amber-400'
                    }`}
                  >
                    {isEn ? 'Step' : 'Paso'} {activeStageIndex + 1} / {PROCESS_STAGES.length} ·{' '}
                    {translatedStage?.duration ?? activeStage.duration}
                  </p>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {PROCESS_STAGES.map((stage) => (
                      <span
                        key={stage.id}
                        className={`h-1 rounded-full transition-all duration-200 ${
                          stage.id === activeStage.id
                            ? isLight
                              ? 'w-8 bg-zinc-950'
                              : 'w-8 bg-amber-400'
                            : isLight
                              ? 'w-2 bg-zinc-300'
                              : 'w-2 bg-white/15'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <h3
                  className={`mt-4 text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.1] ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  {translatedStage?.title ?? activeStage.title}
                </h3>
                <p
                  className={`mt-3.5 text-sm sm:text-base leading-relaxed max-w-xl ${
                    isLight ? 'text-zinc-600' : 'text-zinc-300'
                  }`}
                >
                  {translatedStage?.description ?? activeStage.description}
                </p>
              </div>

              <div className="space-y-6">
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
                          isLight ? 'text-zinc-800' : 'text-zinc-200'
                        }`}
                      >
                        <span
                          className={`shrink-0 ${
                            isLight ? 'text-amber-700' : 'text-amber-400'
                          }`}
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
                  className={`pt-5 border-t flex flex-wrap items-center justify-between gap-3 ${
                    isLight ? 'border-zinc-200/80' : 'border-white/[0.08]'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    {prevStage && (
                      <button
                        type="button"
                        onClick={() => setActiveStageId(prevStage.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          isLight
                            ? 'border-zinc-300 text-zinc-700 hover:border-zinc-500 hover:text-zinc-950'
                            : 'border-white/15 text-zinc-300 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>{isEn ? 'Previous' : 'Anterior'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveStageId(nextStage.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        isLight
                          ? 'bg-zinc-950 text-white hover:bg-zinc-800'
                          : 'bg-amber-400 text-zinc-950 hover:bg-amber-300 shadow-[0_8px_24px_rgba(251,191,36,0.2)]'
                      }`}
                    >
                      <span>
                        {activeStageIndex === PROCESS_STAGES.length - 1
                          ? isEn
                            ? `Back to ${nextStageLabel}`
                            : `Volver a ${nextStageLabel}`
                          : isEn
                            ? `Next: ${nextStageLabel}`
                            : `Siguiente: ${nextStageLabel}`}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectQuoteType()}
                    className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isLight
                        ? 'text-zinc-700 hover:text-zinc-950'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    <span>{isEn ? 'Quote project' : 'Cotizar proyecto'}</span>
                  </button>
                </div>
              </div>
            </div>
          </FloatingCard>
        </div>
      </section>
    </>
  );
};
