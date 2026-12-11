import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DIFFERENTIATORS,
  FAQS,
  PortfolioProject,
} from './data/portfolioData';
import { AboutSection } from './components/AboutSection';
import { HeroCarousel } from './components/HeroCarousel';
import { PlatformMarquee } from './components/PlatformMarquee';
import { PortfolioPage } from './components/PortfolioPage';
import { ProjectModal } from './components/ProjectModal';
import { QuoteSection } from './components/QuoteSection';
import { ServicesSection } from './components/ServicesSection';

const MENU_LINKS = [
  { label: 'Inicio', href: '#inicio', emphasize: true },
  { label: 'Portfolio', href: '#portfolio', emphasize: false },
  { label: 'Servicios', href: '#servicios', emphasize: false },
  { label: 'Preguntas', href: '#faq', emphasize: false },
  { label: 'Quiénes somos', href: '#quienes-somos', emphasize: false },
];

export default function App() {
  const [activePage, setActivePage] = useState<'home' | 'portfolio'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#portfolio' ? 'portfolio' : 'home'
  );
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [preselectedQuoteType, setPreselectedQuoteType] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [customQuestion, setCustomQuestion] = useState('');
  const [customContact, setCustomContact] = useState('');
  const [customError, setCustomError] = useState('');
  const [customSubmitted, setCustomSubmitted] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#portfolio') {
        setActivePage('portfolio');
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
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
    setActivePage('portfolio');
    if (window.location.hash !== '#portfolio') {
      window.history.pushState(null, '', '#portfolio');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHomeToSection = (sectionId?: string) => {
    setMenuOpen(false);
    const wasPortfolio = activePage === 'portfolio';
    setActivePage('home');
    const targetHash = sectionId ? `#${sectionId}` : '#inicio';
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    const scrollTarget = () => {
      if (!sectionId || sectionId === 'inicio') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (wasPortfolio) {
      window.setTimeout(scrollTarget, 50);
    } else {
      scrollTarget();
    }
  };

  const scrollToQuoteWithType = (quoteTypeId?: string) => {
    if (quoteTypeId) {
      setPreselectedQuoteType(quoteTypeId);
    }
    navigateHomeToSection('cotizar');
  };

  return (
    <div id="inicio" className="min-h-screen bg-[#080809] text-zinc-100">
      {/* Top Navigation Bar — Transparent, No Dividing Line */}
      <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
        <div className="relative mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-8 px-6">
          {/* Logo Mark + Apollo Studio */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              navigateHomeToSection('inicio');
            }}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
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

          {/* Animated Compression-to-X Hamburger Menu Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-lg bg-transparent text-zinc-100 hover:text-amber-300 transition-colors shrink-0"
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
      </header>

      {/* Animated Full-Width Dropdown Menu Overlay (no dividing lines) */}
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
              className="fixed inset-0 z-40 bg-black/65 backdrop-blur-md"
              aria-hidden="true"
            />

            {/* Slide-Down Dropdown Panel */}
            <motion.nav
              key="dropdown-menu"
              aria-label="Menú principal"
              initial={{ opacity: 0, y: -36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -36 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 top-0 z-40 rounded-b-3xl bg-[#0b0b0d]/95 backdrop-blur-2xl pt-22 pb-6 shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
            >
              <div className="mx-auto max-w-[1440px] px-6">
                <ul className="space-y-1">
                  {MENU_LINKS.map((item, idx) => (
                    <motion.li
                      key={item.label}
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
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          if (item.href === '#portfolio') {
                            openPortfolioPage();
                          } else {
                            navigateHomeToSection(item.href.replace('#', ''));
                          }
                        }}
                        className={`group flex items-center justify-between gap-4 rounded-xl px-2 py-3.5 text-lg sm:text-xl tracking-tight transition-colors ${
                          item.emphasize
                            ? 'font-semibold text-white hover:text-amber-300'
                            : 'font-normal text-zinc-300 hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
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
                    href="#cotizar"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateHomeToSection('cotizar');
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm sm:text-base font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors whitespace-nowrap"
                  >
                    <span>Cotizar a medida</span>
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
            onBackHome={() => navigateHomeToSection('inicio')}
            onSelectProject={setSelectedProject}
            onQuoteProject={scrollToQuoteWithType}
          />
        ) : (
          <>
            {/* Hero Interactive 3D Portfolio Carousel */}
            <HeroCarousel
              onOpenPortfolio={openPortfolioPage}
              onQuoteClick={() => navigateHomeToSection('cotizar')}
            />

        {/* Technology Marquee: Trabajamos con Las Mejores Tecnologías */}
        <PlatformMarquee />

        {/* Qué hacemos + Proceso + Proyecto a medida */}
        <ServicesSection onSelectQuoteType={scrollToQuoteWithType} />

        {/* Quiénes Somos — Historia, Principios y Equipo de Apollo Studio */}
        <AboutSection onQuoteClick={() => navigateHomeToSection('cotizar')} />

        {/* Por qué elegirnos — Estándares medibles en cada entrega */}
        <section id="diferencial" className="bg-[#080809] text-zinc-100 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2.5">
                  Por qué elegirnos
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.025em] text-white">
                  Estándares medibles en cada entrega
                </h2>
              </div>
              <a
                href="#cotizar"
                className="text-xs font-semibold text-zinc-200 hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Agenda tu proyecto este mes
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {DIFFERENTIATORS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-[#101013] p-6 space-y-2"
                >
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-mono tabular-nums">
                    {item.metric}
                  </div>
                  <div className="text-sm font-semibold text-zinc-200">{item.label}</div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Preguntas Frecuentes + Duda Personalizada (antes del cotizador) */}
        <section id="faq" className="bg-[#080809] text-zinc-100 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-10">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2.5">
                Preguntas frecuentes
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-white">
                Respuestas directas antes de empezar
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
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
                      <h3 className="text-base font-semibold text-white">Duda enviada</h3>
                      <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                        Te responderemos a <span className="text-zinc-200">{customContact}</span> en menos de 24 horas.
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
                    Hacer otra duda
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!customQuestion.trim()) {
                      setCustomError('Escribe tu duda antes de enviar.');
                      return;
                    }
                    if (!customContact.trim() || customContact.trim().length < 5) {
                      setCustomError('Ingresa un correo o WhatsApp para responderte.');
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
                      ¿Tienes una duda personalizada?
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Escríbenos cualquier consulta puntual antes de cotizar.
                    </p>
                  </div>

                  <textarea
                    rows={2}
                    value={customQuestion}
                    onChange={(e) => setCustomQuestion(e.target.value)}
                    placeholder="Ej. ¿Pueden migrar mi tienda actual sin perder pedidos ni posicionamiento?"
                    className="w-full rounded-2xl bg-[#080809] px-4 py-3 text-sm text-white placeholder:text-zinc-500 border border-white/[0.1] focus:border-white/40 focus:outline-none resize-none"
                  />

                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={customContact}
                      onChange={(e) => setCustomContact(e.target.value)}
                      placeholder="Tu correo o WhatsApp"
                      className="flex-1 rounded-2xl bg-[#080809] px-4 py-3 text-sm text-white placeholder:text-zinc-500 border border-white/[0.1] focus:border-white/40 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Enviar duda</span>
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
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                openPortfolioPage();
              }}
              className="hover:text-white transition-colors"
            >
              Portfolio
            </a>
            <a
              href="#servicios"
              onClick={(e) => {
                e.preventDefault();
                navigateHomeToSection('servicios');
              }}
              className="hover:text-white transition-colors"
            >
              Servicios
            </a>
            <a
              href="#quienes-somos"
              onClick={(e) => {
                e.preventDefault();
                navigateHomeToSection('quienes-somos');
              }}
              className="hover:text-white transition-colors"
            >
              Quiénes somos
            </a>
            <a
              href="#cotizar"
              onClick={(e) => {
                e.preventDefault();
                navigateHomeToSection('cotizar');
              }}
              className="hover:text-white transition-colors"
            >
              Cotizar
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
