import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Monitor,
  Smartphone,
  Sparkles,
  TrendingUp,
  Wrench,
  X,
} from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { PortfolioProject } from '../data/portfolioData';
import { EN_PORTFOLIO_OVERRIDES } from '../data/translations';
import { PortfolioSlideArt } from './PortfolioSlideArt';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onQuoteSimilar: (quoteTypeId: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onQuoteSimilar,
}) => {
  const { language } = useLocale();
  const isEn = language === 'en';
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  // Reset viewport when opening a different project
  useEffect(() => {
    setViewport('desktop');
  }, [project?.id]);

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const override = isEn ? EN_PORTFOLIO_OVERRIDES[project.id] : undefined;
  const displayCategory = override?.category ?? project.category;
  const displaySubtitle = override?.subtitle ?? project.subtitle;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? `Case study: ${project.title}` : `Caso de estudio: ${project.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-[#101013] shadow-2xl max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar (Zero Dividing Line) */}
        <div className="flex items-center justify-between gap-4 bg-[#15151a] px-5 py-4 shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-zinc-400 truncate">
              {project.client} · {displayCategory} · {project.year}
            </p>
            <h2 className="text-lg sm:text-xl font-semibold text-white truncate">
              {project.title} — {displaySubtitle}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center rounded-lg bg-zinc-900 p-1">
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  viewport === 'desktop'
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>{isEn ? 'Desktop' : 'Escritorio'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  viewport === 'mobile'
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>{isEn ? 'Mobile' : 'Móvil'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={isEn ? 'Close project view' : 'Cerrar vista de proyecto'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-7 space-y-8">
          {/* Static Desktop / Mobile Preview Frame */}
          <div className="flex justify-center bg-[#080809] rounded-2xl p-3 sm:p-5">
            <div
              className={`overflow-hidden rounded-xl bg-black transition-all duration-300 ${
                viewport === 'mobile'
                  ? 'w-[320px] h-[440px]'
                  : 'w-full max-w-[760px] aspect-video'
              }`}
            >
              {/* Browser top bar */}
              <div className="flex items-center justify-between bg-zinc-900 px-4 py-2.5 text-[11px] text-zinc-400">
                <span className="font-mono truncate">{project.domain}</span>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-white hover:text-zinc-200 transition-colors shrink-0"
                  >
                    <span>{isEn ? 'Open site' : 'Abrir sitio'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono tabular-nums text-zinc-500">
                    {isEn ? `Load: ${project.loadTime}` : `Carga: ${project.loadTime}`}
                  </span>
                )}
              </div>

              <div className="h-[calc(100%-37px)] w-full overflow-hidden">
                <PortfolioSlideArt
                  project={project}
                  isActive={true}
                  compact={viewport === 'mobile'}
                />
              </div>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl bg-[#15151a] p-4 flex flex-col justify-between gap-1.5"
              >
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>{metric.label}</span>
                  <TrendingUp className="h-3.5 w-3.5 text-amber-300/80" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-amber-300 tracking-tight">
                  {metric.value}
                </div>
                <p className="text-[11px] text-zinc-400 leading-snug">{metric.detail}</p>
              </div>
            ))}
          </div>

          {/* Section: El Problema Detallado */}
          <div className="rounded-2xl bg-[#15151a] p-5 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-rose-400">
              <AlertCircle className="h-4 w-4" />
              <span>
                {isEn ? 'The Challenge & Detailed Problem' : 'El Desafío & Problema Detallado'}
              </span>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-white">
                {project.problemDetailed.headline}
              </h3>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                {project.problemDetailed.description}
              </p>
            </div>

            <div className="pt-2 space-y-2">
              <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                {isEn ? 'Key friction points identified:' : 'Fricciones clave detectadas:'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {project.problemDetailed.painPoints.map((point) => (
                  <div
                    key={point}
                    className="rounded-xl bg-black/40 p-3.5 text-xs text-zinc-300 leading-relaxed flex items-start gap-2"
                  >
                    <span className="text-rose-400 shrink-0 font-bold">•</span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section: La Solución Implementada */}
          <div className="rounded-2xl bg-[#15151a] p-5 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              <Sparkles className="h-4 w-4" />
              <span>
                {isEn
                  ? 'Strategic Solution & Architecture'
                  : 'Solución Estratégica & Arquitectura'}
              </span>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-white">
                {project.solutionDetailed.headline}
              </h3>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                {project.solutionDetailed.description}
              </p>
            </div>

            <div className="pt-2 space-y-2">
              <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                {isEn ? 'Strategic pillars executed:' : 'Pilares estratégicos ejecutados:'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {project.solutionDetailed.strategyPoints.map((strategy) => (
                  <div
                    key={strategy}
                    className="rounded-xl bg-black/40 p-3.5 text-xs text-zinc-300 leading-relaxed flex items-start gap-2"
                  >
                    <span className="text-emerald-400 shrink-0 font-bold">✓</span>
                    <span>{strategy}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section: Funcionalidades Clave Desarrolladas */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
              <Wrench className="h-4 w-4" />
              <span>
                {isEn ? 'Key Features Developed' : 'Funcionalidades Clave Desarrolladas'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {project.keyFeatures.map((feature, idx) => (
                <div
                  key={feature.title}
                  className="rounded-xl bg-[#15151a] p-4 sm:p-5 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-zinc-300 font-semibold">
                      0{idx + 1}.
                    </span>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500">
                      Feature
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-white">{feature.title}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Stack Tecnológico & Entregables */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#15151a] p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                <Layers className="h-4 w-4 text-zinc-200" />
                <span>{isEn ? 'Tech Stack Used' : 'Stack Tecnológico Utilizado'}</span>
              </div>
              <p className="text-xs text-zinc-400">
                {isEn
                  ? 'Modern infrastructure built for maximum speed and security:'
                  : 'Infraestructura moderna para garantizar máxima velocidad y seguridad:'}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-black/60 px-3 py-1.5 text-xs font-mono text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#15151a] p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>{isEn ? 'Included Deliverables' : 'Entregables Incluidos'}</span>
              </div>
              <p className="text-xs text-zinc-400">
                {isEn
                  ? 'Closed scope delivered production-ready:'
                  : 'Alcance cerrado entregado listo para producción:'}
              </p>
              <ul className="space-y-1.5 pt-1">
                {project.deliverables.map((item) => (
                  <li key={item} className="text-xs text-zinc-300 flex items-start gap-2">
                    <span className="text-emerald-400 shrink-0 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Conversion Action */}
          <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-r from-white/[0.06] via-[#15151a] to-[#15151a] p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-300">
                {isEn
                  ? 'Need a similar project for your brand?'
                  : '¿Necesitas un proyecto similar para tu marca?'}
              </p>
              <h3 className="text-base sm:text-lg font-semibold text-white mt-1">
                {isEn
                  ? "Let's build a solution with this level of craft and impact."
                  : 'Construyamos una solución con este nivel de detalle e impacto.'}
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                {isEn
                  ? 'Custom engineering with modern architecture · 100% code ownership & guaranteed scope.'
                  : 'Desarrollo a medida con arquitectura moderna · Código 100% tuyo y alcance garantizado.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onQuoteSimilar(project.quoteTypeId);
                onClose();
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 hover:border-white/45 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{isEn ? 'Quote similar project' : 'Cotizar proyecto similar'}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
