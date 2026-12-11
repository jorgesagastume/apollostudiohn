import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface AboutSectionProps {
  onQuoteClick: () => void;
}

interface StoryStep {
  number: string;
  title: string;
  body: string;
}

interface PrincipleItem {
  number: string;
  title: string;
  body: string;
}

interface TeamMember {
  initials: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  focusAreas: string[];
}

const ORIGIN_STORY: StoryStep[] = [
  {
    number: '01.',
    title: 'Cómo empezó',
    body: 'Nacimos para sustituir planes rígidos y confusos por piezas digitales claras y funcionales.',
  },
  {
    number: '02.',
    title: 'La forma de trabajar',
    body: 'Iteramos cada pantalla cuidando el móvil, el alcance real y estimaciones transparentes.',
  },
  {
    number: '03.',
    title: 'Qué busca hoy',
    body: 'Ser el aliado técnico y visual desde Tegucigalpa para marcas listas para escalar.',
  },
];

const WORK_PRINCIPLES: PrincipleItem[] = [
  {
    number: '01.',
    title: 'Alcance a medida',
    body: 'Armamos cada proyecto paso a paso según tu operación real.',
  },
  {
    number: '02.',
    title: 'Lectura móvil',
    body: 'Flujos limpios en celular sin ornamento innecesario.',
  },
  {
    number: '03.',
    title: 'Trato directo',
    body: 'Comunicación clara y código hecho a conciencia.',
  },
];

const TEAM_MEMBERS: TeamMember[] = [
  {
    initials: 'AS',
    name: 'Arturo Suárez',
    role: 'Comunicación',
    specialty: 'Estrategia y Alcance',
    bio: 'Acompaña el primer contacto y coordina cada etapa.',
    focusAreas: [
      'Alcance por etapas sin tecnicismos',
      'Presupuestos claros desde el día uno',
    ],
  },
  {
    initials: 'JS',
    name: 'Jorge Sagastume',
    role: 'Ingeniería Creativa',
    specialty: 'Diseño Web · Seguridad',
    bio: 'Diseño a medida, frontend rápido y seguridad digital.',
    focusAreas: [
      'Interfaces propias y lectura móvil',
      'Seguridad HTTPS y alto rendimiento',
    ],
  },
  {
    initials: 'AA',
    name: 'Andrés Acosta',
    role: 'Apps Móviles',
    specialty: 'iOS y Android',
    bio: 'Apps móviles ágiles pensadas para el uso diario.',
    focusAreas: [
      'Flujos nativos rápidos y fluidos',
      'Notificaciones, catálogos y reservas',
    ],
  },
  {
    initials: 'VM',
    name: 'Víctor Meza',
    role: 'Operaciones',
    specialty: 'Sistemas y QA',
    bio: 'Sistemas internos, control de calidad y soporte.',
    focusAreas: [
      'Automatización y sistemas internos',
      'Pruebas reales y acompañamiento',
    ],
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onQuoteClick }) => {
  const [expandedMember, setExpandedMember] = useState<string | null>(null);

  const toggleMember = (initials: string) => {
    setExpandedMember((prev) => (prev === initials ? null : initials));
  };

  return (
    <section id="quienes-somos" className="bg-[#080809] text-zinc-100 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 space-y-20 sm:space-y-24">
        {/* 1. Intro Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">
              Quiénes somos
            </p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-white leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Estudio digital en Tegucigalpa
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
              Webs, apps y sistemas a la medida. Sin plantillas genéricas.
            </p>
          </div>

          <button
            type="button"
            onClick={onQuoteClick}
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs sm:text-sm font-semibold text-zinc-950 hover:bg-amber-300 transition-colors whitespace-nowrap self-start md:self-end shrink-0"
          >
            <span>Cotizar con el equipo</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* 2. Historia y origen */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2">
              Historia y origen
            </p>
            <h3
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.025em] text-white"
              style={{ textWrap: 'balance' }}
            >
              Cómo nació nuestra forma de trabajar
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {ORIGIN_STORY.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl bg-[#101013] p-6 sm:p-7 flex flex-col gap-3"
              >
                <span className="font-mono tabular-nums text-xs font-semibold text-amber-300">
                  {item.number}
                </span>
                <h4 className="text-lg font-semibold tracking-tight text-white">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* 3. Principios de trabajo */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2">
              Principios de trabajo
            </p>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.025em] text-white">
              Criterio claro en cada pantalla
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {WORK_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="rounded-2xl bg-[#101013] p-6 space-y-2.5"
              >
                <span className="font-mono tabular-nums text-xs font-semibold text-zinc-400">
                  {principle.number}
                </span>
                <h4 className="text-base sm:text-lg font-bold tracking-tight text-white">
                  {principle.title}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. El equipo */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2">
                El equipo
              </p>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.025em] text-white">
                Las personas detrás de cada proyecto
              </h3>
            </div>

            <button
              type="button"
              onClick={onQuoteClick}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4 self-start sm:self-end whitespace-nowrap"
            >
              <span>Cotizar con el equipo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM_MEMBERS.map((member) => {
              const isOpen = expandedMember === member.initials;
              return (
                <article
                  key={member.initials}
                  className="rounded-2xl bg-[#101013] p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1a1a20] font-mono text-xs font-semibold text-white shrink-0">
                        {member.initials}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold tracking-tight text-white">
                        {member.name}
                      </h4>
                      <p className="text-xs font-medium text-amber-300/95 mt-0.5">
                        {member.role}
                      </p>
                      <p className="text-[11px] text-zinc-400 mt-1.5">
                        {member.specialty}
                      </p>
                    </div>

                    <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                      {member.bio}
                    </p>

                    {isOpen && (
                      <ul className="pt-2 space-y-1.5 text-xs text-zinc-300">
                        {member.focusAreas.map((focus) => (
                          <li key={focus} className="flex items-start gap-2">
                            <span className="text-amber-300 shrink-0 font-bold">•</span>
                            <span>{focus}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleMember(member.initials)}
                    className="inline-flex items-center justify-between gap-2 text-xs font-medium text-zinc-200 hover:text-amber-300 transition-colors pt-1"
                  >
                    <span>{isOpen ? 'Ocultar detalle' : 'Ver más'}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-300' : ''
                      }`}
                    />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
