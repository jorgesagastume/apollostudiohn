import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

interface AboutSectionProps {
  onQuoteClick: () => void;
}

interface StoryStep {
  number: string;
  title: string;
  titleEn: string;
  body: string;
  bodyEn: string;
}

interface PrincipleItem {
  number: string;
  title: string;
  titleEn: string;
  body: string;
  bodyEn: string;
}

interface TeamMember {
  initials: string;
  name: string;
  role: string;
  roleEn: string;
  specialty: string;
  specialtyEn: string;
  bio: string;
  bioEn: string;
  focusAreas: string[];
  focusAreasEn: string[];
}

const ORIGIN_STORY: StoryStep[] = [
  {
    number: '01.',
    title: 'Cómo empezó',
    titleEn: 'How it started',
    body: 'Nacimos para sustituir planes rígidos y confusos por piezas digitales claras y funcionales.',
    bodyEn: 'We started to replace rigid, confusing plans with clear, functional digital products.',
  },
  {
    number: '02.',
    title: 'La forma de trabajar',
    titleEn: 'How we work',
    body: 'Iteramos cada pantalla cuidando el móvil, el alcance real y estimaciones transparentes.',
    bodyEn: 'We iterate every screen with mobile precision, real scope, and transparent estimates.',
  },
  {
    number: '03.',
    title: 'Qué busca hoy',
    titleEn: 'Our mission today',
    body: 'Ser el aliado técnico y visual desde Tegucigalpa para marcas listas para escalar.',
    bodyEn: 'To be the technical and visual partner from Tegucigalpa for brands ready to scale.',
  },
];

const WORK_PRINCIPLES: PrincipleItem[] = [
  {
    number: '01.',
    title: 'Alcance a medida',
    titleEn: 'Tailored scope',
    body: 'Armamos cada proyecto paso a paso según tu operación real.',
    bodyEn: 'We build every project step by step around your real operations.',
  },
  {
    number: '02.',
    title: 'Lectura móvil',
    titleEn: 'Mobile clarity',
    body: 'Flujos limpios en celular sin ornamento innecesario.',
    bodyEn: 'Clean mobile flows without unnecessary clutter.',
  },
  {
    number: '03.',
    title: 'Trato directo',
    titleEn: 'Direct access',
    body: 'Comunicación clara y código hecho a conciencia.',
    bodyEn: 'Clear communication and thoughtfully crafted code.',
  },
];

const TEAM_MEMBERS: TeamMember[] = [
  {
    initials: 'AS',
    name: 'Arturo Suárez',
    role: 'Comunicación',
    roleEn: 'Communications',
    specialty: 'Estrategia y Alcance',
    specialtyEn: 'Strategy & Scope',
    bio: 'Acompaña el primer contacto y coordina cada etapa.',
    bioEn: 'Guides the first call and coordinates every stage.',
    focusAreas: [
      'Alcance por etapas sin tecnicismos',
      'Presupuestos claros desde el día uno',
    ],
    focusAreasEn: [
      'Phased scope with zero jargon',
      'Clear budgets from day one',
    ],
  },
  {
    initials: 'JS',
    name: 'Jorge Sagastume',
    role: 'Ingeniería Creativa',
    roleEn: 'Creative Engineering',
    specialty: 'Diseño Web · Seguridad',
    specialtyEn: 'Web Design · Security',
    bio: 'Diseño a medida, frontend rápido y seguridad digital.',
    bioEn: 'Custom design, fast frontend, and digital security.',
    focusAreas: [
      'Interfaces propias y lectura móvil',
      'Seguridad HTTPS y alto rendimiento',
    ],
    focusAreasEn: [
      'Bespoke interfaces & mobile legibility',
      'HTTPS security & high performance',
    ],
  },
  {
    initials: 'AA',
    name: 'Andrés Acosta',
    role: 'Apps Móviles',
    roleEn: 'Mobile Apps',
    specialty: 'iOS y Android',
    specialtyEn: 'iOS & Android',
    bio: 'Apps móviles ágiles pensadas para el uso diario.',
    bioEn: 'Fast mobile apps engineered for daily use.',
    focusAreas: [
      'Flujos nativos rápidos y fluidos',
      'Notificaciones, catálogos y reservas',
    ],
    focusAreasEn: [
      'Smooth, responsive native flows',
      'Notifications, catalogs & bookings',
    ],
  },
  {
    initials: 'VM',
    name: 'Víctor Meza',
    role: 'Operaciones',
    roleEn: 'Operations',
    specialty: 'Sistemas y QA',
    specialtyEn: 'Systems & QA',
    bio: 'Sistemas internos, control de calidad y soporte.',
    bioEn: 'Internal systems, quality assurance, and support.',
    focusAreas: [
      'Automatización y sistemas internos',
      'Pruebas reales y acompañamiento',
    ],
    focusAreasEn: [
      'Automation and internal systems',
      'Real-device QA and ongoing support',
    ],
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onQuoteClick }) => {
  const { language } = useLocale();
  const isEn = language === 'en';
  const [expandedMember, setExpandedMember] = useState<string | null>(null);
  const [aboutTab, setAboutTab] = useState<'story' | 'principles'>('story');

  const toggleMember = (initials: string) => {
    setExpandedMember((prev) => (prev === initials ? null : initials));
  };

  return (
    <section id="quienes-somos" className="bg-[#080809] text-zinc-100 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 space-y-16 sm:space-y-20">
        {/* 1. Intro Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">
              {isEn ? 'About us' : 'Quiénes somos'}
            </p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-white leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? 'Digital studio in Tegucigalpa' : 'Estudio digital en Tegucigalpa'}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
              {isEn
                ? 'Custom websites, apps, and systems. Never generic templates.'
                : 'Webs, apps y sistemas a la medida. Sin plantillas genéricas.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onQuoteClick}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 hover:border-white/45 transition-colors whitespace-nowrap self-start md:self-end shrink-0 cursor-pointer"
          >
            <span>{isEn ? 'Quote with the team' : 'Cotizar con el equipo'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* 2. Historia y Principios (Tabbed to keep layout clean) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2">
                {aboutTab === 'story'
                  ? isEn
                    ? 'Story & origin'
                    : 'Historia y origen'
                  : isEn
                    ? 'Work principles'
                    : 'Principios de trabajo'}
              </p>
              <h3
                className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-white"
                style={{ textWrap: 'balance' }}
              >
                {aboutTab === 'story'
                  ? isEn
                    ? 'How our way of working began'
                    : 'Cómo nació nuestra forma de trabajar'
                  : isEn
                    ? 'Clear judgment on every screen'
                    : 'Criterio claro en cada pantalla'}
              </h3>
            </div>

            <div className="inline-flex rounded-xl bg-[#101013] border border-white/10 p-1 self-start shrink-0">
              <button
                type="button"
                onClick={() => setAboutTab('story')}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  aboutTab === 'story' ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isEn ? 'Our story' : 'Historia'}
              </button>
              <button
                type="button"
                onClick={() => setAboutTab('principles')}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  aboutTab === 'principles'
                    ? 'bg-white text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isEn ? 'Principles' : 'Principios'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(aboutTab === 'story' ? ORIGIN_STORY : WORK_PRINCIPLES).map((item) => (
              <article
                key={item.number}
                className="rounded-2xl bg-[#101013] border border-white/[0.06] p-6 flex flex-col gap-2.5"
              >
                <span className="font-mono tabular-nums text-xs font-semibold text-zinc-400">
                  {item.number}
                </span>
                <h4 className="text-base sm:text-lg font-semibold tracking-tight text-white">
                  {isEn ? item.titleEn : item.title}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {isEn ? item.bodyEn : item.body}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* 4. El equipo */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2">
                {isEn ? 'The team' : 'El equipo'}
              </p>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.025em] text-white">
                {isEn ? 'The people behind every project' : 'Las personas detrás de cada proyecto'}
              </h3>
            </div>

            <button
              type="button"
              onClick={onQuoteClick}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200 hover:text-white underline underline-offset-4 self-start sm:self-end whitespace-nowrap cursor-pointer"
            >
              <span>{isEn ? 'Quote with the team' : 'Cotizar con el equipo'}</span>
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
                        {isEn ? member.roleEn : member.role}
                      </p>
                      <p className="text-[11px] text-zinc-400 mt-1.5">
                        {isEn ? member.specialtyEn : member.specialty}
                      </p>
                    </div>

                    <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                      {isEn ? member.bioEn : member.bio}
                    </p>

                    {isOpen && (
                      <ul className="pt-2 space-y-1.5 text-xs text-zinc-300">
                        {(isEn ? member.focusAreasEn : member.focusAreas).map((focus) => (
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
                    className="inline-flex items-center justify-between gap-2 text-xs font-medium text-zinc-200 hover:text-white transition-colors pt-1"
                  >
                    <span>
                      {isOpen
                        ? isEn
                          ? 'Hide details'
                          : 'Ocultar detalle'
                        : isEn
                          ? 'View more'
                          : 'Ver más'}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-white' : ''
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
