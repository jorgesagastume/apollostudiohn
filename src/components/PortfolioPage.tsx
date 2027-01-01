import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Monitor, Smartphone } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/portfolioData';
import { EN_PORTFOLIO_OVERRIDES } from '../data/translations';
import { IPhoneOutlineFrame } from './IPhoneOutlineFrame';
import { LiquidGlassButton } from './LiquidGlass';
import { getProjectFrameMeta, PortfolioSlideArt } from './PortfolioSlideArt';

interface PortfolioPageProps {
  onBackHome: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  onQuoteProject: (quoteTypeId?: string) => void;
}

type FilterKey = 'all' | 'corporativo' | 'amedida';

const FILTERS: { key: FilterKey; label: string; labelEn: string }[] = [
  { key: 'all', label: 'Todos', labelEn: 'All' },
  { key: 'corporativo', label: 'Corporativo', labelEn: 'Corporate' },
  { key: 'amedida', label: 'A Medida', labelEn: 'Custom' },
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onBackHome,
  onSelectProject,
  onQuoteProject,
}) => {
  const { language } = useLocale();
  const { isLight } = useTheme();
  const isEn = language === 'en';
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.quoteTypeId === activeFilter);
  }, [activeFilter]);

  return (
    <section
      aria-label={isEn ? 'Full Apollo Studio Portfolio' : 'Portfolio completo de Apollo Studio'}
      className={`min-h-screen pt-28 pb-20 sm:pt-32 sm:pb-24 transition-colors duration-200 ${
        isLight ? 'bg-[#fafafa] text-zinc-950' : 'bg-[#080809] text-zinc-100'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Top Back Navigation Link */}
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

        {/* Page Header + Filter Controls */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 pb-10 border-b ${
            isLight ? 'border-zinc-200/90' : 'border-white/[0.08]'
          }`}
        >
          <div className="max-w-2xl">
            <p
              className={`text-xs uppercase tracking-[0.22em] font-semibold mb-3 ${
                isLight ? 'text-amber-700' : 'text-amber-400'
              }`}
            >
              Portfolio
            </p>
            <h1
              className={`text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] ${
                isLight ? 'text-zinc-950' : 'text-white'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {isEn
                ? 'Custom websites and digital platforms'
                : 'Sitios web y plataformas diseñadas a medida'}
            </h1>
            <p
              className={`mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-pretty ${
                isLight ? 'text-zinc-600' : 'text-zinc-400'
              }`}
            >
              {isEn ? (
                <>
                  Explore our active custom-built websites and{' '}
                  <span className="sm:whitespace-nowrap">web platforms.</span>
                </>
              ) : (
                <>
                  Explora nuestros proyectos activos diseñados y desarrollados{' '}
                  <span className="sm:whitespace-nowrap">a medida.</span>
                </>
              )}
            </p>
          </div>

          {/* Category Filter Pills + Desktop/Mobile Preview Switcher */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label={isEn ? 'Preview mode' : 'Modo de vista previa'}
              className={`inline-flex items-center gap-1 rounded-full p-1 border ${
                isLight
                  ? 'bg-zinc-200/70 border-zinc-200'
                  : 'bg-[#101013] border-white/10'
              }`}
            >
              <button
                type="button"
                onClick={() => setPreviewMode('desktop')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  previewMode === 'desktop'
                    ? isLight
                      ? 'bg-white text-zinc-950 shadow-sm font-semibold'
                      : 'bg-white/12 text-white font-semibold'
                    : isLight
                      ? 'text-zinc-600 hover:text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>{isEn ? 'Desktop' : 'Escritorio'}</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('mobile')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  previewMode === 'mobile'
                    ? isLight
                      ? 'bg-white text-zinc-950 shadow-sm font-semibold'
                      : 'bg-white/12 text-white font-semibold'
                    : isLight
                      ? 'text-zinc-600 hover:text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>{isEn ? 'Mobile' : 'Móvil'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FILTERS.map((filter) => {
                const isSelected = activeFilter === filter.key;
                return (
                  <LiquidGlassButton
                    key={filter.key}
                    type="button"
                    enabled={isSelected && !isLight}
                    onClick={() => setActiveFilter(filter.key)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? isLight
                          ? 'border border-zinc-950 bg-zinc-950 text-white font-semibold shadow-sm'
                          : 'text-white font-semibold'
                        : isLight
                          ? 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950'
                          : 'border border-white/10 bg-[#101013] text-zinc-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {isEn ? filter.labelEn : filter.label}
                  </LiquidGlassButton>
                );
              })}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            const override = isEn ? EN_PORTFOLIO_OVERRIDES[project.id] : undefined;
            const category = override?.category ?? project.category;
            const subtitle = override?.subtitle ?? project.subtitle;
            const summary = override?.summary ?? project.summary;
            const statusLabel = override?.statusLabel ?? project.statusLabel;

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className={`group float-card cursor-pointer rounded-2xl overflow-hidden flex flex-col justify-between border ${
                  isLight
                    ? 'bg-white border-zinc-200/90 hover:border-zinc-300'
                    : 'bg-[#101013] border-white/[0.08] hover:border-white/20'
                }`}
              >
                <div>
                  {/* Preview Frame — Full Uncropped Desktop or Exact-Fit Outlined iPhone Mobile */}
                  {(() => {
                    const frameMeta = getProjectFrameMeta(project.id);
                    return previewMode === 'desktop' ? (
                      <div
                        className={`relative aspect-[16/10] w-full overflow-hidden ${frameMeta.bgClass}`}
                      >
                        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                          <PortfolioSlideArt
                            project={project}
                            isActive={true}
                            viewMode="desktop"
                            desktopFit="contain"
                          />
                        </div>
                      </div>
                    ) : (
                      <div
                        className={`relative flex items-center justify-center py-7 px-4 ${
                          isLight ? 'bg-zinc-100/80' : 'bg-[#08080a]'
                        }`}
                      >
                        <div className="h-[460px] sm:h-[520px] transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                          <IPhoneOutlineFrame
                            isLight={isLight}
                            className="h-full"
                          >
                            <PortfolioSlideArt
                              project={project}
                              isActive={true}
                              viewMode="mobile"
                            />
                          </IPhoneOutlineFrame>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Card Copy */}
                  <div className="p-6 space-y-3">
                    <div
                      className={`flex items-center justify-between gap-2 text-xs ${
                        isLight ? 'text-zinc-500' : 'text-zinc-400'
                      }`}
                    >
                      <span className="truncate">{category}</span>
                      <span
                        className={`font-mono tabular-nums shrink-0 ${
                          isLight ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {project.year}
                      </span>
                    </div>

                    <div>
                      <h2
                        className={`text-lg sm:text-xl font-semibold tracking-tight transition-colors ${
                          isLight
                            ? 'text-zinc-950 group-hover:text-zinc-700'
                            : 'text-white group-hover:text-zinc-200'
                        }`}
                      >
                        {project.title}
                      </h2>
                      <p
                        className={`text-xs mt-0.5 ${
                          isLight ? 'text-zinc-500' : 'text-zinc-400'
                        }`}
                      >
                        {subtitle}
                      </p>
                    </div>

                    <p
                      className={`text-xs sm:text-sm leading-relaxed text-pretty ${
                        isLight ? 'text-zinc-600' : 'text-zinc-300'
                      }`}
                    >
                      {summary}
                    </p>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                  <span
                    className={`text-xs font-medium truncate ${
                      isLight ? 'text-zinc-800' : 'text-zinc-200'
                    }`}
                  >
                    {statusLabel}
                  </span>

                  <div className="flex items-center gap-3 shrink-0">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={
                          isEn
                            ? `Open live site for ${project.title}`
                            : `Abrir sitio en vivo de ${project.title}`
                        }
                        className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                          isLight ? 'text-zinc-500 hover:text-zinc-950' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        <span>{isEn ? 'Site' : 'Sitio'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                        isLight
                          ? 'text-zinc-950 group-hover:text-zinc-700'
                          : 'text-white group-hover:text-zinc-200'
                      }`}
                    >
                      <span>{isEn ? 'View' : 'Ver'}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Call To Action */}
        <div
          className={`mt-18 rounded-[30px] border p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 ${
            isLight
              ? 'bg-zinc-950 text-white border-zinc-900 shadow-[0_24px_60px_rgba(0,0,0,0.12)]'
              : 'bg-gradient-to-br from-[#181820] via-[#121216] to-[#0c0c10] border-white/[0.14] shadow-[0_28px_72px_rgba(0,0,0,0.5)]'
          }`}
        >
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-400 mb-2">
              {isEn ? 'Next step' : 'Siguiente paso'}
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white">
              {isEn
                ? 'Want a website or platform for your brand?'
                : '¿Quieres un sitio web o plataforma para tu marca?'}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-zinc-300 text-pretty max-w-lg">
              {isEn ? (
                <>
                  Estimate your project scope and timeline in seconds with our{' '}
                  <span className="sm:whitespace-nowrap">quote calculator.</span>
                </>
              ) : (
                <>
                  Calcula el alcance y tiempo estimado de tu proyecto en segundos con{' '}
                  <span className="sm:whitespace-nowrap">nuestro cotizador.</span>
                </>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onQuoteProject()}
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 px-7 py-3.5 text-sm font-bold text-zinc-950 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_12px_32px_rgba(251,191,36,0.22)]"
          >
            <span>{isEn ? 'Quote project' : 'Cotizar proyecto'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
