import { LanguageCode } from '../context/LocaleContext';

export const EN_SERVICES: Record<
  string,
  {
    tag: string;
    duration: string;
    title: string;
    description: string;
    highlights: string[];
    ctaLabel: string;
  }
> = {
  '01.': {
    tag: 'Sites & stores',
    duration: '1 – 3 wks',
    title: 'Web Design & Development',
    description: 'Fast, clear websites built to turn visitors into paying customers.',
    highlights: [
      'Navigation map and content architecture',
      'Full visual design for desktop and mobile',
      'Frontend engineering in React / TypeScript',
      'Performance optimization and technical SEO',
    ],
    ctaLabel: 'Request Web Design',
  },
  '02.': {
    tag: 'iOS & Android',
    duration: '2 – 5 wks',
    title: 'Mobile Apps',
    description: 'Intuitive, fast mobile applications crafted for daily use.',
    highlights: [
      'User flows and interactive prototypes',
      'iOS (HIG) and Android (Material) UI design',
      'Empty, loading, error states, and microinteractions',
      'Production-ready specs for native engineering',
    ],
    ctaLabel: 'Request Mobile App',
  },
  '03.': {
    tag: 'Visual identity',
    duration: '1 – 3 wks',
    title: 'Design Systems',
    description: 'Clear visual guidelines with consistent light and dark modes.',
    highlights: [
      'Audit of existing interfaces',
      'Color, typography, and spacing tokens',
      'WCAG AA accessible component library',
      'Governance and ongoing maintenance guide',
    ],
    ctaLabel: 'Request Design System',
  },
  '04.': {
    tag: 'Optimization',
    duration: '1 wk',
    title: 'UX Audit',
    description: 'We pinpoint friction in your site or app to boost conversion.',
    highlights: [
      'Heuristic evaluation and usability testing',
      'Funnel and drop-off analysis',
      'Redesign of critical conversion screens',
      'Prioritized technical roadmap',
    ],
    ctaLabel: 'Request UX Audit',
  },
};

export const EN_PROCESS_STAGES: Record<
  string,
  {
    label: string;
    duration: string;
    title: string;
    description: string;
    deliverables: string[];
  }
> = {
  '01': {
    label: 'Form review & brief',
    duration: '< 24 hours',
    title: 'Form review & briefing',
    description:
      'First we review the quote form you submitted (industry, features, and colors) and within 24 hours we hold a 1-on-1 briefing to align every detail.',
    deliverables: [
      'Review of your submitted quote, visual choices, and notes',
      '1-on-1 briefing call to discuss goals and references',
      'Final scope, clear budget, and launch timeline',
    ],
  },
  '02': {
    label: 'Proposal & design',
    duration: '3 – 6 days',
    title: 'Proposal & design',
    description:
      'We turn your initial idea into a custom visual design for desktop and mobile before writing production code.',
    deliverables: [
      'Screen structure and conversion or booking flow',
      'Custom visual design with your brand, type, and photos',
      'Review round to validate every screen before approval',
    ],
  },
  '03': {
    label: 'Development & refinements',
    duration: '1 – 3 wks',
    title: 'Development & refinements',
    description:
      'We code from scratch with zero templates, share live links to test on your phone, and polish final details.',
    deliverables: [
      'Clean, fast custom code ready for mobile and Google',
      'Live preview links to test directly from your phone',
      'Final refinement rounds and desktop/mobile QA',
    ],
  },
  '04': {
    label: 'Launch & support',
    duration: 'Launch',
    title: 'Launch & support',
    description:
      'We launch on your domain, hand over full access and code 100% in your name with zero mandatory fees, and stay available for support.',
    deliverables: [
      'Official launch on your domain with base SEO & speed',
      'Code, accounts, and access 100% under your ownership',
      'Post-launch guidance and direct support',
    ],
  },
};

export const EN_DIFFERENTIATORS: Record<string, { metric: string; label: string; detail: string }> = {
  'Carga veloz': {
    metric: '< 1.2s',
    label: 'Fast loading',
    detail: 'Optimized for mobile networks.',
  },
  Plantillas: {
    metric: '0%',
    label: 'Templates',
    detail: 'Custom design and code from scratch.',
  },
  'SEO y rendimiento': {
    metric: '95+',
    label: 'SEO & performance',
    detail: 'Clean structure built for Google.',
  },
  'Trato directo': {
    metric: '1 on 1',
    label: 'Direct access',
    detail: 'No middlemen.',
  },
};

export const EN_FAQS: { question: string; answer: string }[] = [
  {
    question: 'How do payments work?',
    answer: '50% upfront to start and 50% upon final delivery on your domain.',
  },
  {
    question: 'What do I need to get started?',
    answer: 'Your logo, what your business offers, and a few visual references you like.',
  },
  {
    question: 'Are there mandatory monthly fees?',
    answer: 'No. The code, domain, and accounts belong 100% to you.',
  },
  {
    question: 'How many revision rounds are included?',
    answer: 'Two full revision rounds during design and final review before launch.',
  },
  {
    question: 'Can I test it on my phone before launch?',
    answer: 'Yes, we share live preview links every week so you can validate it on mobile.',
  },
];

export const EN_QUOTE_TYPES: Record<
  string,
  { label: string; weeks: string; description: string }
> = {
  landing: {
    label: 'Landing page',
    weeks: '5–7 days',
    description: 'Single-page site focused on capturing leads.',
  },
  corporativo: {
    label: 'Business website',
    weeks: '1–2 wks',
    description: 'Multi-page website for your company or brand.',
  },
  ecommerce: {
    label: 'Shopify Store',
    weeks: '2–3 wks',
    description: 'Catalog, variants, shipping, and payments.',
  },
  amedida: {
    label: 'Web app',
    weeks: '3–4 wks',
    description: 'Custom platform, portal, or booking system.',
  },
  appmovil: {
    label: 'Mobile app',
    weeks: '4–6 wks',
    description: 'Production-ready iOS and Android app.',
  },
};

export const EN_QUOTE_SCALES: Record<string, { label: string; screens: string }> = {
  compacto: { label: 'Essential', screens: '1–3 views' },
  crecimiento: { label: 'Growth', screens: '4–8 views' },
  escalable: { label: 'Scalable', screens: '10+ views' },
};

export const EN_QUOTE_TIERS: Record<string, { label: string }> = {
  esencial: { label: 'Minimalist' },
  editorial: { label: 'Editorial & Motion' },
  flagship: { label: 'Flagship 3D' },
};

export const EN_QUOTE_ADDONS: Record<string, string> = {
  whatsapp: 'Direct WhatsApp flow',
  seo: 'Technical SEO & Google Maps',
  copy: 'Sales copywriting',
  reservas: 'Online booking & calendar',
  pagos: 'Online payment gateway',
  cms: 'Self-managed admin panel',
};

export const EN_PORTFOLIO_OVERRIDES: Record<
  string,
  {
    subtitle: string;
    category: string;
    summary: string;
    outcomeMetric: string;
  }
> = {
  'steel-home': {
    subtitle: 'Modular steel construction',
    category: 'Architecture & Construction',
    summary:
      'Corporate site and architectural showcase for a modern steel-frame home builder with model gallery and direct quote funnel.',
    outcomeMetric: '+180% residential quote requests',
  },
  'franco-ligue': {
    subtitle: '2026 Futsal Tournament',
    category: 'Sports Web Platform',
    summary:
      'Official web platform with real-time standings, matchday schedules, team statistics, and tactical tournament management.',
    outcomeMetric: '100% live matchday & table tracking',
  },
  norden: {
    subtitle: 'The mountain is the measure',
    category: 'Outerwear E-Commerce',
    summary:
      'Minimalist flagship store for technical mountain outerwear with subtle topographic maps, thermal field tests, and direct checkout.',
    outcomeMetric: '+154% direct winter launch sales',
  },
  'nostalgic-cars': {
    subtitle: 'Limited 90s edition',
    category: 'Collector Automotive',
    summary:
      'Editorial showcase for classic sports car imports with frosted-glass provenance dossiers and private auction requests.',
    outcomeMetric: '38 private reservations in first 30 days',
  },
  barblob: {
    subtitle: 'The art of the cut',
    category: 'Signature Barbershop',
    summary:
      'Immersive digital experience with real-time barber scheduling, ritual catalog, and integrated monthly membership.',
    outcomeMetric: '+165% direct online bookings in 4 months',
  },
  'aether-audio': {
    subtitle: 'Acoustic precision silence',
    category: 'Hardware E-Commerce',
    summary:
      'Flagship store for wireless studio headphones with real-time finish selector and one-step checkout.',
    outcomeMetric: '+142% mobile conversion rate in 90 days',
  },
  'airpods-pro': {
    subtitle: 'High-precision wireless audio',
    category: 'Hardware E-Commerce · Audio',
    summary:
      'Flagship-style minimalist showcase on pure black canvas for wireless ANC earbuds with clear specs and one-click checkout.',
    outcomeMetric: '+148% mobile traffic conversion',
  },
  'atelier-solis': {
    subtitle: 'Essential fashion & natural fabrics',
    category: 'Fashion E-Commerce · Retail',
    summary:
      'Framed editorial storefront with classic serif typography for essential apparel, capsule drops, and direct size shopping.',
    outcomeMetric: '+132% capsule collection orders',
  },
  'calma-dental': {
    subtitle: 'Aesthetic & digital dentistry',
    category: 'Health & Dental Clinic',
    summary:
      'Modern clinical website that removes dental anxiety, explains treatments clearly, and turns visits into confirmed appointments.',
    outcomeMetric: '3.1x online booked appointments',
  },
  'molino-cafe': {
    subtitle: 'Specialty coffee & daily roast',
    category: 'Hospitality & Coffee Shop',
    summary:
      'Warm web presence for a specialty coffee bar and micro-roaster with interactive menu, origin notes, and fresh bean sales.',
    outcomeMetric: '+165% whole-bean coffee orders',
  },
  'filo-corte': {
    subtitle: 'Precision classic barbershop',
    category: 'Barbershop & Grooming',
    summary:
      'Clean brutalist-inspired website for a boutique barbershop with service catalog, barber selection, and instant booking.',
    outcomeMetric: '96% weekly booking occupancy',
  },
  'estudio-trazo': {
    subtitle: 'Residential & spatial architecture',
    category: 'Architecture & Design',
    summary:
      'Architectural portfolio with visible structural grid, complete project dossiers, and selective private commission intake.',
    outcomeMetric: '+190% schematic design inquiries',
  },
  'apple-web': {
    subtitle: 'AirPods Pro 3 · apple.com',
    category: 'Hardware E-Commerce · Minimalism',
    summary:
      'Live desktop capture of the official Apple AirPods Pro 3 page: crisp white-canvas presentation, free engraving options, and direct purchase flow.',
    outcomeMetric: 'Global hardware conversion benchmark',
  },
  'porsche-web': {
    subtitle: '911 GT3 · porsche.com',
    category: 'Luxury Automotive · Editorial',
    summary:
      'Live desktop capture of the official Porsche 911 GT3 page: iconic side profile on a crisp studio canvas, body selector, and configurator access.',
    outcomeMetric: 'High-impact luxury brand experience',
  },
  'rolex-web': {
    subtitle: 'Haute Horlogerie · rolex.com',
    category: 'Luxury & Craftsmanship · Editorial',
    summary:
      'Live desktop capture of the official Rolex website: centered crown masthead, macro timepiece photography, and minimalist luxury navigation.',
    outcomeMetric: 'Global luxury brand benchmark',
  },
  'spotify-web': {
    subtitle: 'Official Web Player · spotify.com',
    category: 'Web App · Entertainment',
    summary:
      'Live desktop capture of the official Spotify web app: library sidebar, top search bar, and dark high-contrast catalog.',
    outcomeMetric: 'Real-time web app ergonomics',
  },
};

export function t(lang: LanguageCode, esText: string, enText: string): string {
  return lang === 'en' ? enText : esText;
}
