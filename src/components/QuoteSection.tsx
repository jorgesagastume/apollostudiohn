import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Eye,
  Palette,
  RotateCcw,
  Send,
} from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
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

interface QuoteSectionProps {
  preselectedTypeId?: string | null;
}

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

const COLOR_GAMUT = [
  { name: 'Negro', nameEn: 'Black', hex: '#000000' },
  { name: 'Grafito', nameEn: 'Graphite', hex: '#18181B' },
  { name: 'Platino', nameEn: 'Platinum', hex: '#A1A1AA' },
  { name: 'Blanco', nameEn: 'White', hex: '#FFFFFF' },
  { name: 'Ámbar', nameEn: 'Amber', hex: '#F59E0B' },
  { name: 'Coral', nameEn: 'Coral', hex: '#F43F5E' },
  { name: 'Esmeralda', nameEn: 'Emerald', hex: '#10B981' },
  { name: 'Azul Vivo', nameEn: 'Bright Blue', hex: '#3B82F6' },
  { name: 'Cian', nameEn: 'Cyan', hex: '#38BDF8' },
  { name: 'Violeta', nameEn: 'Violet', hex: '#8B5CF6' },
  { name: 'Terracota', nameEn: 'Terracotta', hex: '#9A3412' },
  { name: 'Turquesa', nameEn: 'Teal', hex: '#06B6D4' },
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

function isValidHex(input: string): boolean {
  return /^#[0-9A-Fa-f]{6}$/.test(input.trim());
}

function isLightColor(hex: string): boolean {
  const clean = normalizeHex(hex, '#09090B').slice(1);
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.56;
}

interface HexInputFieldProps {
  id: string;
  label: string;
  value: string;
  isEn: boolean;
  onChange: (hex: string) => void;
}

const HexInputField: React.FC<HexInputFieldProps> = ({ id, label, value, isEn, onChange }) => {
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  const handleTextChange = (raw: string) => {
    const formatted = raw.startsWith('#') ? raw : `#${raw}`;
    setDraft(formatted.toUpperCase().slice(0, 7));
    if (isValidHex(formatted)) {
      onChange(formatted.toUpperCase());
    }
  };

  const handleBlur = () => {
    if (!isValidHex(draft)) {
      setDraft(value);
    }
  };

  return (
    <div className="rounded-xl bg-[#080809] border border-white/[0.08] p-3 space-y-2">
      <label htmlFor={id} className="block text-[11px] font-medium text-zinc-400">
        {label}
      </label>

      <div className="flex items-center gap-2">
        <label
          className="relative flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-white/20"
          style={{ backgroundColor: value }}
        >
          <input
            type="color"
            aria-label={isEn ? `Visual color picker ${label}` : `Selector visual de color ${label}`}
            value={value}
            onChange={(e) => onChange(e.target.value.toUpperCase())}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>

        <input
          id={id}
          type="text"
          value={draft}
          onChange={(e) => handleTextChange(e.target.value)}
          onBlur={handleBlur}
          maxLength={7}
          spellCheck={false}
          aria-label={isEn ? `HEX code for ${label}` : `Código HEX para ${label}`}
          className="w-full min-w-0 rounded-lg bg-[#101013] px-2.5 py-1.5 text-xs font-mono tracking-wider text-white border border-white/[0.08] focus:border-white/40 focus:outline-none uppercase"
        />
      </div>
    </div>
  );
};

export const QuoteSection: React.FC<QuoteSectionProps> = ({ preselectedTypeId }) => {
  const { language, currency, setCurrency, formatFromHnl } = useLocale();
  const isEn = language === 'en';

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [showCustomHex, setShowCustomHex] = useState(false);
  const [showMobilePreview, setShowMobilePreview] = useState(false);

  // Core quote configuration (starting from L 3,500)
  const [projectTypeId, setProjectTypeId] = useState<string>('landing');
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

  const brandLabel = company.trim() || (isEn ? 'Your Brand' : 'Tu Marca');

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
          `Selected base: ${getTypeLabel(activeType)} · ${getScaleLabel(activeScale)} (${getScaleScreens(activeScale)})`,
          `Tier & typography: ${getTierLabel(activeTier)} · ${activeFont.labelEn} style`,
          `HEX palette: Background ${bgHex} | Surface ${surfaceHex} | Accent ${accentHex}`,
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
          `Base elegida: ${activeType.label} · ${activeScale.label} (${activeScale.screens})`,
          `Acabado y tipografía: ${activeTier.label} · Estilo ${activeFont.label}`,
          `Paleta HEX: Fondo ${bgHex} | Tarjetas ${surfaceHex} | Acento ${accentHex}`,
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

  const previewMarkup = (
    <div
      className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${activeFont.className}`}
      style={{
        backgroundColor: bgHex,
        borderColor: previewBorder,
        color: previewText,
      }}
    >
      {/* Mini Browser Top Bar */}
      <div
        className="flex items-center justify-between px-4 py-2.5 border-b text-[10px]"
        style={{ borderColor: previewBorder }}
      >
        <span className="font-bold tracking-tight truncate">{brandLabel}</span>
        <div className="flex items-center gap-3" style={{ color: previewMuted }}>
          <span>{isEn ? 'Home' : 'Inicio'}</span>
          <span>
            {activeType.id === 'ecommerce'
              ? isEn
                ? 'Catalog'
                : 'Catálogo'
              : activeType.id === 'amedida' || activeType.id === 'appmovil'
              ? isEn
                ? 'Dashboard'
                : 'Panel'
              : isEn
              ? 'Services'
              : 'Servicios'}
          </span>
          <span
            className="rounded-full px-2.5 py-0.5 font-semibold"
            style={{ backgroundColor: accentHex, color: accentText }}
          >
            {activeType.id === 'ecommerce'
              ? isEn
                ? 'Shop'
                : 'Tienda'
              : isEn
              ? 'Contact'
              : 'Contacto'}
          </span>
        </div>
      </div>

      {/* Dynamic Hero Preview */}
      <div className="p-4 sm:p-5 space-y-3.5">
        <div className="space-y-1.5">
          <span
            className="inline-block text-[10px] font-mono uppercase tracking-wider"
            style={{ color: accentHex }}
          >
            {getTypeLabel(activeType)}
          </span>
          <h4 className="text-base sm:text-lg font-bold tracking-tight leading-tight">
            {activeType.id === 'ecommerce'
              ? isEn
                ? `Shop direct at ${brandLabel}`
                : `Compra directo en ${brandLabel}`
              : activeType.id === 'appmovil' || activeType.id === 'amedida'
              ? isEn
                ? `${brandLabel}, all under control`
                : `${brandLabel}, todo bajo control`
              : isEn
              ? `Elevate ${brandLabel}'s presence`
              : `Eleva la presencia de ${brandLabel}`}
          </h4>
          <p className="text-[11px] leading-relaxed" style={{ color: previewMuted }}>
            {getTypeDesc(activeType)}
          </p>
        </div>

        {/* Surface Cards Preview */}
        <div className="grid grid-cols-2 gap-2.5">
          {[
            activeType.id === 'ecommerce'
              ? { title: isEn ? 'Product 01' : 'Producto 01', sub: formatMoney(850) }
              : {
                  title: isEn ? 'Service 01' : 'Servicio 01',
                  sub: isEn ? 'Tailored scope' : 'Medida real',
                },
            activeType.id === 'ecommerce'
              ? { title: isEn ? 'Product 02' : 'Producto 02', sub: formatMoney(1290) }
              : {
                  title: isEn ? 'Result' : 'Resultado',
                  sub: isEn ? 'Fast load' : 'Carga rápida',
                },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl p-2.5 border"
              style={{
                backgroundColor: surfaceHex,
                borderColor: previewBorder,
                color: surfaceText,
              }}
            >
              <div
                className="h-1 w-5 rounded-full mb-1.5"
                style={{ backgroundColor: accentHex }}
              />
              <div className="text-[11px] font-semibold">{card.title}</div>
              <div className="text-[10px] mt-0.5" style={{ color: surfaceMuted }}>
                {card.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const steps = [
    { id: 1 as const, label: isEn ? '1. Project' : '1. Proyecto' },
    { id: 2 as const, label: isEn ? '2. Style & Extras' : '2. Estilo y Extras' },
    { id: 3 as const, label: isEn ? '3. Send Quote' : '3. Enviar' },
  ];

  return (
    <section id="cotizar" className="bg-[#080809] text-zinc-100 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        {/* Header + Currency Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2">
              {isEn
                ? `Quick estimator · From ${formatMoney(3500)}`
                : `Cotizador simple · Desde ${formatMoney(3500)}`}
            </p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-white leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? 'Quote your project in 3 steps' : 'Cotiza tu proyecto en 3 pasos'}
            </h2>
          </div>

          <div className="inline-flex rounded-xl bg-[#101013] border border-white/10 p-1 self-start shrink-0">
            <button
              type="button"
              onClick={() => setCurrency('HNL')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                currency === 'HNL' ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Lempiras (HNL)
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                currency === 'USD' ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {isEn ? 'US Dollars (USD)' : 'Dólares (USD)'}
            </button>
          </div>
        </div>

        {/* Stepper Bar */}
        <div className="mb-6 grid grid-cols-3 gap-2 rounded-2xl bg-[#101013] border border-white/[0.08] p-1.5">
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
                className={`rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all text-center whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : completed
                    ? 'text-zinc-200 hover:bg-white/[0.06]'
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
            <div className="rounded-3xl bg-[#101013] border border-white/[0.08] p-5 sm:p-7 space-y-6">
              {step === 1 && (
                <>
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <h3 className="text-sm sm:text-base font-semibold text-white">
                        {isEn ? 'What are we building?' : '¿Qué tipo de proyecto necesitas?'}
                      </h3>
                      <span className="text-[11px] font-mono text-zinc-400">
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
                                ? 'bg-white text-zinc-950 border-white'
                                : 'bg-[#080809] text-zinc-200 border-white/[0.1] hover:border-white/30'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold">{getTypeLabel(type)}</span>
                              <span
                                className={`text-xs font-mono tabular-nums font-semibold ${
                                  selected ? 'text-zinc-900' : 'text-zinc-300'
                                }`}
                              >
                                {formatMoney(type.baseHnl)}
                              </span>
                            </div>
                            <p
                              className={`mt-1 text-xs leading-relaxed ${
                                selected ? 'text-zinc-700' : 'text-zinc-400'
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
                    <h3 className="text-sm font-semibold text-white mb-3">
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
                                ? 'bg-white text-zinc-950 border-white'
                                : 'bg-[#080809] text-zinc-300 border-white/[0.1] hover:border-white/30'
                            }`}
                          >
                            <div className="text-xs sm:text-sm font-semibold">
                              {getScaleLabel(scale)}
                            </div>
                            <div
                              className={`mt-0.5 text-[11px] font-mono tabular-nums ${
                                selected ? 'text-zinc-700' : 'text-zinc-400'
                              }`}
                            >
                              {getScaleScreens(scale)}
                            </div>
                            <div
                              className={`mt-1.5 text-[11px] font-mono tabular-nums ${
                                selected ? 'text-zinc-900 font-semibold' : 'text-zinc-500'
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
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 hover:border-white/45 transition-all cursor-pointer"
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
                      <p className="text-xs font-medium text-zinc-400 mb-2">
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
                                  ? 'bg-white text-zinc-950 border-white font-semibold'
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
                      <p className="text-xs font-medium text-zinc-400 mb-2">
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
                                  ? 'bg-white text-zinc-950 border-white font-semibold'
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
                    <p className="text-xs font-medium text-zinc-400 mb-2.5">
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
                                ? 'bg-white/[0.1] text-white border-white/45'
                                : 'bg-[#080809] text-zinc-300 border-white/[0.1] hover:border-white/30'
                            }`}
                          >
                            <span className="truncate font-medium">{getAddonLabel(addon)}</span>
                            <span className="font-mono tabular-nums text-[11px] text-zinc-400 shrink-0">
                              +{formatMoney(addon.priceHnl)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Clean Color Palette Selector */}
                  <div className="space-y-3 pt-2 border-t border-white/[0.06]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-medium text-zinc-400">
                        {isEn ? 'Suggested color style' : 'Paleta de colores sugerida'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowCustomHex((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <Palette className="h-3.5 w-3.5" />
                        <span>
                          {showCustomHex
                            ? isEn
                              ? 'Hide custom HEX'
                              : 'Ocultar HEX'
                            : isEn
                            ? 'Customize HEX colors'
                            : 'Personalizar HEX'}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            showCustomHex ? 'rotate-180' : ''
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
                                ? 'bg-white text-zinc-950 border-white font-semibold'
                                : 'bg-[#080809] text-zinc-300 border-white/[0.1] hover:border-white/30'
                            }`}
                          >
                            <span className="flex items-center -space-x-1">
                              <span
                                className="h-3 w-3 rounded-full ring-1 ring-white/20"
                                style={{ backgroundColor: preset.bgHex }}
                              />
                              <span
                                className="h-3 w-3 rounded-full ring-1 ring-white/20"
                                style={{ backgroundColor: preset.accentHex }}
                              />
                            </span>
                            <span>{isEn ? preset.nameEn : preset.name}</span>
                          </button>
                        );
                      })}
                    </div>

                    {showCustomHex && (
                      <div className="rounded-2xl bg-[#080809] border border-white/[0.08] p-4 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex rounded-xl bg-[#101013] border border-white/[0.08] p-1">
                            {(
                              [
                                { id: 'accent', label: isEn ? 'Accent' : 'Acento' },
                                { id: 'bg', label: isEn ? 'Background' : 'Fondo' },
                                { id: 'surface', label: isEn ? 'Cards' : 'Tarjetas' },
                              ] as const
                            ).map((tab) => (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => setColorTarget(tab.id)}
                                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                                  colorTarget === tab.id
                                    ? 'bg-white text-zinc-950'
                                    : 'text-zinc-400 hover:text-white'
                                }`}
                              >
                                {tab.label}
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => applyPreset(PALETTE_PRESETS[0])}
                            className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white cursor-pointer"
                          >
                            <RotateCcw className="h-3 w-3" />
                            <span>{isEn ? 'Reset' : 'Reiniciar'}</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-6 sm:grid-cols-12 gap-2">
                          {COLOR_GAMUT.map((c) => (
                            <button
                              key={c.hex}
                              type="button"
                              title={`${isEn ? c.nameEn : c.name} (${c.hex})`}
                              onClick={() => {
                                if (colorTarget === 'accent') setAccentHex(c.hex);
                                if (colorTarget === 'bg') setBgHex(c.hex);
                                if (colorTarget === 'surface') setSurfaceHex(c.hex);
                              }}
                              className="aspect-square rounded-lg ring-1 ring-white/15 transition-transform hover:scale-105 cursor-pointer"
                              style={{ backgroundColor: c.hex }}
                            />
                          ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <HexInputField
                            id="hex-bg"
                            label={isEn ? 'Background' : 'Fondo'}
                            value={bgHex}
                            isEn={isEn}
                            onChange={setBgHex}
                          />
                          <HexInputField
                            id="hex-surface"
                            label={isEn ? 'Cards' : 'Tarjetas'}
                            value={surfaceHex}
                            isEn={isEn}
                            onChange={setSurfaceHex}
                          />
                          <HexInputField
                            id="hex-accent"
                            label={isEn ? 'Accent' : 'Acento'}
                            value={accentHex}
                            isEn={isEn}
                            onChange={setAccentHex}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>{isEn ? 'Back' : 'Atrás'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 hover:border-white/45 transition-all cursor-pointer"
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
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-950">
                          <Check className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs text-zinc-300">
                          {isEn ? `Ref ${referenceFolio}` : `Folio ${referenceFolio}`}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {isEn ? `Quote ready, ${name}` : `Cotización lista, ${name}`}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                          {isEn ? (
                            <>
                              We saved your{' '}
                              <span className="text-white font-medium">
                                {getTypeLabel(activeType)}
                              </span>{' '}
                              estimate. We&apos;ll message <span className="text-white">{phone}</span>{' '}
                              within 24 hours.
                            </>
                          ) : (
                            <>
                              Guardamos tu cotización de{' '}
                              <span className="text-white font-medium">
                                {getTypeLabel(activeType)}
                              </span>
                              . Te escribimos a <span className="text-white">{phone}</span> en
                              menos de 24 horas.
                            </>
                          )}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-white/45 px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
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
                          className="rounded-full px-3 py-2.5 text-xs sm:text-sm font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
                        >
                          {isEn ? 'Edit quote' : 'Editar cotización'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {isEn ? 'Where should we send your proposal?' : '¿Dónde enviamos tu propuesta?'}
                        </h3>
                        <p className="mt-0.5 text-xs text-zinc-400">
                          {isEn
                            ? 'No commitments. We reply in under 24 hours.'
                            : 'Sin compromiso. Respondemos en menos de 24 horas.'}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="quote-name" className="block text-xs text-zinc-400 mb-1">
                            {isEn ? 'Name *' : 'Nombre *'}
                          </label>
                          <input
                            id="quote-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Carlos Mendoza"
                            className="w-full rounded-xl bg-[#080809] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 border border-white/[0.1] focus:border-white/40 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="quote-company" className="block text-xs text-zinc-400 mb-1">
                            {isEn ? 'Brand name' : 'Nombre de tu marca'}
                          </label>
                          <input
                            id="quote-company"
                            type="text"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder={isEn ? 'Valley Roasters' : 'Café del Valle'}
                            className="w-full rounded-xl bg-[#080809] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 border border-white/[0.1] focus:border-white/40 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="quote-email" className="block text-xs text-zinc-400 mb-1">
                            {isEn ? 'Email *' : 'Correo *'}
                          </label>
                          <input
                            id="quote-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={isEn ? 'name@company.com' : 'nombre@empresa.com'}
                            className="w-full rounded-xl bg-[#080809] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 border border-white/[0.1] focus:border-white/40 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="quote-phone" className="block text-xs text-zinc-400 mb-1">
                            WhatsApp *
                          </label>
                          <input
                            id="quote-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+504 9999-9999"
                            className="w-full rounded-xl bg-[#080809] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 border border-white/[0.1] focus:border-white/40 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="quote-notes" className="block text-xs text-zinc-400 mb-1">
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
                          className="w-full rounded-xl bg-[#080809] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 border border-white/[0.1] focus:border-white/40 focus:outline-none"
                        />
                      </div>

                      {formError && (
                        <p role="alert" className="text-xs text-rose-400">
                          {formError}
                        </p>
                      )}

                      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-400 hover:text-white transition-colors py-2 cursor-pointer"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          <span>{isEn ? 'Back' : 'Atrás'}</span>
                        </button>

                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/20 hover:border-white/45 transition-all whitespace-nowrap cursor-pointer"
                        >
                          <span>{isEn ? 'Send quote' : 'Enviar cotización'}</span>
                          <Send className="h-4 w-4" />
                        </button>
                      </div>
                    </form>
                  )}
                </>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Clean Summary + Optional Preview */}
          <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
            {/* Quote Summary Card */}
            <div className="rounded-3xl bg-[#101013] border border-white/[0.08] p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-[0.16em] text-zinc-400 font-semibold">
                  {isEn ? 'Estimated investment' : 'Inversión estimada'}
                </span>
                <span className="text-xs font-mono text-zinc-300">
                  {getTypeWeeks(activeType)}
                </span>
              </div>

              <div>
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-mono tabular-nums">
                  {formattedPrice}
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  {isEn ? '50% upfront:' : 'Anticipo 50%:'}{' '}
                  <span className="text-zinc-200 font-mono">{formattedDeposit}</span>
                </p>
              </div>

              <dl className="rounded-2xl bg-[#080809] border border-white/[0.06] p-3.5 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-zinc-400">
                    {getTypeLabel(activeType)} · {getScaleLabel(activeScale)}
                  </dt>
                  <dd className="font-mono tabular-nums text-zinc-200">
                    {formatMoney(baseAndScaleHnl)}
                  </dd>
                </div>
                {activeTier.multiplier > 1 && (
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-zinc-400">
                      {isEn ? `${getTierLabel(activeTier)} tier` : `Acabado ${getTierLabel(activeTier)}`}
                    </dt>
                    <dd className="font-mono tabular-nums text-zinc-200">
                      +{formatMoney(baseAndTierHnl - baseAndScaleHnl)}
                    </dd>
                  </div>
                )}
                {activeAddonItems.map((addon) => (
                  <div key={addon.id} className="flex items-center justify-between gap-2">
                    <dt className="text-zinc-400 truncate">+ {getAddonLabel(addon)}</dt>
                    <dd className="font-mono tabular-nums text-zinc-200 shrink-0">
                      {formatMoney(addon.priceHnl)}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Mobile preview toggle button so mobile stays clean */}
              <button
                type="button"
                onClick={() => setShowMobilePreview((prev) => !prev)}
                className="flex lg:hidden w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#080809] py-2.5 text-xs font-medium text-zinc-200 hover:text-white transition-colors cursor-pointer"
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
            <div className="hidden lg:block rounded-3xl bg-[#101013] border border-white/[0.08] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-white">
                  {isEn ? 'Live site preview' : 'Vista previa de tu sitio'}
                </span>
                <span className="font-mono text-[11px] text-zinc-400">
                  {getTypeLabel(activeType)}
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
