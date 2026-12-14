import React from 'react';
import { ArrowLeft, ArrowRight, Check, Mail, ShieldCheck, Wrench } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';

interface SupportWarrantyPageProps {
  onBackHome: () => void;
  onOpenLegal: (type: 'terms' | 'privacy') => void;
  onRequestQuote: () => void;
}

interface RepairPriceItem {
  titleEs: string;
  titleEn: string;
  descEs: string;
  descEn: string;
  priceHnl: number;
  isStartingAt?: boolean;
  turnaroundEs: string;
  turnaroundEn: string;
}

const REPAIR_PRICES: RepairPriceItem[] = [
  {
    titleEs: 'Cambio rápido de textos, precios o fotos',
    titleEn: 'Quick copy, pricing, or photo update',
    descEs:
      'Actualización de información comercial, horarios, teléfonos, enlaces o fotografías existentes sin modificar la estructura.',
    descEn:
      'Update business copy, schedules, phone numbers, links, or swap existing photos without altering layout.',
    priceHnl: 500,
    turnaroundEs: '24 horas',
    turnaroundEn: '24 hours',
  },
  {
    titleEs: 'Corrección visual o de diseño en celular',
    titleEn: 'Mobile layout & responsive bug fix',
    descEs:
      'Reparación de secciones desalineadas, textos encimados, menús que no abren o botones rotos en sitios propios o externos.',
    descEn:
      'Fix misaligned sections, overlapping text, broken navigation drawers, or responsive issues on existing sites.',
    priceHnl: 950,
    turnaroundEs: '1 – 2 días',
    turnaroundEn: '1 – 2 days',
  },
  {
    titleEs: 'Reparación de formularios, WhatsApp o correos',
    titleEn: 'Forms, WhatsApp, or email routing repair',
    descEs:
      'Diagnóstico y reconexión de formularios que no envían, botones de WhatsApp, redirecciones de dominio o certificado SSL.',
    descEn:
      'Troubleshoot and restore broken contact forms, WhatsApp flows, domain redirects, or SSL configuration.',
    priceHnl: 1200,
    turnaroundEs: '1 – 2 días',
    turnaroundEn: '1 – 2 days',
  },
  {
    titleEs: 'Optimización de velocidad y SEO técnico',
    titleEn: 'Speed & technical SEO optimization',
    descEs:
      'Compresión de medios, limpieza de scripts pesados, ajuste de etiquetas meta/Open Graph y mejora de carga móvil.',
    descEn:
      'Media optimization, heavy script cleanup, meta/Open Graph tag fixes, and mobile performance tuning.',
    priceHnl: 1500,
    turnaroundEs: '2 – 3 días',
    turnaroundEn: '2 – 3 days',
  },
  {
    titleEs: 'Nueva sección dentro de tu sitio actual',
    titleEn: 'New section inside your existing site',
    descEs:
      'Diseño y programación de una sección adicional (catálogo, equipo, testimonios o preguntas) respetando tu identidad.',
    descEn:
      'Design and build an additional section (catalog, team, testimonials, or FAQ) matching your current visual style.',
    priceHnl: 1800,
    turnaroundEs: '2 – 4 días',
    turnaroundEn: '2 – 4 days',
  },
  {
    titleEs: 'Integración o función nueva a medida',
    titleEn: 'Custom feature or third-party integration',
    descEs:
      'Incorporación de agenda de citas, pasarela de pagos, panel autogestionable, mapa interactivo o flujo automatizado.',
    descEn:
      'Add online booking, payment checkout, self-managed CMS panel, interactive map, or custom workflow automation.',
    priceHnl: 2400,
    isStartingAt: true,
    turnaroundEs: '3 – 5 días',
    turnaroundEn: '3 – 5 days',
  },
];

export const SupportWarrantyPage: React.FC<SupportWarrantyPageProps> = ({
  onBackHome,
  onOpenLegal,
  onRequestQuote,
}) => {
  const { language, formatFromHnl } = useLocale();
  const { isLight } = useTheme();
  const isEn = language === 'en';

  const coveredItems = isEn
    ? [
        'Programming bugs or unexpected behavior originating from our delivered code.',
        'Responsive or visual alignment fixes across modern mobile and desktop browsers.',
        'Corrections to contact forms, internal links, SEO tags, and initial launch setup.',
        'Priority technical response in under 24 business hours.',
      ]
    : [
        'Errores de programación o fallos técnicos originados directamente en nuestro código entregado.',
        'Desajustes visuales o de responsividad en navegadores actuales (iOS, Android y escritorio).',
        'Correcciones en formularios, enlaces internos, metadatos SEO y publicación inicial acordada.',
        'Atención técnica prioritaria en menos de 24 horas hábiles.',
      ];

  const excludedItems = isEn
    ? [
        'New pages, extra modules, or copy/photo swaps requested after final launch sign-off.',
        'Hosting downtime, expired domains, or changes in external third-party APIs.',
        'Issues caused by external edits to the source code or unverified third-party scripts.',
      ]
    : [
        'Secciones nuevas, módulos adicionales o cambios de textos/fotos solicitados después de aprobar la entrega.',
        'Caídas del proveedor de hosting, vencimiento de dominio o cambios en APIs externas de terceros.',
        'Fallos provocados por modificaciones hechas por terceros al código o scripts no validados.',
      ];

  return (
    <section
      aria-label={isEn ? 'Warranty and maintenance costs' : 'Garantía y costos de soporte'}
      className={`min-h-screen pt-28 pb-20 sm:pt-32 sm:pb-24 transition-colors duration-200 ${
        isLight ? 'bg-[#fafafa] text-zinc-950' : 'bg-[#080809] text-zinc-100'
      }`}
    >
      <div className="mx-auto max-w-5xl px-6">
        {/* Top bar: Back + Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={onBackHome}
            className={`group inline-flex items-center gap-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              isLight ? 'text-zinc-500 hover:text-zinc-950' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>{isEn ? 'Back to home' : 'Volver al inicio'}</span>
          </button>

          <div
            className={`inline-flex flex-wrap rounded-full border p-1 ${
              isLight
                ? 'bg-zinc-200/75 border-zinc-200'
                : 'bg-[#101013] border-white/[0.08]'
            }`}
          >
            <span
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                isLight
                  ? 'bg-zinc-950 text-white shadow-sm'
                  : 'bg-white text-zinc-950'
              }`}
            >
              {isEn ? 'Warranty & Costs' : 'Garantía y costos'}
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                isLight ? 'text-zinc-600 hover:text-zinc-950' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {isEn ? 'Terms' : 'Términos'}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                isLight ? 'text-zinc-600 hover:text-zinc-950' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {isEn ? 'Privacy' : 'Privacidad'}
            </button>
          </div>
        </div>

        {/* Hero Header */}
        <header className="mb-12">
          <p
            className={`text-xs uppercase tracking-[0.2em] font-semibold mb-2.5 ${
              isLight ? 'text-zinc-500' : 'text-zinc-400'
            }`}
          >
            {isEn ? 'Support & Warranty · Apollo Studio' : 'Garantía y soporte · Apollo Studio'}
          </p>
          <h1
            className={`text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] leading-[1.08] ${
              isLight ? 'text-zinc-950' : 'text-white'
            }`}
            style={{ textWrap: 'balance' }}
          >
            {isEn
              ? 'Warranty, maintenance & fix pricing'
              : 'Garantía, mantenimiento y costos de ajustes'}
          </h1>
          <p
            className={`mt-4 text-sm sm:text-base leading-relaxed max-w-3xl ${
              isLight ? 'text-zinc-600' : 'text-zinc-300'
            }`}
          >
            {isEn
              ? 'Clear rules from day one: every Apollo Studio launch includes 30 days of free technical warranty, zero mandatory monthly fees, and transparent pricing if you later need repairs, updates, or new modules.'
              : 'Reglas claras desde el día uno: cada proyecto de Apollo Studio incluye 30 días de garantía técnica sin costo, cero mensualidades obligatorias y tarifas transparentes si más adelante necesitas arreglos, actualizaciones o nuevas funciones.'}
          </p>
        </header>

        {/* Section 1: 30-Day Warranty */}
        <div className="mb-14">
          <div className="flex items-center gap-2.5 mb-5">
            <ShieldCheck
              className={`h-5 w-5 shrink-0 ${isLight ? 'text-zinc-950' : 'text-white'}`}
            />
            <h2
              className={`text-xl sm:text-2xl font-bold tracking-tight ${
                isLight ? 'text-zinc-950' : 'text-white'
              }`}
            >
              {isEn
                ? 'Initial 30-day technical warranty (Included free)'
                : 'Garantía técnica inicial de 30 días (Incluida sin costo)'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <article
              className={`rounded-[28px] border p-6 sm:p-8 ${
                isLight
                  ? 'bg-white border-zinc-200/90 shadow-[0_12px_32px_rgba(0,0,0,0.05)]'
                  : 'bg-gradient-to-b from-[#141418] to-[#0c0c0f] border-white/[0.08] shadow-[0_14px_36px_rgba(0,0,0,0.3)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3
                  className={`text-base sm:text-lg font-semibold ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  {isEn ? 'What is covered for free' : 'Qué cubre sin costo adicional'}
                </h3>
                <span
                  className={`font-mono text-xs ${
                    isLight ? 'text-zinc-500' : 'text-zinc-300'
                  }`}
                >
                  {isEn ? '30 days' : '30 días'}
                </span>
              </div>
              <ul className="space-y-3">
                {coveredItems.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed ${
                      isLight ? 'text-zinc-700' : 'text-zinc-300'
                    }`}
                  >
                    <Check
                      className={`h-4 w-4 shrink-0 mt-0.5 ${
                        isLight ? 'text-zinc-950' : 'text-white'
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article
              className={`rounded-[28px] border p-6 sm:p-8 ${
                isLight
                  ? 'bg-white border-zinc-200/90 shadow-[0_12px_32px_rgba(0,0,0,0.05)]'
                  : 'bg-gradient-to-b from-[#111115] to-[#0b0b0e] border-white/[0.07] shadow-[0_14px_36px_rgba(0,0,0,0.25)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3
                  className={`text-base sm:text-lg font-semibold ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  {isEn ? 'Outside warranty scope' : 'Qué se cotiza aparte'}
                </h3>
                <span className="font-mono text-xs text-zinc-500">
                  {isEn ? 'Quoted' : 'Aparte'}
                </span>
              </div>
              <ul className="space-y-3">
                {excludedItems.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed ${
                      isLight ? 'text-zinc-600' : 'text-zinc-400'
                    }`}
                  >
                    <span
                      className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${
                        isLight ? 'bg-zinc-400' : 'bg-zinc-500'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>

        {/* Section 2: Reference Prices for Fixes & Updates */}
        <div className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <Wrench
                  className={`h-5 w-5 shrink-0 ${isLight ? 'text-zinc-950' : 'text-white'}`}
                />
                <h2
                  className={`text-xl sm:text-2xl font-bold tracking-tight ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  {isEn
                    ? 'Reference pricing for fixes & updates'
                    : 'Costos referenciales para arreglos y mejoras'}
                </h2>
              </div>
              <p
                className={`text-xs sm:text-sm max-w-2xl ${
                  isLight ? 'text-zinc-600' : 'text-zinc-400'
                }`}
              >
                {isEn
                  ? 'Available both for Apollo Studio sites and existing websites or apps built elsewhere.'
                  : 'Disponible tanto para proyectos hechos con nosotros como para reparar sitios o apps existentes.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {REPAIR_PRICES.map((item) => {
              const formattedPrice = formatFromHnl(item.priceHnl);
              const priceDisplay = item.isStartingAt
                ? isEn
                  ? `From ${formattedPrice}`
                  : `Desde ${formattedPrice}`
                : formattedPrice;

              return (
                <article
                  key={item.titleEs}
                  className={`rounded-[28px] border p-6 sm:p-7 flex flex-col justify-between gap-4 ${
                    isLight
                      ? 'bg-white border-zinc-200/90 shadow-[0_12px_32px_rgba(0,0,0,0.05)]'
                      : 'bg-gradient-to-b from-[#141418] to-[#0c0c0f] border-white/[0.08] shadow-[0_14px_36px_rgba(0,0,0,0.3)]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3
                        className={`text-base font-semibold tracking-tight ${
                          isLight ? 'text-zinc-950' : 'text-white'
                        }`}
                      >
                        {isEn ? item.titleEn : item.titleEs}
                      </h3>
                      <span
                        className={`font-mono text-sm font-bold whitespace-nowrap shrink-0 tabular-nums ${
                          isLight ? 'text-zinc-950' : 'text-white'
                        }`}
                      >
                        {priceDisplay}
                      </span>
                    </div>
                    <p
                      className={`mt-2.5 text-xs sm:text-sm leading-relaxed ${
                        isLight ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      {isEn ? item.descEn : item.descEs}
                    </p>
                  </div>

                  <div
                    className={`flex items-center justify-between pt-3 border-t text-[11px] font-mono ${
                      isLight
                        ? 'border-zinc-200/80 text-zinc-500'
                        : 'border-white/[0.06] text-zinc-500'
                    }`}
                  >
                    <span>{isEn ? 'Estimated delivery' : 'Entrega estimada'}</span>
                    <span className={isLight ? 'text-zinc-800' : 'text-zinc-300'}>
                      {isEn ? item.turnaroundEn : item.turnaroundEs}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Section 3: Support Modalities */}
        <div className="mb-10">
          <h2
            className={`text-xl sm:text-2xl font-bold tracking-tight mb-5 ${
              isLight ? 'text-zinc-950' : 'text-white'
            }`}
          >
            {isEn ? 'Post-launch support options' : 'Modalidades de soporte post-lanzamiento'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <article
              className={`rounded-[28px] border p-6 sm:p-8 flex flex-col justify-between gap-4 ${
                isLight
                  ? 'bg-white border-zinc-200/90 shadow-[0_12px_32px_rgba(0,0,0,0.05)]'
                  : 'bg-gradient-to-b from-[#141418] to-[#0c0c0f] border-white/[0.08]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3
                    className={`text-base sm:text-lg font-semibold ${
                      isLight ? 'text-zinc-950' : 'text-white'
                    }`}
                  >
                    {isEn ? 'On-demand (Pay per fix)' : 'Por solicitud puntual'}
                  </h3>
                  <span
                    className={`font-mono text-sm font-bold ${
                      isLight ? 'text-zinc-950' : 'text-white'
                    }`}
                  >
                    {isEn ? '$0 / mo' : 'L 0 / mes'}
                  </span>
                </div>
                <p
                  className={`mt-2.5 text-xs sm:text-sm leading-relaxed ${
                    isLight ? 'text-zinc-600' : 'text-zinc-400'
                  }`}
                >
                  {isEn
                    ? 'Our standard model: you own 100% of your site and only pay if you ever request a specific fix, update, or new section.'
                    : 'Nuestro modelo estándar: eres dueño del 100% de tu sitio y solo pagas cuando solicitas un arreglo, actualización o sección nueva.'}
                </p>
              </div>
              <div className="text-xs font-mono text-zinc-500">
                {isEn ? 'No contracts · No retainers' : 'Sin contratos · Sin mensualidades'}
              </div>
            </article>

            <article
              className={`rounded-[28px] border p-6 sm:p-8 flex flex-col justify-between gap-4 ${
                isLight
                  ? 'bg-white border-zinc-200/90 shadow-[0_12px_32px_rgba(0,0,0,0.05)]'
                  : 'bg-gradient-to-b from-[#141418] to-[#0c0c0f] border-white/[0.08]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3
                    className={`text-base sm:text-lg font-semibold ${
                      isLight ? 'text-zinc-950' : 'text-white'
                    }`}
                  >
                    {isEn ? 'Optional preventive care' : 'Plan de cuidado opcional'}
                  </h3>
                  <span
                    className={`font-mono text-sm font-bold tabular-nums ${
                      isLight ? 'text-zinc-950' : 'text-white'
                    }`}
                  >
                    {formatFromHnl(1900)} / {isEn ? 'mo' : 'mes'}
                  </span>
                </div>
                <p
                  className={`mt-2.5 text-xs sm:text-sm leading-relaxed ${
                    isLight ? 'text-zinc-600' : 'text-zinc-400'
                  }`}
                >
                  {isEn
                    ? 'For active stores and platforms: includes up to 3 monthly hours of content or layout tweaks, backups, uptime/SSL checks, and direct priority support.'
                    : 'Pensado para tiendas y plataformas activas: incluye hasta 3 horas mensuales de cambios, respaldos, monitoreo SSL/disponibilidad y prioridad directa.'}
                </p>
              </div>
              <div className="text-xs font-mono text-zinc-500">
                {isEn ? 'Cancel anytime' : '100% opcional · Cancelable en cualquier momento'}
              </div>
            </article>
          </div>
        </div>

        {/* Bottom Action Card */}
        <div
          className={`rounded-[28px] border p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${
            isLight
              ? 'bg-white border-zinc-200/90 shadow-[0_12px_32px_rgba(0,0,0,0.05)]'
              : 'bg-[#101013] border-white/[0.08]'
          }`}
        >
          <div>
            <h2
              className={`text-base sm:text-lg font-semibold ${
                isLight ? 'text-zinc-950' : 'text-white'
              }`}
            >
              {isEn ? 'Need us to fix or update something today?' : '¿Necesitas arreglar o actualizar algo hoy?'}
            </h2>
            <p className={`mt-1 text-xs sm:text-sm ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
              {isEn
                ? 'Tell us what needs adjustment and we will send an exact quote in under 24 hours.'
                : 'Cuéntanos qué necesitas corregir o agregar y te confirmamos el costo exacto en menos de 24 horas.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="mailto:contacto@apollostudiohn.com?subject=Soporte%20o%20ajuste%20web%20%E2%80%94%20Apollo%20Studio"
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                isLight
                  ? 'border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-800'
                  : 'border-white/20 bg-white/[0.04] hover:bg-white/[0.1] text-zinc-200'
              }`}
            >
              <Mail className="h-3.5 w-3.5" />
              <span>contacto@apollostudiohn.com</span>
            </a>

            <button
              type="button"
              onClick={onRequestQuote}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                isLight
                  ? 'border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                  : 'border-white/25 bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              <span>{isEn ? 'Request fix quote' : 'Cotizar ajuste'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
