import React, { useEffect, useState } from 'react';
import { Check, Copy, RotateCcw, Send } from 'lucide-react';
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
  { name: 'Pizarra', nameEn: 'Slate', hex: '#3F3F46' },
  { name: 'Platino', nameEn: 'Platinum', hex: '#A1A1AA' },
  { name: 'Blanco', nameEn: 'White', hex: '#FFFFFF' },
  { name: 'Ámbar', nameEn: 'Amber', hex: '#F59E0B' },
  { name: 'Oro', nameEn: 'Gold', hex: '#EAB308' },
  { name: 'Coral', nameEn: 'Coral', hex: '#F43F5E' },
  { name: 'Rojo', nameEn: 'Red', hex: '#DC2626' },
  { name: 'Terracota', nameEn: 'Terracotta', hex: '#9A3412' },
  { name: 'Naranja', nameEn: 'Orange', hex: '#EA580C' },
  { name: 'Esmeralda', nameEn: 'Emerald', hex: '#10B981' },
  { name: 'Menta', nameEn: 'Mint', hex: '#34D399' },
  { name: 'Oliva', nameEn: 'Olive', hex: '#65A30D' },
  { name: 'Bosque', nameEn: 'Forest', hex: '#065F46' },
  { name: 'Azul Vivo', nameEn: 'Bright Blue', hex: '#3B82F6' },
  { name: 'Cian', nameEn: 'Cyan', hex: '#38BDF8' },
  { name: 'Cobalto', nameEn: 'Cobalt', hex: '#1D4ED8' },
  { name: 'Azul Noche', nameEn: 'Midnight Blue', hex: '#1E3A8A' },
  { name: 'Violeta', nameEn: 'Violet', hex: '#8B5CF6' },
  { name: 'Púrpura', nameEn: 'Purple', hex: '#A855F7' },
  { name: 'Fucsia', nameEn: 'Fuchsia', hex: '#EC4899' },
  { name: 'Rosa', nameEn: 'Pink', hex: '#F472B6' },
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
    <div className="rounded-2xl bg-[#080809] border border-white/[0.1] p-3.5 space-y-2.5">
      <label htmlFor={id} className="block text-[11px] font-medium text-zinc-400">
        {label}
      </label>

      <div className="flex items-center gap-2.5">
        <label
          className="relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-white/20 shadow-inner"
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
          className="w-full min-w-0 rounded-xl bg-[#101013] px-3 py-2 text-xs font-mono tracking-wider text-white border border-white/[0.08] focus:border-white/40 focus:outline-none uppercase"
        />
      </div>
    </div>
  );
};

export const QuoteSection: React.FC<QuoteSectionProps> = ({ preselectedTypeId }) => {
  const { language, currency, setCurrency, formatFromHnl } = useLocale();
  const isEn = language === 'en';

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
  };

  return (
    <section id="cotizar" className="bg-[#080809] text-zinc-100 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header + Currency Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2.5">
              {isEn
                ? `Estimator from ${formatMoney(3500)}`
                : `Cotizador desde ${formatMoney(3500)}`}
            </p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-white leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? 'Build the foundation of your website' : 'Arma las bases de tu sitio web'}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: Site Foundation Builder */}
          <div className="lg:col-span-7 space-y-5">
            {/* 01. Tipo de proyecto */}
            <div className="rounded-3xl bg-[#101013] border border-white/[0.08] p-6">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="text-sm font-semibold text-white">
                  {isEn ? '01. Project type' : '01. Tipo de proyecto'}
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
                        className={`mt-1 text-xs ${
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

            {/* 02. Estructura, acabado y módulos */}
            <div className="rounded-3xl bg-[#101013] border border-white/[0.08] p-6 space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-white mb-3">
                  {isEn ? '02. Views & style' : '02. Vistas y estilo'}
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
                        <div className="text-xs sm:text-sm font-semibold">{getScaleLabel(scale)}</div>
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
                  {isEn ? 'Optional features' : 'Funciones opcionales'}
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
                            ? 'bg-white/[0.08] text-white border-white/50'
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
            </div>

            {/* 03. Paleta de colores con base HEX */}
            <div className="rounded-3xl bg-[#101013] border border-white/[0.08] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {isEn ? '03. Color palette (HEX base)' : '03. Paleta de colores (Base HEX)'}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {isEn
                      ? 'Pick a preset or enter your HEX codes to preview how your site would look.'
                      : 'Elige una combinación o escribe tus códigos HEX para ver cómo luciría.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => applyPreset(PALETTE_PRESETS[0])}
                  className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{isEn ? 'Reset' : 'Reiniciar'}</span>
                </button>
              </div>

              {/* Preset swatches */}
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

              {/* Full Color Gamut Spectrum Picker */}
              <div className="space-y-3 pt-2 border-t border-white/[0.06]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-medium text-zinc-300">
                    {isEn
                      ? 'Full color gamut (click to apply to):'
                      : 'Gama completa de colores (clic para aplicar a):'}
                  </span>
                  <div className="inline-flex rounded-xl bg-[#080809] border border-white/[0.1] p-1 self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() => setColorTarget('accent')}
                      className={`rounded-lg px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                        colorTarget === 'accent'
                          ? 'bg-white text-zinc-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {isEn ? 'Accent' : 'Acento'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setColorTarget('bg')}
                      className={`rounded-lg px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                        colorTarget === 'bg'
                          ? 'bg-white text-zinc-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {isEn ? 'Background' : 'Fondo'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setColorTarget('surface')}
                      className={`rounded-lg px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                        colorTarget === 'surface'
                          ? 'bg-white text-zinc-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {isEn ? 'Cards' : 'Tarjetas'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-2">
                  {COLOR_GAMUT.map((c) => {
                    const isSelected =
                      (colorTarget === 'accent' && accentHex === c.hex) ||
                      (colorTarget === 'bg' && bgHex === c.hex) ||
                      (colorTarget === 'surface' && surfaceHex === c.hex);
                    return (
                      <button
                        key={c.hex}
                        type="button"
                        title={`${isEn ? c.nameEn : c.name} (${c.hex})`}
                        onClick={() => {
                          if (colorTarget === 'accent') setAccentHex(c.hex);
                          if (colorTarget === 'bg') setBgHex(c.hex);
                          if (colorTarget === 'surface') setSurfaceHex(c.hex);
                        }}
                        className={`group relative aspect-square rounded-xl transition-transform hover:scale-105 active:scale-95 shadow-inner cursor-pointer ${
                          isSelected ? 'ring-2 ring-white ring-offset-2 ring-offset-[#101013]' : 'ring-1 ring-white/15'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* 3 Interactive HEX Pickers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <HexInputField
                  id="hex-bg"
                  label={isEn ? 'Primary background' : 'Fondo principal'}
                  value={bgHex}
                  isEn={isEn}
                  onChange={setBgHex}
                />
                <HexInputField
                  id="hex-surface"
                  label={isEn ? 'Cards / Blocks' : 'Tarjetas / Bloques'}
                  value={surfaceHex}
                  isEn={isEn}
                  onChange={setSurfaceHex}
                />
                <HexInputField
                  id="hex-accent"
                  label={isEn ? 'Accent color' : 'Color de acento'}
                  value={accentHex}
                  isEn={isEn}
                  onChange={setAccentHex}
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Live Site Preview + Quote Summary & Submit */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
            {/* Live Interactive Website Preview */}
            <div className="rounded-3xl bg-[#101013] border border-white/[0.08] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-white">
                  {isEn ? 'Live site preview' : 'Vista previa de tu sitio'}
                </span>
                <span className="font-mono text-[11px] text-zinc-400">
                  {getTypeLabel(activeType)} · {isEn ? activeFont.labelEn : activeFont.label}
                </span>
              </div>

              {/* Browser Window Mockup */}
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
                <div className="p-5 space-y-4">
                  <div className="space-y-2">
                    <span
                      className="inline-block text-[10px] font-mono uppercase tracking-wider"
                      style={{ color: accentHex }}
                    >
                      {getTypeLabel(activeType)}
                    </span>
                    <h4 className="text-lg font-bold tracking-tight leading-tight">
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
                      {getTypeDesc(activeType)}{' '}
                      {isEn
                        ? `${getTierLabel(activeTier)} design in your colors.`
                        : `Diseño ${getTierLabel(activeTier).toLowerCase()} en tus colores.`}
                    </p>
                    <div className="pt-1 flex items-center gap-2">
                      <span
                        className="inline-flex rounded-full px-3.5 py-1.5 text-[11px] font-semibold"
                        style={{ backgroundColor: accentHex, color: accentText }}
                      >
                        {activeType.id === 'ecommerce'
                          ? isEn
                            ? 'View products'
                            : 'Ver productos'
                          : isEn
                          ? 'Quote now'
                          : 'Cotizar ahora'}
                      </span>
                      <span
                        className="inline-flex rounded-full px-3 py-1.5 text-[11px] border"
                        style={{ borderColor: previewBorder, color: previewText }}
                      >
                        {isEn ? 'Explore' : 'Explorar'}
                      </span>
                    </div>
                  </div>

                  {/* Surface Cards Preview */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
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
                        className="rounded-xl p-3 border"
                        style={{
                          backgroundColor: surfaceHex,
                          borderColor: previewBorder,
                          color: surfaceText,
                        }}
                      >
                        <div
                          className="h-1.5 w-6 rounded-full mb-2"
                          style={{ backgroundColor: accentHex }}
                        />
                        <div className="text-[11px] font-semibold">{card.title}</div>
                        <div className="text-[10px] mt-0.5" style={{ color: surfaceMuted }}>
                          {card.sub}
                        </div>
                      </div>
                    ))}
                  </div>

                  {activeAddonItems.length > 0 && (
                    <div
                      className="flex flex-wrap items-center gap-2 pt-2 border-t text-[10px]"
                      style={{ borderColor: previewBorder, color: previewMuted }}
                    >
                      {activeAddonItems.map((addon) => (
                        <span key={addon.id} className="inline-flex items-center gap-1">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: accentHex }}
                          />
                          {getAddonLabel(addon)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Active HEX codes pill-free bar */}
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 pt-0.5">
                <span>
                  {isEn ? 'Bg' : 'Fondo'} {bgHex}
                </span>
                <span>
                  {isEn ? 'Cards' : 'Tarjetas'} {surfaceHex}
                </span>
                <span>
                  {isEn ? 'Accent' : 'Acento'} {accentHex}
                </span>
              </div>
            </div>

            {/* Quote Total & Contact Submission Card */}
            <div className="rounded-3xl bg-[#101013] border border-white/[0.08] p-6 space-y-5">
              {/* Price Breakdown */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-[0.16em] text-zinc-400 font-semibold">
                    {isEn ? 'Estimated investment' : 'Inversión estimada'}
                  </span>
                  <span className="text-xs font-mono text-zinc-300">
                    {getTypeWeeks(activeType)}
                  </span>
                </div>

                <div className="mt-1.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-mono tabular-nums">
                  {formattedPrice}
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  {isEn ? '50% deposit:' : 'Anticipo 50%:'}{' '}
                  <span className="text-zinc-200 font-mono">{formattedDeposit}</span>
                </p>

                <dl className="mt-4 rounded-2xl bg-[#080809] border border-white/[0.06] p-3.5 space-y-1.5 text-xs">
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
                        {isEn
                          ? `${getTierLabel(activeTier)} tier`
                          : `Acabado ${getTierLabel(activeTier)}`}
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
              </div>

              {submitted ? (
                <div className="space-y-4 pt-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-zinc-950">
                      <Check className="h-4 w-4" />
                    </div>
                    <span className="font-mono text-xs text-zinc-300">
                      {isEn ? `Ref ${referenceFolio}` : `Folio ${referenceFolio}`}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {isEn ? `Quote ready, ${name}` : `Cotización lista, ${name}`}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                      {isEn ? (
                        <>
                          We saved your{' '}
                          <span className="text-white font-medium">{getTypeLabel(activeType)}</span>{' '}
                          foundation with your palette ({bgHex} / {accentHex}). We&apos;ll message{' '}
                          <span className="text-white">{phone}</span> within 24 hours.
                        </>
                      ) : (
                        <>
                          Guardamos tu base de{' '}
                          <span className="text-white font-medium">{getTypeLabel(activeType)}</span>{' '}
                          con tu paleta ({bgHex} / {accentHex}). Te escribimos a{' '}
                          <span className="text-white">{phone}</span> en menos de 24 horas.
                        </>
                      )}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-white/45 px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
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
                      className="rounded-full px-3 py-2.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {isEn ? 'Keep editing' : 'Seguir editando'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3" noValidate>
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
                        placeholder={isEn ? 'Carlos Mendoza' : 'Carlos Mendoza'}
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
                      {isEn ? 'What would you like to include? (optional)' : '¿Qué quieres incluir? (opcional)'}
                    </label>
                    <input
                      id="quote-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        isEn
                          ? 'E.g. 20-product catalog and direct WhatsApp checkout'
                          : 'Ej. Catálogo de 20 productos y botón a WhatsApp'
                      }
                      className="w-full rounded-xl bg-[#080809] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 border border-white/[0.1] focus:border-white/40 focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs text-rose-400">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-1 flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 hover:border-white/45 transition-all whitespace-nowrap cursor-pointer"
                  >
                    <span>{isEn ? 'Send quote' : 'Enviar cotización'}</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
