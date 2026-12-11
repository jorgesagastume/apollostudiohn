import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/portfolioData';
import { PortfolioSlideArt } from './PortfolioSlideArt';

interface PortfolioPageProps {
  onBackHome: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  onQuoteProject: (quoteTypeId?: string) => void;
}

type FilterKey = 'all' | 'corporativo' | 'ecommerce' | 'amedida';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'corporativo', label: 'Corporativo' },
  { key: 'ecommerce', label: 'E-Commerce' },
  { key: 'amedida', label: 'A Medida' },
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onBackHome,
  onSelectProject,
  onQuoteProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.quoteTypeId === activeFilter);
  }, [activeFilter]);

  return (
    <section
      aria-label="Portfolio completo de Apollo Studio"
      className="min-h-screen bg-[#080809] text-zinc-100 pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Top Back Navigation Link */}
        <button
          type="button"
          onClick={onBackHome}
          className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-400 hover:text-amber-300 transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
          <span>Volver al inicio</span>
        </button>

        {/* Page Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-amber-300/90 font-semibold mb-2">
              Portfolio
            </p>
            <h1
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Sitios web y plataformas diseñadas a medida
            </h1>
            <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
              Explora una selección de experiencias digitales construidas para destacar marcas, acelerar tiempos de carga y multiplicar conversiones reales.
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
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-amber-400 text-zinc-950 font-semibold'
                      : 'bg-[#101013] text-zinc-300 hover:bg-zinc-800 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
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
                    <span className="truncate">{project.category}</span>
                    <span className="font-mono tabular-nums text-zinc-500 shrink-0">
                      {project.year}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white group-hover:text-amber-300 transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-xs text-zinc-400 mt-0.5">{project.subtitle}</p>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Card Footer Actions (Zero Dividing Line) */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-amber-300/95 truncate">
                  {project.outcomeMetric}
                </span>

                <div className="flex items-center gap-3 shrink-0">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Abrir sitio en vivo de ${project.title}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                    >
                      <span>Sitio</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-white group-hover:text-amber-300 transition-colors">
                    <span>Ver</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Call To Action */}
        <div className="mt-16 rounded-2xl bg-[#101013] p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
              ¿Quieres resultados así para tu marca?
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Calcula la inversión estimada de tu proyecto en segundos y recibe una propuesta formal en menos de 24 horas.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onQuoteProject()}
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Cotizar proyecto</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
