export type ProjectId =
  | 'steel-home'
  | 'franco-ligue'
  | 'apple-web'
  | 'porsche-web'
  | 'rolex-web'
  | 'spotify-web';

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  detail: string;
}

export interface PortfolioProject {
  id: ProjectId;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  client: string;
  domain: string;
  liveUrl?: string;
  summary: string;
  statusLabel: string;
  deliverables: string[];
  quoteTypeId: string;
  accentHex: string;
  surfaceGradient: string;

  // Optional factual details (only populated when verified)
  keyFeatures?: ProjectFeature[];
  techStack?: string[];
  metrics?: ProjectMetric[];
  problemDetailed?: {
    headline: string;
    description: string;
    painPoints: string[];
  };
  solutionDetailed?: {
    headline: string;
    description: string;
    strategyPoints: string[];
  };
  timeline?: string;
  clientQuote?: {
    text: string;
    author: string;
    role: string;
  };
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'steel-home',
    title: 'Steel Home Honduras',
    subtitle: 'Construcción liviana con Steel Framing System',
    category: 'Construcción · Sitio Corporativo',
    year: '2026',
    client: 'Steel Home Honduras S de RL',
    domain: 'steelhomehnd.net',
    liveUrl: 'https://www.steelhomehnd.net/',
    summary:
      'Sitio web corporativo para Steel Home Honduras S de RL enfocado en construcción liviana con sistema Steel Framing, con secciones de inicio, sobre nosotros, portafolio de obras, preguntas frecuentes y contacto directo.',
    statusLabel: 'Sitio activo · En línea',
    deliverables: [
      'Portada principal de construcción liviana con Steel Framing System',
      'Sección Sobre Nosotros para presentación de la empresa',
      'Sección Portafolio para exhibir obras y proyectos',
      'Sección de Preguntas Frecuentes',
      'Sección Contáctanos para consultas directas',
    ],
    quoteTypeId: 'corporativo',
    accentHex: '#d4a359',
    surfaceGradient: 'from-[#1a1815] via-[#101012] to-[#080809]',
    keyFeatures: [
      {
        title: 'Inicio y propuesta constructiva',
        description:
          'Portada enfocada en construcción liviana con Steel Framing System en Honduras.',
      },
      {
        title: 'Sobre Nosotros',
        description:
          'Presentación institucional de Steel Home Honduras S de RL.',
      },
      {
        title: 'Portafolio de proyectos',
        description:
          'Espacio dedicado para mostrar trabajos y estructuras ejecutadas en acero.',
      },
      {
        title: 'Preguntas Frecuentes y Contacto',
        description:
          'Resolución de dudas clave y canal directo desde la sección Contáctanos.',
      },
    ],
    problemDetailed: {
      headline: 'Presentar de forma clara el sistema constructivo Steel Framing en Honduras',
      description:
        'Dar a conocer una alternativa de construcción liviana en acero requiere explicar en qué consiste el sistema, presentar a la empresa y mostrar sus obras en un solo sitio ordenado.',
      painPoints: [
        'Comunicar de entrada qué es la construcción liviana con Steel Framing System y su enfoque en Honduras.',
        'Reunir en un mismo lugar la presentación institucional, el portafolio de proyectos y las preguntas frecuentes.',
        'Ofrecer una vía de contacto visible desde cualquier punto de la navegación.',
      ],
    },
    solutionDetailed: {
      headline: 'Sitio web corporativo estructurado por secciones informativas y contacto directo',
      description:
        'Se desarrolló el sitio web corporativo de Steel Home Honduras S de RL con una portada centrada en el sistema constructivo y navegación directa hacia cada sección clave.',
      strategyPoints: [
        'Portada principal enfocada en construcción liviana con Steel Framing System en Honduras.',
        'Navegación superior con acceso a Inicio, Sobre Nosotros, Portafolio y Preguntas Frecuentes.',
        'Sección Contáctanos integrada en el menú principal para atender consultas de proyectos.',
      ],
    },
  },
  {
    id: 'franco-ligue',
    title: 'UEFA Franco Ligue',
    subtitle: 'Temporada 2026',
    category: 'Plataforma Web Deportiva',
    year: '2026',
    client: 'Franco Ligue',
    domain: 'franco-ligue.netlify.app',
    liveUrl: 'https://franco-ligue.netlify.app/',
    summary:
      'Plataforma web para la Temporada 2026 de Franco Ligue con tabla de clasificación en nube en vivo, jornadas, estadísticas, plantillas, cruces oficiales de semifinales y panel de administración.',
    statusLabel: 'Sitio activo · En línea',
    deliverables: [
      'Tabla de clasificación con sistema de puntos y zonas de semifinales',
      'Secciones de Clasificación, Jornadas, Estadísticas y Plantillas',
      'Cruces oficiales de semifinales y final actualizados según tabla',
      'Modo espectador, nube en vivo y panel Admin',
      'Selector entre modo oscuro y claro',
    ],
    quoteTypeId: 'amedida',
    accentHex: '#3b82f6',
    surfaceGradient: 'from-[#040814] via-[#061233] to-[#02050d]',
    keyFeatures: [
      {
        title: 'Tabla de Clasificación',
        description:
          'Posiciones de fase regular (PJ, G, E, P, DG, PTS), racha de resultados y zonas de clasificación a semifinales.',
      },
      {
        title: 'Cruces Oficiales de Semifinales y Final',
        description:
          'Llaves actualizadas automáticamente según la clasificación (1° vs 4° y 2° vs 3°).',
      },
      {
        title: 'Jornadas, Estadísticas y Plantillas',
        description:
          'Navegación por pestañas para consultar calendario, cifras y equipos del torneo.',
      },
      {
        title: 'Modo Espectador y Admin',
        description:
          'Vista pública en vivo para jugadores y aficionados junto a acceso administrativo del torneo.',
      },
    ],
    problemDetailed: {
      headline: 'Centralizar el seguimiento en vivo de la Temporada 2026 en un solo portal',
      description:
        'Seguir una liga con fase regular, puntuación propia, racha de partidos, plantillas y cruces eliminatorios se vuelve confuso cuando los datos están dispersos o no se reflejan al momento.',
      painPoints: [
        'Mantener actualizada la tabla de posiciones (PJ, G, E, P, DG, PTS) y distinguir entre puestos de semifinales (1° – 4°) y descalificados (5° – 7°).',
        'Reunir en una misma interfaz las jornadas, estadísticas y plantillas de los 7 clubes del torneo.',
        'Reflejar los cruces oficiales de semifinales y final de acuerdo con el orden de la clasificación.',
      ],
    },
    solutionDetailed: {
      headline: 'Plataforma web deportiva en vivo con modo espectador y panel de administración',
      description:
        'Se creó la plataforma web de UEFA Franco Ligue para la Temporada 2026 con datos en nube en vivo, navegación por pestañas y administración integrada.',
      strategyPoints: [
        'Tabla de clasificación en vivo con sistema de puntuación (3 pts victoria, 2 pts empate, 1 pt derrota), racha reciente y zonas de clasificación.',
        'Navegación por pestañas para Clasificación, Jornadas, Estadísticas y Plantillas, además de los cruces oficiales de semifinales y final.',
        'Modo Espectador con Nube en Vivo para el público, selector de tema claro/oscuro y acceso Admin para gestionar el torneo.',
      ],
    },
  },
];

export const HERO_CAROUSEL_PROJECTS: PortfolioProject[] = [
  {
    id: 'apple-web',
    title: 'Apple',
    subtitle: 'AirPods Pro 3 · apple.com',
    category: 'Hardware E-Commerce · Minimalismo',
    year: '2026',
    client: 'Apple Inc.',
    domain: 'apple.com/shop/buy-airpods/airpods-pro-3',
    summary:
      'Referencia visual de diseño minimalista sobre fondo oscuro para presentación de producto y compra directa.',
    statusLabel: 'Referencia visual',
    deliverables: [
      'Portada 16:9 de alto contraste sobre negro puro',
      'Barra superior minimalista por línea de producto',
      'Botón de compra directa y especificaciones claras',
      'Adaptación fluida entre escritorio y móvil',
    ],
    quoteTypeId: 'ecommerce',
    accentHex: '#0071e3',
    surfaceGradient: 'from-[#141416] via-[#09090b] to-[#000000]',
  },
  PORTFOLIO_PROJECTS[0],
  {
    id: 'porsche-web',
    title: 'Porsche',
    subtitle: '911 GT3 · porsche.com',
    category: 'Automotriz de Lujo · Editorial',
    year: '2026',
    client: 'Porsche',
    domain: 'porsche.com',
    summary:
      'Referencia visual editorial automotriz con protagonismo fotográfico y navegación limpia.',
    statusLabel: 'Referencia visual',
    deliverables: [
      'Hero de producto de alto impacto sobre fondo limpio',
      'Selector interactivo de variantes de carrocería',
      'Integración directa con configurador de modelos',
    ],
    quoteTypeId: 'corporativo',
    accentHex: '#d5001c',
    surfaceGradient: 'from-[#2a1215] via-[#140d0e] to-[#080809]',
  },
  {
    id: 'rolex-web',
    title: 'Rolex',
    subtitle: 'Alta relojería · rolex.com',
    category: 'Lujo & Artesanía · Editorial',
    year: '2026',
    client: 'Rolex',
    domain: 'rolex.com',
    summary:
      'Referencia visual de sobriedad tipográfica y fotografía macro de detalle.',
    statusLabel: 'Referencia visual',
    deliverables: [
      'Cabecera simétrica minimalista con emblema de marca',
      'Fotografía macro protagonista a ancho completo',
      'Selector limpio de modelos y colecciones',
    ],
    quoteTypeId: 'corporativo',
    accentHex: '#006039',
    surfaceGradient: 'from-[#0d241a] via-[#0c1410] to-[#080809]',
  },
  {
    id: 'spotify-web',
    title: 'Spotify',
    subtitle: 'Web Player oficial · spotify.com',
    category: 'App Web · Entretenimiento',
    year: '2026',
    client: 'Spotify',
    domain: 'open.spotify.com',
    summary:
      'Referencia visual de interfaz oscura modular para aplicaciones web de catálogo.',
    statusLabel: 'Referencia visual',
    deliverables: [
      'Panel lateral de navegación y biblioteca personal',
      'Encabezado degradado dinámico según portada activa',
      'Listado ordenado de elementos con barra de control',
    ],
    quoteTypeId: 'amedida',
    accentHex: '#1db954',
    surfaceGradient: 'from-[#0d2415] via-[#0b130e] to-[#080809]',
  },
  PORTFOLIO_PROJECTS[1],
];

export interface ServiceItem {
  number: string;
  tag: string;
  duration: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  quoteTypeId: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    tag: 'Sitios y tiendas',
    duration: '1 – 3 sem.',
    title: 'Diseño y Desarrollo Web',
    description: 'Sitios rápidos y claros enfocados en convertir visitas en clientes.',
    highlights: [
      'Mapa de navegación y arquitectura de contenidos',
      'Diseño visual completo para escritorio y móvil',
      'Desarrollo frontend en React / TypeScript',
      'Optimización de rendimiento y SEO técnico',
    ],
    ctaLabel: 'Solicitar Diseño Web',
    quoteTypeId: 'corporativo',
  },
  {
    number: '02.',
    tag: 'iOS y Android',
    duration: '2 – 5 sem.',
    title: 'Apps Móviles',
    description: 'Aplicaciones móviles intuitivas, ágiles y listas para uso diario.',
    highlights: [
      'Flujos de usuario y prototipos navegables',
      'Diseño de interfaces iOS (HIG) y Android (Material)',
      'Estados vacíos, carga, error y microinteracciones',
      'Especificaciones listas para desarrollo nativo',
    ],
    ctaLabel: 'Solicitar App Móvil',
    quoteTypeId: 'appmovil',
  },
  {
    number: '03.',
    tag: 'Identidad visual',
    duration: '1 – 3 sem.',
    title: 'Sistemas de Diseño',
    description: 'Guías visuales claras con modo claro y oscuro consistentes.',
    highlights: [
      'Auditoría de interfaces existentes',
      'Tokens de color, tipografía y espaciado',
      'Catálogo de componentes accesibles WCAG AA',
      'Guía de gobierno y mantenimiento continuo',
    ],
    ctaLabel: 'Solicitar Sistema de Diseño',
    quoteTypeId: 'amedida',
  },
  {
    number: '04.',
    tag: 'Optimización',
    duration: '1 sem.',
    title: 'Auditoría UX',
    description: 'Detectamos fricciones en tu web o app para mejorar conversión.',
    highlights: [
      'Evaluación heurística y pruebas de usabilidad',
      'Análisis de embudos y puntos de abandono',
      'Rediseño de pantallas críticas de conversión',
      'Hoja de ruta técnica por prioridades',
    ],
    ctaLabel: 'Solicitar Auditoría UX',
    quoteTypeId: 'landing',
  },
];

export interface ProcessStage {
  id: string;
  number: string;
  label: string;
  duration: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: '01',
    number: '01.',
    label: 'Formulario y brief',
    duration: '< 24 horas',
    title: 'Revisión del formulario y brief',
    description:
      'Primero revisamos el formulario que llenaste en el cotizador (rubro, funciones y colores) y en menos de 24 h conversamos en un brief 1 a 1 para aterrizar cada detalle.',
    deliverables: [
      'Revisión de tu formulario, estilo elegido y notas del cotizador',
      'Sesión de briefing 1 a 1 para discutir objetivos y referencias',
      'Alcance definitivo, tiempo estimado y presupuesto sin sorpresas',
    ],
  },
  {
    id: '02',
    number: '02.',
    label: 'Propuesta y diseño',
    duration: '3 – 6 días',
    title: 'Propuesta y diseño',
    description:
      'Convertimos la idea inicial en una propuesta visual completa para computadora y celular antes de empezar a programar.',
    deliverables: [
      'Estructura de pantallas y flujo de conversión o reservas',
      'Diseño visual a medida con tu marca, tipografía y fotografías',
      'Ronda de revisión para validar cada pantalla antes de aprobar',
    ],
  },
  {
    id: '03',
    number: '03.',
    label: 'Desarrollo y ajustes',
    duration: '1 – 3 sem.',
    title: 'Desarrollo y ajustes',
    description:
      'Programamos desde cero sin plantillas, te enviamos enlaces en vivo para que pruebes desde tu teléfono y afinamos los últimos ajustes.',
    deliverables: [
      'Código limpio a la medida rápido, seguro y listo para Google',
      'Enlaces de prueba en vivo para validar directamente en celular',
      'Rondas de ajustes finales y pruebas en móvil y escritorio',
    ],
  },
  {
    id: '04',
    number: '04.',
    label: 'Entrega y soporte',
    duration: 'Lanzamiento',
    title: 'Entrega y soporte',
    description:
      'Publicamos en tu dominio, te entregamos accesos y código 100% a tu nombre sin mensualidades obligatorias y seguimos disponibles para soporte.',
    deliverables: [
      'Publicación en tu dominio con SEO base y velocidad óptima',
      'Código, cuentas y accesos 100% bajo tu control',
      'Acompañamiento post-lanzamiento y soporte directo',
    ],
  },
];

export interface Differentiator {
  metric: string;
  label: string;
  detail: string;
}

export const DIFFERENTIATORS: Differentiator[] = [
  {
    metric: '< 1.2s',
    label: 'Carga veloz',
    detail: 'Optimizado para redes móviles.',
  },
  {
    metric: '0%',
    label: 'Plantillas',
    detail: 'Diseño e ingeniería desde cero.',
  },
  {
    metric: '95+',
    label: 'SEO y rendimiento',
    detail: 'Estructura limpia lista para Google.',
  },
  {
    metric: '1 a 1',
    label: 'Trato directo',
    detail: 'Sin intermediarios.',
  },
];

export interface QuoteProjectType {
  id: string;
  label: string;
  baseHnl: number;
  weeks: string;
  description: string;
}

export const QUOTE_PROJECT_TYPES: QuoteProjectType[] = [
  {
    id: 'landing',
    label: 'Landing page',
    baseHnl: 2200,
    weeks: '5–7 días',
    description: 'Una página directa para captar clientes y recibir mensajes.',
  },
  {
    id: 'corporativo',
    label: 'Página web',
    baseHnl: 3600,
    weeks: '1–2 sem.',
    description: 'Sitio para tu negocio con servicios, galería y contacto.',
  },
  {
    id: 'ecommerce',
    label: 'Tienda en línea',
    baseHnl: 5400,
    weeks: '2–3 sem.',
    description: 'Catálogo de productos, carrito, envíos y cobros.',
  },
  {
    id: 'amedida',
    label: 'App web o sistema',
    baseHnl: 7900,
    weeks: '2–4 sem.',
    description: 'Portal, panel interno o sistema de reservas a medida.',
  },
  {
    id: 'appmovil',
    label: 'App móvil',
    baseHnl: 10900,
    weeks: '4–6 sem.',
    description: 'Aplicación iOS y Android conectada a tu negocio.',
  },
];

export interface QuotePageScale {
  id: string;
  label: string;
  screens: string;
  extraHnl: number;
  note: string;
}

export const QUOTE_PAGE_SCALES: QuotePageScale[] = [
  {
    id: 'compacto',
    label: 'Esencial',
    screens: '1–3 vistas',
    extraHnl: 0,
    note: 'Para empezar sin rodeos.',
  },
  {
    id: 'crecimiento',
    label: 'Negocio',
    screens: '4–7 vistas',
    extraHnl: 900,
    note: 'Servicios o catálogo amplio.',
  },
  {
    id: 'escalable',
    label: 'Completo',
    screens: '8+ vistas',
    extraHnl: 1900,
    note: 'Múltiples secciones o flujos.',
  },
];

export interface QuoteDesignTier {
  id: string;
  label: string;
  multiplier: number;
  note: string;
}

export const QUOTE_DESIGN_TIERS: QuoteDesignTier[] = [
  {
    id: 'esencial',
    label: 'Minimalista',
    multiplier: 1,
    note: 'Limpio, rápido y directo.',
  },
  {
    id: 'editorial',
    label: 'Editorial & Motion',
    multiplier: 1.12,
    note: 'Diseño propio y animaciones.',
  },
  {
    id: 'flagship',
    label: 'Interactivo 3D',
    multiplier: 1.25,
    note: 'Experiencia visual avanzada.',
  },
];

export interface QuoteAddon {
  id: string;
  label: string;
  priceHnl: number;
  recommendedFor?: string[];
}

export const QUOTE_ADDONS: QuoteAddon[] = [
  {
    id: 'whatsapp',
    label: 'Botón y flujo a WhatsApp',
    priceHnl: 400,
    recommendedFor: ['landing', 'corporativo', 'ecommerce'],
  },
  {
    id: 'seo',
    label: 'SEO local y Google Maps',
    priceHnl: 600,
    recommendedFor: ['landing', 'corporativo'],
  },
  {
    id: 'copy',
    label: 'Redacción comercial',
    priceHnl: 700,
    recommendedFor: ['landing', 'corporativo'],
  },
  {
    id: 'reservas',
    label: 'Agenda de citas o reservas',
    priceHnl: 1100,
    recommendedFor: ['corporativo', 'amedida', 'appmovil'],
  },
  {
    id: 'pagos',
    label: 'Pagos con tarjeta en línea',
    priceHnl: 1400,
    recommendedFor: ['ecommerce', 'amedida', 'appmovil'],
  },
  {
    id: 'cms',
    label: 'Panel para editar contenido',
    priceHnl: 1500,
    recommendedFor: ['corporativo', 'ecommerce', 'amedida'],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: '¿Cómo es la forma de pago?',
    answer: '50% al iniciar y 50% contra entrega final en tu dominio.',
  },
  {
    question: '¿Qué necesito para empezar?',
    answer: 'Tu logotipo, qué ofrece tu negocio y referencias que te gusten.',
  },
  {
    question: '¿Tiene mensualidades obligatorias?',
    answer: 'No. El código, dominio y cuentas quedan 100% a tu nombre.',
  },
  {
    question: '¿Cuántas rondas de ajustes incluye?',
    answer: 'Dos rondas de ajustes durante diseño y revisión final antes de publicar.',
  },
  {
    question: '¿Puedo probarlo en celular antes de lanzar?',
    answer: 'Sí, te compartimos enlaces en vivo cada semana para validarlo en móvil.',
  },
];
