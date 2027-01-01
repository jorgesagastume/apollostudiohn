import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Layers,
  Maximize2,
  Monitor,
  Smartphone,
  Sparkles,
  TrendingUp,
  Wrench,
  X,
} from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';
import { PortfolioProject } from '../data/portfolioData';
import { EN_PORTFOLIO_OVERRIDES } from '../data/translations';
import { IPhoneOutlineFrame } from './IPhoneOutlineFrame';
import { LiquidGlassButton } from './LiquidGlass';
import { getProjectFrameMeta, PortfolioSlideArt } from './PortfolioSlideArt';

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
  const { isLight } = useTheme();
  const isEn = language === 'en';
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [liveMode, setLiveMode] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Reset preview state when opening a different project
  useEffect(() => {
    setViewport('desktop');
    setLiveMode(false);
    setIsFullscreen(false);
  }, [project?.id]);

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, isFullscreen, onClose]);

  if (!project) return null;

  const override = isEn ? EN_PORTFOLIO_OVERRIDES[project.id] : undefined;
  const displayCategory = override?.category ?? project.category;
  const displaySubtitle = override?.subtitle ?? project.subtitle;
  const displaySummary = override?.summary ?? project.summary;
  const displayStatusLabel = override?.statusLabel ?? project.statusLabel;
  const displayDeliverables = override?.deliverables ?? project.deliverables;
  const displayFeatures = override?.keyFeatures ?? project.keyFeatures;
  const displayProblem = override?.problemDetailed ?? project.problemDetailed;
  const displaySolution = override?.solutionDetailed ?? project.solutionDetailed;
  const frameMeta = getProjectFrameMeta(project.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? `Project details: ${project.title}` : `Detalle del proyecto: ${project.title}`}
      className={`fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md p-3 sm:p-6 ${
        isLight ? 'bg-zinc-950/45' : 'bg-black/85'
      }`}
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-5xl overflow-hidden rounded-2xl shadow-2xl max-h-[94vh] flex flex-col border ${
          isLight
            ? 'bg-[#fafafa] text-zinc-950 border-zinc-200'
            : 'bg-[#101013] text-zinc-100 border-transparent'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div
          className={`flex items-center justify-between gap-4 px-5 py-4 shrink-0 border-b ${
            isLight
              ? 'bg-white border-zinc-200/80'
              : 'bg-[#15151a] border-transparent'
          }`}
        >
          <div className="min-w-0">
            <p
              className={`text-xs truncate ${
                isLight ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              {project.client} · {displayCategory} · {project.year}
            </p>
            <h2
              className={`text-lg sm:text-xl font-semibold truncate ${
                isLight ? 'text-zinc-950' : 'text-white'
              }`}
            >
              {project.title} — {displaySubtitle}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              className={`flex items-center rounded-lg p-1 ${
                isLight ? 'bg-zinc-100 border border-zinc-200' : 'bg-zinc-900'
              }`}
            >
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                aria-label={isEn ? 'Desktop' : 'Escritorio'}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  viewport === 'desktop'
                    ? isLight
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'bg-zinc-800 text-white'
                    : isLight
                      ? 'text-zinc-500 hover:text-zinc-900'
                      : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{isEn ? 'Desktop' : 'Escritorio'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                aria-label={isEn ? 'Mobile' : 'Móvil'}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  viewport === 'mobile'
                    ? isLight
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'bg-zinc-800 text-white'
                    : isLight
                      ? 'text-zinc-500 hover:text-zinc-900'
                      : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{isEn ? 'Mobile' : 'Móvil'}</span>
              </button>
            </div>

            {project.liveUrl && (
              <button
                type="button"
                onClick={() => setLiveMode((prev) => !prev)}
                aria-pressed={liveMode}
                title={
                  liveMode
                    ? isEn
                      ? 'Back to instant screenshot'
                      : 'Volver a captura instantánea'
                    : isEn
                      ? 'Load live site'
                      : 'Cargar sitio en vivo'
                }
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  liveMode
                    ? isLight
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 hover:bg-emerald-500/30'
                    : isLight
                      ? 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950'
                      : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white'
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{isEn ? 'Live' : 'En vivo'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={isEn ? 'Close project view' : 'Cerrar vista de proyecto'}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                isLight
                  ? 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-950'
                  : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto">
          {/* Desktop (full-bleed edge-to-edge) / Outlined iPhone Mobile Screenshot */}
          {viewport === 'mobile' ? (
            <div
              className={`flex flex-col items-center justify-center px-4 py-6 sm:py-8 gap-4 ${
                isLight ? 'bg-zinc-200/70' : 'bg-[#080809]'
              }`}
            >
              <div className="flex w-full max-w-[340px] items-center justify-between text-[11px] px-1">
                <span
                  className={`font-mono truncate ${
                    isLight ? 'text-zinc-600' : 'text-zinc-400'
                  }`}
                >
                  {project.domain}
                </span>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 font-medium transition-colors shrink-0 ${
                      isLight ? 'text-zinc-950 hover:text-zinc-700' : 'text-white hover:text-zinc-200'
                    }`}
                  >
                    <span>{isEn ? 'Open site' : 'Abrir sitio'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-zinc-500">{displayStatusLabel}</span>
                )}
              </div>
              <IPhoneOutlineFrame
                isLight={isLight}
                className="h-[580px] sm:h-[660px] max-h-[76vh]"
              >
                <PortfolioSlideArt
                  project={project}
                  isActive={true}
                  viewMode="mobile"
                  interactive={true}
                  liveMode={liveMode}
                />
              </IPhoneOutlineFrame>
            </div>
          ) : (
            <div
              className={`relative w-full aspect-[16/10] overflow-hidden ${frameMeta.bgClass}`}
            >
              <PortfolioSlideArt
                project={project}
                isActive={true}
                viewMode="desktop"
                interactive={true}
                liveMode={liveMode}
                desktopFit="contain"
              />
              <div className="absolute bottom-3 right-3 z-20 flex items-center gap-2">
                {!liveMode && (
                  <button
                    type="button"
                    onClick={() => setIsFullscreen(true)}
                    aria-label={isEn ? 'View full screen' : 'Ver en pantalla completa'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur-md transition-colors hover:bg-black/90 cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-black/90"
                  >
                    <span>{isEn ? 'Open site' : 'Abrir sitio'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Project Details Body */}
          <div className="p-4 sm:p-7 space-y-8">

          {/* Quick Metrics Bar (only when verified metrics exist) */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className={`rounded-xl p-4 flex flex-col justify-between gap-1.5 border ${
                    isLight
                      ? 'bg-white border-zinc-200/90 shadow-xs'
                      : 'bg-[#15151a] border-transparent'
                  }`}
                >
                  <div
                    className={`flex items-center justify-between text-xs ${
                      isLight ? 'text-zinc-500' : 'text-zinc-400'
                    }`}
                  >
                    <span>{metric.label}</span>
                    <TrendingUp className="h-3.5 w-3.5 text-amber-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-amber-400">
                    {metric.value}
                  </div>
                  <p
                    className={`text-[11px] leading-snug ${
                      isLight ? 'text-zinc-600' : 'text-zinc-400'
                    }`}
                  >
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Factual Project Overview when detailed problem/solution are not provided */}
          {!displayProblem && !displaySolution && (
            <div
              className={`rounded-2xl p-5 sm:p-6 space-y-2.5 border ${
                isLight
                  ? 'bg-white border-zinc-200/90'
                  : 'bg-[#15151a] border-transparent'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  {isEn ? 'Project Overview' : 'Descripción General'}
                </span>
                <span
                  className={`text-xs font-medium ${
                    isLight ? 'text-emerald-700' : 'text-emerald-400'
                  }`}
                >
                  {displayStatusLabel}
                </span>
              </div>
              <p
                className={`text-sm leading-relaxed ${
                  isLight ? 'text-zinc-700' : 'text-zinc-300'
                }`}
              >
                {displaySummary}
              </p>
            </div>
          )}

          {/* Section: El Problema Detallado */}
          {displayProblem && (
            <div
              className={`rounded-2xl p-5 sm:p-7 space-y-4 border ${
                isLight
                  ? 'bg-white border-zinc-200/90'
                  : 'bg-[#15151a] border-transparent'
              }`}
            >
              <div
                className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                  isLight ? 'text-rose-600' : 'text-rose-400'
                }`}
              >
                <AlertCircle className="h-4 w-4" />
                <span>
                  {isEn ? 'Problem & Project Need' : 'Problema y Necesidad del Proyecto'}
                </span>
              </div>

              <div>
                <h3
                  className={`text-lg sm:text-xl font-semibold ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  {displayProblem.headline}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isLight ? 'text-zinc-600' : 'text-zinc-300'
                  }`}
                >
                  {displayProblem.description}
                </p>
              </div>

              <div className="pt-2 space-y-2">
                <p
                  className={`text-xs font-medium uppercase tracking-wider ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  {isEn ? 'Key needs to resolve:' : 'Necesidades clave a resolver:'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {displayProblem.painPoints.map((point) => (
                    <div
                      key={point}
                      className={`rounded-xl p-3.5 text-xs leading-relaxed flex items-start gap-2 ${
                        isLight
                          ? 'bg-zinc-50 border border-zinc-200/80 text-zinc-700'
                          : 'bg-black/40 text-zinc-300'
                      }`}
                    >
                      <span
                        className={`shrink-0 font-bold ${
                          isLight ? 'text-rose-600' : 'text-rose-400'
                        }`}
                      >
                        •
                      </span>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Section: La Solución Empleada */}
          {displaySolution && (
            <div
              className={`rounded-2xl p-5 sm:p-7 space-y-4 border ${
                isLight
                  ? 'bg-white border-zinc-200/90'
                  : 'bg-[#15151a] border-transparent'
              }`}
            >
              <div
                className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                  isLight ? 'text-emerald-700' : 'text-emerald-400'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {isEn ? 'Solution Implemented' : 'Solución Empleada'}
                </span>
              </div>

              <div>
                <h3
                  className={`text-lg sm:text-xl font-semibold ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  {displaySolution.headline}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isLight ? 'text-zinc-600' : 'text-zinc-300'
                  }`}
                >
                  {displaySolution.description}
                </p>
              </div>

              <div className="pt-2 space-y-2">
                <p
                  className={`text-xs font-medium uppercase tracking-wider ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  {isEn ? 'How it was implemented:' : 'Cómo se resolvió en el sitio:'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {displaySolution.strategyPoints.map((strategy) => (
                    <div
                      key={strategy}
                      className={`rounded-xl p-3.5 text-xs leading-relaxed flex items-start gap-2 ${
                        isLight
                          ? 'bg-zinc-50 border border-zinc-200/80 text-zinc-700'
                          : 'bg-black/40 text-zinc-300'
                      }`}
                    >
                      <span
                        className={`shrink-0 font-bold ${
                          isLight ? 'text-emerald-700' : 'text-emerald-400'
                        }`}
                      >
                        ✓
                      </span>
                      <span>{strategy}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Section: Funcionalidades Clave Desarrolladas */}
          {displayFeatures && displayFeatures.length > 0 && (
            <div className="space-y-3">
              <div
                className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                  isLight ? 'text-zinc-700' : 'text-zinc-300'
                }`}
              >
                <Wrench className="h-4 w-4" />
                <span>
                  {isEn ? 'Key Sections & Features' : 'Secciones y Funciones Implementadas'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {displayFeatures.map((feature, idx) => (
                  <div
                    key={feature.title}
                    className={`rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-2 border ${
                      isLight
                        ? 'bg-white border-zinc-200/90'
                        : 'bg-[#15151a] border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isLight ? 'text-zinc-700' : 'text-zinc-300'
                        }`}
                      >
                        0{idx + 1}.
                      </span>
                      <span
                        className={`text-[10px] uppercase font-mono tracking-wider ${
                          isLight ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {isEn ? 'Module' : 'Módulo'}
                      </span>
                    </div>
                    <h4
                      className={`text-sm font-semibold ${
                        isLight ? 'text-zinc-950' : 'text-white'
                      }`}
                    >
                      {feature.title}
                    </h4>
                    <p
                      className={`text-xs leading-relaxed ${
                        isLight ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section: Stack Tecnológico & Entregables */}
          <div
            className={`grid grid-cols-1 gap-4 ${
              project.techStack && project.techStack.length > 0 ? 'md:grid-cols-2' : ''
            }`}
          >
            {project.techStack && project.techStack.length > 0 && (
              <div
                className={`rounded-2xl p-5 sm:p-6 space-y-3 border ${
                  isLight
                    ? 'bg-white border-zinc-200/90'
                    : 'bg-[#15151a] border-transparent'
                }`}
              >
                <div
                  className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                    isLight ? 'text-zinc-700' : 'text-zinc-300'
                  }`}
                >
                  <Layers className="h-4 w-4" />
                  <span>{isEn ? 'Tech Stack Used' : 'Stack Tecnológico Utilizado'}</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-lg px-3 py-1.5 text-xs font-mono ${
                        isLight
                          ? 'bg-zinc-100 border border-zinc-200 text-zinc-800'
                          : 'bg-black/60 text-zinc-200'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div
              className={`rounded-2xl p-5 sm:p-6 space-y-3 border ${
                isLight
                  ? 'bg-white border-zinc-200/90'
                  : 'bg-[#15151a] border-transparent'
              }`}
            >
              <div
                className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                  isLight ? 'text-zinc-700' : 'text-zinc-300'
                }`}
              >
                <CheckCircle2
                  className={`h-4 w-4 ${
                    isLight ? 'text-emerald-700' : 'text-emerald-400'
                  }`}
                />
                <span>{isEn ? 'Included Scope' : 'Alcance del Proyecto'}</span>
              </div>
              <p className={`text-xs ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                {isEn
                  ? 'Elements implemented in the live site:'
                  : 'Elementos implementados en el sitio en línea:'}
              </p>
              <ul className="space-y-1.5 pt-1">
                {displayDeliverables.map((item) => (
                  <li
                    key={item}
                    className={`text-xs flex items-start gap-2 ${
                      isLight ? 'text-zinc-700' : 'text-zinc-300'
                    }`}
                  >
                    <span
                      className={`shrink-0 font-bold ${
                        isLight ? 'text-emerald-700' : 'text-emerald-400'
                      }`}
                    >
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Conversion Action */}
          <div
            className={`rounded-2xl border p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 ${
              isLight
                ? 'border-zinc-200/90 bg-white shadow-sm'
                : 'border-white/[0.08] bg-gradient-to-r from-white/[0.06] via-[#15151a] to-[#15151a]'
            }`}
          >
            <div>
              <p
                className={`text-xs font-mono uppercase tracking-wider ${
                  isLight ? 'text-zinc-500' : 'text-zinc-300'
                }`}
              >
                {isEn
                  ? 'Need a similar project for your brand?'
                  : '¿Necesitas un proyecto similar para tu marca?'}
              </p>
              <h3
                className={`text-base sm:text-lg font-semibold mt-1 ${
                  isLight ? 'text-zinc-950' : 'text-white'
                }`}
              >
                {isEn
                  ? "Let's build a solution tailored to your project."
                  : 'Construyamos una solución adaptada a tu proyecto.'}
              </h3>
              <p className={`text-xs mt-1 ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                {isEn
                  ? 'Custom design and development tailored to your needs.'
                  : 'Diseño y desarrollo a medida según las necesidades de tu negocio.'}
              </p>
            </div>

            <LiquidGlassButton
              type="button"
              enabled={!isLight}
              onClick={() => {
                onQuoteSimilar(project.quoteTypeId);
                onClose();
              }}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isLight
                  ? 'border border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                  : 'text-white'
              }`}
            >
              <span>{isEn ? 'Quote similar project' : 'Cotizar proyecto similar'}</span>
              <ArrowUpRight className="h-4 w-4" />
            </LiquidGlassButton>
          </div>
          </div>
        </div>
      </div>

      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isEn ? `${project.title} full screen preview` : `Vista previa en pantalla completa de ${project.title}`}
          onClick={(e) => {
            e.stopPropagation();
            setIsFullscreen(false);
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-3 sm:p-6 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsFullscreen(false);
            }}
            aria-label={isEn ? 'Close full screen' : 'Cerrar pantalla completa'}
            className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full max-w-[96vw] max-h-[92vh] items-center justify-center overflow-hidden rounded-xl"
          >
            <PortfolioSlideArt
              project={project}
              isActive={true}
              viewMode="desktop"
              staticOnly={true}
              desktopFit="contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
