import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Mail,
  Moon,
  Send,
  Sun,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DIFFERENTIATORS,
  FAQS,
  PortfolioProject,
} from './data/portfolioData';
import { EN_DIFFERENTIATORS, EN_FAQS } from './data/translations';
import { useLocale } from './context/LocaleContext';
import { useTheme } from './context/ThemeContext';
import { AboutSection } from './components/AboutSection';
import { ApolloSplashLoader } from './components/ApolloSplashLoader';
import { HeroCarousel } from './components/HeroCarousel';
import { LocaleDropdown } from './components/LocaleDropdown';
import { LegalPage, LegalPageType } from './components/LegalPage';
import { LogosPage } from './components/LogosPage';
import {
  LiquidGlassButton,
  LiquidGlassFilterRegistry,
  useLiquidGlassPill,
} from './components/LiquidGlass';
import { PlatformMarquee } from './components/PlatformMarquee';
import { PortfolioPage } from './components/PortfolioPage';
import { ProjectModal } from './components/ProjectModal';
import { QuoteSection } from './components/QuoteSection';
import { SectionTransition } from './components/SectionTransition';
import { ServicesSection } from './components/ServicesSection';
import { SupportWarrantyPage } from './components/SupportWarrantyPage';
import { FloatingCard } from './components/FloatingCard';
import { NotFoundPage } from './components/NotFoundPage';
import { ParallaxImage } from './components/ParallaxImage';
const faqDeskImg = `${import.meta.env.BASE_URL}assets/pexels/3184360.jpg`;

type AppRouteKey =
  | 'inicio'
  | 'portfolio'
  | 'servicios'
  | 'paquetes'
  | 'preguntas'
  | 'quienes-somos'
  | 'cotizar'
  | 'garantia-y-mantenimiento'
  | 'terminos-y-condiciones'
  | 'politica-de-privacidad'
  | 'logo'
  | 'not-found';

type ActivePageState =
  | 'home'
  | 'portfolio'
  | 'warranty'
  | 'terms'
  | 'privacy'
  | 'logos'
  | 'not-found';

const BASE_PATH = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const ROUTE_TO_SECTION: Partial<Record<AppRouteKey, string | null>> = {
  inicio: null,
  servicios: 'servicios',
  paquetes: 'cotizar',
  preguntas: 'faq',
  'quienes-somos': 'quienes-somos',
  cotizar: 'cotizar',
};

const SITE_ORIGIN = 'https://apollostudiohn.com';

const ROUTE_SEO_META: Record<
  AppRouteKey,
  {
    es: { title: string; description: string };
    en: { title: string; description: string };
  }
> = {
  inicio: {
    es: {
      title: 'Apollo Studio | Diseño web en Tegucigalpa y aplicaciones móviles en Honduras',
      description:
        'Agencia de diseño web en Tegucigalpa, desarrollo de aplicaciones móviles en Honduras y sistemas web a la medida para hacer crecer tu negocio.',
    },
    en: {
      title: 'Apollo Studio | Web Design in Tegucigalpa & Mobile Apps in Honduras',
      description:
        'Custom web design in Tegucigalpa, mobile app development in Honduras, and bespoke web systems built to grow your business.',
    },
  },
  portfolio: {
    es: {
      title: 'Proyectos y Portfolio | Diseño web en Tegucigalpa — Apollo Studio',
      description:
        'Explora proyectos reales de diseño web en Tegucigalpa, desarrollo de aplicaciones móviles en Honduras y sistemas web a la medida de Apollo Studio.',
    },
    en: {
      title: 'Projects & Portfolio | Web Design in Tegucigalpa — Apollo Studio',
      description:
        'Explore real projects featuring web design in Tegucigalpa, mobile app development in Honduras, and custom web systems by Apollo Studio.',
    },
  },
  servicios: {
    es: {
      title: 'Servicios | Diseño web, apps móviles y sistemas a la medida — Apollo Studio',
      description:
        'Servicios de diseño web en Tegucigalpa, desarrollo de aplicaciones móviles en Honduras, tiendas en línea y sistemas web a la medida.',
    },
    en: {
      title: 'Services | Web Design, Mobile Apps & Custom Systems — Apollo Studio',
      description:
        'Web design in Tegucigalpa, mobile app development in Honduras, online stores, and bespoke web systems tailored to your business.',
    },
  },
  paquetes: {
    es: {
      title: 'Cotizador a medida | Diseño web en Tegucigalpa — Apollo Studio',
      description:
        'Arma una cotización a tu medida para diseño web en Tegucigalpa, tiendas en línea, aplicaciones móviles en Honduras y sistemas web.',
    },
    en: {
      title: 'Custom Quote | Web Design in Tegucigalpa — Apollo Studio',
      description:
        'Build a tailored quote for web design in Tegucigalpa, online stores, mobile app development in Honduras, and custom web systems.',
    },
  },
  'quienes-somos': {
    es: {
      title: 'Quiénes somos | Estudio digital en Tegucigalpa — Apollo Studio',
      description:
        'Conoce a Apollo Studio en Tegucigalpa, Honduras: equipo enfocado en diseño web en Tegucigalpa, aplicaciones móviles y sistemas web a la medida.',
    },
    en: {
      title: 'About Us | Digital Studio in Tegucigalpa — Apollo Studio',
      description:
        'Meet Apollo Studio in Tegucigalpa, Honduras: a dedicated team crafting high-converting web design, mobile apps, and custom web systems.',
    },
  },
  cotizar: {
    es: {
      title: 'Cotizador Interactivo | Diseño web en Tegucigalpa y apps — Apollo Studio',
      description:
        'Calcula en segundos el presupuesto de tu diseño web en Tegucigalpa, desarrollo de aplicaciones móviles en Honduras o sistema web a la medida.',
    },
    en: {
      title: 'Interactive Quote | Web Design & Mobile Apps in Honduras — Apollo Studio',
      description:
        'Estimate your project in seconds for web design in Tegucigalpa, mobile app development in Honduras, or bespoke web systems.',
    },
  },
  preguntas: {
    es: {
      title: 'Preguntas frecuentes | Apollo Studio Tegucigalpa, Honduras',
      description:
        'Resuelve tus dudas sobre tiempos, inversión y alcance de diseño web en Tegucigalpa, desarrollo de aplicaciones móviles y sistemas web a la medida.',
    },
    en: {
      title: 'FAQ | Apollo Studio Tegucigalpa, Honduras',
      description:
        'Clear answers on timelines, investment, and scope for web design in Tegucigalpa, mobile app development in Honduras, and custom web systems.',
    },
  },
  'garantia-y-mantenimiento': {
    es: {
      title: 'Garantía y costos de ajustes | Diseño web en Tegucigalpa — Apollo Studio',
      description:
        'Consulta nuestra garantía técnica de 30 días sin costo y tarifas referenciales para arreglos, soporte y mejoras en sitios web y apps en Honduras.',
    },
    en: {
      title: 'Warranty & Maintenance Costs | Web Design in Tegucigalpa — Apollo Studio',
      description:
        'Review our free 30-day technical warranty and transparent pricing for website repairs, updates, and custom feature additions in Honduras.',
    },
  },
  'terminos-y-condiciones': {
    es: {
      title: 'Términos y condiciones | Apollo Studio — Tegucigalpa, Honduras',
      description:
        'Consulta los términos y condiciones de Apollo Studio sobre alcance de diseño web, uso del cotizador referencial, propiedad intelectual y garantía.',
    },
    en: {
      title: 'Terms & Conditions | Apollo Studio — Tegucigalpa, Honduras',
      description:
        'Review Apollo Studio terms and conditions covering project scope, informative quote estimates, intellectual property, timelines, and warranty.',
    },
  },
  'politica-de-privacidad': {
    es: {
      title: 'Política de privacidad | Apollo Studio — Tegucigalpa, Honduras',
      description:
        'Conoce cómo Apollo Studio protege los datos enviados en cotizaciones y formularios en apollostudiohn.com y cómo solicitar su modificación o eliminación.',
    },
    en: {
      title: 'Privacy Policy | Apollo Studio — Tegucigalpa, Honduras',
      description:
        'Learn how Apollo Studio handles contact and quote details submitted on apollostudiohn.com and how to request updates or data deletion.',
    },
  },
  logo: {
    es: {
      title: 'Logotipos Oficiales | Apollo Studio',
      description:
        'Descarga los logotipos oficiales públicos de Apollo Studio en versión horizontal, cuadrada con fondo azul marino e isotipo transparente (#fbbf24).',
    },
    en: {
      title: 'Official Logos | Apollo Studio',
      description:
        'Download the official public Apollo Studio logos in horizontal and square navy versions plus the transparent brand mark (#fbbf24).',
    },
  },
  'not-found': {
    es: {
      title: 'Página no encontrada (404) | Apollo Studio',
      description:
        'La dirección que buscaste no existe o cambió de lugar. Vuelve al inicio de Apollo Studio.',
    },
    en: {
      title: 'Page not found (404) | Apollo Studio',
      description:
        'The address you looked for doesn’t exist or has moved. Return to Apollo Studio home.',
    },
  },
};

function upsertHeadMeta(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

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

  if (normalized === '' || normalized === 'inicio' || normalized === 'index.html') {
    return 'inicio';
  }
  if (normalized === 'portfolio' || normalized === 'proyectos') return 'portfolio';
  if (normalized === 'servicios') return 'servicios';
  if (normalized === 'paquetes') return 'paquetes';
  if (normalized === 'preguntas' || normalized === 'faq') return 'preguntas';
  if (normalized === 'quienes-somos') return 'quienes-somos';
  if (normalized === 'cotizar') return 'cotizar';
  if (normalized === 'garantia-y-mantenimiento' || normalized === 'garantia') {
    return 'garantia-y-mantenimiento';
  }
  if (normalized === 'terminos-y-condiciones') return 'terminos-y-condiciones';
  if (normalized === 'politica-de-privacidad') return 'politica-de-privacidad';
  if (normalized === 'logo') return 'logo';
  return 'not-found';
}

function getPageStateForRoute(route: AppRouteKey): ActivePageState {
  if (route === 'portfolio') return 'portfolio';
  if (route === 'garantia-y-mantenimiento') return 'warranty';
  if (route === 'terminos-y-condiciones') return 'terms';
  if (route === 'politica-de-privacidad') return 'privacy';
  if (route === 'logo') return 'logos';
  if (route === 'not-found') return 'not-found';
  return 'home';
}

const MENU_LINKS: {
  key: 'inicio' | 'portfolio' | 'servicios' | 'preguntas' | 'quienes-somos';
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
  const { isLight, toggleTheme } = useTheme();
  const isEn = language === 'en';
  const initialRoute = parseRouteFromLocation();
  const [activeRoute, setActiveRoute] = useState<AppRouteKey>(initialRoute);
  const [activePage, setActivePage] = useState<ActivePageState>(() =>
    getPageStateForRoute(initialRoute)
  );
  const activePageRef = useRef<ActivePageState>(activePage);
  activePageRef.current = activePage;
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [preselectedQuoteType, setPreselectedQuoteType] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [customQuestion, setCustomQuestion] = useState('');
  const [customContact, setCustomContact] = useState('');
  const [customError, setCustomError] = useState('');
  const [customSubmitted, setCustomSubmitted] = useState(false);
  const [scrolledIntoLight, setScrolledIntoLight] = useState(false);
  const [showSplash, setShowSplash] = useState(() => initialRoute !== 'logo');
  const [heroRevealed, setHeroRevealed] = useState(() =>
    initialRoute === 'logo'
      ? true
      : typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false
  );

  useEffect(() => {
    const handleScroll = () => {
      if (activePage !== 'home') {
        setScrolledIntoLight(true);
        return;
      }
      const transitionEl = document.getElementById('transition-dark-to-light');
      if (transitionEl) {
        const rect = transitionEl.getBoundingClientRect();
        // Once the transition divider approaches or passes the top header (80px), adapt to light surface
        setScrolledIntoLight(rect.top <= 80);
      } else {
        setScrolledIntoLight(window.scrollY > 1600);
      }
    };

    handleScroll();
    const rafId = requestAnimationFrame(handleScroll);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activePage]);

  const isHeaderDarkText =
    isLight &&
    activePage !== 'not-found' &&
    (activePage !== 'home' || scrolledIntoLight);

  const headerCapsuleRef = useRef<HTMLDivElement | null>(null);
  const {
    ref: headerGlassRef,
    style: headerGlassStyle,
    hasLiveRefraction: hasHeaderLiveRefraction,
  } = useLiquidGlassPill<HTMLDivElement>(!menuOpen, 'lens');

  const handleHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = headerCapsuleRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--lg-mx', `${x.toFixed(1)}%`);
    el.style.setProperty('--lg-my', `${y.toFixed(1)}%`);
    el.style.setProperty('--lg-hover', '1');
  };

  const handleHeaderPointerLeave = () => {
    const el = headerCapsuleRef.current;
    if (!el) return;
    el.style.setProperty('--lg-hover', '0');
  };

  const scrollToSectionByRoute = (route: AppRouteKey, instant = false) => {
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
    const isNotFound = activeRoute === 'not-found';
    const meta = ROUTE_SEO_META[activeRoute][isEn ? 'en' : 'es'];
    const canonicalUrl =
      activeRoute === 'inicio' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}/${activeRoute}`;

    document.documentElement.lang = isEn ? 'en' : 'es-HN';
    document.title = meta.title;
    upsertHeadMeta('meta[name="description"]', 'name', 'description', meta.description);
    upsertHeadMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertHeadMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      meta.description
    );
    upsertHeadMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    upsertHeadMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      meta.description
    );

    let robotsTag = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    let canonicalTag = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (isNotFound) {
      upsertHeadMeta('meta[name="robots"]', 'name', 'robots', 'noindex, nofollow');
      if (canonicalTag) {
        canonicalTag.remove();
      }
      const ogUrlTag = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
      if (ogUrlTag) {
        ogUrlTag.remove();
      }
    } else {
      if (robotsTag) {
        robotsTag.remove();
      }
      upsertHeadMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
      if (!canonicalTag) {
        canonicalTag = document.createElement('link');
        canonicalTag.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalTag);
      }
      canonicalTag.setAttribute('href', canonicalUrl);
    }
  }, [activeRoute, isEn]);

  useEffect(() => {
    if (getPageStateForRoute(initialRoute) === 'home' && initialRoute !== 'inicio') {
      window.setTimeout(() => scrollToSectionByRoute(initialRoute, true), 60);
    }

    const syncFromPopState = () => {
      const nextRoute = parseRouteFromLocation();
      const nextPage = getPageStateForRoute(nextRoute);
      setActiveRoute(nextRoute);
      if (nextPage !== 'home') {
        setActivePage(nextPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const wasSubPage = activePageRef.current !== 'home';
        setActivePage('home');
        window.setTimeout(
          () => scrollToSectionByRoute(nextRoute),
          wasSubPage ? 50 : 0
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

  const openLegalPage = (type: LegalPageType) => {
    setMenuOpen(false);
    const route: AppRouteKey =
      type === 'terms' ? 'terminos-y-condiciones' : 'politica-de-privacidad';
    setActiveRoute(route);
    setActivePage(type);
    const targetPath = getRouteHref(route);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWarrantyPage = () => {
    setMenuOpen(false);
    setActiveRoute('garantia-y-mantenimiento');
    setActivePage('warranty');
    const targetPath = getRouteHref('garantia-y-mantenimiento');
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHomeToRoute = (
    route: 'inicio' | 'servicios' | 'paquetes' | 'preguntas' | 'quienes-somos' | 'cotizar' = 'inicio'
  ) => {
    setMenuOpen(false);
    const wasSubPage = activePage !== 'home';
    setActiveRoute(route);
    setActivePage('home');
    const targetPath = getRouteHref(route);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }

    if (wasSubPage) {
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
    <div
      id="inicio"
      className={`min-h-screen transition-colors duration-200 ${
        isLight ? 'bg-[#fafafa] text-zinc-950' : 'bg-[#080809] text-zinc-100'
      }`}
    >
      {showSplash && (
        <ApolloSplashLoader
          onRevealStart={() => setHeroRevealed(true)}
          onComplete={() => {
            setHeroRevealed(true);
            setShowSplash(false);
          }}
        />
      )}
      <LiquidGlassFilterRegistry />

      {/* Top Navigation Bar — Floating Agentic Liquid Glass Capsule */}
      <header className="fixed inset-x-0 top-0 z-50 pointer-events-none px-3 sm:px-6 pt-3 sm:pt-4 transition-all duration-300">
        <div
          ref={headerCapsuleRef}
          onPointerMove={handleHeaderPointerMove}
          onPointerLeave={handleHeaderPointerLeave}
          className="pointer-events-auto relative mx-auto flex h-14 sm:h-16 max-w-[1380px] items-center justify-between gap-3 sm:gap-6 rounded-full px-4 sm:px-6"
        >
          {/* Dedicated Liquid Glass Backdrop Layer (kept sibling to avoid clipping/blocking LocaleDropdown refraction) */}
          <div
            ref={headerGlassRef}
            style={headerGlassStyle}
            aria-hidden="true"
            data-liquid-live={hasHeaderLiveRefraction ? 'true' : undefined}
            className={`pointer-events-none absolute inset-0 rounded-full transition-all duration-300 ${
              menuOpen
                ? 'opacity-0'
                : isHeaderDarkText
                  ? 'liquid-glass-header-light opacity-100'
                  : 'liquid-glass-header opacity-100'
            }`}
          />

          {/* Pointer-reactive caustic specular sheen */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 overflow-hidden rounded-full ${
              menuOpen ? 'opacity-0' : ''
            }`}
          >
            <div className="liquid-glass-header-sheen absolute inset-0" />
          </div>

          {/* Zone 1: Logo Mark + Apollo Studio */}
          <a
            href={getRouteHref('inicio')}
            onClick={(e) => {
              e.preventDefault();
              navigateHomeToRoute('inicio');
            }}
            className={`relative z-10 flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 group ${
              isHeaderDarkText ? '' : 'drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]'
            }`}
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/apollo-logo-mark.png?v=9`}
              alt="Logotipo de Apollo Studio — Diseño web en Tegucigalpa, Honduras"
              className="h-8 sm:h-9 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <span
              className={`font-serif text-lg sm:text-xl font-semibold tracking-tight transition-colors duration-200 ${
                isHeaderDarkText ? 'text-zinc-950' : 'text-amber-400'
              }`}
            >
              Apollo Studio
            </span>
          </a>

          {/* Zone 2: Desktop Horizontal Page Links */}
          <nav
            aria-label="Navegación principal"
            className="relative z-10 hidden md:flex items-center gap-1 lg:gap-1.5"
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
                  className={`relative px-3.5 lg:px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isHeaderDarkText
                      ? isActive
                        ? 'text-zinc-950 font-semibold'
                        : 'text-zinc-600 hover:text-zinc-950'
                      : isActive
                        ? 'text-white'
                        : 'text-zinc-200/90 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="header-active-pill"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className={`absolute inset-0 -z-10 rounded-full ${
                        isHeaderDarkText
                          ? 'bg-zinc-950/[0.06]'
                          : 'bg-white/[0.1]'
                      }`}
                    />
                  )}
                  <span>{isEn ? item.labelEn : item.labelEs}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language & Currency Switcher + Mobile Hamburger Trigger */}
          <div className="relative z-10 flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LocaleDropdown forceDarkText={isHeaderDarkText} />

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
              className={`relative inline-flex md:hidden h-10 w-10 items-center justify-center bg-transparent transition-colors shrink-0 cursor-pointer ${
                isHeaderDarkText
                  ? 'text-zinc-950 hover:text-zinc-700'
                  : 'text-zinc-200 hover:text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]'
              }`}
            >
              <span className="relative flex h-4 w-5 items-center justify-center">
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={
                    menuOpen
                      ? { y: 0, rotate: 45 }
                      : { y: -5, rotate: 0 }
                  }
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute h-[1.5px] w-5 rounded-full bg-current origin-center"
                />
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={
                    menuOpen
                      ? { opacity: 0, scaleX: 0 }
                      : { opacity: 1, scaleX: 1 }
                  }
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute h-[1.5px] w-5 rounded-full bg-current origin-center"
                />
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={
                    menuOpen
                      ? { y: 0, rotate: -45 }
                      : { y: 5, rotate: 0 }
                  }
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute h-[1.5px] w-5 rounded-full bg-current origin-center"
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Only: Minimalist Full-Height Monochromatic Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            key="dropdown-menu"
            aria-label="Menú móvil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed inset-0 z-40 md:hidden flex flex-col justify-between overflow-y-auto backdrop-blur-2xl px-7 pt-28 pb-9 ${
              isLight ? 'bg-[#fafafa]/96' : 'bg-[#080809]/95'
            }`}
          >
            {/* Primary Links */}
            <div className="space-y-8">
              <ul className="flex flex-col space-y-3">
                {MENU_LINKS.map((item, idx) => {
                  const isActive = activeRoute === item.key;
                  return (
                    <motion.li
                      key={item.key}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: 0.18,
                        delay: idx * 0.025,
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
                        className={`inline-flex items-center gap-3 py-1 text-2xl tracking-[-0.02em] transition-colors ${
                          isActive
                            ? isLight
                              ? 'font-semibold text-zinc-950'
                              : 'font-semibold text-white'
                            : isLight
                              ? 'font-normal text-zinc-500 hover:text-zinc-950'
                              : 'font-normal text-zinc-500 hover:text-white'
                        }`}
                      >
                        <span>{isEn ? item.labelEn : item.labelEs}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rounded-full ${
                              isLight ? 'bg-zinc-950' : 'bg-white'
                            }`}
                          />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div>
                <a
                  href={getRouteHref('cotizar')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateHomeToRoute('cotizar');
                  }}
                  className={`inline-flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isLight
                      ? 'border-zinc-950 text-zinc-950 hover:bg-zinc-950 hover:text-white'
                      : 'border-white/20 text-white hover:bg-white hover:text-zinc-950'
                  }`}
                >
                  <span>{isEn ? 'Quote project' : 'Cotizar proyecto'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Minimalist Support & Legal Footer inside Menu */}
            <div
              className={`mt-10 border-t pt-6 flex flex-col gap-2.5 text-xs ${
                isLight ? 'border-zinc-200' : 'border-white/[0.08]'
              }`}
            >
              <a
                href={getRouteHref('garantia-y-mantenimiento')}
                onClick={(e) => {
                  e.preventDefault();
                  openWarrantyPage();
                }}
                className={`w-fit transition-colors ${
                  activeRoute === 'garantia-y-mantenimiento'
                    ? isLight
                      ? 'text-zinc-950 font-medium'
                      : 'text-white font-medium'
                    : isLight
                      ? 'text-zinc-500 hover:text-zinc-950'
                      : 'text-zinc-500 hover:text-white'
                }`}
              >
                {isEn ? 'Warranty & fix pricing' : 'Garantía y costos de ajustes'}
              </a>
              <a
                href={getRouteHref('terminos-y-condiciones')}
                onClick={(e) => {
                  e.preventDefault();
                  openLegalPage('terms');
                }}
                className={`w-fit transition-colors ${
                  activeRoute === 'terminos-y-condiciones'
                    ? isLight
                      ? 'text-zinc-950 font-medium'
                      : 'text-white font-medium'
                    : isLight
                      ? 'text-zinc-500 hover:text-zinc-950'
                      : 'text-zinc-500 hover:text-white'
                }`}
              >
                {isEn ? 'Terms & Conditions' : 'Términos y condiciones'}
              </a>
              <a
                href={getRouteHref('politica-de-privacidad')}
                onClick={(e) => {
                  e.preventDefault();
                  openLegalPage('privacy');
                }}
                className={`w-fit transition-colors ${
                  activeRoute === 'politica-de-privacidad'
                    ? isLight
                      ? 'text-zinc-950 font-medium'
                      : 'text-white font-medium'
                    : isLight
                      ? 'text-zinc-500 hover:text-zinc-950'
                      : 'text-zinc-500 hover:text-white'
                }`}
              >
                {isEn ? 'Privacy Policy' : 'Política de privacidad'}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <main
        className={
          showSplash
            ? `transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                heroRevealed ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-95'
              }`
            : ''
        }
      >
        {activePage === 'portfolio' ? (
          <PortfolioPage
            onBackHome={() => navigateHomeToRoute('inicio')}
            onSelectProject={setSelectedProject}
            onQuoteProject={scrollToQuoteWithType}
          />
        ) : activePage === 'warranty' ? (
          <SupportWarrantyPage
            onBackHome={() => navigateHomeToRoute('inicio')}
            onOpenLegal={openLegalPage}
            onRequestQuote={() => navigateHomeToRoute('cotizar')}
          />
        ) : activePage === 'terms' || activePage === 'privacy' ? (
          <LegalPage
            type={activePage}
            onBackHome={() => navigateHomeToRoute('inicio')}
            onSwitchLegal={openLegalPage}
            onOpenWarranty={openWarrantyPage}
          />
        ) : activePage === 'logos' ? (
          <LogosPage onBackHome={() => navigateHomeToRoute('inicio')} />
        ) : activePage === 'not-found' ? (
          <NotFoundPage onBackHome={() => navigateHomeToRoute('inicio')} />
        ) : (
          <>
            {/* Hero Interactive 3D Portfolio Carousel */}
            <HeroCarousel
              onOpenPortfolio={openPortfolioPage}
              onQuoteClick={() => navigateHomeToRoute('cotizar')}
            />

        {/* Technology Marquee: Trabajamos con Las Mejores Tecnologías */}
        <PlatformMarquee />

        {/* Seamless Architectural Gradient Transition from Black Hero to White Editorial Body */}
        <SectionTransition />

        {/* Qué hacemos + Proceso + Proyecto a medida */}
        <ServicesSection onSelectQuoteType={scrollToQuoteWithType} />

        {/* Quiénes Somos — Historia y Principios de Apollo Studio */}
        <AboutSection />

        {/* Por qué elegirnos — Open Hairline Metric Strip on Tonal Band */}
        <section
          id="diferencial"
          className={`relative py-18 sm:py-24 lg:py-28 border-y overflow-hidden transition-colors duration-200 ${
            isLight
              ? 'bg-[#f2f2f5] border-zinc-200/90 text-zinc-950'
              : 'bg-[#0d0d11] border-white/[0.07] text-zinc-100'
          }`}
        >
          {!isLight && (
            <div
              aria-hidden="true"
              className="desktop-band-grid pointer-events-none hidden lg:block absolute inset-0 opacity-70"
            />
          )}
          <div className="relative mx-auto max-w-6xl px-6">
            <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p
                  className={`text-xs uppercase tracking-[0.22em] font-semibold mb-3 ${
                    isLight ? 'text-amber-700' : 'text-amber-400'
                  }`}
                >
                  {isEn ? 'Why choose us' : 'Por qué elegirnos'}
                </p>
                <h2
                  className={`text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.08] ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                  style={{ textWrap: 'balance' }}
                >
                  {isEn ? 'Measurable standards in every delivery' : 'Estándares medibles en cada entrega'}
                </h2>
              </div>
            </div>

            <div
              className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y divide-y sm:divide-y-0 lg:divide-x ${
                isLight
                  ? 'border-zinc-300/90 divide-zinc-300/90'
                  : 'border-white/[0.1] divide-white/[0.1]'
              }`}
            >
              {DIFFERENTIATORS.map((item, idx) => {
                const translated = isEn ? EN_DIFFERENTIATORS[item.label] : undefined;
                const metric = translated?.metric ?? item.metric;
                const label = translated?.label ?? item.label;
                const detail = translated?.detail ?? item.detail;
                return (
                  <div
                    key={item.label}
                    className={`py-8 sm:py-9 px-0 sm:px-6 lg:first:pl-0 lg:last:pr-0 flex flex-col justify-between gap-6 ${
                      idx === 2 ? 'sm:border-t lg:border-t-0' : ''
                    } ${idx === 3 ? 'sm:border-t lg:border-t-0' : ''} ${
                      isLight ? 'sm:border-zinc-300/90' : 'sm:border-white/[0.1]'
                    }`}
                  >
                    <div
                      className={`text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight font-mono tabular-nums leading-none ${
                        idx === 0
                          ? isLight
                            ? 'text-amber-700'
                            : 'text-amber-400'
                          : isLight
                            ? 'text-zinc-950'
                            : 'text-white'
                      }`}
                    >
                      {metric}
                    </div>
                    <div className="space-y-2">
                      <div
                        className={`text-sm sm:text-base font-bold tracking-tight text-balance ${
                          isLight ? 'text-zinc-900' : 'text-zinc-100'
                        }`}
                      >
                        {label}
                      </div>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isLight ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        {detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Preguntas Frecuentes — Asymmetric Editorial 12-Column Split */}
        <section
          id="faq"
          className={`py-20 sm:py-24 lg:py-28 transition-colors duration-200 ${
            isLight ? 'bg-[#fafafa] text-zinc-950' : 'bg-[#080809] text-zinc-100'
          }`}
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Sticky Column: Heading + Studio Photo */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
                <div>
                  <p
                    className={`text-xs uppercase tracking-[0.22em] font-semibold mb-3 ${
                      isLight ? 'text-amber-700' : 'text-amber-400'
                    }`}
                  >
                    {isEn ? 'Frequently asked questions' : 'Preguntas frecuentes'}
                  </p>
                  <h2
                    className={`text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.06] ${
                      isLight ? 'text-zinc-950' : 'text-white'
                    }`}
                    style={{ textWrap: 'balance' }}
                  >
                    {isEn ? 'Direct answers before starting' : 'Respuestas directas antes de empezar'}
                  </h2>
                </div>

                <div
                  className={`aspect-[16/10] overflow-hidden rounded-[26px] border ${
                    isLight
                      ? 'border-zinc-200/90 shadow-[0_18px_40px_rgba(0,0,0,0.06)]'
                      : 'border-white/[0.1] shadow-[0_20px_50px_rgba(0,0,0,0.45)]'
                  }`}
                >
                  <ParallaxImage
                    src={faqDeskImg}
                    alt={
                      isEn
                        ? 'Team answering client questions together around a tablet and laptop'
                        : 'Equipo resolviendo dudas de un proyecto frente a tablet y laptop'
                    }
                    intensity={16}
                    imgClassName="object-[50%_22%]"
                  />
                </div>
              </div>

              {/* Right Column: Hairline Accordion + Direct Question Card */}
              <div className="lg:col-span-7 space-y-10">
                <div
                  className={`divide-y border-y ${
                    isLight
                      ? 'divide-zinc-200/90 border-zinc-200/90'
                      : 'divide-white/[0.09] border-white/[0.09]'
                  }`}
                >
                  {(isEn ? EN_FAQS : FAQS).map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={faq.question} className="group">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className={`flex w-full items-center justify-between gap-5 py-6 text-left text-base sm:text-lg font-semibold tracking-tight transition-colors cursor-pointer ${
                            isLight
                              ? 'text-zinc-950 hover:text-zinc-700'
                              : isOpen
                                ? 'text-amber-300'
                                : 'text-white hover:text-zinc-200'
                          }`}
                        >
                          <span className="text-balance">{faq.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                              isLight
                                ? isOpen
                                  ? 'rotate-180 text-zinc-950'
                                  : 'text-zinc-500'
                                : isOpen
                                  ? 'rotate-180 text-amber-400'
                                  : 'text-zinc-400'
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div
                            className={`pb-6 pr-8 text-sm sm:text-[15px] leading-relaxed text-pretty ${
                              isLight ? 'text-zinc-600' : 'text-zinc-300'
                            }`}
                          >
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Tarjeta de duda personalizada */}
                <div
                  className={`float-card rounded-[28px] border p-6 sm:p-8 ${
                    isLight
                      ? 'bg-white border-zinc-200/90 shadow-[0_18px_48px_rgba(0,0,0,0.05)]'
                      : 'bg-gradient-to-br from-[#16161d] to-[#0e0e12] border-white/[0.12] shadow-[0_20px_54px_rgba(0,0,0,0.45)]'
                  }`}
                >
                  {customSubmitted ? (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                            isLight ? 'bg-zinc-950 text-white' : 'bg-amber-400 text-zinc-950'
                          }`}
                        >
                          <Check className="h-4 w-4" />
                        </div>
                        <div>
                          <h3
                            className={`text-base font-semibold ${
                              isLight ? 'text-zinc-950' : 'text-white'
                            }`}
                          >
                            {isEn ? 'Question sent' : 'Duda enviada'}
                          </h3>
                          <p
                            className={`mt-1 text-xs sm:text-sm ${
                              isLight ? 'text-zinc-600' : 'text-zinc-400'
                            }`}
                          >
                            {isEn ? (
                              <>
                                We will reply to{' '}
                                <span className={isLight ? 'text-zinc-900 font-medium' : 'text-zinc-200'}>
                                  {customContact}
                                </span>{' '}
                                within 24 hours.
                              </>
                            ) : (
                              <>
                                Te responderemos a{' '}
                                <span className={isLight ? 'text-zinc-900 font-medium' : 'text-zinc-200'}>
                                  {customContact}
                                </span>{' '}
                                en menos de 24 horas.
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
                        className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors self-start sm:self-center shrink-0 cursor-pointer ${
                          isLight
                            ? 'bg-zinc-50 border-zinc-300 text-zinc-800 hover:text-zinc-950 hover:border-zinc-400'
                            : 'bg-[#080809] border-white/15 text-zinc-200 hover:text-white'
                        }`}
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
                        <h3
                          className={`text-base sm:text-lg font-bold tracking-tight ${
                            isLight ? 'text-zinc-950' : 'text-white'
                          }`}
                        >
                          {isEn ? 'Have a custom question?' : '¿Tienes una duda personalizada?'}
                        </h3>
                        <p
                          className={`mt-1 text-xs sm:text-sm ${
                            isLight ? 'text-zinc-600' : 'text-zinc-400'
                          }`}
                        >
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
                        className={`w-full rounded-2xl px-4 py-3 text-sm border focus:outline-none resize-none ${
                          isLight
                            ? 'bg-zinc-50 text-zinc-950 placeholder:text-zinc-400 border-zinc-200 focus:border-zinc-950'
                            : 'bg-[#09090c] text-white placeholder:text-zinc-500 border-white/[0.1] focus:border-amber-400/60'
                        }`}
                      />

                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="text"
                          value={customContact}
                          onChange={(e) => setCustomContact(e.target.value)}
                          placeholder={isEn ? 'Your email or WhatsApp' : 'Tu correo o WhatsApp'}
                          className={`flex-1 rounded-2xl px-4 py-3 text-sm border focus:outline-none ${
                            isLight
                              ? 'bg-zinc-50 text-zinc-950 placeholder:text-zinc-400 border-zinc-200 focus:border-zinc-950'
                              : 'bg-[#09090c] text-white placeholder:text-zinc-500 border-white/[0.1] focus:border-amber-400/60'
                          }`}
                        />
                        <LiquidGlassButton
                          type="submit"
                          enabled={!isLight}
                          className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isLight
                              ? 'border border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                              : 'text-white'
                          }`}
                        >
                          <span>{isEn ? 'Send question' : 'Enviar duda'}</span>
                          <Send className="h-3.5 w-3.5" />
                        </LiquidGlassButton>
                      </div>

                      {customError && (
                        <p
                          role="alert"
                          className={`text-xs ${isLight ? 'text-rose-600' : 'text-rose-400'}`}
                        >
                          {customError}
                        </p>
                      )}
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Formulario de Cotización */}
        <QuoteSection preselectedTypeId={preselectedQuoteType} />
          </>
        )}
      </main>

      {/* Grounded Footer with Subtle Top Separation */}
      <footer
        className={`border-t py-16 sm:py-20 transition-colors duration-200 ${
          isLight
            ? 'bg-[#f4f4f6] border-zinc-200/90 text-zinc-950'
            : 'bg-[#050506] border-white/[0.08] text-zinc-100'
        }`}
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-10">
            {/* Column 1: Brand & Direct Contact */}
            <div className="sm:col-span-6 flex items-start gap-3.5">
              <img
                src={`${import.meta.env.BASE_URL}assets/apollo-logo-mark.png?v=9`}
                alt="Logotipo Apollo Studio Tegucigalpa"
                className="h-8 w-auto object-contain shrink-0 mt-0.5"
              />
              <div>
                <span className="font-serif text-lg font-semibold text-amber-400">
                  Apollo Studio
                </span>
                <div
                  className={`mt-3 flex flex-col gap-2.5 text-xs ${
                    isLight ? 'text-zinc-600' : 'text-zinc-400'
                  }`}
                >
                  <div className="flex flex-col gap-2.5 pt-1">
                    <a
                      href="mailto:contacto@apollostudiohn.com"
                      className={`inline-flex items-center gap-2 transition-colors w-fit ${
                        isLight ? 'text-zinc-600 hover:text-zinc-950' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Mail className="h-4 w-4 shrink-0" />
                      <span>contacto@apollostudiohn.com</span>
                    </a>
                    <a
                      href="https://www.instagram.com/apollostudiohn/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 transition-colors w-fit ${
                        isLight ? 'text-zinc-600 hover:text-zinc-950' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <svg
                        className="h-4 w-4 shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                      <span>Instagram @apollostudiohn</span>
                    </a>
                    <a
                      href="https://www.tiktok.com/@apollostudiohn"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 transition-colors w-fit ${
                        isLight ? 'text-zinc-600 hover:text-zinc-950' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <svg
                        className="h-4 w-4 shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                      </svg>
                      <span>TikTok @apollostudiohn</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Pages */}
            <div className="sm:col-span-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-500 font-semibold">
                {isEn ? 'Pages' : 'Páginas'}
              </p>
              <nav
                aria-label={isEn ? 'Footer navigation' : 'Navegación del pie de página'}
                className={`mt-3 flex flex-col gap-2 text-xs ${
                  isLight ? 'text-zinc-700' : 'text-zinc-300'
                }`}
              >
                <a
                  href={getRouteHref('inicio')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateHomeToRoute('inicio');
                  }}
                  className={`transition-colors w-fit ${
                    isLight ? 'hover:text-zinc-950' : 'hover:text-white'
                  }`}
                >
                  {isEn ? 'Home' : 'Inicio'}
                </a>
                <a
                  href={getRouteHref('portfolio')}
                  onClick={(e) => {
                    e.preventDefault();
                    openPortfolioPage();
                  }}
                  className={`transition-colors w-fit ${
                    isLight ? 'hover:text-zinc-950' : 'hover:text-white'
                  }`}
                >
                  Portfolio
                </a>
                <a
                  href={getRouteHref('servicios')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateHomeToRoute('servicios');
                  }}
                  className={`transition-colors w-fit ${
                    isLight ? 'hover:text-zinc-950' : 'hover:text-white'
                  }`}
                >
                  {isEn ? 'Services' : 'Servicios'}
                </a>
                <a
                  href={getRouteHref('quienes-somos')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateHomeToRoute('quienes-somos');
                  }}
                  className={`transition-colors w-fit ${
                    isLight ? 'hover:text-zinc-950' : 'hover:text-white'
                  }`}
                >
                  {isEn ? 'About' : 'Quiénes somos'}
                </a>
                <a
                  href={getRouteHref('cotizar')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateHomeToRoute('cotizar');
                  }}
                  className={`transition-colors w-fit ${
                    isLight ? 'hover:text-zinc-950' : 'hover:text-white'
                  }`}
                >
                  {isEn ? 'Quote' : 'Cotizar'}
                </a>
              </nav>
            </div>

            {/* Column 3: Support & Legal */}
            <div className="sm:col-span-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-500 font-semibold">
                {isEn ? 'Support & legal' : 'Soporte y legal'}
              </p>
              <nav
                aria-label={isEn ? 'Support and legal links' : 'Enlaces de soporte y legales'}
                className={`mt-3 flex flex-col gap-2 text-xs ${
                  isLight ? 'text-zinc-600' : 'text-zinc-400'
                }`}
              >
                <a
                  href={getRouteHref('garantia-y-mantenimiento')}
                  onClick={(e) => {
                    e.preventDefault();
                    openWarrantyPage();
                  }}
                  className={`transition-colors w-fit ${
                    isLight ? 'hover:text-zinc-950' : 'hover:text-white'
                  }`}
                >
                  {isEn ? 'Warranty & fix pricing' : 'Garantía y costos de ajustes'}
                </a>
                <a
                  href={getRouteHref('terminos-y-condiciones')}
                  onClick={(e) => {
                    e.preventDefault();
                    openLegalPage('terms');
                  }}
                  className={`transition-colors w-fit ${
                    isLight ? 'hover:text-zinc-950' : 'hover:text-white'
                  }`}
                >
                  {isEn ? 'Terms & Conditions' : 'Términos y condiciones'}
                </a>
                <a
                  href={getRouteHref('politica-de-privacidad')}
                  onClick={(e) => {
                    e.preventDefault();
                    openLegalPage('privacy');
                  }}
                  className={`transition-colors w-fit ${
                    isLight ? 'hover:text-zinc-950' : 'hover:text-white'
                  }`}
                >
                  {isEn ? 'Privacy Policy' : 'Política de privacidad'}
                </a>
              </nav>
            </div>
          </div>

          <div className="mt-10 text-xs text-zinc-500">
            © 2026 Apollo Studio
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
