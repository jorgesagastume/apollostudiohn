import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { PROCESS_STAGES, SERVICES } from '../data/portfolioData';
import { EN_PROCESS_STAGES, EN_SERVICES } from '../data/translations';

interface ServicesSectionProps {
  onSelectQuoteType: (quoteTypeId?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectQuoteType }) => {
  const { language } = useLocale();
  const isEn = language === 'en';
  const [activeStageId, setActiveStageId] = useState<string>('04');
  const activeStage =
    PROCESS_STAGES.find((stage) => stage.id === activeStageId) ?? PROCESS_STAGES[3];
  const translatedStage = isEn ? EN_PROCESS_STAGES[activeStage.id] : undefined;

  return (
    <section id="servicios" className="bg-[#080809] text-zinc-100 py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-6 space-y-16 sm:space-y-20">
        {/* Qué hacemos — 4 Service Cards */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2.5">
                {isEn ? 'What we do' : 'Qué hacemos'}
              </p>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white max-w-2xl leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                {isEn
                  ? 'Result-driven design and engineering'
                  : 'Diseño y desarrollo orientado a resultados'}
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-zinc-300 leading-relaxed">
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
                  className="rounded-2xl bg-[#101013] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs">
                      <span className="font-mono tabular-nums font-semibold text-zinc-300">
                        {service.number} {tag}
                      </span>
                      <span className="font-mono tabular-nums text-zinc-400 shrink-0">
                        {duration}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl sm:text-2xl font-bold tracking-tight text-white">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                      {description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {highlights.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-zinc-300 leading-relaxed"
                        >
                          <span className="text-zinc-500 shrink-0" aria-hidden="true">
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
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/20 hover:border-white/40 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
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

        {/* Proceso — Cómo trabajamos en cuatro etapas */}
        <div id="proceso">
          <div className="max-w-2xl mb-10">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2.5">
              {isEn ? 'Process' : 'Proceso'}
            </p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? 'How we work in four stages' : 'Cómo trabajamos en cuatro etapas'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Stage Selector List */}
            <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-3">
              {PROCESS_STAGES.map((stage) => {
                const isActive = stage.id === activeStage.id;
                const stageLabel = isEn
                  ? (EN_PROCESS_STAGES[stage.id]?.label ?? stage.label)
                  : stage.label;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageId(stage.id)}
                    className={`rounded-xl px-5 py-4 text-left transition-colors flex items-center justify-between gap-3 ${
                      isActive
                        ? 'bg-[#16161b] ring-1 ring-white/25 text-white'
                        : 'bg-[#101013] text-zinc-400 hover:text-zinc-200 hover:bg-[#131317]'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-bold tracking-tight">
                      <span className="font-mono mr-2 text-zinc-400">{stage.number}</span>
                      {stageLabel}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-opacity ${
                        isActive ? 'opacity-100 text-white' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Stage Detail Card */}
            <div className="lg:col-span-7 rounded-2xl bg-[#101013] border border-white/10 p-6 sm:p-9 flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
                  {isEn ? 'Stage' : 'Etapa'} {activeStage.id} ·{' '}
                  {translatedStage?.duration ?? activeStage.duration}
                </p>
                <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {translatedStage?.title ?? activeStage.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl">
                  {translatedStage?.description ?? activeStage.description}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-zinc-400 font-semibold mb-3">
                  {isEn ? 'Deliverables' : 'Entregables'}
                </p>
                <ul className="space-y-2.5">
                  {(translatedStage?.deliverables ?? activeStage.deliverables).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-200"
                    >
                      <span className="text-zinc-500 shrink-0" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Disponible para nuevos proyectos — Dual Quote CTA Banner */}
        <div className="rounded-2xl bg-[#101013] border border-white/10 p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-400 font-semibold">
              {isEn ? 'Available for new projects' : 'Disponible para nuevos proyectos'}
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {isEn
                ? 'Ready for your custom project?'
                : '¿Listo para tu proyecto a medida?'}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-zinc-300">
              {isEn
                ? 'Build your scope freely with no rigid bundles or monthly fees.'
                : 'Arma tu alcance libremente sin paquetes ni mensualidades.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onSelectQuoteType('amedida')}
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 hover:border-white/45 transition-colors whitespace-nowrap cursor-pointer"
            >
              {isEn ? 'Custom quote' : 'Cotizar a medida'}
            </button>
            <button
              type="button"
              onClick={() => onSelectQuoteType('corporativo')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{isEn ? 'Quote expansion' : 'Cotizar ampliación'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
