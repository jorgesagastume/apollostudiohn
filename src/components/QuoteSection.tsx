import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Copy,
  Eye,
  Layers,
  Lock,
  MapPin,
  MessageCircle,
  Palette,
  Pencil,
  RotateCcw,
  Search,
  Send,
  ShoppingBag,
} from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';
import {
  QUOTE_ADDONS,
  QUOTE_DESIGN_TIERS,
  QUOTE_PAGE_SCALES,
  QUOTE_PROJECT_TYPES,
} from '../data/portfolioData';
import {
  EN_QUOTE_ADDONS,
  EN_QUOTE_SCALES,
  EN_QUOTE_TIERS,
  EN_QUOTE_TYPES,
} from '../data/translations';
import molinoCafeImg from '../assets/images/carousel_molino_cafe_1796919358811.jpg';
import rubroGastronomiaImg from '../assets/images/rubro_gastronomia_dish_1797017758748.jpg';
import atelierModaImg from '../assets/images/carousel_atelier_moda_1796919357594.jpg';
import rubroModaImg from '../assets/images/rubro_moda_lookbook_1797017759919.jpg';
import calmaDentalImg from '../assets/images/carousel_calma_dental_1796919360033.jpg';
import rubroSaludImg from '../assets/images/rubro_salud_clinic_1797017760030.jpg';
import filoBarberImg from '../assets/images/carousel_filo_barber_1796919358537.jpg';
import rubroEsteticaImg from '../assets/images/rubro_estetica_grooming_1797017760549.jpg';
import estudioTrazoImg from '../assets/images/carousel_estudio_trazo_1796919358475.jpg';
import apolloDarkStudioImg from '../assets/images/apollo_dark_studio_1796922255149.jpg';
import airpodsAudioImg from '../assets/images/carousel_airpods_audio_1796919356178.jpg';

interface QuoteSectionProps {
  preselectedTypeId?: string | null;
}

interface RubroPreset {
  id: string;
  label: string;
  labelEn: string;
  sampleBrand: string;
  sampleBrandEn: string;
  heroImg: string;
  secondaryImg: string;
  heroTitle: string;
  heroTitleEn: string;
  heroSub: string;
  heroSubEn: string;
  card1Title: string;
  card1TitleEn: string;
  card1Sub: string;
  card1SubEn: string;
  card2Title: string;
  card2TitleEn: string;
  card2Sub: string;
  card2SubEn: string;
}

const RUBRO_PRESETS: RubroPreset[] = [
  {
    id: 'gastronomia',
    label: 'Café y Gastronomía',
    labelEn: 'Coffee & Dining',
    sampleBrand: 'Molino Café',
    sampleBrandEn: 'Molino Roasters',
    heroImg: molinoCafeImg,
    secondaryImg: rubroGastronomiaImg,
    heroTitle: 'Tu carta digital y pedidos en línea',
    heroTitleEn: 'Your digital menu & online orders',
    heroSub: 'Menú rápido en celular, horarios y reservas sin comisiones.',
    heroSubEn: 'Fast mobile menu, hours, and commission-free bookings.',
    card1Title: 'Menú destacado',
    card1TitleEn: 'Featured menu',
    card1Sub: 'Grano de altura y barra',
    card1SubEn: 'Specialty coffee & pastry',
    card2Title: 'Reserva de mesa',
    card2TitleEn: 'Table booking',
    card2Sub: 'Confirmación al instante',
    card2SubEn: 'Instant confirmation',
  },
  {
    id: 'moda',
    label: 'Moda y Tienda',
    labelEn: 'Fashion & Retail',
    sampleBrand: 'Atelier Solís',
    sampleBrandEn: 'Atelier Solís',
    heroImg: atelierModaImg,
    secondaryImg: rubroModaImg,
    heroTitle: 'Vitrina limpia diseñada para vender',
    heroTitleEn: 'Clean storefront built to convert',
    heroSub: 'Catálogo por talla, envíos nacionales y pagos en 1 clic.',
    heroSubEn: 'Size catalog, nationwide shipping, and 1-click checkout.',
    card1Title: 'Colección cápsula',
    card1TitleEn: 'Capsule drop',
    card1Sub: 'Lino orgánico y piel',
    card1SubEn: 'Organic linen & leather',
    card2Title: 'Compra directa',
    card2TitleEn: 'Direct checkout',
    card2Sub: 'Sin pasos innecesarios',
    card2SubEn: 'Zero checkout friction',
  },
  {
    id: 'salud',
    label: 'Clínica y Salud',
    labelEn: 'Health & Clinics',
    sampleBrand: 'Calma Dental',
    sampleBrandEn: 'Calma Clinic',
    heroImg: calmaDentalImg,
    secondaryImg: rubroSaludImg,
    heroTitle: 'Confianza clínica y citas 24/7',
    heroTitleEn: 'Clinical trust & 24/7 bookings',
    heroSub: 'Especialidades claras y agenda directa para tus pacientes.',
    heroSubEn: 'Clear treatments and direct patient scheduling.',
    card1Title: 'Instalaciones',
    card1TitleEn: 'Clinic space',
    card1Sub: 'Atención personalizada',
    card1SubEn: 'Personalized care',
    card2Title: 'Agendar cita',
    card2TitleEn: 'Book a visit',
    card2Sub: 'Recordatorio WhatsApp',
    card2SubEn: 'WhatsApp reminders',
  },
  {
    id: 'estetica',
    label: 'Barbería y Estética',
    labelEn: 'Barber & Beauty',
    sampleBrand: 'Filo Grooming',
    sampleBrandEn: 'Filo Studio',
    heroImg: filoBarberImg,
    secondaryImg: rubroEsteticaImg,
    heroTitle: 'Imagen de autor y turnos llenos',
    heroTitleEn: 'Sharp brand & full calendar',
    heroSub: 'Servicios claros y reserva rápida por especialista.',
    heroSubEn: 'Clear service menu and fast booking by specialist.',
    card1Title: 'Cuidado y estilo',
    card1TitleEn: 'Grooming kit',
    card1Sub: 'Rituales y productos',
    card1SubEn: 'Signature rituals',
    card2Title: 'Elegir horario',
    card2TitleEn: 'Pick a slot',
    card2Sub: 'Agenda sin mensajes',
    card2SubEn: 'Zero back-and-forth',
  },
  {
    id: 'arquitectura',
    label: 'Arquitectura y Obra',
    labelEn: 'Architecture & Build',
    sampleBrand: 'Estudio Trazo',
    sampleBrandEn: 'Trazo Build',
    heroImg: estudioTrazoImg,
    secondaryImg: `${import.meta.env.BASE_URL}assets/steel-home-1.jpg`,
    heroTitle: 'Obras reales que cierran proyectos',
    heroTitleEn: 'Real builds that win projects',
    heroSub: 'Galería por tipo de obra y filtro de cotización previo.',
    heroSubEn: 'Project gallery and pre-qualified quote intake.',
    card1Title: 'Obra residencial',
    card1TitleEn: 'Residential work',
    card1Sub: 'Planos y acabados',
    card1SubEn: 'Specs & finishes',
    card2Title: 'Cotizar proyecto',
    card2TitleEn: 'Project quote',
    card2Sub: 'Metraje y ubicación',
    card2SubEn: 'Area & location filter',
  },
  {
    id: 'tech',
    label: 'Tecnología y Servicios',
    labelEn: 'Tech & Services',
    sampleBrand: 'Aether Studio',
    sampleBrandEn: 'Aether Studio',
    heroImg: apolloDarkStudioImg,
    secondaryImg: airpodsAudioImg,
    heroTitle: 'Presencia sólida para cerrar clientes',
    heroTitleEn: 'Sharp presence built to convert',
    heroSub: 'Propuesta clara, catálogo técnico y contacto inmediato.',
    heroSubEn: 'Clear value prop, technical showcase, and instant contact.',
    card1Title: 'Producto o sistema',
    card1TitleEn: 'System or product',
    card1Sub: 'Velocidad y claridad',
    card1SubEn: 'Speed & clarity',
    card2Title: 'Solicitar demo',
    card2TitleEn: 'Request demo',
    card2Sub: 'Respuesta en < 24h',
    card2SubEn: 'Reply under 24h',
  },
];

interface ColorPalettePreset {
  id: string;
  name: string;
  nameEn: string;
  bgHex: string;
  surfaceHex: string;
  accentHex: string;
}

const PALETTE_PRESETS: ColorPalettePreset[] = [
  {
    id: 'obsidiana',
    name: 'Obsidiana',
    nameEn: 'Obsidian',
    bgHex: '#09090B',
    surfaceHex: '#18181B',
    accentHex: '#F59E0B',
  },
  {
    id: 'marfil',
    name: 'Minimal Claro',
    nameEn: 'Light Minimal',
    bgHex: '#FAFAFA',
    surfaceHex: '#FFFFFF',
    accentHex: '#18181B',
  },
  {
    id: 'cobalto',
    name: 'Azul Estudio',
    nameEn: 'Studio Blue',
    bgHex: '#09111E',
    surfaceHex: '#111D32',
    accentHex: '#38BDF8',
  },
  {
    id: 'bosque',
    name: 'Esmeralda',
    nameEn: 'Emerald',
    bgHex: '#071410',
    surfaceHex: '#0E241C',
    accentHex: '#34D399',
  },
  {
    id: 'arena',
    name: 'Editorial Cálido',
    nameEn: 'Warm Editorial',
    bgHex: '#F5F2EB',
    surfaceHex: '#EBE6DC',
    accentHex: '#9A3412',
  },
];

const FONT_STYLES = [
  { id: 'sans', label: 'Moderna', labelEn: 'Modern', className: 'font-sans' },
  { id: 'serif', label: 'Editorial', labelEn: 'Editorial', className: 'font-serif' },
  { id: 'mono', label: 'Técnica', labelEn: 'Technical', className: 'font-mono' },
] as const;

function normalizeHex(input: string, fallback: string): string {
  const cleaned = input.trim().replace(/^#?/, '#');
  return /^#[0-9A-Fa-f]{6}$/.test(cleaned) ? cleaned.toUpperCase() : fallback;
}

function isLightColor(hex: string): boolean {
  const clean = normalizeHex(hex, '#09090B').slice(1);
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.56;
}

function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const clean = normalizeHex(hex, '#09090B').slice(1);
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

function hslToHex(h: number, s: number, l: number): string {
  const hNorm = ((h % 360) + 360) % 360;
  const sNorm = Math.max(0, Math.min(100, s)) / 100;
  const lNorm = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((hNorm / 60) % 2) - 1));
  const m = lNorm - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;

  if (hNorm < 60) {
    r = c; g = x; b = 0;
  } else if (hNorm < 120) {
    r = x; g = c; b = 0;
  } else if (hNorm < 180) {
    r = 0; g = c; b = x;
  } else if (hNorm < 240) {
    r = 0; g = x; b = c;
  } else if (hNorm < 300) {
    r = x; g = 0; b = c;
  } else {
    r = c; g = 0; b = x;
  }

  const toHex = (n: number) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

interface ColorSpectrumSliderProps {
  value: string;
  targetLabel: string;
  isEn: boolean;
  onChange: (hex: string) => void;
}

const ColorSpectrumSlider: React.FC<ColorSpectrumSliderProps> = ({
  value,
  targetLabel,
  isEn,
  onChange,
}) => {
  const { isLight } = useTheme();
  const [hsl, setHsl] = useState(() => hexToHsl(value));

  useEffect(() => {
    const currentFromHsl = hslToHex(hsl.h, hsl.s, hsl.l);
    if (currentFromHsl !== value.toUpperCase()) {
      setHsl(hexToHsl(value));
    }
  }, [value, hsl.h, hsl.s, hsl.l]);

  const updateHsl = (next: { h: number; s: number; l: number }) => {
    setHsl(next);
    onChange(hslToHex(next.h, next.s, next.l));
  };

  const pureHueColor = `hsl(${hsl.h}, 100%, 50%)`;
  const satStartColor = `hsl(${hsl.h}, 0%, ${Math.max(15, Math.min(85, hsl.l))}%)`;
  const satEndColor = `hsl(${hsl.h}, 100%, ${Math.max(25, Math.min(65, hsl.l))}%)`;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className={`h-7 w-7 rounded-full border shadow-inner shrink-0 ${
              isLight ? 'border-zinc-900/20' : 'border-white/25'
            }`}
            style={{ backgroundColor: value }}
          />
          <span
            className={`text-xs font-medium ${
              isLight ? 'text-zinc-800' : 'text-zinc-200'
            }`}
          >
            {targetLabel}
          </span>
        </div>
        <span className={`text-[11px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
          {isEn ? 'Slide to pick any color' : 'Desliza para elegir cualquier color'}
        </span>
      </div>

      {/* 1. Full Rainbow Hue Slider */}
      <div className="space-y-1.5">
        <label
          htmlFor="slider-hue"
          className={`block text-[11px] font-medium ${
            isLight ? 'text-zinc-600' : 'text-zinc-400'
          }`}
        >
          {isEn ? 'Color spectrum' : 'Todos los colores'}
        </label>
        <input
          id="slider-hue"
          type="range"
          min={0}
          max={360}
          value={hsl.h}
          onChange={(e) =>
            updateHsl({
              h: Number(e.target.value),
              s: hsl.s < 12 ? 75 : hsl.s,
              l: hsl.l < 8 || hsl.l > 94 ? 52 : hsl.l,
            })
          }
          aria-label={isEn ? 'Color spectrum slider' : 'Selector deslizable de todos los colores'}
          className={`color-range-slider w-full border ${
            isLight ? 'border-zinc-300' : 'border-white/15'
          }`}
          style={{
            background:
              'linear-gradient(to right, #FF0000 0%, #FFFF00 17%, #00FF00 33%, #00FFFF 50%, #0000FF 67%, #FF00FF 83%, #FF0000 100%)',
          }}
        />
      </div>

      {/* 2. Intensity / Saturation + Lightness Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label
            htmlFor="slider-saturation"
            className={`block text-[11px] font-medium ${
              isLight ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            {isEn ? 'Color intensity' : 'Intensidad'}
          </label>
          <input
            id="slider-saturation"
            type="range"
            min={0}
            max={100}
            value={hsl.s}
            onChange={(e) => updateHsl({ ...hsl, s: Number(e.target.value) })}
            aria-label={isEn ? 'Color intensity slider' : 'Selector de intensidad'}
            className={`color-range-slider w-full border ${
              isLight ? 'border-zinc-300' : 'border-white/15'
            }`}
            style={{
              background: `linear-gradient(to right, ${satStartColor}, ${satEndColor})`,
            }}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="slider-lightness"
            className={`block text-[11px] font-medium ${
              isLight ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            {isEn ? 'Brightness (dark to light)' : 'Brillo (oscuro a claro)'}
          </label>
          <input
            id="slider-lightness"
            type="range"
            min={2}
            max={98}
            value={hsl.l}
            onChange={(e) => updateHsl({ ...hsl, l: Number(e.target.value) })}
            aria-label={isEn ? 'Brightness slider' : 'Selector de brillo'}
            className={`color-range-slider w-full border ${
              isLight ? 'border-zinc-300' : 'border-white/15'
            }`}
            style={{
              background: `linear-gradient(to right, #050507 0%, ${pureHueColor} 50%, #FFFFFF 100%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const QuoteSection: React.FC<QuoteSectionProps> = ({ preselectedTypeId }) => {
  const { language, formatFromHnl } = useLocale();
  const { isLight } = useTheme();
  const isEn = language === 'en';

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [showCustomColors, setShowCustomColors] = useState(true);
  const [showMobilePreview, setShowMobilePreview] = useState(false);

  // Core quote configuration (starting from L 3,500)
  const [projectTypeId, setProjectTypeId] = useState<string>('landing');
  const [rubroId, setRubroId] = useState<string>('gastronomia');
  const [pageScaleId, setPageScaleId] = useState<string>('compacto');
  const [designTierId, setDesignTierId] = useState<string>('esencial');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  // Website foundation: style & HEX color palette
  const [fontStyleId, setFontStyleId] = useState<'sans' | 'serif' | 'mono'>('sans');
  const [bgHex, setBgHex] = useState<string>(PALETTE_PRESETS[0].bgHex);
  const [surfaceHex, setSurfaceHex] = useState<string>(PALETTE_PRESETS[0].surfaceHex);
  const [accentHex, setAccentHex] = useState<string>(PALETTE_PRESETS[0].accentHex);
  const [colorTarget, setColorTarget] = useState<'accent' | 'bg' | 'surface'>('accent');

  // Client details
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [referenceFolio, setReferenceFolio] = useState('AP-3500');

  useEffect(() => {
    if (preselectedTypeId) {
      const exists = QUOTE_PROJECT_TYPES.some((t) => t.id === preselectedTypeId);
      setProjectTypeId(exists ? preselectedTypeId : 'corporativo');
      setSubmitted(false);
      setStep(1);
    }
  }, [preselectedTypeId]);

  const activeType =
    QUOTE_PROJECT_TYPES.find((t) => t.id === projectTypeId) ?? QUOTE_PROJECT_TYPES[0];
  const activeRubro = RUBRO_PRESETS.find((r) => r.id === rubroId) ?? RUBRO_PRESETS[0];
  const activeScale =
    QUOTE_PAGE_SCALES.find((s) => s.id === pageScaleId) ?? QUOTE_PAGE_SCALES[0];
  const activeTier =
    QUOTE_DESIGN_TIERS.find((t) => t.id === designTierId) ?? QUOTE_DESIGN_TIERS[0];
  const activeFont = FONT_STYLES.find((f) => f.id === fontStyleId) ?? FONT_STYLES[0];

  const getTypeLabel = (type: (typeof QUOTE_PROJECT_TYPES)[number]) =>
    isEn ? EN_QUOTE_TYPES[type.id]?.label ?? type.label : type.label;
  const getTypeWeeks = (type: (typeof QUOTE_PROJECT_TYPES)[number]) =>
    isEn ? EN_QUOTE_TYPES[type.id]?.weeks ?? type.weeks : type.weeks;
  const getTypeDesc = (type: (typeof QUOTE_PROJECT_TYPES)[number]) =>
    isEn ? EN_QUOTE_TYPES[type.id]?.description ?? type.description : type.description;

  const getScaleLabel = (scale: (typeof QUOTE_PAGE_SCALES)[number]) =>
    isEn ? EN_QUOTE_SCALES[scale.id]?.label ?? scale.label : scale.label;
  const getScaleScreens = (scale: (typeof QUOTE_PAGE_SCALES)[number]) =>
    isEn ? EN_QUOTE_SCALES[scale.id]?.screens ?? scale.screens : scale.screens;

  const getTierLabel = (tier: (typeof QUOTE_DESIGN_TIERS)[number]) =>
    isEn ? EN_QUOTE_TIERS[tier.id]?.label ?? tier.label : tier.label;

  const getAddonLabel = (addon: (typeof QUOTE_ADDONS)[number]) =>
    isEn ? EN_QUOTE_ADDONS[addon.id] ?? addon.label : addon.label;

  const baseAndScaleHnl = activeType.baseHnl + activeScale.extraHnl;
  const baseAndTierHnl = Math.round(baseAndScaleHnl * activeTier.multiplier);
  const activeAddonItems = QUOTE_ADDONS.filter((a) => selectedAddons.includes(a.id));
  const addonsTotalHnl = activeAddonItems.reduce((acc, a) => acc + a.priceHnl, 0);

  const totalHnl = baseAndTierHnl + addonsTotalHnl;
  const depositHnl = Math.round(totalHnl / 2);

  const formatMoney = (amountHnl: number) => formatFromHnl(amountHnl, false);
  const formattedPrice = formatFromHnl(totalHnl, true);
  const formattedDeposit = formatFromHnl(depositHnl, true);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyPreset = (preset: ColorPalettePreset) => {
    setBgHex(preset.bgHex);
    setSurfaceHex(preset.surfaceHex);
    setAccentHex(preset.accentHex);
  };

  // Automatic readable contrast inside the live mini-site preview
  const bgIsLight = isLightColor(bgHex);
  const surfaceIsLight = isLightColor(surfaceHex);
  const accentIsLight = isLightColor(accentHex);

  const previewText = bgIsLight ? '#09090B' : '#FAFAFA';
  const previewMuted = bgIsLight ? '#52525B' : '#A1A1AA';
  const previewBorder = bgIsLight ? 'rgba(9,9,11,0.1)' : 'rgba(255,255,255,0.1)';
  const surfaceText = surfaceIsLight ? '#09090B' : '#FAFAFA';
  const surfaceMuted = surfaceIsLight ? '#52525B' : '#A1A1AA';
  const accentText = accentIsLight ? '#09090B' : '#FFFFFF';

  const brandLabel =
    company.trim() || (isEn ? activeRubro.sampleBrandEn : activeRubro.sampleBrand);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError(isEn ? 'Enter your full name.' : 'Ingresa tu nombre completo.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(isEn ? 'Enter a valid email address.' : 'Ingresa un correo electrónico válido.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setFormError(isEn ? 'Enter a valid WhatsApp number.' : 'Ingresa un número de WhatsApp válido.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setReferenceFolio(`AP-${randomCode}`);
    setFormError('');
    setSubmitted(true);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    const summaryText = isEn
      ? [
          `Apollo Studio Quote (${referenceFolio})`,
          `Client: ${name}${company ? ` · ${company}` : ''}`,
          `Contact: ${email} | ${phone}`,
          `Industry: ${activeRubro.labelEn}`,
          `Selected base: ${getTypeLabel(activeType)} · ${getScaleLabel(activeScale)} (${getScaleScreens(activeScale)})`,
          `Tier & typography: ${getTierLabel(activeTier)} · ${activeFont.labelEn} style`,
          `Colors: ${paletteLabel} (${bgHex} / ${surfaceHex} / ${accentHex})`,
          `Modules: ${
            activeAddonItems.length > 0
              ? activeAddonItems.map((a) => getAddonLabel(a)).join(', ')
              : 'Standard base'
          }`,
          notes.trim() ? `Notes: ${notes.trim()}` : '',
          `Estimated total: ${formattedPrice} (50% deposit: ${formattedDeposit})`,
        ]
          .filter(Boolean)
          .join('\n')
      : [
          `Cotización Apollo Studio (${referenceFolio})`,
          `Cliente: ${name}${company ? ` · ${company}` : ''}`,
          `Contacto: ${email} | ${phone}`,
          `Rubro: ${activeRubro.label}`,
          `Base elegida: ${activeType.label} · ${activeScale.label} (${activeScale.screens})`,
          `Acabado y tipografía: ${activeTier.label} · Estilo ${activeFont.label}`,
          `Colores: ${paletteLabel} (${bgHex} / ${surfaceHex} / ${accentHex})`,
          `Módulos: ${
            activeAddonItems.length > 0
              ? activeAddonItems.map((a) => a.label).join(', ')
              : 'Base estándar'
          }`,
          notes.trim() ? `Notas: ${notes.trim()}` : '',
          `Total estimado: ${formattedPrice} (Anticipo 50%: ${formattedDeposit})`,
        ]
          .filter(Boolean)
          .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  const resetQuote = () => {
    setSubmitted(false);
    setCopied(false);
    setFormError('');
    setStep(1);
  };

  const hasWhatsapp = selectedAddons.includes('whatsapp');
  const hasSeo = selectedAddons.includes('seo');
  const hasCopy = selectedAddons.includes('copy');
  const hasReservas = selectedAddons.includes('reservas');
  const hasPagos = selectedAddons.includes('pagos');
  const hasCms = selectedAddons.includes('cms');

  const isMobileApp = activeType.id === 'appmovil';
  const isEcommerce = activeType.id === 'ecommerce';
  const isWebApp = activeType.id === 'amedida';
  const isCorporate = activeType.id === 'corporativo';
  const isLanding = activeType.id === 'landing';

  const isCompact = activeScale.id === 'compacto';
  const isGrowth = activeScale.id === 'crecimiento';
  const isScalable = activeScale.id === 'escalable';

  const isEsencial = activeTier.id === 'esencial';
  const isEditorial = activeTier.id === 'editorial';
  const isFlagship = activeTier.id === 'flagship';

  const isMonoFont = fontStyleId === 'mono';
  const isSerifFont = fontStyleId === 'serif';

  const brandSlug =
    brandLabel
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 16) || 'tumarca';

  const previewHeroTitle = hasCopy
    ? isEn
      ? `Turn visits into loyal clients at ${brandLabel}`
      : `Convierte visitas en clientes reales en ${brandLabel}`
    : isEn
    ? activeRubro.heroTitleEn
    : activeRubro.heroTitle;

  const previewHeroSub = hasCopy
    ? isEn
      ? 'Persuasive messaging crafted to book faster, build trust, and close more sales.'
      : 'Mensajes persuasivos pensados para generar confianza, destacar tu oferta y cerrar ventas.'
    : isEn
    ? activeRubro.heroSubEn
    : activeRubro.heroSub;

  const headingTypographyClass = isMonoFont
    ? 'font-mono font-bold uppercase tracking-tight'
    : isSerifFont
    ? 'font-semibold tracking-normal'
    : 'font-extrabold tracking-tight';

  const cardRadiusClass = isFlagship
    ? 'rounded-2xl'
    : isEditorial
    ? 'rounded-sm'
    : 'rounded-lg';

  const activePresetMatch = PALETTE_PRESETS.find(
    (p) => p.bgHex === bgHex && p.surfaceHex === surfaceHex && p.accentHex === accentHex
  );
  const paletteLabel = activePresetMatch
    ? isEn
      ? activePresetMatch.nameEn
      : activePresetMatch.name
    : isEn
    ? 'Custom palette'
    : 'Paleta personalizada';

  const previewMarkup = (
    <div className="space-y-3">
      <div
        className={`relative overflow-hidden border transition-all duration-300 ${activeFont.className} ${
          isMobileApp
            ? 'mx-auto max-w-[272px] rounded-[34px] border-[3px] shadow-[0_24px_60px_rgba(0,0,0,0.6)]'
            : isFlagship
            ? 'rounded-[28px] shadow-[0_24px_60px_rgba(0,0,0,0.55)]'
            : isEditorial
            ? 'rounded-[10px] shadow-[0_18px_45px_rgba(0,0,0,0.4)]'
            : 'rounded-xl shadow-none'
        }`}
        style={{
          backgroundColor: bgHex,
          borderColor: isFlagship ? `${accentHex}75` : previewBorder,
          color: previewText,
          boxShadow: isFlagship
            ? `0 24px 56px rgba(0,0,0,0.55), 0 0 42px ${accentHex}2a`
            : undefined,
        }}
      >
        {/* Flagship 3D radial lighting + ambient bottom glow */}
        {isFlagship && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-14 -right-12 h-44 w-44 rounded-full blur-3xl opacity-40"
              style={{ backgroundColor: accentHex }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-10 h-36 w-36 rounded-full blur-3xl opacity-20"
              style={{ backgroundColor: accentHex }}
            />
          </>
        )}

        {/* Mobile App Status Bar & Dynamic Notch */}
        {isMobileApp && (
          <div
            className="relative z-10 flex items-center justify-between px-5 pt-2.5 pb-1 text-[9px] font-mono"
            style={{ color: previewMuted }}
          >
            <span>9:41</span>
            <span
              className="h-3 w-14 rounded-full"
              style={{ backgroundColor: bgIsLight ? 'rgba(9,9,11,0.16)' : 'rgba(255,255,255,0.14)' }}
            />
            <span>5G</span>
          </div>
        )}

        {/* CMS Admin Bar (when CMS add-on is enabled) */}
        {hasCms && (
          <div
            className="relative z-10 flex items-center justify-between gap-2 px-3.5 py-1.5 text-[9px] font-mono border-b"
            style={{
              backgroundColor: bgIsLight ? 'rgba(9,9,11,0.06)' : 'rgba(255,255,255,0.07)',
              borderColor: previewBorder,
              color: previewText,
            }}
          >
            <span className="inline-flex items-center gap-1 font-semibold truncate">
              <Pencil className="h-2.5 w-2.5 shrink-0" style={{ color: accentHex }} />
              <span>{isEn ? 'CMS Admin · Live edit' : 'Panel CMS · Edición en vivo'}</span>
            </span>
            <span
              className="rounded px-1.5 py-0.5 text-[8px] font-semibold shrink-0"
              style={{ backgroundColor: accentHex, color: accentText }}
            >
              {isEn ? '+ Add' : '+ Nuevo'}
            </span>
          </div>
        )}

        {/* Editorial top lookbook kicker rule */}
        {isEditorial && !isMobileApp && (
          <div
            className="relative z-10 flex items-center justify-between px-4 py-1 text-[8px] uppercase tracking-[0.22em] border-b"
            style={{ borderColor: previewBorder, color: previewMuted }}
          >
            <span>{isEn ? 'Editorial Edition' : 'Edición Editorial'}</span>
            <span className="italic normal-case tracking-normal">N° 01 · 2026</span>
          </div>
        )}

        {/* Mini Browser / App Header — distinct per Project Type */}
        <div
          className="relative z-10 flex items-center justify-between gap-2 px-4 py-2.5 border-b text-[10px]"
          style={{ borderColor: previewBorder }}
        >
          <span className={`truncate ${headingTypographyClass}`}>{brandLabel}</span>

          <div className="flex items-center gap-2.5 shrink-0" style={{ color: previewMuted }}>
            {!isMobileApp && isCorporate && (
              <>
                <span>{isEn ? 'Home' : 'Inicio'}</span>
                <span>{isEn ? 'Services' : 'Servicios'}</span>
                <span className="hidden sm:inline">{isEn ? 'About' : 'Nosotros'}</span>
              </>
            )}

            {!isMobileApp && isEcommerce && (
              <span
                className="hidden sm:inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[8px]"
                style={{ borderColor: previewBorder }}
              >
                <Search className="h-2.5 w-2.5" />
                <span>{isEn ? 'Search' : 'Buscar'}</span>
              </span>
            )}

            {!isMobileApp && isWebApp && (
              <>
                <span className="font-semibold" style={{ color: previewText }}>
                  {isEn ? 'Overview' : 'Panel'}
                </span>
                <span>{isEn ? 'Orders' : 'Órdenes'}</span>
                <span className="hidden sm:inline">{isEn ? 'Clients' : 'Clientes'}</span>
              </>
            )}

            {isEcommerce && (
              <span className="inline-flex items-center gap-1 font-mono text-[9px]" style={{ color: previewText }}>
                <ShoppingBag className="h-3 w-3" style={{ color: accentHex }} />
                <span>(2)</span>
              </span>
            )}

            <span
              className={`px-2.5 py-0.5 font-semibold whitespace-nowrap ${
                isEditorial ? 'rounded-sm' : 'rounded-full'
              }`}
              style={{ backgroundColor: accentHex, color: accentText }}
            >
              {isEcommerce
                ? isEn
                  ? 'Shop'
                  : 'Tienda'
                : isWebApp
                ? isEn
                  ? 'New order'
                  : '+ Orden'
                : isLanding
                ? isEn
                  ? 'Get started'
                  : 'Empezar'
                : isEn
                ? 'Contact'
                : 'Contacto'}
            </span>
          </div>
        </div>

        {/* Dynamic Body Preview */}
        <div className={`relative z-10 space-y-3 ${isEditorial ? 'p-4 sm:p-5' : 'p-3.5 sm:p-4'}`}>
          {/* Hero Frame — clearly adapts to Landing (centered), Editorial (framed mat), Flagship (3D tilt + glass) & Esencial (flat clean) */}
          <div
            className={`relative overflow-hidden border bg-zinc-900 transition-transform duration-300 ${
              isMobileApp ? 'aspect-[4/3]' : isEditorial ? 'aspect-[16/10]' : 'aspect-[16/9]'
            } ${
              isEditorial
                ? 'rounded-sm p-1.5'
                : isFlagship
                ? 'rounded-2xl [transform:perspective(900px)_rotateX(3deg)]'
                : 'rounded-lg'
            }`}
            style={{
              borderColor: isFlagship ? `${accentHex}80` : previewBorder,
              backgroundColor: isEditorial ? surfaceHex : undefined,
              boxShadow: isFlagship ? `0 16px 32px rgba(0,0,0,0.45), 0 0 24px ${accentHex}26` : undefined,
            }}
          >
            <div className={`relative h-full w-full overflow-hidden ${isEditorial ? 'rounded-[2px]' : ''}`}>
              <img
                src={activeRubro.heroImg}
                alt={`Vista previa de diseño web para ${isEn ? activeRubro.labelEn : activeRubro.label} en Tegucigalpa — Apollo Studio`}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover object-center transition-transform duration-500 ${
                  isFlagship ? 'scale-[1.06]' : ''
                }`}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 ${
                  isLanding
                    ? 'bg-gradient-to-t from-black/90 via-black/60 to-black/35'
                    : 'bg-gradient-to-t from-black/90 via-black/45 to-black/15'
                }`}
              />

              {/* Tier / Project Format Pill */}
              <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                {isFlagship && (
                  <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[8px] font-medium bg-black/55 backdrop-blur-md border border-white/30 text-white">
                    <Layers className="h-2.5 w-2.5" style={{ color: accentHex }} />
                    <span>{isEn ? '3D & Glassmorphism' : '3D y Cristal'}</span>
                  </span>
                )}
                {isEditorial && (
                  <span className="inline-flex items-center rounded-sm px-2 py-0.5 text-[8px] font-medium bg-black/65 border border-white/20 text-zinc-100 italic">
                    {isEn ? 'Editorial Lookbook' : 'Diseño Editorial'}
                  </span>
                )}
                {isEsencial && (
                  <span className="inline-flex items-center rounded px-2 py-0.5 text-[8px] font-medium bg-black/55 border border-white/15 text-zinc-200">
                    {isEn ? 'Essential Clean' : 'Minimalista'}
                  </span>
                )}
              </div>

              {/* Hero Text Alignment: Centered spotlight for Landing, Left-aligned for others */}
              <div
                className={`absolute inset-x-0 bottom-0 p-3.5 sm:p-4 space-y-1 text-white ${
                  isLanding && !isMobileApp ? 'text-center flex flex-col items-center' : ''
                }`}
              >
                <span
                  className={`inline-block text-[9px] uppercase tracking-wider ${
                    isEditorial ? 'italic normal-case tracking-normal text-[10px]' : 'font-mono'
                  }`}
                  style={{ color: accentHex }}
                >
                  {isEn ? activeRubro.labelEn : activeRubro.label}
                </span>
                <div
                  className={`leading-tight text-white ${headingTypographyClass} ${
                    isMonoFont ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
                  }`}
                >
                  {previewHeroTitle}
                </div>
                <p className="text-[10px] leading-snug text-zinc-200 line-clamp-2 max-w-[36ch]">
                  {previewHeroSub}
                </p>
                {hasCopy && (
                  <p className="text-[9px] font-medium pt-0.5" style={{ color: accentHex }}>
                    {isEn ? '✓ Benefit-led copy · Higher conversion' : '✓ Textos persuasivos · Mayor conversión'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* PROJECT TYPE SPECIFIC BAND */}
          {/* Corporate: Trust / Company Trajectory Strip */}
          {isCorporate && (
            <div
              className={`grid grid-cols-3 gap-2 border px-2.5 py-2 text-center text-[9px] ${cardRadiusClass}`}
              style={{ backgroundColor: surfaceHex, borderColor: previewBorder, color: surfaceText }}
            >
              <div>
                <div className={`text-[10px] ${headingTypographyClass}`} style={{ color: accentHex }}>
                  5+ {isEn ? 'yrs' : 'años'}
                </div>
                <div className="text-[8px]" style={{ color: surfaceMuted }}>
                  {isEn ? 'Experience' : 'Trayectoria'}
                </div>
              </div>
              <div className="border-x" style={{ borderColor: previewBorder }}>
                <div className={`text-[10px] ${headingTypographyClass}`}>100%</div>
                <div className="text-[8px]" style={{ color: surfaceMuted }}>
                  {isEn ? 'Direct care' : 'Trato directo'}
                </div>
              </div>
              <div>
                <div className={`text-[10px] ${headingTypographyClass}`}>24h</div>
                <div className="text-[8px]" style={{ color: surfaceMuted }}>
                  {isEn ? 'Response' : 'Respuesta'}
                </div>
              </div>
            </div>
          )}

          {/* E-Commerce: Store Category Filter Bar */}
          {isEcommerce && (
            <div className="flex items-center gap-1.5 overflow-hidden text-[9px]">
              <span
                className="rounded-full px-2.5 py-0.5 font-semibold shrink-0"
                style={{ backgroundColor: accentHex, color: accentText }}
              >
                {isEn ? 'All' : 'Todos'}
              </span>
              <span
                className="rounded-full border px-2.5 py-0.5 shrink-0"
                style={{ borderColor: previewBorder, color: previewMuted }}
              >
                {isEn ? 'Best sellers' : 'Destacados'}
              </span>
              <span
                className="rounded-full border px-2.5 py-0.5 shrink-0"
                style={{ borderColor: previewBorder, color: previewMuted }}
              >
                {isEn ? 'New in' : 'Nuevo'}
              </span>
            </div>
          )}

          {/* Web App: 3-Metric Operational KPI Strip */}
          {isWebApp && (
            <div
              className={`grid grid-cols-3 gap-1.5 border p-2 text-center ${cardRadiusClass}`}
              style={{ backgroundColor: surfaceHex, borderColor: previewBorder, color: surfaceText }}
            >
              <div>
                <div className="text-[11px] font-bold font-mono" style={{ color: accentHex }}>
                  148
                </div>
                <div className="text-[8px]" style={{ color: surfaceMuted }}>
                  {isEn ? 'Active users' : 'Activos'}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold font-mono">98%</div>
                <div className="text-[8px]" style={{ color: surfaceMuted }}>
                  {isEn ? 'Uptime' : 'Operación'}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold font-mono">+34%</div>
                <div className="text-[8px]" style={{ color: surfaceMuted }}>
                  {isEn ? 'Month' : 'Mes'}
                </div>
              </div>
            </div>
          )}

          {/* Editorial dual rule divider */}
          {isEditorial && (
            <div className="flex items-center gap-2 text-[8px] uppercase tracking-[0.2em]" style={{ color: previewMuted }}>
              <span className="h-px flex-1" style={{ backgroundColor: previewBorder }} />
              <span>{isEn ? 'Selection' : 'Selección'}</span>
              <span className="h-px flex-1" style={{ backgroundColor: previewBorder }} />
            </div>
          )}

          {/* Main 2-Card Row (Web App shows live Orders Table instead of Card 1 photo; E-Commerce shows price + Add to cart) */}
          <div className={`grid gap-2.5 ${isMobileApp ? 'grid-cols-1' : 'grid-cols-2'}`}>
            {isWebApp ? (
              <div
                className={`border p-2.5 space-y-1.5 ${cardRadiusClass} ${
                  isFlagship ? 'shadow-[0_14px_30px_rgba(0,0,0,0.4)]' : ''
                }`}
                style={{
                  backgroundColor: surfaceHex,
                  borderColor: isFlagship ? `${accentHex}50` : previewBorder,
                  color: surfaceText,
                }}
              >
                <div className="flex items-center justify-between text-[9px] font-mono" style={{ color: surfaceMuted }}>
                  <span>{isEn ? 'LIVE QUEUE' : 'ÓRDENES EN VIVO'}</span>
                  <span style={{ color: accentHex }}>● Online</span>
                </div>
                <div
                  className="flex items-center justify-between rounded px-2 py-1 text-[9px] border"
                  style={{ borderColor: previewBorder }}
                >
                  <span className="font-mono font-semibold">#1042</span>
                  <span className="truncate mx-1" style={{ color: surfaceMuted }}>
                    {isEn ? 'In progress' : 'En proceso'}
                  </span>
                </div>
                <div
                  className="flex items-center justify-between rounded px-2 py-1 text-[9px] border"
                  style={{ borderColor: previewBorder }}
                >
                  <span className="font-mono font-semibold">#1041</span>
                  <span className="font-semibold" style={{ color: accentHex }}>
                    {isEn ? 'Completed' : 'Listo'}
                  </span>
                </div>
              </div>
            ) : (
              <div
                className={`overflow-hidden border transition-all ${cardRadiusClass} ${
                  isFlagship ? 'shadow-[0_14px_30px_rgba(0,0,0,0.4)]' : ''
                }`}
                style={{
                  backgroundColor: surfaceHex,
                  borderColor: isFlagship ? `${accentHex}50` : previewBorder,
                  color: surfaceText,
                }}
              >
                <div className="h-16 sm:h-20 w-full overflow-hidden bg-zinc-900">
                  <img
                    src={activeRubro.secondaryImg}
                    alt={`${isEn ? activeRubro.card1TitleEn : activeRubro.card1Title} — ejemplo de tarjeta de servicio Apollo Studio`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="p-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className={`text-[11px] truncate ${isMonoFont ? 'font-mono uppercase' : 'font-semibold'}`}>
                      {isEn ? activeRubro.card1TitleEn : activeRubro.card1Title}
                    </div>
                    <div className="text-[10px] mt-0.5 truncate" style={{ color: surfaceMuted }}>
                      {isEn ? activeRubro.card1SubEn : activeRubro.card1Sub}
                    </div>
                  </div>
                  {isEcommerce && (
                    <div className="shrink-0 text-right">
                      <div className="text-[10px] font-mono font-bold" style={{ color: accentHex }}>
                        {formatMoney(950)}
                      </div>
                      <div className="text-[8px] font-semibold" style={{ color: surfaceMuted }}>
                        + {isEn ? 'Add' : 'Agregar'}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Card 2: Booking / Payments / Conversion */}
            <div
              className={`p-3 border flex flex-col justify-between transition-all ${cardRadiusClass} ${
                isFlagship ? 'shadow-[0_14px_30px_rgba(0,0,0,0.4)]' : ''
              }`}
              style={{
                backgroundColor: surfaceHex,
                borderColor: isFlagship ? `${accentHex}50` : previewBorder,
                color: surfaceText,
              }}
            >
              <div>
                <div className="h-1 w-5 rounded-full mb-2" style={{ backgroundColor: accentHex }} />
                <div className={`text-[11px] ${isMonoFont ? 'font-mono uppercase' : 'font-semibold'}`}>
                  {hasReservas
                    ? isEn
                      ? 'Online booking'
                      : 'Agenda disponible'
                    : isEn
                    ? activeRubro.card2TitleEn
                    : activeRubro.card2Title}
                </div>
                <div className="text-[10px] mt-0.5 leading-snug" style={{ color: surfaceMuted }}>
                  {hasReservas
                    ? isEn
                      ? 'Pick your time slot:'
                      : 'Elige tu horario hoy:'
                    : isEn
                    ? activeRubro.card2SubEn
                    : activeRubro.card2Sub}
                </div>

                {hasReservas && (
                  <div className="mt-2 flex items-center gap-1 flex-wrap">
                    <span
                      className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[8px] font-mono font-semibold"
                      style={{ backgroundColor: accentHex, color: accentText }}
                    >
                      <Calendar className="h-2.5 w-2.5" />
                      10:00
                    </span>
                    <span
                      className="rounded px-1.5 py-0.5 text-[8px] font-mono border"
                      style={{ borderColor: previewBorder, color: surfaceMuted }}
                    >
                      14:30
                    </span>
                    <span
                      className="rounded px-1.5 py-0.5 text-[8px] font-mono border"
                      style={{ borderColor: previewBorder, color: surfaceMuted }}
                    >
                      16:00
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-2 space-y-1.5">
                {hasPagos && (
                  <div className="flex items-center gap-1 text-[8px] font-mono" style={{ color: surfaceMuted }}>
                    <Lock className="h-2.5 w-2.5 shrink-0" style={{ color: accentHex }} />
                    <span>Visa · Mastercard · Apple Pay</span>
                  </div>
                )}
                <span
                  className={`inline-block px-2.5 py-0.5 text-[9px] font-semibold ${
                    isEditorial ? 'rounded-sm' : 'rounded-full'
                  }`}
                  style={{ backgroundColor: accentHex, color: accentText }}
                >
                  {hasPagos
                    ? isEn
                      ? 'Pay online'
                      : 'Pagar en línea'
                    : hasReservas
                    ? isEn
                      ? 'Confirm slot'
                      : 'Confirmar cita'
                    : isEcommerce
                    ? isEn
                      ? 'Buy now'
                      : 'Comprar'
                    : isEn
                    ? 'Start now'
                    : 'Solicitar'}
                </span>
              </div>
            </div>
          </div>

          {/* SITE SCALE VISUAL DIFFERENCE */}
          {/* Crecimiento (4-8 sections): Extra 3-tile section strip */}
          {isGrowth && (
            <div className="grid grid-cols-3 gap-1.5 text-center text-[8px]">
              {[
                isEn ? 'Gallery' : 'Galería',
                isEn ? 'Reviews ★' : 'Reseñas ★',
                isEn ? 'Location' : 'Ubicación',
              ].map((item) => (
                <div
                  key={item}
                  className={`border px-2 py-1.5 font-medium truncate ${cardRadiusClass}`}
                  style={{ backgroundColor: surfaceHex, borderColor: previewBorder, color: surfaceText }}
                >
                  {item}
                </div>
              ))}
            </div>
          )}

          {/* Escalable (10+ views & flows): 4-module portal strip + multi-column sitemap footer */}
          {isScalable && (
            <div
              className={`border p-2.5 space-y-2 ${cardRadiusClass}`}
              style={{ backgroundColor: surfaceHex, borderColor: previewBorder, color: surfaceText }}
            >
              <div className="flex items-center justify-between text-[8px] font-mono" style={{ color: surfaceMuted }}>
                <span>{isEn ? 'FULL ARCHITECTURE · 10+ VIEWS' : 'ARQUITECTURA COMPLETA · 10+ VISTAS'}</span>
                <span style={{ color: accentHex }}>4 {isEn ? 'modules' : 'módulos'}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 text-[8px] font-medium">
                {[
                  isEn ? 'Catalog' : 'Catálogo',
                  isEn ? 'Branches' : 'Sucursales',
                  'Blog',
                  isEn ? 'Client portal' : 'Portal',
                ].map((mod) => (
                  <span
                    key={mod}
                    className="rounded border px-1.5 py-1 text-center truncate"
                    style={{ borderColor: previewBorder }}
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* SEO & Google Maps Snippet (when seo add-on selected) */}
          {hasSeo && (
            <div
              className={`border p-2.5 flex items-center justify-between gap-2 text-[9px] ${cardRadiusClass}`}
              style={{ backgroundColor: surfaceHex, borderColor: previewBorder, color: surfaceText }}
            >
              <div className="min-w-0">
                <div className="font-mono text-[8px] truncate" style={{ color: surfaceMuted }}>
                  google.com › {brandSlug}.com
                </div>
                <div className="font-semibold truncate">
                  {brandLabel} · {isEn ? activeRubro.labelEn : activeRubro.label}
                </div>
              </div>
              <span
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[8px] font-semibold shrink-0"
                style={{ backgroundColor: `${accentHex}22`, color: accentHex }}
              >
                <MapPin className="h-2.5 w-2.5" />
                <span>4.9 ★ Maps</span>
              </span>
            </div>
          )}

          {/* Compact vs Growth vs Scalable summary footer */}
          <div
            className="flex items-center justify-between gap-2 pt-2 border-t text-[9px]"
            style={{ borderColor: previewBorder, color: previewMuted }}
          >
            <span>
              {isScalable
                ? isEn
                  ? '10+ connected pages'
                  : '10+ vistas y flujos'
                : isGrowth
                ? isEn
                  ? '4–8 structured pages'
                  : '4–8 secciones'
                : isEn
                ? '1–3 essential views'
                : '1–3 vistas esenciales'}
            </span>
            <span className="font-mono truncate">
              {isScalable
                ? isEn
                  ? 'Portal · Multi-branch'
                  : 'Portal · Multisede'
                : isGrowth
                ? isEn
                  ? 'Gallery · Reviews'
                  : 'Galería · Reseñas'
                : isEn
                ? 'Direct flow'
                : 'Flujo directo'}
            </span>
          </div>

          {/* Floating WhatsApp Direct Button (when whatsapp add-on selected) */}
          {hasWhatsapp && (
            <div className="flex justify-end pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-2.5 py-1 text-[9px] font-bold text-zinc-950 shadow-[0_6px_18px_rgba(37,211,102,0.4)]">
                <MessageCircle className="h-3 w-3 fill-current" />
                <span>WhatsApp</span>
              </span>
            </div>
          )}
        </div>

        {/* Mobile App Bottom Tab Navigation */}
        {isMobileApp && (
          <div
            className="relative z-10 grid grid-cols-4 border-t px-2 py-2 text-center text-[8px] font-medium"
            style={{
              backgroundColor: surfaceHex,
              borderColor: previewBorder,
              color: surfaceMuted,
            }}
          >
            <span className="font-semibold" style={{ color: accentHex }}>
              {isEn ? 'Home' : 'Inicio'}
            </span>
            <span>{isEcommerce ? (isEn ? 'Shop' : 'Tienda') : isEn ? 'Menu' : 'Menú'}</span>
            <span>{hasReservas ? (isEn ? 'Book' : 'Citas') : isEn ? 'Saved' : 'Guardado'}</span>
            <span>{isEn ? 'Profile' : 'Perfil'}</span>
          </div>
        )}
      </div>

      {/* Informative preview disclaimer */}
      <p
        className={`text-[11px] leading-relaxed px-1 ${
          isLight ? 'text-zinc-500' : 'text-zinc-400'
        }`}
      >
        {isEn
          ? 'Informative preview only — not the final deliverable. Your website or app is designed and built 100% custom for your brand.'
          : 'Vista previa únicamente informativa, no es el resultado final. Tu sitio o app se diseña y programa 100% a la medida de tu marca.'}
      </p>
    </div>
  );

  const steps = [
    { id: 1 as const, label: isEn ? '1. Project' : '1. Proyecto' },
    { id: 2 as const, label: isEn ? '2. Style & Extras' : '2. Estilo y Extras' },
    { id: 3 as const, label: isEn ? '3. Send Quote' : '3. Enviar' },
  ];

  return (
    <section
      id="cotizar"
      className={`py-16 sm:py-24 transition-colors duration-200 ${
        isLight ? 'bg-[#fafafa] text-zinc-950' : 'bg-[#080809] text-zinc-100'
      }`}
    >
      <div className="mx-auto max-w-5xl px-6">
        {/* Header */}
        <div className="mb-8">
          <p
            className={`text-xs uppercase tracking-[0.2em] font-semibold mb-2 ${
              isLight ? 'text-zinc-500' : 'text-zinc-400'
            }`}
          >
            {isEn
              ? `Quick estimator · From ${formatMoney(3500)}`
              : `Cotizador simple · Desde ${formatMoney(3500)}`}
          </p>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] leading-[1.08] ${
              isLight ? 'text-zinc-950' : 'text-white'
            }`}
            style={{ textWrap: 'balance' }}
          >
            {isEn ? 'Quote your project in 3 steps' : 'Cotiza tu proyecto en 3 pasos'}
          </h2>
        </div>

        {/* Stepper Bar */}
        <div
          className={`mb-6 grid grid-cols-3 gap-2 rounded-2xl sm:rounded-full border p-1.5 ${
            isLight
              ? 'bg-white border-zinc-200 shadow-xs'
              : 'bg-[#101013] border-white/[0.08]'
          }`}
        >
          {steps.map((s) => {
            const active = step === s.id;
            const completed = step > s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setStep(s.id);
                }}
                className={`rounded-xl sm:rounded-full px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all text-center whitespace-nowrap cursor-pointer ${
                  active
                    ? isLight
                      ? 'bg-zinc-950 text-white shadow-sm'
                      : 'bg-white text-zinc-950 shadow-sm'
                    : completed
                      ? isLight
                        ? 'text-zinc-700 hover:bg-zinc-100'
                        : 'text-zinc-200 hover:bg-white/[0.06]'
                      : isLight
                        ? 'text-zinc-500 hover:text-zinc-950'
                        : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: Active Step Card */}
          <div className="lg:col-span-7">
            <div
              className={`rounded-[28px] sm:rounded-[32px] border p-5 sm:p-7 space-y-6 ${
                isLight
                  ? 'bg-white border-zinc-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.06)]'
                  : 'bg-gradient-to-b from-[#141418] to-[#0c0c0f] border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.4)]'
              }`}
            >
              {step === 1 && (
                <>
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <h3
                        className={`text-sm sm:text-base font-semibold ${
                          isLight ? 'text-zinc-950' : 'text-white'
                        }`}
                      >
                        {isEn ? 'What are we building?' : '¿Qué tipo de proyecto necesitas?'}
                      </h3>
                      <span
                        className={`text-[11px] font-mono ${
                          isLight ? 'text-zinc-500' : 'text-zinc-400'
                        }`}
                      >
                        {isEn ? `From ${formatMoney(3500)}` : `Desde ${formatMoney(3500)}`}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {QUOTE_PROJECT_TYPES.map((type) => {
                        const selected = projectTypeId === type.id;
                        return (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => setProjectTypeId(type.id)}
                            className={`rounded-2xl p-4 text-left transition-all border cursor-pointer ${
                              selected
                                ? isLight
                                  ? 'bg-zinc-950 text-white border-zinc-950'
                                  : 'bg-white text-zinc-950 border-white'
                                : isLight
                                  ? 'bg-zinc-50 text-zinc-800 border-zinc-200 hover:border-zinc-400'
                                  : 'bg-[#080809] text-zinc-200 border-white/[0.1] hover:border-white/30'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold">{getTypeLabel(type)}</span>
                              <span
                                className={`text-xs font-mono tabular-nums font-semibold ${
                                  selected
                                    ? isLight
                                      ? 'text-zinc-200'
                                      : 'text-zinc-900'
                                    : isLight
                                      ? 'text-zinc-600'
                                      : 'text-zinc-300'
                                }`}
                              >
                                {formatMoney(type.baseHnl)}
                              </span>
                            </div>
                            <p
                              className={`mt-1 text-xs leading-relaxed ${
                                selected
                                  ? isLight
                                    ? 'text-zinc-300'
                                    : 'text-zinc-700'
                                  : isLight
                                    ? 'text-zinc-500'
                                    : 'text-zinc-400'
                              }`}
                            >
                              {getTypeDesc(type)}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3
                      className={`text-sm font-semibold mb-3 ${
                        isLight ? 'text-zinc-950' : 'text-white'
                      }`}
                    >
                      {isEn ? 'What industry is your business in?' : '¿De qué rubro es tu negocio?'}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {RUBRO_PRESETS.map((rubro) => {
                        const selected = rubro.id === rubroId;
                        return (
                          <button
                            key={rubro.id}
                            type="button"
                            onClick={() => setRubroId(rubro.id)}
                            className={`rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-all border cursor-pointer truncate ${
                              selected
                                ? isLight
                                  ? 'bg-zinc-950 text-white border-zinc-950 font-semibold'
                                  : 'bg-white text-zinc-950 border-white font-semibold'
                                : isLight
                                  ? 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400'
                                  : 'bg-[#080809] text-zinc-300 border-white/[0.1] hover:border-white/30'
                            }`}
                          >
                            {isEn ? rubro.labelEn : rubro.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3
                      className={`text-sm font-semibold mb-3 ${
                        isLight ? 'text-zinc-950' : 'text-white'
                      }`}
                    >
                      {isEn ? 'How big is the project?' : '¿Qué tamaño tendrá tu sitio?'}
                    </h3>
                    <div className="grid grid-cols-3 gap-2.5">
                      {QUOTE_PAGE_SCALES.map((scale) => {
                        const selected = scale.id === pageScaleId;
                        return (
                          <button
                            key={scale.id}
                            type="button"
                            onClick={() => setPageScaleId(scale.id)}
                            className={`rounded-2xl p-3.5 text-left transition-all border cursor-pointer ${
                              selected
                                ? isLight
                                  ? 'bg-zinc-950 text-white border-zinc-950'
                                  : 'bg-white text-zinc-950 border-white'
                                : isLight
                                  ? 'bg-zinc-50 text-zinc-800 border-zinc-200 hover:border-zinc-400'
                                  : 'bg-[#080809] text-zinc-300 border-white/[0.1] hover:border-white/30'
                            }`}
                          >
                            <div className="text-xs sm:text-sm font-semibold">
                              {getScaleLabel(scale)}
                            </div>
                            <div
                              className={`mt-0.5 text-[11px] font-mono tabular-nums ${
                                selected
                                  ? isLight
                                    ? 'text-zinc-300'
                                    : 'text-zinc-700'
                                  : isLight
                                    ? 'text-zinc-500'
                                    : 'text-zinc-400'
                              }`}
                            >
                              {getScaleScreens(scale)}
                            </div>
                            <div
                              className={`mt-1.5 text-[11px] font-mono tabular-nums ${
                                selected
                                  ? isLight
                                    ? 'text-zinc-200 font-semibold'
                                    : 'text-zinc-900 font-semibold'
                                  : 'text-zinc-500'
                              }`}
                            >
                              {scale.extraHnl === 0
                                ? isEn
                                  ? 'Included'
                                  : 'Incluido'
                                : `+${formatMoney(scale.extraHnl)}`}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        isLight
                          ? 'border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                          : 'border-white/25 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-white/45'
                      }`}
                    >
                      <span>{isEn ? 'Next: Style & Extras' : 'Siguiente: Estilo y Extras'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p
                        className={`text-xs font-medium mb-2 ${
                          isLight ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        {isEn ? 'Visual tier' : 'Nivel visual'}
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {QUOTE_DESIGN_TIERS.map((tier) => {
                          const selected = tier.id === designTierId;
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() => setDesignTierId(tier.id)}
                              className={`rounded-xl px-2.5 py-2.5 text-center text-xs font-medium transition-all border cursor-pointer ${
                                selected
                                  ? isLight
                                    ? 'bg-zinc-950 text-white border-zinc-950 font-semibold'
                                    : 'bg-white text-zinc-950 border-white font-semibold'
                                  : isLight
                                    ? 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400'
                                    : 'bg-[#080809] text-zinc-300 border-white/[0.1] hover:border-white/30'
                              }`}
                            >
                              {getTierLabel(tier).split(' ')[0]}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p
                        className={`text-xs font-medium mb-2 ${
                          isLight ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        {isEn ? 'Base typography' : 'Tipografía base'}
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {FONT_STYLES.map((font) => {
                          const selected = font.id === fontStyleId;
                          return (
                            <button
                              key={font.id}
                              type="button"
                              onClick={() => setFontStyleId(font.id)}
                              className={`rounded-xl px-2.5 py-2.5 text-center text-xs font-medium transition-all border cursor-pointer ${
                                selected
                                  ? isLight
                                    ? 'bg-zinc-950 text-white border-zinc-950 font-semibold'
                                    : 'bg-white text-zinc-950 border-white font-semibold'
                                  : isLight
                                    ? 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400'
                                    : 'bg-[#080809] text-zinc-300 border-white/[0.1] hover:border-white/30'
                              }`}
                            >
                              {isEn ? font.labelEn : font.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div>
                    <p
                      className={`text-xs font-medium mb-2.5 ${
                        isLight ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      {isEn ? 'Optional add-ons' : 'Extras opcionales'}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {QUOTE_ADDONS.map((addon) => {
                        const active = selectedAddons.includes(addon.id);
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            onClick={() => toggleAddon(addon.id)}
                            className={`flex items-center justify-between gap-2 rounded-2xl px-4 py-3 text-left text-xs transition-all border cursor-pointer ${
                              active
                                ? isLight
                                  ? 'bg-zinc-950/[0.06] text-zinc-950 border-zinc-950 font-semibold'
                                  : 'bg-white/[0.1] text-white border-white/45'
                                : isLight
                                  ? 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400'
                                  : 'bg-[#080809] text-zinc-300 border-white/[0.1] hover:border-white/30'
                            }`}
                          >
                            <span className="truncate font-medium">{getAddonLabel(addon)}</span>
                            <span
                              className={`font-mono tabular-nums text-[11px] shrink-0 ${
                                isLight
                                  ? active
                                    ? 'text-zinc-900'
                                    : 'text-zinc-500'
                                  : 'text-zinc-400'
                              }`}
                            >
                              +{formatMoney(addon.priceHnl)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Clean Color Palette Selector + Full-Spectrum Slider */}
                  <div
                    className={`space-y-3 pt-2 border-t ${
                      isLight ? 'border-zinc-200' : 'border-white/[0.06]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p
                        className={`text-xs font-medium ${
                          isLight ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        {isEn ? 'Suggested color style' : 'Paleta de colores sugerida'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowCustomColors((prev) => !prev)}
                        className={`inline-flex items-center gap-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                          isLight
                            ? 'text-zinc-700 hover:text-zinc-950'
                            : 'text-zinc-300 hover:text-white'
                        }`}
                      >
                        <Palette className="h-3.5 w-3.5" />
                        <span>
                          {showCustomColors
                            ? isEn
                              ? 'Hide color slider'
                              : 'Ocultar selector'
                            : isEn
                            ? 'Customize with slider'
                            : 'Elegir cualquier color'}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            showCustomColors ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {PALETTE_PRESETS.map((preset) => {
                        const isActive =
                          bgHex === preset.bgHex &&
                          surfaceHex === preset.surfaceHex &&
                          accentHex === preset.accentHex;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => applyPreset(preset)}
                            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-all border cursor-pointer ${
                              isActive
                                ? isLight
                                  ? 'bg-zinc-950 text-white border-zinc-950 font-semibold'
                                  : 'bg-white text-zinc-950 border-white font-semibold'
                                : isLight
                                  ? 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400'
                                  : 'bg-[#080809] text-zinc-300 border-white/[0.1] hover:border-white/30'
                            }`}
                          >
                            <span className="flex items-center -space-x-1">
                              <span
                                className={`h-3 w-3 rounded-full ring-1 ${
                                  isLight ? 'ring-black/15' : 'ring-white/20'
                                }`}
                                style={{ backgroundColor: preset.bgHex }}
                              />
                              <span
                                className={`h-3 w-3 rounded-full ring-1 ${
                                  isLight ? 'ring-black/15' : 'ring-white/20'
                                }`}
                                style={{ backgroundColor: preset.accentHex }}
                              />
                            </span>
                            <span>{isEn ? preset.nameEn : preset.name}</span>
                          </button>
                        );
                      })}
                    </div>

                    {showCustomColors && (
                      <div
                        className={`rounded-2xl border p-4 space-y-4 ${
                          isLight
                            ? 'bg-zinc-50 border-zinc-200'
                            : 'bg-[#080809] border-white/[0.08]'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div
                            className={`inline-flex rounded-full border p-1 ${
                              isLight
                                ? 'bg-white border-zinc-200'
                                : 'bg-[#101013] border-white/[0.08]'
                            }`}
                          >
                            {(
                              [
                                { id: 'accent', label: isEn ? 'Accent' : 'Acento', dot: accentHex },
                                { id: 'bg', label: isEn ? 'Background' : 'Fondo', dot: bgHex },
                                { id: 'surface', label: isEn ? 'Cards' : 'Tarjetas', dot: surfaceHex },
                              ] as const
                            ).map((tab) => (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => setColorTarget(tab.id)}
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                                  colorTarget === tab.id
                                    ? isLight
                                      ? 'bg-zinc-950 text-white'
                                      : 'bg-white text-zinc-950'
                                    : isLight
                                      ? 'text-zinc-600 hover:text-zinc-950'
                                      : 'text-zinc-400 hover:text-white'
                                }`}
                              >
                                <span
                                  className="h-2.5 w-2.5 rounded-full ring-1 ring-black/20 shrink-0"
                                  style={{ backgroundColor: tab.dot }}
                                />
                                <span>{tab.label}</span>
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => applyPreset(PALETTE_PRESETS[0])}
                            className={`inline-flex items-center gap-1 text-[11px] cursor-pointer ${
                              isLight
                                ? 'text-zinc-500 hover:text-zinc-950'
                                : 'text-zinc-400 hover:text-white'
                            }`}
                          >
                            <RotateCcw className="h-3 w-3" />
                            <span>{isEn ? 'Reset' : 'Reiniciar'}</span>
                          </button>
                        </div>

                        <ColorSpectrumSlider
                          value={
                            colorTarget === 'accent'
                              ? accentHex
                              : colorTarget === 'bg'
                              ? bgHex
                              : surfaceHex
                          }
                          targetLabel={
                            colorTarget === 'accent'
                              ? isEn
                                ? 'Accent (buttons & highlights)'
                                : 'Acento (botones y detalles)'
                              : colorTarget === 'bg'
                              ? isEn
                                ? 'Main background'
                                : 'Fondo principal'
                              : isEn
                              ? 'Cards & containers'
                              : 'Tarjetas y bloques'
                          }
                          isEn={isEn}
                          onChange={(nextHex) => {
                            if (colorTarget === 'accent') setAccentHex(nextHex);
                            if (colorTarget === 'bg') setBgHex(nextHex);
                            if (colorTarget === 'surface') setSurfaceHex(nextHex);
                          }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        isLight
                          ? 'text-zinc-600 hover:text-zinc-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>{isEn ? 'Back' : 'Atrás'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        isLight
                          ? 'border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                          : 'border-white/25 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-white/45'
                      }`}
                    >
                      <span>{isEn ? 'Next: Contact & Send' : 'Siguiente: Enviar'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  {submitted ? (
                    <div className="space-y-4 py-2">
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${
                            isLight ? 'bg-zinc-950 text-white' : 'bg-white text-zinc-950'
                          }`}
                        >
                          <Check className="h-5 w-5" />
                        </div>
                        <span
                          className={`font-mono text-xs ${
                            isLight ? 'text-zinc-600' : 'text-zinc-300'
                          }`}
                        >
                          {isEn ? `Ref ${referenceFolio}` : `Folio ${referenceFolio}`}
                        </span>
                      </div>

                      <div>
                        <h3
                          className={`text-xl font-bold ${
                            isLight ? 'text-zinc-950' : 'text-white'
                          }`}
                        >
                          {isEn ? `Quote ready, ${name}` : `Cotización lista, ${name}`}
                        </h3>
                        <p
                          className={`mt-1.5 text-xs sm:text-sm leading-relaxed ${
                            isLight ? 'text-zinc-600' : 'text-zinc-400'
                          }`}
                        >
                          {isEn ? (
                            <>
                              We saved your{' '}
                              <span
                                className={`font-medium ${
                                  isLight ? 'text-zinc-950' : 'text-white'
                                }`}
                              >
                                {getTypeLabel(activeType)}
                              </span>{' '}
                              estimate. We&apos;ll message{' '}
                              <span className={isLight ? 'text-zinc-950' : 'text-white'}>
                                {phone}
                              </span>{' '}
                              within 24 hours.
                            </>
                          ) : (
                            <>
                              Guardamos tu cotización de{' '}
                              <span
                                className={`font-medium ${
                                  isLight ? 'text-zinc-950' : 'text-white'
                                }`}
                              >
                                {getTypeLabel(activeType)}
                              </span>
                              . Te escribimos a{' '}
                              <span className={isLight ? 'text-zinc-950' : 'text-white'}>
                                {phone}
                              </span>{' '}
                              en menos de 24 horas.
                            </>
                          )}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            isLight
                              ? 'border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                              : 'border-white/25 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-white/45'
                          }`}
                        >
                          <Copy className="h-4 w-4" />
                          <span>
                            {copied
                              ? isEn
                                ? 'Copied'
                                : 'Copiado'
                              : isEn
                              ? 'Copy summary'
                              : 'Copiar resumen'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={resetQuote}
                          className={`rounded-full px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                            isLight
                              ? 'text-zinc-600 hover:text-zinc-950'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {isEn ? 'Edit quote' : 'Editar cotización'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                      <div>
                        <h3
                          className={`text-base font-semibold ${
                            isLight ? 'text-zinc-950' : 'text-white'
                          }`}
                        >
                          {isEn ? 'Where should we send your proposal?' : '¿Dónde enviamos tu propuesta?'}
                        </h3>
                        <p
                          className={`mt-0.5 text-xs ${
                            isLight ? 'text-zinc-600' : 'text-zinc-400'
                          }`}
                        >
                          {isEn
                            ? 'No commitments. We reply in under 24 hours.'
                            : 'Sin compromiso. Respondemos en menos de 24 horas.'}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="quote-name"
                            className={`block text-xs mb-1 ${
                              isLight ? 'text-zinc-600' : 'text-zinc-400'
                            }`}
                          >
                            {isEn ? 'Name *' : 'Nombre *'}
                          </label>
                          <input
                            id="quote-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Carlos Mendoza"
                            className={`w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none ${
                              isLight
                                ? 'bg-zinc-50 text-zinc-950 placeholder:text-zinc-400 border-zinc-200 focus:border-zinc-950'
                                : 'bg-[#080809] text-white placeholder:text-zinc-600 border-white/[0.1] focus:border-white/40'
                            }`}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="quote-company"
                            className={`block text-xs mb-1 ${
                              isLight ? 'text-zinc-600' : 'text-zinc-400'
                            }`}
                          >
                            {isEn ? 'Brand name' : 'Nombre de tu marca'}
                          </label>
                          <input
                            id="quote-company"
                            type="text"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder={isEn ? activeRubro.sampleBrandEn : activeRubro.sampleBrand}
                            className={`w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none ${
                              isLight
                                ? 'bg-zinc-50 text-zinc-950 placeholder:text-zinc-400 border-zinc-200 focus:border-zinc-950'
                                : 'bg-[#080809] text-white placeholder:text-zinc-600 border-white/[0.1] focus:border-white/40'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="quote-email"
                            className={`block text-xs mb-1 ${
                              isLight ? 'text-zinc-600' : 'text-zinc-400'
                            }`}
                          >
                            {isEn ? 'Email *' : 'Correo *'}
                          </label>
                          <input
                            id="quote-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={isEn ? 'name@company.com' : 'nombre@empresa.com'}
                            className={`w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none ${
                              isLight
                                ? 'bg-zinc-50 text-zinc-950 placeholder:text-zinc-400 border-zinc-200 focus:border-zinc-950'
                                : 'bg-[#080809] text-white placeholder:text-zinc-600 border-white/[0.1] focus:border-white/40'
                            }`}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="quote-phone"
                            className={`block text-xs mb-1 ${
                              isLight ? 'text-zinc-600' : 'text-zinc-400'
                            }`}
                          >
                            WhatsApp *
                          </label>
                          <input
                            id="quote-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+504 9999-9999"
                            className={`w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none ${
                              isLight
                                ? 'bg-zinc-50 text-zinc-950 placeholder:text-zinc-400 border-zinc-200 focus:border-zinc-950'
                                : 'bg-[#080809] text-white placeholder:text-zinc-600 border-white/[0.1] focus:border-white/40'
                            }`}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="quote-notes"
                          className={`block text-xs mb-1 ${
                            isLight ? 'text-zinc-600' : 'text-zinc-400'
                          }`}
                        >
                          {isEn ? 'Notes (optional)' : 'Notas adicionales (opcional)'}
                        </label>
                        <input
                          id="quote-notes"
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={
                            isEn
                              ? 'E.g. 20-product catalog and WhatsApp orders'
                              : 'Ej. Catálogo de 20 productos y pedidos por WhatsApp'
                          }
                          className={`w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none ${
                            isLight
                              ? 'bg-zinc-50 text-zinc-950 placeholder:text-zinc-400 border-zinc-200 focus:border-zinc-950'
                              : 'bg-[#080809] text-white placeholder:text-zinc-600 border-white/[0.1] focus:border-white/40'
                          }`}
                        />
                      </div>

                      {formError && (
                        <p
                          role="alert"
                          className={`text-xs ${isLight ? 'text-rose-600' : 'text-rose-400'}`}
                        >
                          {formError}
                        </p>
                      )}

                      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className={`inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium transition-colors py-2 cursor-pointer ${
                            isLight
                              ? 'text-zinc-600 hover:text-zinc-950'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          <ArrowLeft className="h-4 w-4" />
                          <span>{isEn ? 'Back' : 'Atrás'}</span>
                        </button>

                        <button
                          type="submit"
                          className={`inline-flex items-center justify-center gap-2 rounded-full border px-7 py-3.5 text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                            isLight
                              ? 'border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                              : 'border-white/25 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-white/45'
                          }`}
                        >
                          <span>{isEn ? 'Send quote' : 'Enviar cotización'}</span>
                          <Send className="h-4 w-4" />
                        </button>
                      </div>

                      <p
                        className={`pt-2 border-t text-[11px] flex flex-wrap items-center gap-x-2 gap-y-1 ${
                          isLight
                            ? 'border-zinc-200 text-zinc-500'
                            : 'border-white/[0.06] text-zinc-400'
                        }`}
                      >
                        <span>{isEn ? 'Direct contact:' : 'Contacto directo:'}</span>
                        <a
                          href="mailto:contacto@apollostudiohn.com"
                          className={`transition-colors ${
                            isLight
                              ? 'text-zinc-800 hover:text-zinc-950'
                              : 'text-zinc-200 hover:text-white'
                          }`}
                        >
                          contacto@apollostudiohn.com
                        </a>
                        <span aria-hidden="true">·</span>
                        <a
                          href="https://www.instagram.com/apollostudiohn/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`transition-colors ${
                            isLight
                              ? 'text-zinc-800 hover:text-zinc-950'
                              : 'text-zinc-200 hover:text-white'
                          }`}
                        >
                          Instagram @apollostudiohn
                        </a>
                      </p>
                    </form>
                  )}
                </>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Clean Summary + Optional Preview */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
            {/* Quote Summary Card */}
            <div
              className={`rounded-[28px] sm:rounded-[32px] border p-6 space-y-4 ${
                isLight
                  ? 'bg-white border-zinc-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.06)]'
                  : 'bg-gradient-to-b from-[#141418] to-[#0c0c0f] border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.4)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs uppercase tracking-[0.16em] font-semibold ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  {isEn ? 'Estimated investment' : 'Inversión estimada'}
                </span>
                <span
                  className={`text-xs font-mono ${
                    isLight ? 'text-zinc-600' : 'text-zinc-300'
                  }`}
                >
                  {getTypeWeeks(activeType)}
                </span>
              </div>

              <div>
                <div
                  className={`text-3xl sm:text-4xl font-extrabold tracking-tight font-mono tabular-nums ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  {formattedPrice}
                </div>
                <p className={`mt-1 text-xs ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  {isEn ? '50% upfront:' : 'Anticipo 50%:'}{' '}
                  <span
                    className={`font-mono ${isLight ? 'text-zinc-800' : 'text-zinc-200'}`}
                  >
                    {formattedDeposit}
                  </span>
                </p>
              </div>

              <dl
                className={`rounded-2xl border p-3.5 space-y-1.5 text-xs ${
                  isLight
                    ? 'bg-zinc-50 border-zinc-200'
                    : 'bg-[#080809]/90 border-white/[0.06]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <dt className={isLight ? 'text-zinc-600' : 'text-zinc-400'}>
                    {getTypeLabel(activeType)} · {getScaleLabel(activeScale)}
                  </dt>
                  <dd
                    className={`font-mono tabular-nums ${
                      isLight ? 'text-zinc-900' : 'text-zinc-200'
                    }`}
                  >
                    {formatMoney(baseAndScaleHnl)}
                  </dd>
                </div>
                {activeTier.multiplier > 1 && (
                  <div className="flex items-center justify-between gap-2">
                    <dt className={isLight ? 'text-zinc-600' : 'text-zinc-400'}>
                      {isEn ? `${getTierLabel(activeTier)} tier` : `Acabado ${getTierLabel(activeTier)}`}
                    </dt>
                    <dd
                      className={`font-mono tabular-nums ${
                        isLight ? 'text-zinc-900' : 'text-zinc-200'
                      }`}
                    >
                      +{formatMoney(baseAndTierHnl - baseAndScaleHnl)}
                    </dd>
                  </div>
                )}
                {activeAddonItems.map((addon) => (
                  <div key={addon.id} className="flex items-center justify-between gap-2">
                    <dt className={`truncate ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                      + {getAddonLabel(addon)}
                    </dt>
                    <dd
                      className={`font-mono tabular-nums shrink-0 ${
                        isLight ? 'text-zinc-900' : 'text-zinc-200'
                      }`}
                    >
                      {formatMoney(addon.priceHnl)}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Mobile preview toggle button so mobile stays clean */}
              <button
                type="button"
                onClick={() => setShowMobilePreview((prev) => !prev)}
                className={`flex lg:hidden w-full items-center justify-center gap-2 rounded-full border py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  isLight
                    ? 'border-zinc-300 bg-zinc-50 text-zinc-800 hover:text-zinc-950 hover:border-zinc-400'
                    : 'border-white/15 bg-[#080809] text-zinc-200 hover:text-white'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>
                  {showMobilePreview
                    ? isEn
                      ? 'Hide live preview'
                      : 'Ocultar vista previa'
                    : isEn
                    ? 'Show live preview'
                    : 'Ver vista previa del sitio'}
                </span>
              </button>

              {showMobilePreview && <div className="lg:hidden pt-1">{previewMarkup}</div>}
            </div>

            {/* Desktop Live Site Preview (clean & uncluttered) */}
            <div
              className={`hidden lg:block rounded-[32px] border p-5 space-y-3 ${
                isLight
                  ? 'bg-white border-zinc-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.06)]'
                  : 'bg-gradient-to-b from-[#141418] to-[#0c0c0f] border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.4)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs px-1">
                <span className={`font-semibold ${isLight ? 'text-zinc-950' : 'text-white'}`}>
                  {isEn ? 'Live site preview' : 'Vista previa de tu sitio'}
                </span>
                <span
                  className={`font-mono text-[11px] truncate ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  {isEn ? activeRubro.labelEn : activeRubro.label} · {getTypeLabel(activeType)}
                </span>
              </div>
              {previewMarkup}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
