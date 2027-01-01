import React, { useState } from 'react';
import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';
import { FloatingCard } from './FloatingCard';
import { ParallaxImage } from './ParallaxImage';
const studioWorkspaceImg = `${import.meta.env.BASE_URL}assets/aistudio/q89n2d7c3yx61_2d3502ac.jpg`;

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
      className={`py-18 sm:py-24 lg:py-28 transition-colors duration-200 ${
        isLight ? 'bg-[#fafafa] text-zinc-950' : 'bg-[#080809] text-zinc-100'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 space-y-14 lg:space-y-18">
        {/* Intro Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p
              className={`text-xs uppercase tracking-[0.22em] font-semibold mb-3 ${
                isLight ? 'text-amber-700' : 'text-amber-400'
              }`}
            >
              {isEn ? 'About us' : 'Quiénes somos'}
            </p>
            <h2
              className={`text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.03em] leading-[1.06] ${
                isLight ? 'text-zinc-950' : 'text-white'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {isEn ? 'Digital studio in Tegucigalpa' : 'Estudio digital en Tegucigalpa'}
            </h2>
          </div>
          <p
            className={`max-w-md lg:max-w-[460px] text-sm sm:text-base leading-relaxed md:text-right text-pretty ${
              isLight ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            {isEn ? (
              <>
                Custom websites, apps, and systems.{' '}
                <span className="sm:whitespace-nowrap">Never generic templates.</span>
              </>
            ) : (
              <>
                Webs, apps y sistemas a la medida.{' '}
                <span className="sm:whitespace-nowrap">Sin plantillas genéricas.</span>
              </>
            )}
          </p>
        </div>

        {/* Architectural Studio Banner with Measured Contrast Scrim */}
        <figure>
          <FloatingCard
            delayIndex={0}
            tiltStrength={2.5}
            innerClassName={`relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-[32px] border ${
              isLight
                ? 'border-zinc-200/90 shadow-[0_24px_60px_rgba(0,0,0,0.08)]'
                : 'border-white/[0.12] shadow-[0_28px_72px_rgba(0,0,0,0.5)]'
            }`}
          >
            <ParallaxImage
              fill
              src={studioWorkspaceImg}
              alt={
                isEn
                  ? 'Night view of illuminated avenues and hills in Tegucigalpa, Honduras'
                  : 'Vista nocturna de avenidas iluminadas y montañas en Tegucigalpa, Honduras'
              }
              intensity={20}
              imgClassName="object-[50%_62%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 sm:px-8 pb-4 sm:pb-6 text-[11px] uppercase tracking-[0.18em] text-zinc-200/90">
              <span>Tegucigalpa, Honduras</span>
              <span>
                {isEn ? 'Digital design & engineering' : 'Diseño e ingeniería digital'}
              </span>
            </figcaption>
          </FloatingCard>
        </figure>

        {/* Historia y Principios — Editorial 12-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2">
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p
                className={`text-xs uppercase tracking-[0.2em] font-semibold mb-2.5 ${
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
                className={`text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] leading-[1.1] ${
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
              className={`inline-flex rounded-full p-1 shrink-0 border ${
                isLight
                  ? 'bg-zinc-200/75 border-zinc-200'
                  : 'bg-[#111116] border-white/[0.1]'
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

          <div
            className={`lg:col-span-8 divide-y border-y ${
              isLight
                ? 'divide-zinc-200/90 border-zinc-200/90'
                : 'divide-white/[0.09] border-white/[0.09]'
            }`}
          >
            {(aboutTab === 'story' ? ORIGIN_STORY : WORK_PRINCIPLES).map((item) => (
              <article
                key={item.number}
                className="py-6 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-baseline group"
              >
                <div className="sm:col-span-5">
                  <h4
                    className={`text-base sm:text-lg font-bold tracking-tight ${
                      isLight ? 'text-zinc-950' : 'text-white'
                    }`}
                  >
                    {isEn ? item.titleEn : item.title}
                  </h4>
                </div>
                <div className="sm:col-span-7">
                  <p
                    className={`text-sm sm:text-[15px] leading-relaxed ${
                      isLight ? 'text-zinc-600' : 'text-zinc-300'
                    }`}
                  >
                    {isEn ? item.bodyEn : item.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
