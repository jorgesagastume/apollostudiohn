import React from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Search,
  ShoppingCart,
  Star,
  Zap,
} from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';
import airpodsImg from '../assets/images/airpods_pro_only_black_1796919804799.jpg';
import atelierModaImg from '../assets/images/carousel_atelier_moda_1796919357594.jpg';
import calmaDentalImg from '../assets/images/carousel_calma_dental_1796919360033.jpg';
import molinoCafeImg from '../assets/images/carousel_molino_cafe_1796919358811.jpg';
import filoBarberImg from '../assets/images/carousel_filo_barber_1796919358537.jpg';
import estudioTrazoImg from '../assets/images/carousel_estudio_trazo_1796919358475.jpg';

interface PortfolioSlideArtProps {
  project: PortfolioProject;
  isActive: boolean;
  compact?: boolean;
}

export const PortfolioSlideArt: React.FC<PortfolioSlideArtProps> = ({
  project,
  isActive,
  compact = false,
}) => {
  switch (project.id) {
    /* 1. AIRPODS PRO / AUDIO — TechStore Full Desktop Storefront */
    case 'airpods-pro':
      return (
        <div className="relative h-full w-full overflow-hidden bg-black text-white select-none flex flex-col justify-between">
          {/* High-res AirPods studio photo positioned cleanly on the right */}
          <img
            src={airpodsImg}
            alt="TechStore AirPods Pro - Sonido que te envuelve"
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center bg-black"
          />
          {/* Deep pure-black left scrim for razor-sharp text contrast */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/70 via-[44%] to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/85" />

          {/* Top Navigation Bar */}
          <div
            className={`relative z-10 flex items-center justify-between gap-2 border-b border-white/10 bg-black/55 backdrop-blur-sm ${
              compact ? 'px-3 py-2' : 'px-5 sm:px-7 py-2.5 sm:py-3'
            }`}
          >
            <div className="flex items-center gap-3 sm:gap-5 min-w-0">
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`font-sans tracking-tight whitespace-nowrap ${
                    compact ? 'text-[9px] sm:text-[11px]' : 'text-[11px] sm:text-xs'
                  }`}
                >
                  <strong className="font-bold text-white">Tech</strong>
                  <span className="font-normal text-zinc-400">Store</span>
                </span>
                <span className="h-3 w-px bg-white/15 hidden sm:inline-block" aria-hidden="true" />
              </div>

              <div
                className={`flex items-center gap-2 sm:gap-3.5 text-zinc-400 whitespace-nowrap ${
                  compact ? 'text-[7px] sm:text-[8px]' : 'text-[8px] sm:text-[10px]'
                }`}
              >
                <span className="text-white border-b border-white pb-0.5 font-medium">Inicio</span>
                <span className="inline-flex items-center gap-0.5">
                  Productos
                  <ChevronDown className="h-2.5 w-2.5 opacity-75" />
                </span>
                <span className="hidden sm:inline">Ofertas</span>
                <span className="hidden sm:inline">Soporte</span>
                <span className="hidden md:inline">Contacto</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className={`inline-flex items-center justify-center rounded-full border border-white/25 bg-black/50 text-zinc-200 ${
                  compact ? 'h-4 w-4 sm:h-5 sm:w-5' : 'h-5 w-5 sm:h-6 sm:w-6'
                }`}
              >
                <Search className={compact ? 'h-2 w-2 sm:h-2.5 sm:w-2.5' : 'h-2.5 w-2.5 sm:h-3 sm:w-3'} />
              </span>
              <span
                className={`inline-flex items-center justify-center rounded-full border border-white/25 bg-black/50 text-zinc-200 ${
                  compact ? 'h-4 w-4 sm:h-5 sm:w-5' : 'h-5 w-5 sm:h-6 sm:w-6'
                }`}
              >
                <ShoppingCart className={compact ? 'h-2 w-2 sm:h-2.5 sm:w-2.5' : 'h-2.5 w-2.5 sm:h-3 sm:w-3'} />
              </span>
            </div>
          </div>

          {/* Left Editorial Hero Content */}
          <div
            className={`relative z-10 my-auto max-w-[58%] ${
              compact ? 'px-3 space-y-1 sm:space-y-1.5' : 'px-5 sm:px-7 space-y-2 sm:space-y-2.5'
            }`}
          >
            <div className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/[0.05] px-2 py-0.5 text-zinc-200">
              <Zap className={compact ? 'h-2 w-2 fill-current' : 'h-2.5 w-2.5 fill-current'} />
              <span className={compact ? 'text-[6px] sm:text-[7px] font-medium' : 'text-[8px] sm:text-[9px] font-medium'}>
                Edición 2026
              </span>
            </div>

            <div>
              <div
                className={`font-sans font-bold tracking-[-0.03em] text-white leading-[0.96] ${
                  compact ? 'text-base sm:text-xl' : 'text-2xl sm:text-[34px] lg:text-[38px]'
                }`}
              >
                AirPods Pro
              </div>
              <p
                className={`font-sans font-normal tracking-[-0.02em] text-zinc-300 leading-[1.06] mt-0.5 ${
                  compact ? 'text-[11px] sm:text-sm' : 'text-sm sm:text-xl lg:text-[22px]'
                }`}
              >
                Sonido que te envuelve.
              </p>
            </div>

            {!compact && (
              <p className="hidden sm:block max-w-[30ch] text-[10px] lg:text-[11px] text-zinc-400 leading-relaxed">
                Cancelación activa de ruido, audio envolvente y un diseño pensado para ti.
              </p>
            )}

            <div className={`flex items-center gap-1.5 sm:gap-2 ${compact ? 'pt-0.5' : 'pt-1'}`}>
              <span
                className={`inline-flex items-center gap-1 rounded-full bg-white text-zinc-950 font-semibold whitespace-nowrap ${
                  compact
                    ? 'px-2 py-0.5 text-[7px] sm:px-2.5 sm:py-1 sm:text-[8px]'
                    : 'px-3 py-1 sm:px-4 sm:py-1.5 text-[9px] sm:text-[10px]'
                }`}
              >
                <span>Comprar ahora</span>
                <ArrowRight className={compact ? 'h-2 w-2' : 'h-2.5 w-2.5'} />
              </span>

              <span
                className={`inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/50 text-zinc-200 font-medium whitespace-nowrap ${
                  compact
                    ? 'px-2 py-0.5 text-[7px] sm:px-2.5 sm:py-1 sm:text-[8px]'
                    : 'px-3 py-1 sm:px-4 sm:py-1.5 text-[9px] sm:text-[10px]'
                }`}
              >
                <span>Más detalles</span>
              </span>
            </div>
          </div>

          {/* Bottom Website Spec Bar */}
          {!compact ? (
            <div className="relative z-10 hidden sm:grid grid-cols-3 gap-2 border-t border-white/10 bg-black/75 backdrop-blur-md px-5 sm:px-7 py-2 text-[9px]">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-white">30h</span>
                <span className="text-zinc-400 truncate">Batería con estuche</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-white">2x</span>
                <span className="text-zinc-400 truncate">Cancelación activa</span>
              </div>
              <div className="flex items-center justify-end gap-2">
                <span className="font-mono font-bold text-emerald-400">En stock</span>
                <span className="text-zinc-400">Envío hoy</span>
              </div>
            </div>
          ) : (
            <div className="h-1.5" />
          )}
        </div>
      );

    /* 2. MODA: Atelier Solís — Full Warm Editorial Fashion Storefront */
    case 'atelier-solis':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#f4f1ea] text-zinc-900 select-none flex flex-col justify-between">
          {/* Crisp Light Storefront Top Header (authentic retail layout) */}
          <div
            className={`relative z-10 flex items-center justify-between gap-2 bg-[#f4f1ea] border-b border-stone-300 ${
              compact ? 'px-3 py-1.5' : 'px-5 sm:px-7 py-2.5'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`font-serif font-semibold tracking-[0.12em] uppercase text-stone-900 whitespace-nowrap ${
                  compact ? 'text-[9px]' : 'text-xs sm:text-sm'
                }`}
              >
                Atelier Solís
              </span>
            </div>

            <div
              className={`flex items-center gap-2 sm:gap-4 font-sans text-stone-600 whitespace-nowrap ${
                compact ? 'text-[7px]' : 'text-[9px] sm:text-[10px]'
              }`}
            >
              <span className="font-semibold text-stone-950 border-b border-stone-900 pb-0.5">
                Colección
              </span>
              <span>Tejidos</span>
              <span className="hidden sm:inline">Lookbook</span>
              <span className="hidden md:inline">Guía de tallas</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`inline-flex items-center gap-1 rounded-full bg-stone-900 text-stone-50 font-medium whitespace-nowrap ${
                  compact ? 'px-2 py-0.5 text-[7px]' : 'px-2.5 py-1 text-[9px]'
                }`}
              >
                <ShoppingCart className="h-2.5 w-2.5" />
                <span>Bolsa (2)</span>
              </span>
            </div>
          </div>

          {/* Main Full-Bleed Fashion Editorial Banner + Floating Product Cards Strip */}
          <div className="relative flex-1 overflow-hidden">
            <img
              src={atelierModaImg}
              alt="Colección Atelier Solís en algodón orgánico"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-950/45 to-stone-950/15" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent" />

            <div
              className={`relative z-10 flex h-full flex-col justify-between ${
                compact ? 'p-3' : 'p-5 sm:px-7 sm:py-4'
              }`}
            >
              <div className="my-auto max-w-[66%] space-y-1.5 sm:space-y-2 text-white">
                <p
                  className={`font-sans uppercase tracking-[0.2em] text-stone-300 ${
                    compact ? 'text-[6px]' : 'text-[8px] sm:text-[9px]'
                  }`}
                >
                  Cápsula Otoño · Lote Numerado
                </p>
                <div
                  className={`font-serif font-medium tracking-tight text-white leading-[1.02] ${
                    compact ? 'text-base sm:text-xl' : 'text-xl sm:text-3xl'
                  }`}
                >
                  Prendas esenciales en lino y algodón orgánico.
                </div>
                {!compact && (
                  <p className="hidden sm:block text-[10px] text-stone-200 max-w-[38ch] leading-snug">
                    Gramaje pesado 280 g/m² confeccionado en cortes atemporales con envío en 24h.
                  </p>
                )}
                <div className="flex items-center gap-2 pt-0.5">
                  <span
                    className={`inline-flex items-center gap-1 bg-white text-stone-950 font-semibold whitespace-nowrap ${
                      compact ? 'px-2 py-0.5 text-[7px]' : 'px-3 py-1 text-[9px] sm:text-[10px]'
                    }`}
                  >
                    <span>Explorar tienda</span>
                    <ArrowRight className="h-2.5 w-2.5" />
                  </span>
                  {!compact && (
                    <span className="hidden sm:inline-block border border-white/60 px-3 py-1 text-[9px] text-white whitespace-nowrap">
                      Ver lookbook
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Storefront Product Cards Strip (Desktop) */}
              {!compact && (
                <div className="hidden sm:grid grid-cols-3 gap-2 pt-2">
                  {[
                    { name: 'Camiseta Heavyweight 280g', price: 'L 1,150', tag: 'Disponible' },
                    { name: 'Camisa Lino Lavado', price: 'L 1,890', tag: 'Nuevo lote' },
                    { name: 'Pantalón Sastre Relajado', price: 'L 2,450', tag: 'Más vendido' },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="rounded-md bg-[#f4f1ea]/95 backdrop-blur-sm px-2.5 py-1.5 text-stone-900 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-[9px] font-semibold truncate">{item.name}</div>
                        <div className="text-[8px] text-stone-500">{item.tag}</div>
                      </div>
                      <span className="font-mono text-[9px] font-bold text-stone-900 shrink-0">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      );

    /* 3. CLÍNICA DENTAL: Calma Dental — Full Bright Modern Medical Portal */
    case 'calma-dental':
      return (
        <div className="relative h-full w-full overflow-hidden bg-slate-50 text-slate-900 select-none flex flex-col justify-between">
          {/* Clean Crisp White Healthcare Header */}
          <div
            className={`relative z-10 flex items-center justify-between gap-2 bg-white border-b border-slate-200 ${
              compact ? 'px-3 py-1.5' : 'px-5 sm:px-7 py-2.5'
            }`}
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="h-2.5 w-2.5 rounded-sm bg-sky-600 shrink-0" aria-hidden="true" />
              <span
                className={`font-sans font-bold tracking-tight text-slate-900 whitespace-nowrap ${
                  compact ? 'text-[9px]' : 'text-xs sm:text-sm'
                }`}
              >
                Calma <span className="font-normal text-sky-700">Dental</span>
              </span>
            </div>

            <div
              className={`flex items-center gap-2 sm:gap-4 text-slate-600 whitespace-nowrap ${
                compact ? 'text-[7px]' : 'text-[9px] sm:text-[10px]'
              }`}
            >
              <span className="font-semibold text-slate-950">Tratamientos</span>
              <span>Especialistas</span>
              <span className="hidden sm:inline">Testimonios</span>
              <span className="hidden md:inline">Ubicación</span>
            </div>

            <span
              className={`inline-flex items-center gap-1 rounded-full bg-sky-700 text-white font-semibold whitespace-nowrap shrink-0 ${
                compact ? 'px-2 py-0.5 text-[7px]' : 'px-3 py-1 text-[9px]'
              }`}
            >
              <Calendar className="h-2.5 w-2.5" />
              <span>Agendar cita</span>
            </span>
          </div>

          {/* Split Hero Area + Clinic Photo */}
          <div className="relative flex-1 grid grid-cols-12 overflow-hidden">
            {/* Left Clean Medical Copy Column */}
            <div
              className={`col-span-7 relative z-10 flex flex-col justify-between bg-gradient-to-br from-white via-slate-50 to-sky-50/70 ${
                compact ? 'p-3' : 'p-5 sm:px-7 sm:py-4'
              }`}
            >
              <div className="my-auto space-y-1.5 sm:space-y-2">
                <div className="inline-flex items-center gap-1 text-[8px] font-semibold text-sky-700">
                  <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                  <span>4.9 en Google Maps · Sin listas de espera</span>
                </div>
                <div
                  className={`font-sans font-extrabold tracking-tight text-slate-950 leading-[1.05] ${
                    compact ? 'text-sm sm:text-lg' : 'text-lg sm:text-[26px]'
                  }`}
                >
                  Odontología digital sin dolor ni esperas.
                </div>
                {!compact && (
                  <p className="hidden sm:block text-[10px] text-slate-600 leading-snug max-w-[34ch]">
                    Ortodoncia invisible, diseño de sonrisa y limpieza ultrasónica con reserva inmediata en línea.
                  </p>
                )}
                <div className="flex items-center gap-2 pt-0.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full bg-slate-950 text-white font-semibold whitespace-nowrap ${
                      compact ? 'px-2 py-0.5 text-[7px]' : 'px-3 py-1 text-[9px] sm:text-[10px]'
                    }`}
                  >
                    <span>Reservar valoración</span>
                    <ArrowRight className="h-2.5 w-2.5" />
                  </span>
                  {!compact && (
                    <span className="hidden md:inline-flex items-center rounded-full border border-slate-300 bg-white px-2.5 py-1 text-[9px] font-medium text-slate-700 whitespace-nowrap">
                      Ver tratamientos
                    </span>
                  )}
                </div>
              </div>

              {!compact && (
                <div className="hidden sm:grid grid-cols-3 gap-1.5 pt-2 border-t border-slate-200/80 text-[8px]">
                  <div>
                    <div className="font-bold text-slate-900">10:00 – 19:00</div>
                    <div className="text-slate-500">Lun a Sáb</div>
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Escáner 3D</div>
                    <div className="text-slate-500">Diagnóstico hoy</div>
                  </div>
                  <div>
                    <div className="font-bold text-sky-700">350+</div>
                    <div className="text-slate-500">Pacientes felices</div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Full-Height Clinic Photo */}
            <div className="col-span-5 relative h-full overflow-hidden bg-slate-900">
              <img
                src={calmaDentalImg}
                alt="Consultorio Calma Dental con equipamiento moderno"
                draggable={false}
                className="pointer-events-none h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-50/40 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      );

    /* 4. CAFETERÍA: Molino — Full Warm Specialty Coffee & Bean Storefront */
    case 'molino-cafe':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#17110d] text-stone-100 select-none flex flex-col justify-between">
          <img
            src={molinoCafeImg}
            alt="Café de especialidad Molino en taza artesanal"
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#120c09]/92 via-[#120c09]/65 to-[#120c09]/25" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120c09] via-transparent to-[#120c09]/65" />

          {/* Warm Espresso Top Header */}
          <div
            className={`relative z-10 flex items-center justify-between gap-2 border-b border-amber-200/15 bg-[#120c09]/70 backdrop-blur-sm ${
              compact ? 'px-3 py-1.5' : 'px-5 sm:px-7 py-2.5'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`font-serif italic font-semibold text-amber-300 whitespace-nowrap ${
                  compact ? 'text-[10px]' : 'text-sm sm:text-base'
                }`}
              >
                Molino
              </span>
              <span className="hidden sm:inline text-[9px] text-stone-400">
                · Tostadores de Altura
              </span>
            </div>

            <div
              className={`flex items-center gap-2 sm:gap-4 text-stone-300 whitespace-nowrap ${
                compact ? 'text-[7px]' : 'text-[9px] sm:text-[10px]'
              }`}
            >
              <span className="text-white font-medium border-b border-amber-300 pb-0.5">
                Carta
              </span>
              <span>Granos en línea</span>
              <span className="hidden sm:inline">Suscripción</span>
              <span className="hidden md:inline">Sucursales</span>
            </div>

            <span
              className={`rounded-md bg-amber-300 text-stone-950 font-bold whitespace-nowrap shrink-0 ${
                compact ? 'px-2 py-0.5 text-[7px]' : 'px-2.5 py-1 text-[9px]'
              }`}
            >
              Pedir ahora
            </span>
          </div>

          {/* Hero Copy + Bottom Coffee Catalog Strip */}
          <div
            className={`relative z-10 flex flex-1 flex-col justify-between ${
              compact ? 'p-3' : 'p-5 sm:px-7 sm:py-4'
            }`}
          >
            <div className="my-auto max-w-[66%] space-y-1.5 sm:space-y-2">
              <div className="text-[8px] uppercase tracking-[0.2em] text-amber-300 font-semibold">
                Cosecha 2026 · Tueste Semanal
              </div>
              <div
                className={`font-serif font-semibold text-white leading-[1.02] ${
                  compact ? 'text-base sm:text-xl' : 'text-2xl sm:text-[32px]'
                }`}
              >
                Café de especialidad directo de finca a tu taza.
              </div>
              {!compact && (
                <p className="hidden sm:block text-[10px] text-stone-300 max-w-[38ch] leading-snug">
                  Lotes de Marcala y Copán molidos al instante para espresso, V60 o prensa francesa.
                </p>
              )}
              <div className="flex items-center gap-2 pt-0.5">
                <span
                  className={`inline-flex items-center gap-1 rounded-md bg-amber-300 text-stone-950 font-bold whitespace-nowrap ${
                    compact ? 'px-2 py-0.5 text-[7px]' : 'px-3 py-1 text-[9px] sm:text-[10px]'
                  }`}
                >
                  <span>Comprar granos</span>
                  <ArrowRight className="h-2.5 w-2.5" />
                </span>
                {!compact && (
                  <span className="hidden sm:inline-block rounded-md border border-white/25 bg-black/35 px-3 py-1 text-[9px] text-stone-100 whitespace-nowrap">
                    Ver menú QR
                  </span>
                )}
              </div>
            </div>

            {!compact && (
              <div className="hidden sm:grid grid-cols-3 gap-2 pt-2">
                {[
                  { name: 'Lote Marcala Lavado', note: 'Cacao y caramelo · 340g', price: 'L 340' },
                  { name: 'Copán Honey Natural', note: 'Frutos rojos · 340g', price: 'L 380' },
                  { name: 'Cold Brew Botella', note: 'Listo para llevar · 500ml', price: 'L 120' },
                ].map((lot) => (
                  <div
                    key={lot.name}
                    className="rounded-lg border border-white/15 bg-black/55 backdrop-blur-md px-2.5 py-1.5 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-[9px] font-semibold text-white truncate">{lot.name}</div>
                      <div className="text-[8px] text-stone-400 truncate">{lot.note}</div>
                    </div>
                    <span className="font-mono text-[9px] font-bold text-amber-300 shrink-0">
                      {lot.price}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );

    /* 5. BARBERÍA: FILO CORTE */
    case 'filo-corte':
      return (
        <div className="relative h-full w-full overflow-hidden bg-zinc-950 text-white select-none flex flex-col justify-between">
          <img
            src={filoBarberImg}
            alt="Instrumentos y espacio de barbería clásica"
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/20" />

          {/* Website Top Nav */}
          <div className="relative z-10 px-3.5 sm:px-5 py-2 sm:py-3 border-b border-white/15 flex items-center justify-between gap-2">
            <span className="font-sans font-bold text-[8px] sm:text-[10px] tracking-[0.2em] uppercase text-white whitespace-nowrap">
              FILO · CORTE
            </span>

            <div className="flex items-center gap-2 sm:gap-3.5 text-[7px] sm:text-[9px] uppercase tracking-wider text-zinc-300 whitespace-nowrap">
              <span className="text-white">Servicios</span>
              <span>Barberos</span>
              <span className="hidden sm:inline">Local</span>
            </div>
          </div>

          <div className="relative z-10 px-3.5 sm:px-5 my-auto flex items-end justify-between gap-2">
            <div
              className={`font-sans font-bold tracking-tight text-white uppercase leading-none ${
                compact ? 'text-base sm:text-xl' : 'text-xl sm:text-3xl'
              }`}
            >
              Corte preciso.
            </div>

            <span className="inline-block bg-white px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.16em] text-black shrink-0">
              Reservar
            </span>
          </div>

          <div className="h-2 sm:h-3" />
        </div>
      );

    /* 6. ARQUITECTURA: ESTUDIO TRAZO */
    case 'estudio-trazo':
      return (
        <div className="relative h-full w-full overflow-hidden bg-neutral-950 text-white select-none flex flex-col justify-between">
          <img
            src={estudioTrazoImg}
            alt="Espacio arquitectónico minimalista con líneas geométricas"
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/52" />

          <div className="relative z-10 flex-1 grid grid-cols-3 divide-x divide-white/15 border-y border-white/15 my-2 sm:my-4 mx-2.5 sm:mx-5">
            <div className="p-2 sm:p-3.5 flex flex-col justify-between">
              <span className="font-mono text-[8px] sm:text-[10px] uppercase tracking-[0.16em] text-neutral-200 leading-tight">
                ESTUDIO TRAZO
              </span>
              <span className="font-mono text-[7px] sm:text-[9px] text-neutral-400">
                CDMX
              </span>
            </div>

            <div className="col-span-2 p-2.5 sm:p-4 flex flex-col justify-between">
              <div className="flex items-center justify-end gap-2 sm:gap-3.5 font-mono text-[7px] sm:text-[9px] uppercase tracking-[0.14em] text-neutral-300 whitespace-nowrap">
                <span className="text-white">Obras</span>
                <span>Estudio</span>
                <span>Contacto</span>
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <div
                  className={`font-sans font-medium tracking-tight text-white leading-[1.04] ${
                    compact ? 'text-base sm:text-xl' : 'text-xl sm:text-3xl'
                  }`}
                >
                  Forma y luz.
                </div>
                <div>
                  <span className="inline-block border border-white/75 px-2.5 py-0.5 sm:px-3.5 sm:py-1 font-mono text-[8px] sm:text-[10px] uppercase tracking-[0.16em] text-white">
                    Ver obras
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'steel-home':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#131210] select-none">
          <img
            src={`${import.meta.env.BASE_URL}assets/steel-home-desktop.jpg`}
            alt="Vista previa desktop de Steel Home Honduras"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-top"
          />
        </div>
      );

    case 'franco-ligue':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#040814] select-none">
          <img
            src={`${import.meta.env.BASE_URL}assets/franco-ligue-desktop.jpg`}
            alt="Vista previa desktop de UEFA Franco Ligue"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-top"
          />
        </div>
      );

    case 'norden':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#f8f9fa] text-zinc-900 select-none">
          {/* Topographic contour lines SVG background */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 480"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            preserveAspectRatio="xMidYMid slice"
          >
            <g fill="none" stroke="#d4d4d8" strokeWidth="1">
              <path d="M-40 120 Q 120 40, 260 110 T 560 90 T 860 140" />
              <path d="M-40 160 Q 140 85, 290 145 T 590 130 T 860 185" />
              <path d="M-40 205 Q 160 130, 320 185 T 620 175 T 860 225" />
              <path d="M-40 250 Q 180 180, 350 225 T 640 220 T 860 265" />
              <circle cx="620" cy="110" r="65" />
              <circle cx="620" cy="110" r="95" />
              <circle cx="150" cy="270" r="85" />
            </g>

            {/* Steel hanging rail */}
            <rect x="0" y="290" width="800" height="7" fill="#d4d4d8" />
            <rect x="0" y="294" width="800" height="3" fill="#a1a1aa" />

            {/* 4 Puffer Jackets on black hangers */}
            {[
              { x: 185, fill: '#9ca3af', shade: '#6b7280' },
              { x: 295, fill: '#e7e2d8', shade: '#c7bfb1' },
              { x: 405, fill: '#18181b', shade: '#09090b' },
              { x: 515, fill: '#c25929', shade: '#8d3a15' },
            ].map((jacket, i) => (
              <g key={i} transform={`translate(${jacket.x}, 288)`}>
                {/* Hanger hook */}
                <path
                  d="M46 -8 C46 -18, 56 -18, 56 -10 C56 -4, 48 -2, 48 6"
                  fill="none"
                  stroke="#27272a"
                  strokeWidth="2.5"
                />
                <path d="M16 26 L48 6 L80 26 Z" fill="#18181b" />
                {/* Puffer body */}
                <path
                  d="M12 24 C4 32, -2 75, 4 148 L92 148 C98 75, 92 32, 84 24 L62 14 L34 14 Z"
                  fill={jacket.fill}
                  stroke={jacket.shade}
                  strokeWidth="1.5"
                />
                {/* Horizontal quilted baffle seams */}
                <line x1="7" y1="54" x2="89" y2="54" stroke={jacket.shade} strokeWidth="1.4" strokeOpacity="0.6" />
                <line x1="5" y1="84" x2="91" y2="84" stroke={jacket.shade} strokeWidth="1.4" strokeOpacity="0.6" />
                <line x1="4" y1="114" x2="92" y2="114" stroke={jacket.shade} strokeWidth="1.4" strokeOpacity="0.6" />
              </g>
            ))}
          </svg>

          {/* NORDEN Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-2 px-4 sm:px-5 pt-3 text-[9px] text-zinc-600 whitespace-nowrap">
            <span className="font-bold tracking-[0.14em] text-zinc-900 shrink-0">NORDEN</span>
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <span>Collection</span>
              <span>Field Tests</span>
              {!compact && <span>Technology</span>}
              <span className="rounded-full bg-zinc-900 px-2.5 py-0.5 text-white font-medium whitespace-nowrap">
                Buy Now
              </span>
            </div>
          </div>

          {/* Center Editorial Title */}
          <div className={`relative z-10 px-4 sm:px-8 ${compact ? 'pt-3' : 'pt-5 sm:pt-6'}`}>
            <div className="mx-auto max-w-[260px] sm:max-w-[300px]">
              <div
                className={`font-sans font-medium tracking-tight text-zinc-900 leading-[1.03] ${
                  compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl md:text-[1.7rem]'
                }`}
              >
                The mountain
                <br />
                is the measure.
              </div>
              <p className="mt-1.5 text-[9px] sm:text-[10px] text-zinc-500 leading-snug max-w-[195px]">
                Precision-built outerwear for when conditions decide the outcome.
              </p>
            </div>
          </div>
        </div>
      );

    case 'nostalgic-cars':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#1e150d] text-white select-none">
          {/* Warm Golden Mountain Sunset Backdrop */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(175deg, #624e3b 0%, #c88d4b 36%, #e7b56a 52%, #2c2015 68%, #100c08 100%)',
            }}
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 800 480"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Distant mountain ridges */}
            <path
              d="M0 245 Q130 190 280 220 T570 195 T800 225 L800 310 L0 310 Z"
              fill="#3d2c1d"
              fillOpacity="0.65"
            />
            {/* Winding asphalt mountain highway */}
            <path d="M0 375 L250 285 L310 285 L80 480 L0 480 Z" fill="#181411" />
            <line x1="15" y1="435" x2="275" y2="288" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="10 10" />

            {/* Classic 90s Coupe Rear-Quarter Silhouette */}
            <g transform="translate(275, 225)">
              <path
                d="M40 120 C52 75, 105 34, 185 32 L255 34 C315 36, 360 72, 385 110 L398 148 C398 165, 385 176, 365 178 L45 178 C28 176, 20 160, 26 140 Z"
                fill="#1f1b18"
                stroke="#d6b27a"
                strokeOpacity="0.4"
                strokeWidth="1.5"
              />
              {/* Rear window */}
              <path d="M130 46 L248 46 L295 86 L95 86 Z" fill="#2c241d" stroke="#f59e0b" strokeOpacity="0.25" />
              {/* Glowing red taillight strip */}
              <rect x="278" y="106" width="102" height="14" rx="4" fill="#dc2626" fillOpacity="0.85" />
              <rect x="290" y="109" width="76" height="8" rx="3" fill="#fca5a5" fillOpacity="0.7" />
              {/* Wheels */}
              <circle cx="105" cy="172" r="36" fill="#09090b" stroke="#71717a" strokeWidth="4" />
              <circle cx="322" cy="172" r="34" fill="#09090b" stroke="#71717a" strokeWidth="4" />
            </g>
          </svg>

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between px-4 sm:px-6 pt-3.5 text-[9px] sm:text-[10px] text-white/85">
            <div className="flex items-center gap-4">
              <span className="font-bold">S·</span>
              <span className="hidden sm:inline text-white/70">The Story</span>
              <span className="hidden sm:inline text-white/70">Concept</span>
              <span className="hidden sm:inline text-white/70">Japan Auction</span>
            </div>
            <span className="text-white/75">Idea</span>
          </div>

          {/* Left Bold Display Text + Right Frosted Info Overlay */}
          <div className="relative z-10 flex items-end justify-between gap-3 px-4 sm:px-7 pt-10 sm:pt-12">
            <div>
              <div className="font-sans font-bold tracking-tight text-white leading-[0.94] text-2xl sm:text-3xl">
                Nos
                <br />
                –talgic
                <br />
                Cars.
              </div>
            </div>

            <div className="w-[140px] sm:w-[165px] rounded-md border border-white/25 bg-black/45 backdrop-blur-md p-2.5 sm:p-3 text-left">
              <div className="text-[8px] text-white/70">Info.</div>
              <div className="mt-1 text-[11px] sm:text-xs font-medium leading-tight text-white">
                dates from the 90s.
              </div>
              <div className="mt-2.5 text-[8px] text-white/65 leading-snug">
                Limited production &amp; special edition classics.
              </div>
            </div>
          </div>
        </div>
      );

    case 'barblob':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#110f0d] select-none">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(68% 58% at 62% 24%, rgba(212, 169, 102, 0.24) 0%, rgba(45, 34, 22, 0.45) 45%, rgba(10, 9, 8, 0.94) 100%)',
            }}
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 900 560"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
            preserveAspectRatio="xMidYMid slice"
          >
            <g stroke="#d4a966" strokeOpacity="0.4" strokeWidth="1.2">
              <line x1="250" y1="0" x2="250" y2="55" />
              <line x1="505" y1="0" x2="505" y2="68" />
              <line x1="740" y1="0" x2="740" y2="48" />
            </g>
            <ellipse cx="505" cy="74" rx="44" ry="13" fill="#e5b869" fillOpacity="0.34" />
            <rect
              x="380"
              y="108"
              width="165"
              height="275"
              rx="82"
              fill="none"
              stroke="#e5b869"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
          </svg>

          <div className="absolute inset-y-0 left-0 w-[26%] border-r border-amber-200/10 bg-black/55 p-3 sm:p-4 flex flex-col justify-between">
            <div className="text-[8px] sm:text-[9px] tracking-[0.22em] uppercase text-amber-200/70">
              CDMX
            </div>
            <span className="text-[9px] uppercase tracking-widest text-amber-200/80">
              Agenda
            </span>
          </div>

          <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-6 pl-[30%]">
            <div className="flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-stone-300/75">
              <span>Cortes</span>
              <span className="text-amber-200/90">Reservar</span>
            </div>

            <div className="my-auto">
              <div
                className={`font-sans font-bold tracking-[-0.03em] text-stone-100 leading-[0.88] ${
                  compact ? 'text-2xl' : 'text-3xl sm:text-4xl'
                }`}
              >
                BARBLOB
              </div>
              <p className="font-serif italic text-amber-100/90 text-right pr-2 text-sm sm:text-lg">
                El arte del corte
              </p>
            </div>

            <div className="h-3" />
          </div>

          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent ${
              isActive ? 'opacity-100' : 'opacity-70'
            }`}
          />
        </div>
      );

    case 'aether-audio':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#0a0b0d] select-none">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 60% at 55% 42%, rgba(228, 228, 231, 0.16) 0%, rgba(24, 24, 27, 0.5) 50%, rgba(8, 8, 10, 0.96) 100%)',
            }}
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 600 420"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="earbudBody" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#d4d4d8" />
                <stop offset="100%" stopColor="#52525b" />
              </linearGradient>
            </defs>
            <circle cx="370" cy="195" r="95" fill="none" stroke="white" strokeOpacity="0.06" />
            <g transform="translate(310, 85)">
              <path
                d="M42 20 C12 20, 0 46, 2 76 C4 106, 28 124, 58 122 L84 118 C108 112, 122 92, 120 66 C118 36, 92 20, 42 20 Z"
                fill="url(#earbudBody)"
              />
              <ellipse cx="32" cy="70" rx="14" ry="22" fill="#18181b" />
              <path
                d="M72 110 L96 110 L86 225 C85 233, 74 235, 68 229 L62 220 Z"
                fill="#a1a1aa"
              />
            </g>
          </svg>

          <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-zinc-400">
              <span>Aether S1</span>
              <span>Audio Espacial</span>
            </div>

            <div className="my-auto max-w-[190px]">
              <div className="text-[9px] uppercase tracking-[0.22em] text-zinc-400">
                Serie Studio
              </div>
              <div className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-white">
                Claridad sin ruido.
              </div>
            </div>
          </div>
        </div>
      );

    /* APPLE.COM — Captura real de AirPods Pro 3 */
    case 'apple-web':
      return (
        <div className="relative h-full w-full overflow-hidden bg-white select-none">
          <img
            src={`${import.meta.env.BASE_URL}assets/apple-desktop.png`}
            alt="Captura real de escritorio de AirPods Pro 3 en el sitio oficial de Apple (apple.com/shop/buy-airpods/airpods-pro-3)"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-top"
          />
        </div>
      );

    /* PORSCHE.COM — Captura real del Porsche 911 GT3 en sitio oficial */
    case 'porsche-web':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#f4f4f4] select-none">
          <img
            src={`${import.meta.env.BASE_URL}assets/porsche-desktop.png`}
            alt="Captura real de escritorio del Porsche 911 GT3 en el sitio oficial de Porsche (porsche.com)"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-top"
          />
        </div>
      );

    /* ROLEX.COM — Captura real del sitio oficial de Rolex */
    case 'rolex-web':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#f5f5f3] select-none">
          <img
            src={`${import.meta.env.BASE_URL}assets/rolex-desktop.png`}
            alt="Captura real de escritorio del sitio web oficial de Rolex (rolex.com)"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-top"
          />
        </div>
      );

    /* SPOTIFY.COM — Captura real del reproductor web oficial de Spotify */
    case 'spotify-web':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#121212] select-none">
          <img
            src={`${import.meta.env.BASE_URL}assets/spotify-desktop.png`}
            alt="Captura real de escritorio de la aplicación web oficial de Spotify (open.spotify.com)"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-top"
          />
        </div>
      );

    default:
      return null;
  }
};
