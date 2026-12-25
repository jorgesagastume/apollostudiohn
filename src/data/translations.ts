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
    description: 'Single focused page built to capture leads and messages.',
  },
  corporativo: {
    label: 'Business website',
    weeks: '1–2 wks',
    description: 'Website for your business with services, gallery, and contact.',
  },
  ecommerce: {
    label: 'Online store',
    weeks: '2–3 wks',
    description: 'Product catalog, cart, shipping, and online checkout.',
  },
  amedida: {
    label: 'Web app or system',
    weeks: '2–4 wks',
    description: 'Custom portal, internal dashboard, or booking system.',
  },
  appmovil: {
    label: 'Mobile app',
    weeks: '4–6 wks',
    description: 'iOS and Android app connected to your business.',
  },
};

export const EN_QUOTE_SCALES: Record<string, { label: string; screens: string }> = {
  compacto: { label: 'Essential', screens: '1–3 views' },
  crecimiento: { label: 'Business', screens: '4–7 views' },
  escalable: { label: 'Complete', screens: '8+ views' },
};

export const EN_QUOTE_TIERS: Record<string, { label: string }> = {
  esencial: { label: 'Minimalist' },
  editorial: { label: 'Editorial & Motion' },
  flagship: { label: 'Interactive 3D' },
};

export const EN_QUOTE_ADDONS: Record<string, string> = {
  whatsapp: 'WhatsApp button & flow',
  seo: 'Local SEO & Google Maps',
  copy: 'Sales copywriting',
  reservas: 'Booking & calendar',
  pagos: 'Online card payments',
  cms: 'Self-editable admin panel',
};

export const EN_PORTFOLIO_OVERRIDES: Record<
  string,
  {
    subtitle: string;
    category: string;
    summary: string;
    statusLabel: string;
    deliverables?: string[];
    keyFeatures?: { title: string; description: string }[];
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
  }
> = {
  'steel-home': {
    subtitle: 'Light construction with Steel Framing System',
    category: 'Construction · Corporate Website',
    summary:
      'Corporate website for Steel Home Honduras S de RL focused on light Steel Framing construction, featuring Home, About Us, Portfolio, FAQ, and direct Contact sections.',
    statusLabel: 'Live site · Online',
    deliverables: [
      'Main showcase for light construction with Steel Framing System',
      'About Us section presenting the company',
      'Portfolio section to display completed projects',
      'Frequently Asked Questions section',
      'Contact section for direct inquiries',
    ],
    keyFeatures: [
      {
        title: 'Home & structural showcase',
        description: 'Hero focused on light Steel Framing System construction in Honduras.',
      },
      {
        title: 'About Us',
        description: 'Company presentation for Steel Home Honduras S de RL.',
      },
      {
        title: 'Project portfolio',
        description: 'Dedicated section showcasing completed steel-frame structures.',
      },
      {
        title: 'FAQ & Contact',
        description: 'Clear answers to common questions and direct contact channel.',
      },
    ],
    problemDetailed: {
      headline: 'Clearly presenting the Steel Framing construction system in Honduras',
      description:
        'Introducing a light steel construction alternative requires explaining how the system works, presenting the company, and showcasing real builds in one organized website.',
      painPoints: [
        'Communicating light construction with the Steel Framing System clearly from the first screen.',
        'Bringing together company background, project portfolio, and frequently asked questions in one place.',
        'Providing a visible and direct contact channel from any section of the site.',
      ],
    },
    solutionDetailed: {
      headline: 'Corporate website structured around clear informative sections and direct contact',
      description:
        'Built the corporate website for Steel Home Honduras S de RL with a hero dedicated to the building system and top navigation to every core section.',
      strategyPoints: [
        'Main showcase centered on light Steel Framing System construction in Honduras.',
        'Top navigation linking to Home, About Us, Portfolio, and Frequently Asked Questions.',
        'Direct Contact section integrated into the main header for project inquiries.',
      ],
    },
  },
  'franco-ligue': {
    subtitle: '2026 Season',
    category: 'Sports Web Platform',
    summary:
      'Web platform for Franco Ligue 2026 Season featuring live standings, matchdays, statistics, squads, official semifinal brackets, and an admin panel.',
    statusLabel: 'Live site · Online',
    deliverables: [
      'Standings table with points and semifinal qualification zones',
      'Standings, Matchdays, Statistics, and Squads sections',
      'Official semifinal and final brackets updated from standings',
      'Spectator mode, live cloud indicator, and Admin access',
      'Dark and light theme toggle',
    ],
    keyFeatures: [
      {
        title: 'Standings Table',
        description:
          'Regular phase positions (PJ, G, E, P, DG, PTS), form streak, and semifinal qualification zones.',
      },
      {
        title: 'Official Semifinal & Final Brackets',
        description: 'Matchups updated directly from the standings (1st vs 4th and 2nd vs 3rd).',
      },
      {
        title: 'Matchdays, Stats & Squads',
        description: 'Tabbed navigation for schedule, player/team stats, and rosters.',
      },
      {
        title: 'Spectator Mode & Admin',
        description: 'Public live view for players and fans alongside tournament admin access.',
      },
    ],
    problemDetailed: {
      headline: 'Centralizing live 2026 Season tracking in a single tournament portal',
      description:
        'Following a league with a regular phase, custom scoring rules, form streaks, squads, and knockout brackets gets confusing when details are scattered or not updated live.',
      painPoints: [
        'Keeping standings (PJ, G, E, P, DG, PTS) up to date while clearly distinguishing semifinal spots (1st – 4th) and eliminated positions (5th – 7th).',
        'Combining matchdays, statistics, and team squads for all 7 clubs in one interface.',
        'Updating official semifinal and final matchups directly in sync with table rankings.',
      ],
    },
    solutionDetailed: {
      headline: 'Live sports web platform with spectator mode and built-in admin panel',
      description:
        'Built the UEFA Franco Ligue 2026 Season web app with live cloud sync, tabbed tournament views, and integrated management tools.',
      strategyPoints: [
        'Live standings table using the league scoring system (3 pts win, 2 pts draw, 1 pt loss), form streak, and qualification zones.',
        'Tabbed navigation for Standings, Matchdays, Statistics, and Squads alongside official semifinal and final brackets.',
        'Spectator Mode with Live Cloud status for fans, dark/light theme toggle, and Admin access to manage the tournament.',
      ],
    },
  },
  'apple-web': {
    subtitle: 'AirPods Pro 3 · apple.com',
    category: 'Hardware E-Commerce · Minimalism',
    summary: 'Minimalist dark-canvas product showcase reference.',
    statusLabel: 'Visual reference',
  },
  'porsche-web': {
    subtitle: '911 GT3 · porsche.com',
    category: 'Luxury Automotive · Editorial',
    summary: 'Clean editorial automotive showcase reference.',
    statusLabel: 'Visual reference',
  },
  'rolex-web': {
    subtitle: 'Haute Horlogerie · rolex.com',
    category: 'Luxury & Craftsmanship · Editorial',
    summary: 'Minimalist typography and macro timepiece photography reference.',
    statusLabel: 'Visual reference',
  },
  'spotify-web': {
    subtitle: 'Official Web Player · spotify.com',
    category: 'Web App · Entertainment',
    summary: 'Modular dark-interface web catalog reference.',
    statusLabel: 'Visual reference',
  },
};

export function t(lang: LanguageCode, esText: string, enText: string): string {
  return lang === 'en' ? enText : esText;
}
