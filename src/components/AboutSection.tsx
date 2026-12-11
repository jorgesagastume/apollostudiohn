import React, { useState } from 'react';
import { useLocale } from '../context/LocaleContext';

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
  const isEn = language === 'en';
  const [aboutTab, setAboutTab] = useState<'story' | 'principles'>('story');

  return (
    <section id="quienes-somos" className="bg-[#080809] text-zinc-100 py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-6 space-y-12">
        {/* Intro Header */}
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

        {/* Historia y Principios (Tabbed) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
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

            <div className="inline-flex rounded-full bg-[#101013] border border-white/10 p-1 self-start shrink-0">
              <button
                type="button"
                onClick={() => setAboutTab('story')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  aboutTab === 'story' ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isEn ? 'Our story' : 'Historia'}
              </button>
              <button
                type="button"
                onClick={() => setAboutTab('principles')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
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
                className="rounded-[28px] bg-gradient-to-b from-[#141418] to-[#0c0c0f] border border-white/[0.08] p-6 sm:p-7 flex flex-col gap-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.3)]"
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
      </div>
    </section>
  );
};
