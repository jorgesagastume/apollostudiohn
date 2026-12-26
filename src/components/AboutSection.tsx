import React, { useState } from 'react';
import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';
import { FloatingCard } from './FloatingCard';
import { ParallaxImage } from './ParallaxImage';
const studioWorkspaceImg = `${import.meta.env.BASE_URL}assets/honduras/tgu_summer.jpg`;
const aboutTeamImg = `${import.meta.env.BASE_URL}assets/honduras/tgu_campus.jpg`;
const aboutArchImg = `${import.meta.env.BASE_URL}assets/honduras/tgu_teatro.jpg`;
const aboutDetailImg = `${import.meta.env.BASE_URL}assets/honduras/tgu_catedral.jpg`;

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

export const AboutSection: React.FC = () => {
  const { language } = useLocale();
  const { isLight } = useTheme();
  const isEn = language === 'en';
  const [aboutTab, setAboutTab] = useState<'story' | 'principles'>('story');

  return (
    <section
      id="quienes-somos"
      className={`py-16 sm:py-22 transition-colors duration-200 ${
        isLight ? 'bg-[#fafafa] text-zinc-950' : 'bg-[#080809] text-zinc-100'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 space-y-12">
        {/* Intro Header */}
        <div className="max-w-2xl">
          <p
            className={`text-xs uppercase tracking-[0.2em] font-semibold mb-3 ${
              isLight ? 'text-zinc-500' : 'text-zinc-400'
            }`}
          >
            {isEn ? 'About us' : 'Quiénes somos'}
          </p>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] leading-[1.08] ${
              isLight ? 'text-zinc-950' : 'text-white'
            }`}
            style={{ textWrap: 'balance' }}
          >
            {isEn ? 'Digital studio in Tegucigalpa' : 'Estudio digital en Tegucigalpa'}
          </h2>
          <p
            className={`mt-4 text-sm sm:text-base leading-relaxed ${
              isLight ? 'text-zinc-600' : 'text-zinc-300'
            }`}
          >
            {isEn
              ? 'Custom websites, apps, and systems. Never generic templates.'
              : 'Webs, apps y sistemas a la medida. Sin plantillas genéricas.'}
          </p>
        </div>

        {/* Architectural Studio Banner */}
        <figure className="space-y-4 pb-2">
          <FloatingCard
            delayIndex={0}
            tiltStrength={3}
            innerClassName={`relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-[32px] border ${
              isLight ? 'border-zinc-200/90' : 'border-white/[0.12]'
            }`}
          >
            <ParallaxImage
              fill
              src={studioWorkspaceImg}
              alt={
                isEn
                  ? 'Panoramic skyline of modern towers in Tegucigalpa, Honduras'
                  : 'Panorámica de torres modernas y montañas en Tegucigalpa, Honduras'
              }
              intensity={20}
              imgClassName="object-[50%_58%]"
            />
          </FloatingCard>
          <figcaption
            className={`flex items-center justify-between gap-4 px-1 text-[11px] uppercase tracking-[0.16em] ${
              isLight ? 'text-zinc-500' : 'text-zinc-500'
            }`}
          >
            <span>Tegucigalpa, Honduras</span>
            <span>
              {isEn ? 'Digital design & engineering' : 'Diseño e ingeniería digital'}
            </span>
          </figcaption>
        </figure>

        {/* Historia y Principios (Tabbed) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <p
                className={`text-xs uppercase tracking-[0.2em] font-semibold mb-2 ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}
              >
                {aboutTab === 'story'
                  ? isEn
                    ? 'Story & origin'
                    : 'Historia y origen'
                  : isEn
                    ? 'Work principles'
                    : 'Principios de trabajo'}
              </p>
              <h3
                className={`text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] ${
                  isLight ? 'text-zinc-950' : 'text-white'
                }`}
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

            <div
              className={`inline-flex rounded-full p-1 self-start shrink-0 border ${
                isLight
                  ? 'bg-zinc-200/75 border-zinc-200'
                  : 'bg-[#101013] border-white/10'
              }`}
            >
              <button
                type="button"
                onClick={() => setAboutTab('story')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  aboutTab === 'story'
                    ? isLight
                      ? 'bg-zinc-950 text-white shadow-sm'
                      : 'bg-white text-zinc-950'
                    : isLight
                      ? 'text-zinc-600 hover:text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isEn ? 'Our story' : 'Historia'}
              </button>
              <button
                type="button"
                onClick={() => setAboutTab('principles')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  aboutTab === 'principles'
                    ? isLight
                      ? 'bg-zinc-950 text-white shadow-sm'
                      : 'bg-white text-zinc-950'
                    : isLight
                      ? 'text-zinc-600 hover:text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isEn ? 'Principles' : 'Principios'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10">
            {(aboutTab === 'story' ? ORIGIN_STORY : WORK_PRINCIPLES).map((item, idx) => (
              <FloatingCard
                key={item.number}
                as="article"
                delayIndex={idx}
                tiltStrength={7}
                innerClassName={`rounded-[28px] border p-6 sm:p-7 flex flex-col gap-2.5 ${
                  isLight
                    ? 'bg-white border-zinc-200/90 hover:border-zinc-400'
                    : 'bg-gradient-to-b from-[#16161b] to-[#0c0c0f] border-white/[0.12] hover:border-white/30'
                }`}
              >
                <span
                  className={`font-mono tabular-nums text-xs font-semibold ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  {item.number}
                </span>
                <h4
                  className={`text-base sm:text-lg font-semibold tracking-tight ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  {isEn ? item.titleEn : item.title}
                </h4>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isLight ? 'text-zinc-600' : 'text-zinc-300'
                  }`}
                >
                  {isEn ? item.bodyEn : item.body}
                </p>
              </FloatingCard>
            ))}
          </div>
        </div>

        {/* Architectural Landmarks — 3 Distinct Buildings in Tegucigalpa */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              src: aboutTeamImg,
              altEs: 'Columnata y fachada de campus universitario en Tegucigalpa, Honduras',
              altEn: 'Colonnade and facade of a university campus in Tegucigalpa, Honduras',
              captionEs: 'Campus en Tegucigalpa',
              captionEn: 'Campus in Tegucigalpa',
              position: 'object-[50%_46%]',
            },
            {
              src: aboutArchImg,
              altEs: 'Fachada de piedra del Teatro Nacional Manuel Bonilla en Tegucigalpa, Honduras',
              altEn: 'Stone facade of the Manuel Bonilla National Theater in Tegucigalpa, Honduras',
              captionEs: 'Teatro Nacional Manuel Bonilla',
              captionEn: 'Manuel Bonilla National Theater',
              position: 'object-[50%_42%]',
            },
            {
              src: aboutDetailImg,
              altEs: 'Campanario de la Catedral Metropolitana de Tegucigalpa entre palmeras',
              altEn: 'Bell tower of the Metropolitan Cathedral of Tegucigalpa framed by palm trees',
              captionEs: 'Catedral Metropolitana de Tegucigalpa',
              captionEn: 'Metropolitan Cathedral of Tegucigalpa',
              position: 'object-[50%_38%]',
            },
          ].map((photo, idx) => (
            <figure key={photo.captionEs}>
              <FloatingCard
                delayIndex={idx + 1}
                tiltStrength={6}
                innerClassName={`relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border ${
                  isLight ? 'border-zinc-200/90' : 'border-white/[0.12]'
                }`}
              >
                <ParallaxImage
                  fill
                  src={photo.src}
                  alt={isEn ? photo.altEn : photo.altEs}
                  intensity={16}
                  imgClassName={`transition-transform duration-500 ease-out group-hover:scale-[1.04] ${photo.position}`}
                />
              </FloatingCard>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
