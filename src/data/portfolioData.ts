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
  | 'estudio-trazo';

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
    id: 'airpods-pro',
    title: 'AirPods Pro',
    subtitle: 'Audio inalámbrico de alta precisión',
    category: 'E-Commerce Hardware · Audio',
    year: '2026',
    client: 'AirPods Pro Edition',
    domain: 'airpods-audio.store',
    summary:
      'Escaparate minimalista estilo flagship sobre lienzo negro puro para auriculares inalámbricos con cancelación activa, fichas técnicas claras y compra en un clic.',
    outcomeMetric: '+148% conversión en tráfico móvil',
    loadTime: '0.8s',
    deliverables: [
      'Portada 16:9 de alto contraste sobre negro puro',
      'Ficha técnica interactiva de cancelación acústica',
      'Checkout directo optimizado para móvil',
      'Integración con pasarela de pagos y envío express',
    ],
    quoteTypeId: 'ecommerce',
    accentHex: '#e4e4e7',
    surfaceGradient: 'from-[#141416] via-[#09090b] to-[#000000]',
    problemDetailed: {
      headline: 'Presentaciones saturadas que restaban valor percibido al producto',
      description:
        'Las tiendas convencionales de electrónica llenan la pantalla de tablas interminables, insignias llamativas y colores que distraen del diseño industrial del dispositivo. El comprador dudaba antes de pagar por hardware de gama alta.',
      painPoints: [
        'Sobrecarga visual en la portada que escondía el botón principal de compra.',
        'Imágenes mal recortadas sobre fondos grises con pérdida de contraste en móvil.',
        'Proceso de compra en demasiados pasos que frenaba compras impulsivas.',
      ],
    },
    solutionDetailed: {
      headline: 'Escaparate editorial en negro puro con foco absoluto en el hardware',
      description:
        'Diseñamos una vitrina digital de precisión inspirada en lanzamientos insignia: fotografía centrada sin recortes sobre negro puro, tipografía limpia y un botón directo de compra siempre visible en la primera pantalla.',
      strategyPoints: [
        'Composición 16:9 limpia que resalta cada curva y acabado mate del estuche.',
        'Alternancia instantánea de mensajes clave (Silencio puro / Audio espacial).',
        'Flujo de compra comprimido en una sola pantalla con carga menor a un segundo.',
      ],
    },
    keyFeatures: [
      {
        title: 'Presentación Sin Recortes',
        description: 'Encuadre exacto sobre negro absoluto para destacar el producto sin distracciones.',
      },
      {
        title: 'Alternador de Enfoque 01/02',
        description: 'Navegación rápida entre beneficios principales directamente desde la portada.',
      },
      {
        title: 'Ficha Acústica Clara',
        description: 'Especificaciones de batería, cancelación activa y estuche en lectura escaneable.',
      },
      {
        title: 'Checkout Directo',
        description: 'Botón único de compra con validación instantánea de variantes y envío.',
      },
    ],
    techStack: ['React', 'Shopify Headless', 'Tailwind CSS', 'TypeScript', 'Stripe'],
    metrics: [
      {
        label: 'Conversión móvil',
        value: '+148%',
        detail: 'Incremento directo en compras completadas desde teléfono.',
      },
      {
        label: 'Velocidad de carga',
        value: '0.8s',
        detail: 'Renderizado inmediato gracias a recursos optimizados.',
      },
      {
        label: 'Tasa de rebote',
        value: '-41%',
        detail: 'Mayor permanencia explorando especificaciones del producto.',
      },
    ],
    timeline: '',
  },
  {
    id: 'atelier-solis',
    title: 'Atelier Solís',
    subtitle: 'Moda esencial y tejidos naturales',
    category: 'E-Commerce Moda · Retail',
    year: '2026',
    client: 'Atelier Solís',
    domain: 'ateliersolis.shop',
    summary:
      'Tienda editorial enmarcada con tipografía serif clásica para marcas de indumentaria esencial, colecciones cápsula y venta directa por talla.',
    outcomeMetric: '+132% pedidos de colección cápsula',
    loadTime: '0.9s',
    deliverables: [
      'Portada editorial enmarcada de proporción 16:9',
      'Catálogo limpio por gramaje y fibra natural',
      'Guía visual de tallas y cuidados de prenda',
      'Carrito lateral sin recarga de página',
    ],
    quoteTypeId: 'ecommerce',
    accentHex: '#d6d3d1',
    surfaceGradient: 'from-[#1c1917] via-[#12100f] to-[#080809]',
    problemDetailed: {
      headline: 'Catálogo genérico incapaz de comunicar calidad textil',
      description:
        'Una marca de prendas atemporales en algodón orgánico y lino necesita transmitir textura y calma desde el primer segundo. Su sitio anterior parecía un marketplace masivo y no justificaba el valor artesanal de cada lote.',
      painPoints: [
        'Banners promocionales agresivos que rompían la estética sobria de la firma.',
        'Dudas frecuentes sobre caída, gramaje y talla exacta de cada camiseta.',
        'Navegación lenta al cambiar entre colores y vistas de producto.',
      ],
    },
    solutionDetailed: {
      headline: 'Boutique digital minimalista centrada en la textura y el corte',
      description:
        'Creamos una experiencia de tienda con marco editorial fino, tipografía Cormorant serif y fotografía limpia sin personas para que la prenda sobre piedra travertino sea la protagonista absoluta.',
      strategyPoints: [
        'Marco interior refinado que evoca el catálogo impreso de una casa de moda.',
        'Selectores táctiles de tono y gramaje con actualización inmediata de inventario.',
        'Acceso directo a la tienda con cero ruido visual en el encabezado.',
      ],
    },
    keyFeatures: [
      {
        title: 'Vitrina Enmarcada 16:9',
        description: 'Composición simétrica con serif editorial y llamado limpio hacia la tienda.',
      },
      {
        title: 'Ficha de Fibras y Gramaje',
        description: 'Detalle transparente de origen textil, peso en g/m² y lavado.',
      },
      {
        title: 'Selector Rápido de Tallas',
        description: 'Compra directa con medidas reales en centímetros por cada corte.',
      },
      {
        title: 'Colecciones Cápsula',
        description: 'Páginas dedicadas para lanzamientos numerados de temporada.',
      },
    ],
    techStack: ['Next.js', 'Shopify', 'Tailwind CSS', 'TypeScript', 'Cloudflare'],
    metrics: [
      {
        label: 'Pedidos directos',
        value: '+132%',
        detail: 'Aumento en ventas durante el lanzamiento de temporada.',
      },
      {
        label: 'Devoluciones por talla',
        value: '-46%',
        detail: 'Reducción significativa gracias a la guía de medidas claras.',
      },
      {
        label: 'Ticket promedio',
        value: '+38%',
        detail: 'Mayor compra combinada de prendas básicas.',
      },
    ],
    timeline: '',
  },
  {
    id: 'calma-dental',
    title: 'Calma Dental',
    subtitle: 'Odontología estética y digital',
    category: 'Salud & Clínica Dental',
    year: '2026',
    client: 'Calma Dental',
    domain: 'calmadental.med',
    summary:
      'Sitio clínico moderno que elimina la ansiedad tradicional del consultorio, explica tratamientos sin tecnicismos y convierte visitas en citas confirmadas.',
    outcomeMetric: '3.1x citas agendadas en línea',
    loadTime: '0.8s',
    deliverables: [
      'Portada luminosa y serena enfocada en confianza clínica',
      'Directorio claro de tratamientos dentales',
      'Agenda directa conectada al calendario del consultorio',
      'Posicionamiento SEO local por especialidad',
    ],
    quoteTypeId: 'corporativo',
    accentHex: '#cbd5e1',
    surfaceGradient: 'from-[#0f172a] via-[#090d16] to-[#080809]',
    problemDetailed: {
      headline: 'Pacientes indecisos por sitios médicos fríos o desactualizados',
      description:
        'Muchos pacientes posponen su valoración dental por temor o falta de claridad sobre los procedimientos. La clínica dependía únicamente de llamadas telefónicas en horario de oficina y perdía citas fuera de horario.',
      painPoints: [
        'Falta de un canal rápido para agendar cita desde el teléfono en menos de un minuto.',
        'Descripciones técnicas confusas sobre carillas, alineadores y limpieza digital.',
        'Imágenes genéricas de banco que no mostraban la limpieza real del espacio.',
      ],
    },
    solutionDetailed: {
      headline: 'Portal clínico sereno con reserva inmediata de citas',
      description:
        'Desarrollamos una arquitectura limpia que combina fotografía arquitectónica de la unidad dental con lenguaje humano, transparente y un botón directo de cita disponible 24/7.',
      strategyPoints: [
        'Jerarquía visual calmada con tipografía ligera y contraste nítido.',
        'Bloques explicativos por tratamiento con duración estimada y preparación.',
        'Integración directa de solicitud de cita por WhatsApp y calendario.',
      ],
    },
    keyFeatures: [
      {
        title: 'Reserva en Un Clic',
        description: 'Flujo simplificado para elegir motivo de consulta y horario preferido.',
      },
      {
        title: 'Guía Clara de Especialidades',
        description: 'Información comprensible sobre estética dental, implantes y ortodoncia.',
      },
      {
        title: 'Escaparate de Instalaciones',
        description: 'Fotografía real del consultorio para transmitir higiene y tranquilidad.',
      },
      {
        title: 'SEO Local Verificado',
        description: 'Estructura optimizada para búsquedas de clínica dental en la ciudad.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Google Calendar API', 'SEO Schema'],
    metrics: [
      {
        label: 'Citas en línea',
        value: '3.1x',
        detail: 'Multiplicación de solicitudes agendadas fuera de horario laboral.',
      },
      {
        label: 'Tiempo de carga',
        value: '0.8s',
        detail: 'Acceso instantáneo desde enlaces de Google Maps y redes.',
      },
      {
        label: 'Asistencia a cita',
        value: '94%',
        detail: 'Reducción de inasistencias mediante recordatorios claros.',
      },
    ],
    timeline: '',
  },
  {
    id: 'molino-cafe',
    title: 'Molino',
    subtitle: 'Café de especialidad y tueste diario',
    category: 'Gastronomía & Cafetería',
    year: '2026',
    client: 'Molino Tostadores',
    domain: 'molinocafe.co',
    summary:
      'Presencia web cálida para barra de café de especialidad y tostadora artesanal con carta interactiva, notas de origen y venta de bolsas recién tostadas.',
    outcomeMetric: '+165% pedidos de café en grano',
    loadTime: '0.9s',
    deliverables: [
      'Portada sensorial con tipografía serif editorial',
      'Carta digital de bebidas y panadería de barra',
      'Tienda en línea de granos por origen y molienda',
      'Mapa de sucursal, horarios y pedidos anticipados',
    ],
    quoteTypeId: 'ecommerce',
    accentHex: '#fcd34d',
    surfaceGradient: 'from-[#1c1410] via-[#100c0a] to-[#080809]',
    problemDetailed: {
      headline: 'Menú en PDF difícil de leer y ventas limitadas al mostrador',
      description:
        'Los clientes habituales preguntaban por los lotes de la semana y métodos de extracción por mensaje, mientras el menú en PDF obligaba a hacer zoom en el teléfono y no permitía comprar bolsas en línea.',
      painPoints: [
        'Carta estática en PDF con tipografía diminuta en dispositivos móviles.',
        'Imposibilidad de pedir café en grano molido al gusto desde la web.',
        'Poca diferenciación frente a cafeterías comerciales tradicionales.',
      ],
    },
    solutionDetailed: {
      headline: 'Carta viva y tienda de orígenes recién tostados',
      description:
        'Construimos una portada cálida con acento tipográfico en Cormorant italic que dirige al visitante en segundos hacia la carta de barra o hacia el catálogo de granos de altura.',
      strategyPoints: [
        'Diseño sensorial de alto contraste pensado para despertar apetito y cercanía.',
        'Selector de peso y tipo de molienda (espresso, V60, prensa francesa).',
        'Carga instantánea para clientes que escanean el código QR en mesa.',
      ],
    },
    keyFeatures: [
      {
        title: 'Carta Móvil Instantánea',
        description: 'Bebidas calientes, frías y panadería organizadas sin archivos PDF.',
      },
      {
        title: 'Fichas de Tueste y Origen',
        description: 'Notas de cata, altura de finca y fecha exacta de tueste por lote.',
      },
      {
        title: 'Suscripción Semanal',
        description: 'Opción recurrente para recibir bolsas frescas en casa u oficina.',
      },
      {
        title: 'Ubicación & Horarios',
        description: 'Enlace directo a mapa y reservación de mesa o catas privadas.',
      },
    ],
    techStack: ['React', 'Tailwind CSS', 'Stripe Checkout', 'TypeScript', 'Vercel'],
    metrics: [
      {
        label: 'Venta de granos online',
        value: '+165%',
        detail: 'Nuevos ingresos recurrentes fuera de la barra física.',
      },
      {
        label: 'Lectura de carta QR',
        value: '0.6s',
        detail: 'Apertura inmediata desde cámara móvil en mesa.',
      },
      {
        label: 'Clientes recurrentes',
        value: '+52%',
        detail: 'Incremento en recompras mensuales de bolsas de 1 kg.',
      },
    ],
    timeline: '',
  },
  {
    id: 'filo-corte',
    title: 'FILO CORTE',
    subtitle: 'Barbería clásica de precisión',
    category: 'Barbería & Cuidado Masculino',
    year: '2026',
    client: 'Filo Corte Barbería',
    domain: 'filocorte.mx',
    summary:
      'Sitio web sobrio de estética brutalista para barbería de autor con catálogo de servicios, selección de barbero y reserva inmediata.',
    outcomeMetric: '96% ocupación semanal en agenda',
    loadTime: '0.8s',
    deliverables: [
      'Portada 16:9 de alto contraste con estilo editorial urbano',
      'Catálogo claro de corte, barba y rituales',
      'Motor de reservas por horario y especialista',
      'Confirmación automática por WhatsApp',
    ],
    quoteTypeId: 'amedida',
    accentHex: '#d4d4d8',
    surfaceGradient: 'from-[#18181b] via-[#0e0e10] to-[#080809]',
    problemDetailed: {
      headline: 'Agenda desordenada y horas perdidas en mensajes de disponibilidad',
      description:
        'La barbería recibía decenas de mensajes diarios preguntando precios y horarios libres. Muchos espacios quedaban vacíos por cancelaciones sin registro previo ni confirmación automatizada.',
      painPoints: [
        'Saturación de WhatsApp para coordinar turnos manualmente.',
        'Falta de visibilidad clara de tarifas y duración de cada servicio.',
        'Identidad digital inconsistente frente a la experiencia premium del local.',
      ],
    },
    solutionDetailed: {
      headline: 'Estética arquitectónica oscura conectada a agenda en tiempo real',
      description:
        'Creamos una vitrina con tipografía geométrica contundente, fotografía en claroscuro de herramientas reales y un acceso directo a reservas con horarios disponibles al instante.',
      strategyPoints: [
        'Encabezado limpio con acceso inmediato al selector de turnos.',
        'Desglose transparente de corte clásico, afeitado a navaja y combos.',
        'Recordatorios previos a la cita para eliminar espacios muertos.',
      ],
    },
    keyFeatures: [
      {
        title: 'Reserva en 3 Pasos',
        description: 'Selección de servicio, barbero y hora libre sin crear cuentas.',
      },
      {
        title: 'Carta de Servicios',
        description: 'Precios, duración exacta y qué incluye cada ritual de barbería.',
      },
      {
        title: 'Perfiles de Barberos',
        description: 'Especialidad y disponibilidad en tiempo real de cada silla.',
      },
      {
        title: 'Tienda de Cuidado',
        description: 'Espacio para ceras, aceites de barba y bálsamos de la casa.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Cal.com / Booking', 'WhatsApp API'],
    metrics: [
      {
        label: 'Ocupación semanal',
        value: '96%',
        detail: 'Sillas completas de martes a domingo mediante reserva web.',
      },
      {
        label: 'Mensajes manuales',
        value: '-72%',
        detail: 'Reducción de consultas repetitivas de precios y horarios.',
      },
      {
        label: 'Tiempo de reserva',
        value: '35 seg',
        detail: 'Experiencia fluida diseñada para reservar con una mano.',
      },
    ],
    timeline: '',
  },
  {
    id: 'estudio-trazo',
    title: 'ESTUDIO TRAZO',
    subtitle: 'Arquitectura residencial y espacial',
    category: 'Arquitectura & Diseño',
    year: '2026',
    client: 'Estudio Trazo',
    domain: 'estudiotrazo.arq',
    summary:
      'Portafolio arquitectónico con retícula estructural visible, expedientes completos por obra y captación selectiva de proyectos privados.',
    outcomeMetric: '+190% solicitudes de anteproyecto',
    loadTime: '0.9s',
    deliverables: [
      'Portada 16:9 con retícula arquitectónica de 3 columnas',
      'Archivo curado de obras construidas y en proceso',
      'Fichas técnicas con planos, materiales y ubicación',
      'Formulario de briefing para nuevos encargos',
    ],
    quoteTypeId: 'corporativo',
    accentHex: '#e5e5e5',
    surfaceGradient: 'from-[#171717] via-[#0e0e0e] to-[#080809]',
    problemDetailed: {
      headline: 'Obras premiadas ocultas tras un portafolio genérico sin estructura',
      description:
        'El despacho contaba con proyectos residenciales y culturales notables, pero su web anterior comprimía las fotografías y mezclaba renders sin contexto técnico ni orden cronológico.',
      painPoints: [
        'Pérdida de escala y luz en galerías cuadradas pequeñas.',
        'Ausencia de ficha técnica (superficie, sistema estructural y año).',
        'Formulario genérico que no filtraba ubicación ni alcance del terreno.',
      ],
    },
    solutionDetailed: {
      headline: 'Retícula arquitectónica pura que respeta la proporción de cada obra',
      description:
        'Diseñamos una portada dividida en una cuadrícula de tres columnas con líneas hairline precisas, tipografía monoespaciada discreta y fotografía espacial de gran formato.',
      strategyPoints: [
        'Composición modular inspirada en láminas de presentación arquitectónica.',
        'Navegación limpia entre obras residenciales, comerciales y pabellones.',
        'Briefing guiado para captar ciudad, superficie de terreno y etapa.',
      ],
    },
    keyFeatures: [
      {
        title: 'Retícula Estructural 16:9',
        description: 'Grilla de tres ejes que ordena marca, propuesta y llamado a explorar.',
      },
      {
        title: 'Expediente por Proyecto',
        description: 'Memoria descriptiva, metraje construido, materiales y galería limpia.',
      },
      {
        title: 'Archivo Cronológico',
        description: 'Filtro por tipología constructiva, año y estado de ejecución.',
      },
      {
        title: 'Solicitud de Anteproyecto',
        description: 'Captación directa de nuevos encargos residenciales o comerciales.',
      },
    ],
    techStack: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Motion', 'Cloudflare CDN'],
    metrics: [
      {
        label: 'Consultas de proyecto',
        value: '+190%',
        detail: 'Incremento en prospectos con terreno y presupuesto definidos.',
      },
      {
        label: 'Permanencia en sitio',
        value: '3m 40s',
        detail: 'Exploración profunda de fichas técnicas y galerías.',
      },
      {
        label: 'Índice de velocidad',
        value: '99 / 100',
        detail: 'Carga ágil de fotografía arquitectónica en alta resolución.',
      },
    ],
    timeline: '',
  },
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
    label: 'Exploración',
    duration: '2 – 3 días',
    title: 'Exploración',
    description:
      'Entendemos tu negocio, tus clientes ideales y definimos el alcance exacto sin paquetes rígidos.',
    deliverables: [
      'Sesión de diagnóstico y objetivos',
      'Definición de alcance y presupuesto claro',
      'Calendario de trabajo por etapas',
    ],
  },
  {
    id: '02',
    number: '02.',
    label: 'Estructura',
    duration: '3 – 5 días',
    title: 'Estructura',
    description:
      'Organizamos pantallas, flujos de navegación y jerarquía de mensajes para guiar al usuario sin fricción.',
    deliverables: [
      'Mapa de navegación y pantallas clave',
      'Flujos completos de conversión o reserva',
      'Validación de estructura antes de diseñar',
    ],
  },
  {
    id: '03',
    number: '03.',
    label: 'Diseño Visual',
    duration: '4 – 7 días',
    title: 'Diseño Visual',
    description:
      'Creamos la identidad visual, tipografía, componentes y vistas reales tanto en escritorio como en celular.',
    deliverables: [
      'Prototipo interactivo en alta fidelidad',
      'Sistema de componentes y estilos',
      'Adaptación completa para lectura móvil',
    ],
  },
  {
    id: '04',
    number: '04.',
    label: 'Desarrollo',
    duration: 'Desde 1 sem.',
    title: 'Desarrollo',
    description:
      'Programamos, probamos en móvil/escritorio y dejamos listo para lanzar.',
    deliverables: [
      'Sitio o app en producción',
      'Revisión QA móvil',
      'Entrega y acompañamiento',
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
    metric: '1 – 3 sem.',
    label: 'Entrega ágil',
    detail: 'Avances semanales visibles.',
  },
  {
    metric: '100%',
    label: 'Código tuyo',
    detail: 'Sin rentas ocultas.',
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
