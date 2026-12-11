import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DIFFERENTIATORS,
  FAQS,
  PortfolioProject,
} from './data/portfolioData';
import { EN_DIFFERENTIATORS, EN_FAQS } from './data/translations';
import { useLocale } from './context/LocaleContext';
import { AboutSection } from './components/AboutSection';
import { HeroCarousel } from './components/HeroCarousel';
import { LocaleDropdown } from './components/LocaleDropdown';
import { PlatformMarquee } from './components/PlatformMarquee';
import { PortfolioPage } from './components/PortfolioPage';
import { ProjectModal } from './components/ProjectModal';
import { QuoteSection } from './components/QuoteSection';
import { ServicesSection } from './components/ServicesSection';

type AppRouteKey =
  | 'inicio'
  | 'portfolio'
  | 'servicios'
  | 'preguntas'
  | 'quienes-somos'
  | 'cotizar';

const BASE_PATH = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const ROUTE_TO_SECTION: Record<Exclude<AppRouteKey, 'portfolio'>, string | null> = {
  inicio: null,
  servicios: 'servicios',
  preguntas: 'faq',
  'quienes-somos': 'quienes-somos',
  cotizar: 'cotizar',
};

function getRouteHref(route: AppRouteKey): string {
  return route === 'inicio' ? BASE_PATH : `${BASE_PATH}${route}`;
}

function parseRouteFromLocation(): AppRouteKey {
  if (typeof window === 'undefined') return 'inicio';
  const rawPath = window.location.pathname;
  const relative = rawPath.startsWith(BASE_PATH)
    ? rawPath.slice(BASE_PATH.length)
    : rawPath.replace(/^\/+/, '');
  const normalized = relative.replace(/^\/+|\/+$/g, '').toLowerCase();

  if (normalized === 'portfolio') return 'portfolio';
  if (normalized === 'servicios') return 'servicios';
  if (normalized === 'preguntas' || normalized === 'faq') return 'preguntas';
  if (normalized === 'quienes-somos') return 'quienes-somos';
  if (normalized === 'cotizar') return 'cotizar';
  return 'inicio';
}

const MENU_LINKS: {
  key: Exclude<AppRouteKey, 'cotizar'>;
  labelEs: string;
  labelEn: string;
  emphasize: boolean;
}[] = [
  { key: 'inicio', labelEs: 'Inicio', labelEn: 'Home', emphasize: true },
  { key: 'portfolio', labelEs: 'Portfolio', labelEn: 'Portfolio', emphasize: false },
  { key: 'servicios', labelEs: 'Servicios', labelEn: 'Services', emphasize: false },
  { key: 'preguntas', labelEs: 'Preguntas', labelEn: 'FAQ', emphasize: false },
  { key: 'quienes-somos', labelEs: 'Quiénes somos', labelEn: 'About', emphasize: false },
];

export default function App() {
  const { language } = useLocale();
  const isEn = language === 'en';
  const initialRoute = parseRouteFromLocation();
  const [activeRoute, setActiveRoute] = useState<AppRouteKey>(initialRoute);
  const [activePage, setActivePage] = useState<'home' | 'portfolio'>(
    initialRoute === 'portfolio' ? 'portfolio' : 'home'
  );
  const activePageRef = useRef(activePage);
  activePageRef.current = activePage;
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [preselectedQuoteType, setPreselectedQuoteType] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [customQuestion, setCustomQuestion] = useState('');
  const [customContact, setCustomContact] = useState('');
  const [customError, setCustomError] = useState('');
  const [customSubmitted, setCustomSubmitted] = useState(false);

  const scrollToSectionByRoute = (route: Exclude<AppRouteKey, 'portfolio'>, instant = false) => {
    const sectionId = ROUTE_TO_SECTION[route];
    const behavior: ScrollBehavior = instant ? 'auto' : 'smooth';
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior, block: 'start' });
    }
  };

  useEffect(() => {
    if (initialRoute !== 'portfolio' && initialRoute !== 'inicio') {
      window.setTimeout(() => scrollToSectionByRoute(initialRoute, true), 60);
    }

    const syncFromPopState = () => {
      const nextRoute = parseRouteFromLocation();
      setActiveRoute(nextRoute);
      if (nextRoute === 'portfolio') {
        setActivePage('portfolio');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const wasPortfolio = activePageRef.current === 'portfolio';
        setActivePage('home');
        window.setTimeout(
          () => scrollToSectionByRoute(nextRoute),
          wasPortfolio ? 50 : 0
        );
      }
    };

    window.addEventListener('popstate', syncFromPopState);
    return () => window.removeEventListener('popstate', syncFromPopState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  const openPortfolioPage = () => {
    setMenuOpen(false);
    setActiveRoute('portfolio');
    setActivePage('portfolio');
    const targetPath = getRouteHref('portfolio');
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHomeToRoute = (route: Exclude<AppRouteKey, 'portfolio'> = 'inicio') => {
    setMenuOpen(false);
    const wasPortfolio = activePage === 'portfolio';
    setActiveRoute(route);
    setActivePage('home');
    const targetPath = getRouteHref(route);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }

    if (wasPortfolio) {
      window.setTimeout(() => scrollToSectionByRoute(route), 50);
    } else {
      scrollToSectionByRoute(route);
    }
  };

  const scrollToQuoteWithType = (quoteTypeId?: string) => {
    if (quoteTypeId) {
      setPreselectedQuoteType(quoteTypeId);
    }
    navigateHomeToRoute('cotizar');
  };

  return (
    <div id="inicio" className="min-h-screen bg-[#080809] text-zinc-100">
      {/* Top Navigation Bar — Fully Transparent Over Hero Video */}
      <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
        <div className="relative mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-8 px-6">
          {/* Zone 1: Logo Mark + Apollo Studio */}
          <a
            href={getRouteHref('inicio')}
            onClick={(e) => {
              e.preventDefault();
              navigateHomeToRoute('inicio');
            }}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 group drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/apollo-logo-mark.png`}
              alt="Apollo Studio"
              className="h-10 sm:h-11 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-amber-400">
              Apollo Studio
            </span>
          </a>

          {/* Zone 2: Desktop Horizontal Page Links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {MENU_LINKS.map((item) => {
              const isActive = activeRoute === item.key;
              return (
                <a
                  key={item.key}
                  href={getRouteHref(item.key)}
                  onClick={(e) => {
                    e.preventDefault();
                    if (item.key === 'portfolio') {
                      openPortfolioPage();
                    } else {
                      navigateHomeToRoute(item.key);
                    }
                  }}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-200 hover:text-white'
                  }`}
                >
                  <span>{isEn ? item.labelEn : item.labelEs}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-amber-400"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language & Currency Switcher (HNL/ES) + Mobile Hamburger Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <LocaleDropdown />

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={
                menuOpen
                  ? isEn
                    ? 'Close menu'
                    : 'Cerrar menú'
                  : isEn
                    ? 'Open menu'
                    : 'Abrir menú'
              }
              className="relative inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg bg-transparent text-zinc-100 hover:text-amber-300 transition-colors shrink-0"
            >
              <span className="relative flex h-5 w-6 items-center justify-center">
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={
                    menuOpen
                      ? { y: 0, rotate: 45, scaleX: 1 }
                      : { y: -6, rotate: 0, scaleX: 1 }
                  }
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute h-[2px] w-6 rounded-full bg-current origin-center"
                />
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={
                    menuOpen
                      ? { opacity: 0, scaleX: 0 }
                      : { opacity: 1, scaleX: 1 }
                  }
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute h-[2px] w-6 rounded-full bg-current origin-center"
                />
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={
                    menuOpen
                      ? { y: 0, rotate: -45, scaleX: 1 }
                      : { y: 6, rotate: 0, scaleX: 1 }
                  }
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute h-[2px] w-6 rounded-full bg-current origin-center"
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Only: Animated Full-Width Dropdown Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Blurred Page Backdrop */}
            <motion.div
              key="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 md:hidden bg-black/65 backdrop-blur-md"
              aria-hidden="true"
            />

            {/* Slide-Down Dropdown Panel */}
            <motion.nav
              key="dropdown-menu"
              aria-label="Menú móvil"
              initial={{ opacity: 0, y: -36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -36 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 top-0 z-40 md:hidden rounded-b-3xl bg-[#0b0b0d]/95 backdrop-blur-2xl pt-22 pb-6 shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
            >
              <div className="mx-auto max-w-[1440px] px-6">
                <ul className="space-y-1">
                  {MENU_LINKS.map((item, idx) => (
                    <motion.li
                      key={item.key}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{
                        duration: 0.24,
                        delay: 0.05 + idx * 0.035,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <a
                        href={getRouteHref(item.key)}
                        onClick={(e) => {
                          e.preventDefault();
                          if (item.key === 'portfolio') {
                            openPortfolioPage();
                          } else {
                            navigateHomeToRoute(item.key);
                          }
                        }}
                        className={`group flex items-center justify-between gap-4 rounded-xl px-2 py-3.5 text-lg sm:text-xl tracking-tight transition-colors ${
                          item.emphasize
                            ? 'font-semibold text-white hover:text-amber-300'
                            : 'font-normal text-zinc-300 hover:text-white'
                        }`}
                      >
                        <span>{isEn ? item.labelEn : item.labelEs}</span>
                        <ArrowRight className="h-4 w-4 text-zinc-400 group-hover:translate-x-0.5 group-hover:text-white transition-all shrink-0" />
                      </a>
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24, delay: 0.22 }}
                  className="mt-5"
                >
                  <a
                    href={getRouteHref('cotizar')}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateHomeToRoute('cotizar');
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 backdrop-blur-md px-5 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap"
                  >
                    <span>{isEn ? 'Request custom quote' : 'Cotizar a medida'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </motion.div>

                <div
                  aria-hidden="true"
                  className="mx-auto mt-5 h-1 w-10 rounded-full bg-white/20"
                />
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      <main>
        {activePage === 'portfolio' ? (
          <PortfolioPage
            onBackHome={() => navigateHomeToRoute('inicio')}
            onSelectProject={setSelectedProject}
            onQuoteProject={scrollToQuoteWithType}
          />
        ) : (
          <>
            {/* Hero Interactive 3D Portfolio Carousel */}
            <HeroCarousel
              onOpenPortfolio={openPortfolioPage}
              onQuoteClick={() => navigateHomeToRoute('cotizar')}
            />

        {/* Technology Marquee: Trabajamos con Las Mejores Tecnologías */}
        <PlatformMarquee />

        {/* Qué hacemos + Proceso + Proyecto a medida */}
        <ServicesSection onSelectQuoteType={scrollToQuoteWithType} />

        {/* Quiénes Somos — Historia, Principios y Equipo de Apollo Studio */}
        <AboutSection onQuoteClick={() => navigateHomeToRoute('cotizar')} />

        {/* Por qué elegirnos — Estándares medibles en cada entrega */}
        <section id="diferencial" className="bg-[#080809] text-zinc-100 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2.5">
                  {isEn ? 'Why choose us' : 'Por qué elegirnos'}
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.025em] text-white">
                  {isEn ? 'Measurable standards in every delivery' : 'Estándares medibles en cada entrega'}
                </h2>
              </div>
              <a
                href={getRouteHref('cotizar')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateHomeToRoute('cotizar');
                }}
                className="text-xs font-semibold text-zinc-200 hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                {isEn ? 'Book your project this month' : 'Agenda tu proyecto este mes'}
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {DIFFERENTIATORS.map((item) => {
                const translated = isEn ? EN_DIFFERENTIATORS[item.label] : undefined;
                const metric = translated?.metric ?? item.metric;
                const label = translated?.label ?? item.label;
                const detail = translated?.detail ?? item.detail;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-[#101013] p-6 space-y-2"
                  >
                    <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-mono tabular-nums">
                      {metric}
                    </div>
                    <div className="text-sm font-semibold text-zinc-200">{label}</div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Preguntas Frecuentes + Duda Personalizada (antes del cotizador) */}
        <section id="faq" className="bg-[#080809] text-zinc-100 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-10">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2.5">
                {isEn ? 'Frequently asked questions' : 'Preguntas frecuentes'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-white">
                {isEn ? 'Direct answers before starting' : 'Respuestas directas antes de empezar'}
              </h2>
            </div>

            <div className="space-y-3">
              {(isEn ? EN_FAQS : FAQS).map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl bg-[#101013] px-6 transition-colors"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm sm:text-base font-medium text-white hover:text-zinc-200 transition-colors"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-white' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm text-zinc-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Tarjeta de duda personalizada */}
            <div className="mt-6 rounded-2xl bg-[#101013] border border-white/[0.08] p-6 sm:p-7">
              {customSubmitted ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-zinc-950">
                      <Check className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {isEn ? 'Question sent' : 'Duda enviada'}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                        {isEn ? (
                          <>
                            We will reply to <span className="text-zinc-200">{customContact}</span> within 24 hours.
                          </>
                        ) : (
                          <>
                            Te responderemos a <span className="text-zinc-200">{customContact}</span> en menos de 24 horas.
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCustomSubmitted(false);
                      setCustomQuestion('');
                      setCustomContact('');
                      setCustomError('');
                    }}
                    className="rounded-full bg-[#080809] border border-white/15 px-4 py-2 text-xs font-medium text-zinc-200 hover:text-white transition-colors self-start sm:self-center shrink-0"
                  >
                    {isEn ? 'Ask another question' : 'Hacer otra duda'}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!customQuestion.trim()) {
                      setCustomError(
                        isEn
                          ? 'Write your question before sending.'
                          : 'Escribe tu duda antes de enviar.'
                      );
                      return;
                    }
                    if (!customContact.trim() || customContact.trim().length < 5) {
                      setCustomError(
                        isEn
                          ? 'Enter an email or WhatsApp so we can reply.'
                          : 'Ingresa un correo o WhatsApp para responderte.'
                      );
                      return;
                    }
                    setCustomError('');
                    setCustomSubmitted(true);
                  }}
                  className="space-y-4"
                  noValidate
                >
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold tracking-tight text-white">
                      {isEn ? 'Have a custom question?' : '¿Tienes una duda personalizada?'}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      {isEn
                        ? 'Send us any specific inquiry before requesting a quote.'
                        : 'Escríbenos cualquier consulta puntual antes de cotizar.'}
                    </p>
                  </div>

                  <textarea
                    rows={2}
                    value={customQuestion}
                    onChange={(e) => setCustomQuestion(e.target.value)}
                    placeholder={
                      isEn
                        ? 'E.g. Can you migrate my current store without losing orders or SEO?'
                        : 'Ej. ¿Pueden migrar mi tienda actual sin perder pedidos ni posicionamiento?'
                    }
                    className="w-full rounded-2xl bg-[#080809] px-4 py-3 text-sm text-white placeholder:text-zinc-500 border border-white/[0.1] focus:border-white/40 focus:outline-none resize-none"
                  />

                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={customContact}
                      onChange={(e) => setCustomContact(e.target.value)}
                      placeholder={isEn ? 'Your email or WhatsApp' : 'Tu correo o WhatsApp'}
                      className="flex-1 rounded-2xl bg-[#080809] px-4 py-3 text-sm text-white placeholder:text-zinc-500 border border-white/[0.1] focus:border-white/40 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 hover:border-white/45 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{isEn ? 'Send question' : 'Enviar duda'}</span>
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {customError && (
                    <p role="alert" className="text-xs text-rose-400">
                      {customError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Section 5: Formulario de Cotización */}
        <QuoteSection preselectedTypeId={preselectedQuoteType} />
          </>
        )}
      </main>

      {/* Quiet Dark Footer (Zero Dividing Line) */}
      <footer className="bg-[#080809] text-zinc-100 py-14">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-start sm:items-center justify-between gap-6 px-6">
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}assets/apollo-logo-mark.png`}
              alt="Apollo Studio"
              className="h-8 w-auto object-contain shrink-0"
            />
            <div>
              <span className="font-serif text-lg font-semibold text-amber-400">Apollo Studio</span>
              <p className="mt-0.5 text-xs text-zinc-500">
                Tegucigalpa · hola@apollostudio.hn
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a
              href={getRouteHref('portfolio')}
              onClick={(e) => {
                e.preventDefault();
                openPortfolioPage();
              }}
              className="hover:text-white transition-colors"
            >
              Portfolio
            </a>
            <a
              href={getRouteHref('servicios')}
              onClick={(e) => {
                e.preventDefault();
                navigateHomeToRoute('servicios');
              }}
              className="hover:text-white transition-colors"
            >
              {isEn ? 'Services' : 'Servicios'}
            </a>
            <a
              href={getRouteHref('quienes-somos')}
              onClick={(e) => {
                e.preventDefault();
                navigateHomeToRoute('quienes-somos');
              }}
              className="hover:text-white transition-colors"
            >
              {isEn ? 'About' : 'Quiénes somos'}
            </a>
            <a
              href={getRouteHref('cotizar')}
              onClick={(e) => {
                e.preventDefault();
                navigateHomeToRoute('cotizar');
              }}
              className="hover:text-white transition-colors"
            >
              {isEn ? 'Quote' : 'Cotizar'}
            </a>
            <span className="text-zinc-600">© 2026 Apollo Studio</span>
          </div>
        </div>
      </footer>

      {/* Case Study Lightbox Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onQuoteSimilar={scrollToQuoteWithType}
      />
    </div>
  );
}
