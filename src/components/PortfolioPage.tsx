import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/portfolioData';
import { EN_PORTFOLIO_OVERRIDES } from '../data/translations';
import { PortfolioSlideArt } from './PortfolioSlideArt';

interface PortfolioPageProps {
  onBackHome: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  onQuoteProject: (quoteTypeId?: string) => void;
}

type FilterKey = 'all' | 'corporativo' | 'ecommerce' | 'amedida';

const FILTERS: { key: FilterKey; label: string; labelEn: string }[] = [
  { key: 'all', label: 'Todos', labelEn: 'All' },
  { key: 'corporativo', label: 'Corporativo', labelEn: 'Corporate' },
  { key: 'ecommerce', label: 'E-Commerce', labelEn: 'E-Commerce' },
  { key: 'amedida', label: 'A Medida', labelEn: 'Custom' },
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onBackHome,
  onSelectProject,
  onQuoteProject,
}) => {
  const { language } = useLocale();
  const isEn = language === 'en';
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.quoteTypeId === activeFilter);
  }, [activeFilter]);

  return (
    <section
      aria-label={isEn ? 'Full Apollo Studio Portfolio' : 'Portfolio completo de Apollo Studio'}
      className="min-h-screen bg-[#080809] text-zinc-100 pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Top Back Navigation Link */}
        <button
          type="button"
          onClick={onBackHome}
          className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-400 hover:text-white transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
          <span>{isEn ? 'Back to home' : 'Volver al inicio'}</span>
        </button>

        {/* Page Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-zinc-400 font-semibold mb-2">
              Portfolio
            </p>
            <h1
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {isEn
                ? 'Custom websites and digital platforms'
                : 'Sitios web y plataformas diseñadas a medida'}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
              {isEn
                ? 'Explore a curated selection of digital experiences built to elevate brands, accelerate load speeds, and multiply real conversions.'
                : 'Explora una selección de experiencias digitales construidas para destacar marcas, acelerar tiempos de carga y multiplicar conversiones reales.'}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'border border-white/40 bg-white/20 backdrop-blur-md text-white font-semibold'
                      : 'border border-white/10 bg-[#101013] text-zinc-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {isEn ? filter.labelEn : filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const override = isEn ? EN_PORTFOLIO_OVERRIDES[project.id] : undefined;
            const category = override?.category ?? project.category;
            const subtitle = override?.subtitle ?? project.subtitle;
            const summary = override?.summary ?? project.summary;
            const outcomeMetric = override?.outcomeMetric ?? project.outcomeMetric;

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer rounded-2xl bg-[#101013] overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Desktop Aspect Preview */}
                  <div className="relative aspect-[1440/928] w-full overflow-hidden bg-[#0a0a0c]">
                    <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <PortfolioSlideArt project={project} isActive={true} compact={true} />
                    </div>
                  </div>

                  {/* Card Copy */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                      <span className="truncate">{category}</span>
                      <span className="font-mono tabular-nums text-zinc-500 shrink-0">
                        {project.year}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white group-hover:text-zinc-200 transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-xs text-zinc-400 mt-0.5">{subtitle}</p>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed line-clamp-3">
                      {summary}
                    </p>
                  </div>
                </div>

                {/* Card Footer Actions (Zero Dividing Line) */}
                <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-zinc-200 truncate">
                    {outcomeMetric}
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
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                      >
                        <span>{isEn ? 'Site' : 'Sitio'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-white group-hover:text-zinc-200 transition-colors">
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
        <div className="mt-16 rounded-2xl bg-[#101013] border border-white/[0.08] p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
              {isEn
                ? 'Want results like these for your brand?'
                : '¿Quieres resultados así para tu marca?'}
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              {isEn
                ? 'Estimate your project investment in seconds and receive a formal proposal within 24 hours.'
                : 'Calcula la inversión estimada de tu proyecto en segundos y recibe una propuesta formal en menos de 24 horas.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onQuoteProject()}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 hover:border-white/45 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{isEn ? 'Quote project' : 'Cotizar proyecto'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
