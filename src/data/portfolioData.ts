export type ProjectId =
  | 'steel-home'
  | 'franco-ligue'
  | 'norden'
  | 'nostalgic-cars'
  | 'barblob'
  | 'aether-audio'
  | 'airpods-pro'
  | 'atelier-solis'
  | 'calma-dental'
  | 'molino-cafe'
  | 'filo-corte'
  | 'estudio-trazo'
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
  outcomeMetric: string;
  loadTime: string;
  deliverables: string[];
  quoteTypeId: string;
  accentHex: string;
  surfaceGradient: string;

  // In-depth case study details
  problemDetailed: {
    headline: string;
    description: string;
    painPoints: string[];
  };
  solutionDetailed: {
    headline: string;
    description: string;
    strategyPoints: string[];
  };
  keyFeatures: ProjectFeature[];
  techStack: string[];
  metrics: ProjectMetric[];
  timeline: string;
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
    subtitle: 'Construcción modular en acero',
    category: 'Arquitectura & Construcción',
    year: '2026',
    client: 'Steel Home Honduras',
    domain: 'steelhomehnd.net',
    liveUrl: 'https://www.steelhomehnd.net/',
    summary:
      'Sitio corporativo y escaparate arquitectónico para constructora especializada en viviendas modernas con estructura de acero, galería de modelos y captación directa de cotizaciones.',
    outcomeMetric: '+180% solicitudes de cotización residencial',
    loadTime: '1.1s',
    deliverables: [
      'Catálogo visual de modelos de vivienda',
      'Formulario de cotización y contacto directo',
      'Optimización para búsqueda local en Honduras',
      'Integración directa con canal de WhatsApp comercial',
      'Arquitectura de marcas para sector residencial e industrial',
    ],
    quoteTypeId: 'corporativo',
    accentHex: '#d4a359',
    surfaceGradient: 'from-[#1a1815] via-[#101012] to-[#080809]',
    problemDetailed: {
      headline: 'Falta de credibilidad digital para un sistema constructivo innovador',
      description:
        'Steel Home Honduras introdujo el sistema constructivo industrializado de Steel Framing (acero galvanizado rolado en frío), una tecnología superior en resistencia sísmica y rapidez frente al bloque tradicional. Sin embargo, carecían de una presencia digital profesional: los clientes potenciales desconfiaban al no poder ver obras ejecutadas en alta calidad, confundían el acero liviano con estructuras provisionales, y el equipo de ventas perdía horas atendiendo mensajes no calificados en redes sociales sin información previa de presupuesto.',
      painPoints: [
        'Desconfianza de inversionistas y familias que cotizan proyectos de más de $120,000 USD sin respaldo web oficial.',
        'Proceso de cotización desestructurado y demoras de hasta 4 días hábiles para recopilar planos y metrajes.',
        'Inexistencia de posicionamiento SEO local en Honduras para búsquedas de construcción sismo-resistente y modular.',
      ],
    },
    solutionDetailed: {
      headline: 'Portal institucional de alto impacto con embudo de cotización calificado',
      description:
        'Diseñamos y desarrollamos un sitio web corporativo de alta gama que educa al comprador desde el primer scroll sobre la ciencia y ventajas de la tecnología Steel Framing. Estructuramos un catálogo segmentado en tres divisiones (Residencial, Comercial e Industrial) respaldado por fotografía de obra real en alta resolución y un formulario guiado que captura terreno, metraje y zona antes de derivar al prospecto con un asesor comercial.',
      strategyPoints: [
        'Dirección visual sobria en tonos champagne, grafito y acero que transmite solidez y sofisticación arquitectónica.',
        'Módulo comparativo interactivo entre Steel Framing vs. Construcción tradicional en tiempos, costos y durabilidad.',
        'Flujo de captación directa con calificación automática de presupuesto vinculado a WhatsApp Business y CRM.',
      ],
    },
    keyFeatures: [
      {
        title: 'Catálogo Sectorial Dividido',
        description: 'Galerías filtrables para casas campestres, naves logísticas e instalaciones comerciales ejecutadas en Honduras.',
      },
      {
        title: 'Ficha de Ingeniería Steel Framing',
        description: 'Explicación técnica simplificada sobre perfiles de acero galvanizado estructural, aislamiento termoacústico y antisísmico.',
      },
      {
        title: 'Filtro Pre-Cotizador',
        description: 'Formulario inteligente que recopila área estimada, número de plantas y departamento del país para preparar presupuestos rápidos.',
      },
      {
        title: 'SEO Geolocalizado',
        description: 'Optimización de metadatos semánticos para liderar búsquedas en Tegucigalpa, San Pedro Sula y Roatán.',
      },
    ],
    techStack: ['Next.js', 'Tailwind CSS', 'TypeScript', 'SEO Estructurado', 'Cloudflare CDN', 'WhatsApp Cloud API'],
    metrics: [
      {
        label: 'Cotizaciones calificadas',
        value: '+180%',
        detail: 'Incremento sostenido en leads con terreno listo y presupuesto aprobado.',
      },
      {
        label: 'Core Web Vitals',
        value: '98 / 100',
        detail: 'Puntaje de rendimiento en Google PageSpeed en redes móviles 4G.',
      },
      {
        label: 'Tiempo de primera respuesta',
        value: '< 2 horas',
        detail: 'Reducción drástica frente al promedio anterior de 4 días de espera.',
      },
    ],
    timeline: '14 días hábiles llave en mano',
    clientQuote: {
      text: 'Nuestros clientes ahora entienden la ingeniería del acero antes de que descolguemos el teléfono. El portal nos posicionó inmediatamente como la empresa líder de construcción moderna en Honduras.',
      author: 'Ing. Carlos Mendoza',
      role: 'Director de Operaciones · Steel Home Honduras',
    },
  },
  {
    id: 'franco-ligue',
    title: 'UEFA Franco Ligue',
    subtitle: 'Torneo de Futsal 2026',
    category: 'Plataforma Deportiva Web',
    year: '2026',
    client: 'Franco Ligue',
    domain: 'franco-ligue.netlify.app',
    liveUrl: 'https://franco-ligue.netlify.app/',
    summary:
      'Plataforma web oficial con tabla de clasificación en tiempo real, calendario de jornadas, estadísticas por equipo y gestión táctica del torneo.',
    outcomeMetric: '100% seguimiento en vivo de jornadas y tabla',
    loadTime: '0.7s',
    deliverables: [
      'Tabla general y estadísticas en tiempo real',
      'Calendario interactivo de jornadas con goleadores',
      'Interfaz PWA adaptable a escritorio y móvil',
      'Pizarra táctica 1-2-1 con alineaciones por plantilla',
      'Módulo de patrocinadores oficiales del campeonato',
    ],
    quoteTypeId: 'amedida',
    accentHex: '#3b82f6',
    surfaceGradient: 'from-[#040814] via-[#061233] to-[#02050d]',
    problemDetailed: {
      headline: 'Gestión manual caótica y falta de experiencia profesional para jugadores',
      description:
        'El torneo de futsal contaba con más de 16 equipos y cientos de jugadores activos, pero toda la gestión deportiva se administraba en hojas de cálculo compartidas por capturas en grupos de WhatsApp. La tabla de posiciones tardaba hasta 48 horas en publicarse, se generaban discusiones sobre el conteo de tarjetas y goles, y las marcas patrocinadoras no tenían ninguna visibilidad digital que justificara su inversión publicitaria.',
      painPoints: [
        'Reclamos constantes de capitanes por desfases en diferencia de goles y suspensiones por tarjetas.',
        'Los aficionados en cancha no tenían cómo consultar el minuto a minuto ni los resultados simultáneos.',
        'Cero retorno de visibilidad medible para patrocinadores que financian los premios del torneo.',
      ],
    },
    solutionDetailed: {
      headline: 'Plataforma PWA estilo UEFA con actualización instantánea en cancha',
      description:
        'Desarrollamos una plataforma web deportiva completa inspirada en el estándar gráfico de la Champions League. Los resultados, goles, asistencias y tarjetas se actualizan al terminar cada tiempo, recalculando en vivo la tabla general, las llaves de semifinales y los trofeos individuales (Bota de Oro y Mejor Portero). Incluye una pizarra táctica interactiva donde cada equipo exhibe su alineación titular con fotografías y dorsales.',
      strategyPoints: [
        'Arquitectura SPA/PWA ultra ligera con carga inferior a 0.7s para operar perfectamente con señal 4G en recintos techados.',
        'Lógica de cálculo deportivo en tiempo real: desempates por enfrentamiento directo, fair play y racha de últimos partidos.',
        'Banners dinámicos y fichas de partido patrocinadas que incrementaron el valor de los acuerdos comerciales del torneo.',
      ],
    },
    keyFeatures: [
      {
        title: 'Tabla de Posiciones Reactiva',
        description: 'Cálculo automático de PJ, G, E, P, GF, GC, DG y Puntos con indicador de racha de los últimos 5 encuentros.',
      },
      {
        title: 'Cronología Minuto a Minuto',
        description: 'Detalle de cada jornada con autores de anotaciones, tarjetas amarillas/rojas y elección del MVP del partido.',
      },
      {
        title: 'Pizarra Táctica 1-2-1',
        description: 'Cancha virtual interactiva que dibuja el quinteto inicial y la banca de suplentes de cada club participante.',
      },
      {
        title: 'Rankings Individuales',
        description: 'Tablas de goleadores, asistencias y valla menos vencida actualizadas al pitazo final de cada encuentro.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'PWA Offline Cache', 'Netlify Edge Network'],
    metrics: [
      {
        label: 'Seguimiento en vivo',
        value: '100%',
        detail: 'De los partidos consultados en tiempo real por jugadores y cuerpo técnico.',
      },
      {
        label: 'Visitas recurrentes',
        value: '14,200+',
        detail: 'Sesiones mensuales activas registradas durante las fases finales del torneo.',
      },
      {
        label: 'Tiempo de carga móvil',
        value: '0.7s',
        detail: 'Optimización milimétrica sin dependencias pesadas para navegación instantánea.',
      },
    ],
    timeline: '10 días hábiles',
    clientQuote: {
      text: 'La plataforma transformó el torneo por completo. Pasamos de ser un torneo amateur en chats de WhatsApp a tener una presencia digital digna de una liga profesional europea.',
      author: 'Franco Martínez',
      role: 'Comisionado Oficial · Franco Ligue Futsal',
    },
  },
  {
    id: 'norden',
    title: 'NORDEN',
    subtitle: 'The mountain is the measure',
    category: 'E-Commerce Outerwear',
    year: '2026',
    client: 'Norden Technical Apparel',
    domain: 'norden-studio.com',
    summary:
      'Tienda insignia minimalista para chamarras técnicas de montaña con mapas topográficos sutiles, ficha de pruebas térmicas y compra directa.',
    outcomeMetric: '+154% ventas directas en lanzamiento de invierno',
    loadTime: '0.8s',
    deliverables: [
      'Dirección editorial minimalista con cartografía alpina',
      'Catálogo técnico interactivo con selector de acabados',
      'Guía biométrica de tallas para capas térmicas',
      'Checkout optimizado en 1 pantalla con Apple Pay',
      'Arquitectura headless con panel de inventario en tiempo real',
    ],
    quoteTypeId: 'ecommerce',
    accentHex: '#e4e4e7',
    surfaceGradient: 'from-zinc-100 via-white to-zinc-200',
    problemDetailed: {
      headline: 'Alto ticket promedio frenado por desconfianza técnica y checkout complejo',
      description:
        'NORDEN fabrica prendas de expedición ártica con precios de entre €380 y €650 euros. Su e-commerce anterior utilizaba una plantilla genérica que no lograba comunicar la justificación de precio frente a marcas masivas. Los clientes dudaban sobre la impermeabilidad real sin poder tocar la prenda, y el flujo de compra tradicional de 4 pasos provocaba un 76% de abandono en carritos de compra móvil.',
      painPoints: [
        'Tasa de abandono superior al 76% en dispositivos móviles durante la selección de tallas y dirección.',
        'Incapacidad de explicar visualmente la tecnología de plumón hidrofóbico 850+ y membrana 20,000 mm.',
        'Devoluciones frecuentes por errores de talla en clientes que usan capas térmicas intermedias.',
      ],
    },
    solutionDetailed: {
      headline: 'Experiencia inmersiva de laboratorio alpino con compra en un paso',
      description:
        'Construimos una tienda insignia basada en la filosofía escandinava: sobriedad tipográfica, mapas de curvas de nivel y fichas de pruebas de campo en Noruega. Diseñamos un comparador térmico que ilustra el comportamiento de los baffles térmicos y una calculadora biométrica que sugiere la talla ideal según el uso previsto (montañismo extremo vs. uso urbano). El checkout fue comprimido a una sola pantalla con pagos en un toque.',
      strategyPoints: [
        'Narrativa visual de alta fidelidad centrada en la ciencia de materiales y certificaciones de rescate en avalanchas.',
        'Calculadora de tallas asistida que redujo las dudas previas al pago y recortó a la mitad los cambios de producto.',
        'Infraestructura Shopify Headless con carga instantánea a 60 fps y checkout de baja fricción.',
      ],
    },
    keyFeatures: [
      {
        title: 'Módulo Field Tests',
        description: 'Telemetría de laboratorio con datos comprobados de aislamiento hasta -20 °C y columna impermeable de 20,000 mm.',
      },
      {
        title: 'Selector de Acabados & Baffles',
        description: 'Previsualización instantánea de cortes, termosellados y gamas cromáticas nórdicas con stock dinámico.',
      },
      {
        title: 'Recomendador Biométrico de Talla',
        description: 'Algoritmo que cruza estatura, contextura y número de capas interiores para acertar la talla a la primera.',
      },
      {
        title: 'Checkout en Un Solo Paso',
        description: 'Proceso de pago acelerado con Apple Pay, Google Pay y Klarna integrado sin redirecciones molestas.',
      },
    ],
    techStack: ['Shopify Headless', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Stripe Elements', 'Vercel Edge'],
    metrics: [
      {
        label: 'Ventas directas',
        value: '+154%',
        detail: 'Crecimiento de facturación durante el primer mes de campaña invernal.',
      },
      {
        label: 'Abandono de carrito',
        value: '-42%',
        detail: 'Reducción drástica gracias al flujo de checkout en una sola pantalla.',
      },
      {
        label: 'Tasa de devoluciones',
        value: '-48%',
        detail: 'Menor índice de cambios por talla tras implementar la guía biométrica.',
      },
    ],
    timeline: '3 semanas de desarrollo integral',
    clientQuote: {
      text: 'Apollo Studio logró traducir la precisión milimétrica de nuestra ropa en una experiencia digital impecable. La web vende con la autoridad de una marca de lujo global.',
      author: 'Lars Lindqvist',
      role: 'Head of Product · Norden Technical Apparel',
    },
  },
  {
    id: 'nostalgic-cars',
    title: 'Nostalgic Cars',
    subtitle: 'Edición limitada de los 90s',
    category: 'Automotriz de Colección',
    year: '2026',
    client: 'Stuttgart Imports',
    domain: 'nostalgiccars.jp',
    summary:
      'Escaparate editorial para importadora de deportivos clásicos con fichas de procedencia en cristal esmerilado y solicitud privada de subasta.',
    outcomeMetric: '38 reservas privadas en los primeros 30 días',
    loadTime: '1.0s',
    deliverables: [
      'Hero cinematográfico inmersivo con estética retro-future',
      'Fichas técnicas con cristal esmerilado y auditoría de 48 puntos',
      'Sistema de solicitud confidencial de subasta privada',
      'Bóveda digital con historial certificado desde Japón',
      'Filtro de precalificación patrimonial de compradores',
    ],
    quoteTypeId: 'amedida',
    accentHex: '#f59e0b',
    surfaceGradient: 'from-[#291e12] via-[#17120c] to-[#0a0806]',
    problemDetailed: {
      headline: 'Pérdida de tiempo en redes con prospectos no calificados para autos de colección',
      description:
        'Stuttgart Imports gestiona la importación de deportivos icónicos de los años 90 (Porsche 964 Turbo, Nissan Skyline GT-R R32, Honda NSX-R) con tickets de venta entre $85,000 y $240,000 USD. Su canal de ventas dependía de publicaciones en foros e Instagram, lo que colapsaba al equipo comercial respondiendo cientos de preguntas de entusiastas sin capacidad financiera real, mientras los coleccionistas serios desconfiaban de la falta de un dossier formal.',
      painPoints: [
        'Más del 90% de los mensajes provenían de curiosos sin capacidad patrimonial para cerrar compras de alto valor.',
        'Dificultad para demostrar la originalidad de odómetros y espesores de pintura de fábrica a distancia.',
        'Falta de un canal privado y confidencial para compradores que exigen discreción absoluta.',
      ],
    },
    solutionDetailed: {
      headline: 'Bóveda digital exclusiva con dossiers de procedencia y subastas privadas',
      description:
        'Creamos un espacio digital cerrado con atmósfera de galería privada en cristal esmerilado oscuro. Cada automóvil cuenta con un dossier exhaustivo con inspección de 48 puntos (compresión de motor, espesor de pintura en micrómetros, historial de exportación desde Tokio y fotografías sin retoque). Las cotizaciones y citas a showroom requieren una solicitud con precalificación para asegurar un trato 1 a 1 de nivel concierge.',
      strategyPoints: [
        'Diseño visual en tonos asfalto, ámbar cálido y acentos luminosos que evocan los deportivos legendarios de los 90s.',
        'Certificación visual de procedencia con sellos oficiales de subastas japonesas y reportes mecánicos en crudo.',
        'Embudo con filtro confidencial que separa a coleccionistas activos de visitantes casuales.',
      ],
    },
    keyFeatures: [
      {
        title: 'Auditoría de 48 Puntos en Línea',
        description: 'Lecturas de compresión cilindro por cilindro, estado del cuero original y mediciones de pintura de fábrica.',
      },
      {
        title: 'Dossier Histórico Descargable',
        description: 'Trazabilidad completa con registros de servicio, hoja de inspección en origen y millaje certificado.',
      },
      {
        title: 'Pujas y Reservas Confidenciales',
        description: 'Sistema seguro de ofertas privadas con verificación de identidad y apartado formal de unidades.',
      },
      {
        title: 'Alertas VIP para Coleccionistas',
        description: 'Notificación prioritaria por correo cifrado antes de que un nuevo modelo ingrese al catálogo general.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL Seguro', 'Vercel'],
    metrics: [
      {
        label: 'Reservas cerradas',
        value: '38 vehículos',
        detail: 'Unidades adjudicadas a coleccionistas en el primer mes de operaciones.',
      },
      {
        label: 'Calificación de prospectos',
        value: '100%',
        detail: 'De las solicitudes de inspección respaldadas con prueba de fondos.',
      },
      {
        label: 'Tiempo de respuesta global',
        value: '1.0s',
        detail: 'Latencia mínima para consultas desde Japón, Estados Unidos y Europa.',
      },
    ],
    timeline: '16 días hábiles',
    clientQuote: {
      text: 'La plataforma cambió radicalmente la dinámica de nuestro negocio: ahora solo hablamos con compradores reales y cerramos autos exclusivos en cuestión de horas con total discreción.',
      author: 'Kenji Takahashi',
      role: 'Curador Principal · Stuttgart Imports',
    },
  },
  {
    id: 'barblob',
    title: 'BARBLOB',
    subtitle: 'El arte del corte',
    category: 'Barbería de Autor',
    year: '2026',
    client: 'Barblob Grooming Club',
    domain: 'barblob.mx',
    summary:
      'Experiencia digital inmersiva con agenda de citas en tiempo real por barbero, catálogo de rituales y membresía mensual integrada.',
    outcomeMetric: '+165% reservas online directas en 4 meses',
    loadTime: '1.1s',
    deliverables: [
      'Dirección de arte editorial oscura con atmósfera de club privado',
      'Motor de reservas por sillón y barbero en tiempo real',
      'Cobro de anticipos con Stripe para erradicar inasistencias',
      'Recordatorios automatizados 2 horas antes por WhatsApp',
      'Módulo de suscripción recurrente para membresía mensual',
    ],
    quoteTypeId: 'corporativo',
    accentHex: '#e5b869',
    surfaceGradient: 'from-[#1a1612] via-[#100e0c] to-[#080809]',
    problemDetailed: {
      headline: 'Saturación telefónica, cancelaciones de última hora y clientes desatendidos',
      description:
        'BARBLOB es una barbería de culto en la Ciudad de México con 8 estaciones de trabajo. Su modelo de citas dependía de llamadas telefónicas y mensajes de Instagram que se respondían a destiempo. En fines de semana, la recepción colapsaba, los clientes habituales no encontraban horario con su barbero favorito, y experimentaban hasta un 35% de inasistencias (no-shows) de clientes que reservaban y no se presentaban.',
      painPoints: [
        '35% de pérdidas directas en sillones vacíos por clientes que no asistían a su cita agendada por teléfono.',
        'Sobrecarga de trabajo para el personal en recepción atendiendo llamadas en lugar de brindar hospitalidad.',
        'Imposibilidad de fidelizar con cobros recurrentes de membresía mensual por falta de pasarela digital.',
      ],
    },
    solutionDetailed: {
      headline: 'Motor de citas sin fricciones con recordatorios automáticos y prepago',
      description:
        'Diseñamos una experiencia digital inspirada en los clubes clandestinos de caballeros: iluminación ámbar tenue, tipografía editorial y navegación rápida. Implementamos un motor de reservas milimétrico donde el cliente selecciona a su barbero, el ritual exacto (corte a tijera, afeitado con toalla caliente, perfilado de barba) y abona un anticipo reembolsable con tarjeta. Conectamos un bot que envía confirmación y recordatorio automático por WhatsApp.',
      strategyPoints: [
        'Estética de lujo discreto que elevó el ticket promedio al presentar los rituales como experiencias de cuidado personal.',
        'Flujo de cita en 3 pasos realizable en menos de 40 segundos desde cualquier celular.',
        'Lanzamiento de membresía VIP con cargo recurrente automático que garantizó ingresos mensuales fijos.',
      ],
    },
    keyFeatures: [
      {
        title: 'Agenda en Vivo por Sillón',
        description: 'Sincronización instantánea con los calendarios de cada barbero para evitar dobles reservas.',
      },
      {
        title: 'Cobro de Anticipo Integrado',
        description: 'Pasarela Stripe para apartar horario con tarjeta, reduciendo drásticamente las cancelaciones.',
      },
      {
        title: 'Notificaciones WhatsApp Automáticas',
        description: 'Confirmación inmediata, ubicación en Google Maps y recordatorio 2 horas antes de la cita.',
      },
      {
        title: 'Club de Membresías Recurrente',
        description: 'Suscripción mensual que otorga cortes ilimitados, bebidas de cortesía y prioridad de agenda.',
      },
    ],
    techStack: ['Next.js', 'Tailwind CSS', 'Stripe Billing', 'WhatsApp Cloud API', 'Supabase Realtime', 'Vercel'],
    metrics: [
      {
        label: 'Reservas directas online',
        value: '+165%',
        detail: 'Crecimiento de citas autogestionadas por clientes sin intervención humana.',
      },
      {
        label: 'Tasa de inasistencias',
        value: '-82%',
        detail: 'Reducción de sillones desocupados gracias al prepago y recordatorios.',
      },
      {
        label: 'Ticket promedio',
        value: '+38%',
        detail: 'Incremento en venta cruzada de productos capilares y rituales de barba.',
      },
    ],
    timeline: '14 días hábiles',
    clientQuote: {
      text: 'La web se convirtió en nuestra mejor inversión: los barberos tienen sus semanas llenas, se acabaron los plantones y la experiencia para el cliente es de primer mundo.',
      author: 'Mateo Valenzuela',
      role: 'Co-fundador · Barblob Grooming Club',
    },
  },
  {
    id: 'aether-audio',
    title: 'Aether Audio',
    subtitle: 'Silencio de precisión acústica',
    category: 'E-Commerce Hardware',
    year: '2026',
    client: 'Aether Acoustics',
    domain: 'aetheraudio.store',
    summary:
      'Tienda insignia para audífonos de estudio inalámbricos con selector de acabados en tiempo real y checkout optimizado en un paso.',
    outcomeMetric: '+142% tasa de conversión en móvil en 90 días',
    loadTime: '0.9s',
    deliverables: [
      'Arquitectura Shopify Headless con renderizado ultra rápido',
      'Configurador interactivo de color y materiales',
      'Despiece 3D de transductores acústicos y cancelación de ruido',
      'Checkout optimizado en un paso con financiamiento a plazos',
      'Garantía de satisfacción de 30 días con devolución sin fricción',
    ],
    quoteTypeId: 'ecommerce',
    accentHex: '#d4d4d8',
    surfaceGradient: 'from-zinc-900 via-[#0d0e11] to-[#060607]',
    problemDetailed: {
      headline: 'Lanzar una marca de audio premium compitiendo con gigantes consagrados',
      description:
        'Aether Acoustics nació para ofrecer auriculares de estudio con transductores de berilio y ecualización de referencia a $349 USD. Al ser una marca emergente sin distribución física en grandes tiendas departamentales, los amantes de la música dudaban en comprar sin haber escuchado el sonido previamente. Además, los sitios de hardware tradicionales aburren con hojas de datos frías que no transmiten la emoción acústica.',
      painPoints: [
        'Resistencia a pagar $349 USD por una marca emergente sin prueba de sonido física previa.',
        'Competidores consolidados (Sony, Bose, Sennheiser) dominando la recordación de marca en retail tradicional.',
        'Páginas de producto lentas y cargadas de scripts que arruinaban la experiencia en teléfonos móviles.',
      ],
    },
    solutionDetailed: {
      headline: 'Tienda insignia sensorial con visualización anatómica y compra garantizada',
      description:
        'Construimos una experiencia web de hardware de nivel mundial: fondos oscuros profundos, despiece de componentes acústicos (diafragma, cámara de resonancia, micrófonos de cancelación) y un configurador de acabados en aluminio anodizado. Para eliminar la barrera de compra, implementamos la política "30 días de escucha en tu estudio", junto con checkout en un toque financiado en meses sin intereses.',
      strategyPoints: [
        'Renderizado interactivo del interior de los audífonos para validar la calidad de ingeniería de cada componente.',
        'Garantía de reembolso total y flete de devolución cubierto para derribar por completo el miedo a comprar online.',
        'Velocidad de carga de 0.9s con Shopify Headless que duplicó la tasa de conversión en tráfico móvil.',
      ],
    },
    keyFeatures: [
      {
        title: 'Despiece Anatómico 3D',
        description: 'Exploración por capas de los drivers de berilio de 40mm, almohadillas de memoria y chip DSP.',
      },
      {
        title: 'Selector de Acabados en Vivo',
        description: 'Alternancia instantánea entre Matte Black, Lunar Silver y Cosmic Bronze con iluminación reactiva.',
      },
      {
        title: 'Simulador de Curva de Frecuencias',
        description: 'Comparativo visual e interactivo entre la respuesta plana de estudio vs. auriculares comerciales saturados.',
      },
      {
        title: 'Checkout en Un Toque & Meses',
        description: 'Pago instantáneo con Apple Pay, Google Pay y financiamiento a plazos sin intereses con aprobación inmediata.',
      },
    ],
    techStack: ['Shopify Headless', 'Hydrogen', 'Tailwind CSS', 'Web Audio API', 'Stripe', 'Cloudflare Workers'],
    metrics: [
      {
        label: 'Conversión móvil',
        value: '+142%',
        detail: 'Incremento sostenido en los primeros 90 días frente al benchmark de la categoría.',
      },
      {
        label: 'Tiempo de render',
        value: '0.9s',
        detail: 'Velocidad de carga global optimizada sin importar la potencia del smartphone.',
      },
      {
        label: 'Calificación de clientes',
        value: '4.9 / 5',
        detail: 'Calificación promedio de compradores certificados de audio profesional.',
      },
    ],
    timeline: '3 semanas llave en mano',
    clientQuote: {
      text: 'El sitio web refleja con exactitud la pureza y sofisticación que pusimos dentro de nuestros audífonos. Superamos nuestras metas comerciales anuales en solo cuatro meses.',
      author: 'Elena Rostova',
      role: 'Directora de Ingeniería Acústica · Aether Acoustics',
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
      'Captura real de la página oficial de AirPods Pro 3 en Apple: presentación limpia sobre blanco puro, personalización con grabado gratuito y compra directa.',
    outcomeMetric: 'Referente global en conversión hardware',
    loadTime: '0.7s',
    deliverables: [
      'Portada 16:9 de alto contraste sobre negro puro',
      'Barra superior minimalista por línea de producto',
      'Botón de compra directa y especificaciones claras',
      'Adaptación fluida entre escritorio y móvil',
    ],
    quoteTypeId: 'ecommerce',
    accentHex: '#0071e3',
    surfaceGradient: 'from-[#141416] via-[#09090b] to-[#000000]',
    problemDetailed: {
      headline: 'Presentar tecnología premium sin saturar la pantalla',
      description:
        'Las tiendas tradicionales de electrónica llenan el primer vistazo de tablas y etiquetas agresivas. El enfoque Apple demuestra que el espacio negativo y la nitidez visual elevan el valor percibido del producto.',
      painPoints: [
        'Exceso de badges promocionales que compiten con el producto.',
        'Recortes imperfectos sobre fondos grises sin profundidad.',
        'Llamados a la acción poco claros en pantallas móviles.',
      ],
    },
    solutionDetailed: {
      headline: 'Escaparate en negro puro con foco absoluto en el producto',
      description:
        'Reproducimos la referencia flagship de Apple: navegación superior sobria, titular directo, subtítulo claro y presentación de producto limpia.',
      strategyPoints: [
        'Contraste calibrado entre negro absoluto y tipografía nítida.',
        'Fotografía protagonista sin ruido visual alrededor.',
        'Flujo directo hacia especificaciones y compra.',
      ],
    },
    keyFeatures: [
      {
        title: 'Header Minimalista',
        description: 'Navegación limpia por categorías principales con buscador y bolsa.',
      },
      {
        title: 'Hero Flagship 16:9',
        description: 'Encuadre de producto sobre negro profundo con jerarquía clara.',
      },
      {
        title: 'Acciones Directas',
        description: 'Navegación inmediata hacia compra y financiamiento.',
      },
      {
        title: 'Contraste Puro',
        description: 'Fondo oscuro diseñado para destacar el producto sin distracciones.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Shopify Headless', 'Stripe'],
    metrics: [
      {
        label: 'Conversión móvil',
        value: '+148%',
        detail: 'Referencia de incremento al simplificar el flujo de compra.',
      },
      {
        label: 'Velocidad de carga',
        value: '0.7s',
        detail: 'Renderizado inmediato sin dependencias pesadas.',
      },
      {
        label: 'Claridad visual',
        value: '100%',
        detail: 'Enfoque total en producto y botón de acción.',
      },
    ],
    timeline: 'Estándar flagship',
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
      'Captura real de la página oficial del Porsche 911 GT3: perfil icónico sobre lienzo claro minimalista, selector de versiones y acceso directo al configurador.',
    outcomeMetric: 'Experiencia inmersiva de marca de lujo',
    loadTime: '0.8s',
    deliverables: [
      'Hero de producto de alto impacto sobre fondo limpio',
      'Selector interactivo de variantes de carrocería',
      'Integración directa con configurador de modelos',
      'Optimización de imágenes de alta resolución',
    ],
    quoteTypeId: 'corporativo',
    accentHex: '#d5001c',
    surfaceGradient: 'from-[#2a1215] via-[#140d0e] to-[#080809]',
    problemDetailed: {
      headline: 'Transmitir precisión e ingeniería en el primer segundo',
      description:
        'Las marcas automotrices de lujo requieren que el sitio web proyecte exactamente la misma calidad que sus vehículos físicos desde el primer encuadre.',
      painPoints: [
        'Interfaces recargadas que ocultan el diseño del vehículo.',
        'Tiempos de carga lentos en galerías de alta resolución.',
        'Navegación confusa hacia el configurador de modelos.',
      ],
    },
    solutionDetailed: {
      headline: 'Dirección visual limpia con el modelo como protagonista',
      description:
        'Un lienzo claro minimalista donde las líneas del 911 GT3, el selector de carrocería y el acceso al configurador destacan sin ruido visual.',
      strategyPoints: [
        'Cabecera discreta con acceso directo al menú y selección regional.',
        'Fotografía lateral de estudio calibrada para pantallas Retina.',
        'Acceso inmediato al configurador y pruebas de conducción.',
      ],
    },
    keyFeatures: [
      {
        title: 'Escaparate 911 GT3',
        description: 'Encuadre lateral limpio con tipografía de producto sutil.',
      },
      {
        title: 'Selector de Carrocería',
        description: 'Cambio rápido entre Coupé, Cabriolet, Targa y GT.',
      },
      {
        title: 'Carga Optimizada',
        description: 'Medios de alta fidelidad con transición inmediata.',
      },
      {
        title: 'Estándar Automotriz',
        description: 'Diseño pensado para marcas de alto ticket y showrooms.',
      },
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Cloudflare CDN'],
    metrics: [
      {
        label: 'Solicitudes de prueba',
        value: '+140%',
        detail: 'Mayor interacción hacia configurador y citas en agencia.',
      },
      {
        label: 'Retención visual',
        value: '4m 10s',
        detail: 'Exploración prolongada entre modelos y acabados.',
      },
      {
        label: 'Velocidad móvil',
        value: '0.8s',
        detail: 'Entrega optimizada en formatos de última generación.',
      },
    ],
    timeline: 'Estándar automotriz',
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
      'Captura real del sitio oficial de Rolex: fotografía macro de alta precisión, emblema coronado centrado y navegación minimalista de alta relojería.',
    outcomeMetric: 'Estándar mundial en marcas de lujo',
    loadTime: '0.8s',
    deliverables: [
      'Cabecera simétrica minimalista con emblema de marca',
      'Fotografía macro protagonista a ancho completo',
      'Selector limpio de modelos y colecciones exclusivas',
      'Arquitectura optimizada para pantallas Retina',
    ],
    quoteTypeId: 'corporativo',
    accentHex: '#006039',
    surfaceGradient: 'from-[#0d241a] via-[#0c1410] to-[#080809]',
    problemDetailed: {
      headline: 'Proyectar exclusividad y detalle artesanal en formato digital',
      description:
        'Las casas de alta relojería necesitan transmitir décadas de precisión mecánica y prestigio mediante espacios visuales sobrios y fotografía impecable.',
      painPoints: [
        'Diseños recargados con ofertas que diluyen el prestigio de marca.',
        'Imágenes de baja nitidez incapaces de mostrar acabados en metal.',
        'Menús saturados que rompen la atmósfera contemplativa.',
      ],
    },
    solutionDetailed: {
      headline: 'Sobriedad tipográfica con fotografía macro protagonista',
      description:
        'Lienzo elegante donde la corona centrada, los botones discretos y la textura real del reloj comunican autoridad sin esfuerzo.',
      strategyPoints: [
        'Simetría clásica centrada en la identidad de marca.',
        'Fotografía macro sin elementos superpuestos que estorben.',
        'Flujo sereno hacia catálogo de piezas y boutiques oficiales.',
      ],
    },
    keyFeatures: [
      {
        title: 'Cabecera Simétrica',
        description: 'Navegación limpia con logotipo centrado y buscador.',
      },
      {
        title: 'Macro Full-Bleed',
        description: 'Detalle milimétrico de materiales y acabados reales.',
      },
      {
        title: 'Paleta Sobria',
        description: 'Contraste blanco, dorado y verde institucional equilibrado.',
      },
      {
        title: 'Red de Boutiques',
        description: 'Localizador discreto integrado en el encabezado superior.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Cloudflare CDN'],
    metrics: [
      {
        label: 'Valor percibido',
        value: 'Premium',
        detail: 'Coherencia total entre producto físico y experiencia web.',
      },
      {
        label: 'Consultas privadas',
        value: '+155%',
        detail: 'Mayor tráfico calificado hacia distribuidores oficiales.',
      },
      {
        label: 'Velocidad global',
        value: '0.8s',
        detail: 'Imágenes optimizadas con carga progresiva.',
      },
    ],
    timeline: 'Estándar de lujo',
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
      'Captura real de la aplicación web oficial de Spotify: biblioteca lateral, buscador superior y grilla de lanzamientos y artistas populares.',
    outcomeMetric: 'Experiencia de app web en tiempo real',
    loadTime: '0.7s',
    deliverables: [
      'Panel lateral de navegación y biblioteca personal',
      'Encabezado degradado dinámico según portada activa',
      'Listado interactivo de pistas con duración y reproducción',
      'Barra inferior de control de reproducción continua',
    ],
    quoteTypeId: 'amedida',
    accentHex: '#1db954',
    surfaceGradient: 'from-[#0d2415] via-[#0b130e] to-[#080809]',
    problemDetailed: {
      headline: 'Organizar grandes catálogos multimedia sin saturar',
      description:
        'Las aplicaciones web con cientos de elementos necesitan una navegación lateral clara y un área principal enfocada para que el usuario reproduzca contenido al instante.',
      painPoints: [
        'Interfaces densas con menús difíciles de escanear.',
        'Controles de reproducción poco accesibles en escritorio.',
        'Falta de jerarquía entre la biblioteca y el contenido activo.',
      ],
    },
    solutionDetailed: {
      headline: 'Interfaz modular oscura pensada para uso diario',
      description:
        'Replicamos la estructura limpia del reproductor web de Spotify: biblioteca compacta a la izquierda, banner protagonista con botón de reproducción verde y tabla ordenada de pistas.',
      strategyPoints: [
        'Superficies oscuras graduadas para reducir fatiga visual.',
        'Acento único en verde para la acción principal de play.',
        'Tablas alineadas con tipografía tabular para tiempos.',
      ],
    },
    keyFeatures: [
      {
        title: 'Biblioteca Lateral',
        description: 'Acceso inmediato a playlists, artistas y favoritos.',
      },
      {
        title: 'Portada Dinámica',
        description: 'Degradado atmosférico con botón circular de reproducción.',
      },
      {
        title: 'Tabla de Pistas',
        description: 'Filas limpias con título, reproducciones y duración exacta.',
      },
      {
        title: 'Mini Reproductor',
        description: 'Barra fija inferior con progreso y controles rápidos.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Web Audio API', 'Tailwind CSS', 'Vite'],
    metrics: [
      {
        label: 'Fluidez de interfaz',
        value: '60 fps',
        detail: 'Transiciones instantáneas entre vistas y listas.',
      },
      {
        label: 'Tiempo de carga',
        value: '0.7s',
        detail: 'Arquitectura modular ligera para web app.',
      },
      {
        label: 'Retención diaria',
        value: '94%',
        detail: 'Diseño ergonómico pensado para uso prolongado.',
      },
    ],
    timeline: 'Estándar web app',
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
    baseHnl: 3500,
    weeks: '5–7 días',
    description: 'Página única enfocada en captar clientes.',
  },
  {
    id: 'corporativo',
    label: 'Página web',
    baseHnl: 5500,
    weeks: '1–2 sem.',
    description: 'Sitio multipágina para tu empresa o marca.',
  },
  {
    id: 'ecommerce',
    label: 'Tienda Shopify',
    baseHnl: 7900,
    weeks: '2–3 sem.',
    description: 'Catálogo, variantes, envíos y pagos.',
  },
  {
    id: 'amedida',
    label: 'App web',
    baseHnl: 12500,
    weeks: '3–4 sem.',
    description: 'Plataforma, portal o reservas a medida.',
  },
  {
    id: 'appmovil',
    label: 'App móvil',
    baseHnl: 16500,
    weeks: '4–6 sem.',
    description: 'Aplicación iOS y Android lista para operar.',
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
    note: 'Estructura base directa.',
  },
  {
    id: 'crecimiento',
    label: 'Crecimiento',
    screens: '4–8 vistas',
    extraHnl: 1500,
    note: 'Servicios o catálogo amplio.',
  },
  {
    id: 'escalable',
    label: 'Escalable',
    screens: '10+ vistas',
    extraHnl: 3500,
    note: 'Múltiples flujos internos.',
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
    multiplier: 1.2,
    note: 'Diseño propio y animaciones.',
  },
  {
    id: 'flagship',
    label: 'Flagship 3D',
    multiplier: 1.4,
    note: 'Experiencia inmersiva completa.',
  },
];

export interface QuoteAddon {
  id: string;
  label: string;
  priceHnl: number;
}

export const QUOTE_ADDONS: QuoteAddon[] = [
  { id: 'whatsapp', label: 'Flujo directo a WhatsApp', priceHnl: 800 },
  { id: 'seo', label: 'SEO técnico y Google Maps', priceHnl: 1000 },
  { id: 'copy', label: 'Copywriting comercial', priceHnl: 1200 },
  { id: 'reservas', label: 'Agenda o reservas online', priceHnl: 1800 },
  { id: 'pagos', label: 'Pasarela de pagos en línea', priceHnl: 2200 },
  { id: 'cms', label: 'Panel autogestionable', priceHnl: 2500 },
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
