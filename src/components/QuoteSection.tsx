import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Send } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';
import { LiquidGlassButton } from './LiquidGlass';
import { FloatingCard } from './FloatingCard';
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

function computeEstimateHnl(
  projectTypeId: string,
  pageScaleId: string,
  designTierId: string,
  addonIds: string[]
) {
  const type =
    QUOTE_PROJECT_TYPES.find((t) => t.id === projectTypeId) ?? QUOTE_PROJECT_TYPES[0];
  const scale =
    QUOTE_PAGE_SCALES.find((s) => s.id === pageScaleId) ?? QUOTE_PAGE_SCALES[0];
  const tier =
    QUOTE_DESIGN_TIERS.find((t) => t.id === designTierId) ?? QUOTE_DESIGN_TIERS[0];
  const addonItems = QUOTE_ADDONS.filter((a) => addonIds.includes(a.id));

  const baseAndScaleHnl = type.baseHnl + scale.extraHnl;
  const baseAndTierHnl = Math.round(baseAndScaleHnl * tier.multiplier);
  const addonsTotalHnl = addonItems.reduce((acc, a) => acc + a.priceHnl, 0);
  const totalHnl = baseAndTierHnl + addonsTotalHnl;

  return {
    type,
    scale,
    tier,
    addonItems,
    baseAndScaleHnl,
    baseAndTierHnl,
    addonsTotalHnl,
    totalHnl,
    depositHnl: Math.round(totalHnl / 2),
  };
}

export const QuoteSection: React.FC<QuoteSectionProps> = ({ preselectedTypeId }) => {
  const { language, formatFromHnl } = useLocale();
  const { isLight } = useTheme();
  const isEn = language === 'en';

  const [step, setStep] = useState<1 | 2>(1);
  const [projectTypeId, setProjectTypeId] = useState<string>('landing');
  const [pageScaleId, setPageScaleId] = useState<string>('compacto');
  const [designTierId, setDesignTierId] = useState<string>('esencial');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [referenceFolio, setReferenceFolio] = useState('AP-2200');

  useEffect(() => {
    if (preselectedTypeId) {
      const exists = QUOTE_PROJECT_TYPES.some((t) => t.id === preselectedTypeId);
      setProjectTypeId(exists ? preselectedTypeId : 'corporativo');
      setSubmitted(false);
      setStep(1);
    }
  }, [preselectedTypeId]);

  const estimate = computeEstimateHnl(
    projectTypeId,
    pageScaleId,
    designTierId,
    selectedAddons
  );

  const {
    type: activeType,
    scale: activeScale,
    tier: activeTier,
    addonItems: activeAddonItems,
    baseAndScaleHnl,
    baseAndTierHnl,
    totalHnl,
    depositHnl,
  } = estimate;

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

  const formatMoney = (amountHnl: number) => formatFromHnl(amountHnl, false);
  const formattedPrice = formatFromHnl(totalHnl, true);
  const formattedDeposit = formatFromHnl(depositHnl, true);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError(isEn ? 'Enter your name.' : 'Ingresa tu nombre.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(isEn ? 'Enter a valid email.' : 'Ingresa un correo válido.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setFormError(isEn ? 'Enter a valid WhatsApp number.' : 'Ingresa un WhatsApp válido.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setReferenceFolio(`AP-${randomCode}`);
    setFormError('');
    setSubmitted(true);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    const lines = isEn
      ? [
          `Apollo Studio Estimate (${referenceFolio})`,
          `Name: ${name}`,
          `Contact: ${email} | ${phone}`,
          `Project: ${getTypeLabel(activeType)} · ${getScaleLabel(activeScale)} (${getScaleScreens(activeScale)})`,
          activeTier.multiplier > 1 ? `Visual level: ${getTierLabel(activeTier)}` : '',
          activeAddonItems.length > 0
            ? `Features: ${activeAddonItems.map((a) => getAddonLabel(a)).join(', ')}`
            : '',
          notes.trim() ? `Notes: ${notes.trim()}` : '',
          `Reference total: ${formattedPrice} (50% deposit: ${formattedDeposit})`,
        ]
      : [
          `Estimación Apollo Studio (${referenceFolio})`,
          `Nombre: ${name}`,
          `Contacto: ${email} | ${phone}`,
          `Proyecto: ${activeType.label} · ${activeScale.label} (${activeScale.screens})`,
          activeTier.multiplier > 1 ? `Acabado visual: ${activeTier.label}` : '',
          activeAddonItems.length > 0
            ? `Funciones: ${activeAddonItems.map((a) => a.label).join(', ')}`
            : '',
          notes.trim() ? `Idea: ${notes.trim()}` : '',
          `Total referencial: ${formattedPrice} (Anticipo 50%: ${formattedDeposit})`,
        ];

    try {
      await navigator.clipboard.writeText(lines.filter(Boolean).join('\n'));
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

  const surfaceCard = isLight
    ? 'bg-white border-zinc-200/90 shadow-[0_18px_48px_rgba(0,0,0,0.05)]'
    : 'bg-gradient-to-b from-[#131317] to-[#0b0b0e] border-white/[0.08] shadow-[0_20px_54px_rgba(0,0,0,0.42)]';

  const inputClass = isLight
    ? 'bg-zinc-50 text-zinc-950 placeholder:text-zinc-400 border-zinc-200 focus:border-zinc-950'
    : 'bg-[#080809] text-white placeholder:text-zinc-500 border-white/[0.1] focus:border-white/40';

  const sortedAddons = [...QUOTE_ADDONS].sort((a, b) => {
    const aRec = a.recommendedFor?.includes(projectTypeId) ? 1 : 0;
    const bRec = b.recommendedFor?.includes(projectTypeId) ? 1 : 0;
    return bRec - aRec;
  });

  const baseIncludedItems = isEn
    ? [
        'Responsive desktop & mobile design',
        'Fast loading & base Google setup',
        '100% code ownership, no monthly fees',
      ]
    : [
        'Diseño adaptado a celular y escritorio',
        'Carga rápida y configuración SEO base',
        'Código 100% tuyo sin mensualidades',
      ];

  return (
    <section
      id="cotizar"
      className={`py-20 sm:py-28 transition-colors duration-200 bg-transparent ${
        isLight ? 'text-zinc-950' : 'text-zinc-100'
      }`}
    >
      <div className="mx-auto max-w-5xl px-6">
        {/* Header */}
        <div className="mb-10 max-w-xl">
          <p
            className={`text-xs uppercase tracking-[0.2em] font-semibold mb-2.5 ${
              isLight ? 'text-zinc-500' : 'text-zinc-400'
            }`}
          >
            {isEn
              ? `Custom quote · From ${formatMoney(2200)}`
              : `Cotizador a medida · Desde ${formatMoney(2200)}`}
          </p>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] leading-[1.08] ${
              isLight ? 'text-zinc-950' : 'text-white'
            }`}
            style={{ textWrap: 'balance' }}
          >
            {isEn ? 'Quote only what you need' : 'Cotiza solo lo que necesitas'}
          </h2>
          <p
            className={`mt-3 text-sm leading-relaxed ${
              isLight ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            {isEn
              ? 'Accessible pricing, one-time payment with no monthly fees, and a scope adapted to your business.'
              : 'Precios accesibles, pago único sin mensualidades y alcance ajustado a tu negocio.'}
          </p>
        </div>

        {/* Custom 2-Step Estimator + Sticky Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <div className={`float-card rounded-[28px] border p-6 sm:p-8 ${surfaceCard}`}>
              {submitted ? (
                <div className="space-y-5 py-2">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${
                        isLight ? 'bg-zinc-950 text-white' : 'bg-amber-400 text-zinc-950'
                      }`}
                    >
                      <Check className="h-5 w-5" />
                    </div>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isLight ? 'text-zinc-500' : 'text-zinc-400'
                      }`}
                    >
                      {isEn ? `Ref ${referenceFolio}` : `Folio ${referenceFolio}`}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3
                      className={`text-xl font-bold tracking-tight ${
                        isLight ? 'text-zinc-950' : 'text-white'
                      }`}
                    >
                      {isEn ? `Ready, ${name}` : `Listo, ${name}`}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isLight ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      {isEn
                        ? `We received your ${getTypeLabel(activeType)} request. We will message ${phone} within 24 hours.`
                        : `Recibimos tu solicitud de ${activeType.label}. Te escribimos a ${phone} en menos de 24 horas.`}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <LiquidGlassButton
                      type="button"
                      enabled={!isLight}
                      onClick={handleCopySummary}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        isLight
                          ? 'border border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                          : 'text-white'
                      }`}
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
                    </LiquidGlassButton>
                    <button
                      type="button"
                      onClick={resetQuote}
                      className={`px-3 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        isLight
                          ? 'text-zinc-600 hover:text-zinc-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {isEn ? 'Edit' : 'Editar'}
                    </button>
                  </div>
                </div>
              ) : step === 1 ? (
                <div className="space-y-6">
                  {/* 1. Project Type */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <h3
                        className={`font-semibold text-sm ${
                          isLight ? 'text-zinc-950' : 'text-white'
                        }`}
                      >
                        {isEn ? 'What do you need?' : '¿Qué necesitas?'}
                      </h3>
                      <span
                        className={`font-mono tabular-nums ${
                          isLight ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        1 / 2
                      </span>
                    </div>

                    <div className="space-y-2">
                      {QUOTE_PROJECT_TYPES.map((type) => {
                        const selected = projectTypeId === type.id;
                        return (
                          <button
                            key={type.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setProjectTypeId(type.id)}
                            className={`w-full rounded-2xl border px-4 py-3 text-left transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                              selected
                                ? isLight
                                  ? 'bg-zinc-950 text-white border-zinc-950'
                                  : 'bg-white text-zinc-950 border-white'
                                : isLight
                                  ? 'bg-zinc-50/70 text-zinc-900 border-zinc-200/80 hover:border-zinc-400'
                                  : 'bg-[#09090b] text-zinc-100 border-white/[0.08] hover:border-white/25'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-semibold">{getTypeLabel(type)}</div>
                              <div
                                className={`text-xs truncate mt-0.5 ${
                                  selected
                                    ? isLight
                                      ? 'text-zinc-300'
                                      : 'text-zinc-600'
                                    : isLight
                                      ? 'text-zinc-500'
                                      : 'text-zinc-400'
                                }`}
                              >
                                {getTypeDesc(type)}
                              </div>
                            </div>
                            <span
                              className={`text-xs font-mono tabular-nums font-semibold shrink-0 ${
                                selected
                                  ? isLight
                                    ? 'text-zinc-100'
                                    : 'text-zinc-950'
                                  : isLight
                                    ? 'text-zinc-700'
                                    : 'text-zinc-300'
                              }`}
                            >
                              {formatMoney(type.baseHnl)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Size / Scope */}
                  <div className="space-y-2">
                    <p
                      className={`text-xs font-medium ${
                        isLight ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      {isEn ? 'Approximate size' : 'Tamaño aproximado'}
                    </p>
                    <div
                      className={`grid grid-cols-3 gap-1.5 rounded-2xl border p-1 ${
                        isLight
                          ? 'bg-zinc-100/80 border-zinc-200/80'
                          : 'bg-[#080809] border-white/[0.08]'
                      }`}
                    >
                      {QUOTE_PAGE_SCALES.map((scale) => {
                        const selected = scale.id === pageScaleId;
                        return (
                          <button
                            key={scale.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setPageScaleId(scale.id)}
                            className={`rounded-xl px-2 py-2.5 text-center transition-colors cursor-pointer ${
                              selected
                                ? isLight
                                  ? 'bg-white text-zinc-950 shadow-xs font-semibold'
                                  : 'bg-white/[0.12] text-white font-semibold'
                                : isLight
                                  ? 'text-zinc-600 hover:text-zinc-950'
                                  : 'text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            <div className="text-xs leading-tight">{getScaleLabel(scale)}</div>
                            <div
                              className={`mt-0.5 text-[10px] font-mono tabular-nums ${
                                selected
                                  ? isLight
                                    ? 'text-zinc-500'
                                    : 'text-zinc-300'
                                  : isLight
                                    ? 'text-zinc-400'
                                    : 'text-zinc-500'
                              }`}
                            >
                              {getScaleScreens(scale)} ·{' '}
                              {scale.extraHnl === 0 ? 'Base' : `+${formatMoney(scale.extraHnl)}`}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Visual Style */}
                  <div className="space-y-2">
                    <p
                      className={`text-xs font-medium ${
                        isLight ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      {isEn ? 'Visual finish' : 'Acabado visual'}
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {QUOTE_DESIGN_TIERS.map((tier) => {
                        const selected = tier.id === designTierId;
                        const pct = Math.round((tier.multiplier - 1) * 100);
                        return (
                          <button
                            key={tier.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setDesignTierId(tier.id)}
                            className={`rounded-xl px-2.5 py-2 text-center text-xs transition-colors border cursor-pointer ${
                              selected
                                ? isLight
                                  ? 'bg-zinc-950 text-white border-zinc-950 font-semibold'
                                  : 'bg-white text-zinc-950 border-white font-semibold'
                                : isLight
                                  ? 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400'
                                  : 'bg-[#080809] text-zinc-300 border-white/[0.08] hover:border-white/25'
                            }`}
                          >
                            <div className="truncate">{getTierLabel(tier).split(' ')[0]}</div>
                            <div
                              className={`mt-0.5 text-[10px] font-mono tabular-nums ${
                                selected
                                  ? isLight
                                    ? 'text-zinc-300'
                                    : 'text-zinc-600'
                                  : isLight
                                    ? 'text-zinc-400'
                                    : 'text-zinc-500'
                              }`}
                            >
                              {pct === 0 ? 'Base' : `+${pct}%`}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 4. Optional Functions Adapted to Selection */}
                  <div
                    className={`border-t pt-5 space-y-2.5 ${
                      isLight ? 'border-zinc-200/80' : 'border-white/[0.07]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={`text-xs font-medium ${
                          isLight ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        {isEn
                          ? 'Optional functions (pick only what you need)'
                          : 'Funciones opcionales (elige solo las que necesites)'}
                      </p>
                      {selectedAddons.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedAddons([])}
                          className={`text-[11px] transition-colors cursor-pointer shrink-0 ${
                            isLight
                              ? 'text-zinc-500 hover:text-zinc-950'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {isEn ? 'Clear' : 'Limpiar'}
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {sortedAddons.map((addon) => {
                        const active = selectedAddons.includes(addon.id);
                        const isSuggested = Boolean(
                          addon.recommendedFor?.includes(projectTypeId)
                        );
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleAddon(addon.id)}
                            className={`flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs transition-colors border cursor-pointer ${
                              active
                                ? isLight
                                  ? 'bg-zinc-950/[0.06] text-zinc-950 border-zinc-950 font-semibold'
                                  : 'bg-white/[0.1] text-white border-white/40 font-medium'
                                : isLight
                                  ? 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400'
                                  : 'bg-[#080809] text-zinc-300 border-white/[0.08] hover:border-white/25'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="truncate">{getAddonLabel(addon)}</div>
                              {isSuggested && !active && (
                                <div
                                  className={`text-[10px] leading-tight mt-0.5 ${
                                    isLight ? 'text-amber-700' : 'text-amber-300/80'
                                  }`}
                                >
                                  {isEn ? 'Common for this project' : 'Útil para este proyecto'}
                                </div>
                              )}
                            </div>
                            <span
                              className={`font-mono tabular-nums text-[11px] shrink-0 ${
                                isLight ? 'text-zinc-500' : 'text-zinc-400'
                              }`}
                            >
                              +{formatMoney(addon.priceHnl)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-1 flex justify-end">
                    <LiquidGlassButton
                      type="button"
                      enabled={!isLight}
                      onClick={() => setStep(2)}
                      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        isLight
                          ? 'border border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                          : 'text-white'
                      }`}
                    >
                      <span>{isEn ? 'Continue' : 'Continuar'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </LiquidGlassButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="flex items-center justify-between text-xs">
                    <h3
                      className={`font-semibold text-sm ${
                        isLight ? 'text-zinc-950' : 'text-white'
                      }`}
                    >
                      {isEn
                        ? 'Where do we send your estimate?'
                        : '¿Dónde te enviamos tu estimado?'}
                    </h3>
                    <span
                      className={`font-mono tabular-nums ${
                        isLight ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                    >
                      2 / 2
                    </span>
                  </div>

                  <div className="space-y-3.5">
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
                        placeholder={isEn ? 'Your name' : 'Tu nombre'}
                        className={`w-full rounded-xl px-4 py-3 text-sm border focus:outline-none ${inputClass}`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                          placeholder="nombre@empresa.com"
                          className={`w-full rounded-xl px-4 py-3 text-sm border focus:outline-none ${inputClass}`}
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
                          className={`w-full rounded-xl px-4 py-3 text-sm border focus:outline-none ${inputClass}`}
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
                        {isEn
                          ? 'Your goal or target budget (optional)'
                          : 'Tu objetivo o presupuesto ideal (opcional)'}
                      </label>
                      <textarea
                        id="quote-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          isEn
                            ? 'E.g. Show services, receive WhatsApp inquiries, or adapt to a set budget'
                            : 'Ej. Mostrar servicios, recibir mensajes o adaptarlo a cierto presupuesto'
                        }
                        className={`w-full rounded-xl px-4 py-3 text-sm border focus:outline-none resize-none ${inputClass}`}
                      />
                    </div>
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
                      onClick={() => setStep(1)}
                      className={`inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium transition-colors py-2 cursor-pointer ${
                        isLight
                          ? 'text-zinc-600 hover:text-zinc-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>{isEn ? 'Back' : 'Atrás'}</span>
                    </button>

                    <LiquidGlassButton
                      type="submit"
                      enabled={!isLight}
                      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        isLight
                          ? 'border border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                          : 'text-white'
                      }`}
                    >
                      <span>{isEn ? 'Send quote' : 'Enviar cotización'}</span>
                      <Send className="h-3.5 w-3.5" />
                    </LiquidGlassButton>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* RIGHT: Clean Minimal Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <FloatingCard
              drift={false}
              tiltStrength={4}
              innerClassName={`rounded-[28px] border p-6 sm:p-7 space-y-5 ${surfaceCard}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[11px] uppercase tracking-[0.18em] font-semibold ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  {isEn ? 'Custom estimate' : 'Estimado a medida'}
                </span>
                <span
                  className={`text-xs font-mono tabular-nums ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  {getTypeWeeks(activeType)}
                </span>
              </div>

              <div>
                <div
                  className={`text-4xl font-extrabold tracking-tight font-mono tabular-nums ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  {formattedPrice}
                </div>
                <p
                  className={`mt-1.5 text-xs ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  {isEn ? '50% to start:' : '50% para iniciar:'}{' '}
                  <span
                    className={`font-mono tabular-nums ${
                      isLight ? 'text-zinc-800' : 'text-zinc-200'
                    }`}
                  >
                    {formattedDeposit}
                  </span>
                </p>
              </div>

              <dl
                className={`border-t pt-4 space-y-2 text-xs ${
                  isLight ? 'border-zinc-200/80' : 'border-white/[0.07]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <dt className={isLight ? 'text-zinc-600' : 'text-zinc-400'}>
                    {getTypeLabel(activeType)} · {getScaleLabel(activeScale)}
                  </dt>
                  <dd
                    className={`font-mono tabular-nums shrink-0 ${
                      isLight ? 'text-zinc-900' : 'text-zinc-200'
                    }`}
                  >
                    {formatMoney(baseAndScaleHnl)}
                  </dd>
                </div>

                {activeTier.multiplier > 1 && (
                  <div className="flex items-center justify-between gap-2">
                    <dt className={isLight ? 'text-zinc-600' : 'text-zinc-400'}>
                      {getTierLabel(activeTier)}
                    </dt>
                    <dd
                      className={`font-mono tabular-nums shrink-0 ${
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
                      {getAddonLabel(addon)}
                    </dt>
                    <dd
                      className={`font-mono tabular-nums shrink-0 ${
                        isLight ? 'text-zinc-900' : 'text-zinc-200'
                      }`}
                    >
                      +{formatMoney(addon.priceHnl)}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul
                className={`border-t pt-4 space-y-1.5 text-[11px] ${
                  isLight ? 'border-zinc-200/80 text-zinc-600' : 'border-white/[0.07] text-zinc-400'
                }`}
              >
                {baseIncludedItems.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check
                      className={`h-3 w-3 shrink-0 ${
                        isLight ? 'text-zinc-900' : 'text-amber-300/90'
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p
                className={`text-[11px] leading-relaxed ${
                  isLight ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                {isEn
                  ? 'Reference estimate only. If you have a specific budget, let us know and we adapt the scope.'
                  : 'Estimación referencial. Si tienes otro presupuesto, cuéntanos y ajustamos el alcance.'}
              </p>
            </FloatingCard>
          </aside>
        </div>
      </div>
    </section>
  );
};
