import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';

export type LegalPageType = 'terms' | 'privacy';

interface LegalPageProps {
  type: LegalPageType;
  onBackHome: () => void;
  onSwitchLegal: (nextType: LegalPageType) => void;
  onOpenWarranty: () => void;
}

interface LegalSection {
  title: string;
  paragraphs: string[];
}

const TERMS_CONTENT_ES: {
  kicker: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
} = {
  kicker: 'Marco legal · Apollo Studio',
  title: 'Términos y condiciones',
  updated: 'Actualizado: diciembre 2026 · Tegucigalpa, Honduras',
  intro:
    'Estos términos regulan el uso del sitio web apollostudiohn.com, el cotizador interactivo y la contratación de servicios de diseño web, aplicaciones móviles y sistemas a la medida prestados por Apollo Studio.',
  sections: [
    {
      title: '1. Alcance de los servicios de diseño y desarrollo',
      paragraphs: [
        'Apollo Studio ofrece servicios de diseño y desarrollo web en Tegucigalpa y de forma remota, desarrollo de aplicaciones móviles en Honduras, tiendas en línea y sistemas web a la medida.',
        'Cada proyecto inicia formalmente una vez revisado el formulario del cliente, realizado el briefing 1 a 1 y aprobado el documento o resumen de alcance definitivo. Cualquier módulo adicional o cambio sustancial fuera del alcance originalmente aprobado se cotizará por separado antes de ejecutarse.',
      ],
    },
    {
      title: '2. Uso del cotizador interactivo como estimación referencial',
      paragraphs: [
        'Los montos en Lempiras (HNL) o Dólares (USD), tiempos estimados y la vista previa generada en el cotizador de apollostudiohn.com tienen carácter estrictamente informativo y referencial.',
        'El presupuesto definitivo y la fecha exacta de entrega se confirman por escrito después de validar los objetivos específicos del negocio, integraciones externas, volumen real de vistas y disponibilidad de materiales.',
      ],
    },
    {
      title: '3. Propiedad intelectual y entrega de código',
      paragraphs: [
        'Salvo pacto distinto por escrito, una vez liquidado el 100% de la inversión acordada (habitualmente 50% de anticipo al iniciar y 50% contra entrega final), el cliente recibe la titularidad completa sobre el código fuente entregado, diseño personalizado, dominio y cuentas configuradas a su nombre.',
        'No cobramos mensualidades obligatorias ni retenemos el acceso a tu sitio o aplicación. Tipografías, fotografías de archivo o licencias de plataformas de terceros (como Shopify, pasarelas de pago o proveedores de hosting) se rigen por los términos propios de cada proveedor.',
      ],
    },
    {
      title: '4. Tiempos de entrega y rondas de ajuste',
      paragraphs: [
        'Los tiempos estimados (desde 5 a 7 días hábiles para landing pages y entre 2 y 6 semanas para tiendas, plataformas web o apps móviles) comienzan a contar cuando el cliente entrega su logotipo, información base y aprueba el diseño visual propuesto.',
        'Todo proyecto incluye dos rondas completas de ajustes puntuales durante la fase de diseño y revisión previa a la publicación para garantizar conformidad total antes de salir en vivo.',
      ],
    },
    {
      title: '5. Garantía inicial de 30 días',
      paragraphs: [
        'Apollo Studio brinda una garantía técnica sin costo adicional durante los 30 días calendario posteriores a la publicación oficial del proyecto en el dominio o tiendas acordadas.',
        'Esta garantía cubre la corrección de errores de programación, desajustes visuales en navegadores actuales o fallos originados directamente en nuestro desarrollo. Quedan excluidos fallos causados por modificaciones realizadas por terceros, cambios en APIs externas, vencimiento de dominios o fallos del proveedor de hosting.',
      ],
    },
    {
      title: '6. Contacto oficial',
      paragraphs: [
        'Para consultas sobre estos términos o propuestas en curso, puedes escribirnos directamente a contacto@apollostudiohn.com.',
      ],
    },
  ],
};

const TERMS_CONTENT_EN: {
  kicker: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
} = {
  kicker: 'Legal terms · Apollo Studio',
  title: 'Terms & Conditions',
  updated: 'Updated: December 2026 · Tegucigalpa, Honduras',
  intro:
    'These terms govern the use of apollostudiohn.com, its interactive project estimator, and web design, mobile app, and custom software development services provided by Apollo Studio.',
  sections: [
    {
      title: '1. Scope of design and development services',
      paragraphs: [
        'Apollo Studio provides custom web design in Tegucigalpa and remotely, mobile app development in Honduras, e-commerce storefronts, and bespoke web systems.',
        'Every engagement begins formally after reviewing your submitted quote form, holding a 1-on-1 briefing, and confirming the final agreed scope. Significant additions outside the approved scope are quoted separately prior to implementation.',
      ],
    },
    {
      title: '2. Interactive quote estimator as a reference',
      paragraphs: [
        'Estimated totals in HNL or USD, delivery timeframes, and the live site preview inside our estimator are strictly informative and non-binding.',
        'Final pricing and exact timelines are confirmed in writing once business goals, external integrations, exact screen counts, and initial assets are reviewed.',
      ],
    },
    {
      title: '3. Intellectual property & ownership',
      paragraphs: [
        'Upon completion of 100% of the agreed project fee (typically 50% upfront and 50% upon final launch), the client receives full ownership of the delivered custom source code, UI assets, domain, and project accounts in their name—with zero mandatory monthly studio fees.',
        'Third-party services, fonts, hosting, or payment gateway accounts remain subject to their respective provider licenses.',
      ],
    },
    {
      title: '4. Delivery timelines & revision rounds',
      paragraphs: [
        'Estimated schedules (ranging from 5–7 business days for landing pages to 2–6 weeks for e-commerce stores, custom platforms, or mobile apps) begin once initial brand materials are delivered and visual structure is approved.',
        'Each project includes two full rounds of focused revisions across visual design and pre-launch review.',
      ],
    },
    {
      title: '5. Initial 30-day technical warranty',
      paragraphs: [
        'Apollo Studio includes a complimentary 30-calendar-day warranty following official launch to resolve any programming defects, responsive layout issues on modern browsers, or bugs originating from our code.',
        'Issues caused by third-party code edits, external API changes, expired domains, or hosting outages are outside warranty scope.',
      ],
    },
    {
      title: '6. Official contact',
      paragraphs: [
        'For questions regarding these terms or active proposals, contact us directly at contacto@apollostudiohn.com.',
      ],
    },
  ],
};

const PRIVACY_CONTENT_ES: {
  kicker: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
} = {
  kicker: 'Privacidad y datos · Apollo Studio',
  title: 'Política de privacidad',
  updated: 'Actualizado: diciembre 2026 · Tegucigalpa, Honduras',
  intro:
    'En Apollo Studio (apollostudiohn.com) respetamos tu privacidad y tratamos con total discreción la información que compartes al cotizar un proyecto o enviarnos una consulta desde Tegucigalpa o cualquier otra ciudad.',
  sections: [
    {
      title: '1. Datos recopilados en formularios y cotizaciones',
      paragraphs: [
        'Cuando utilizas nuestro cotizador interactivo o el formulario de dudas personalizadas, únicamente recopilamos los datos que decides proporcionar: nombre, nombre de tu empresa o marca, correo electrónico, número de teléfono o WhatsApp y los detalles técnicos o notas sobre tu proyecto.',
        'No solicitamos información bancaria ni datos sensibles a través de los formularios públicos del sitio web.',
      ],
    },
    {
      title: '2. Uso exclusivo para contacto y cotización',
      paragraphs: [
        'Los datos recibidos se utilizan única y exclusivamente para analizar los requerimientos de tu proyecto, enviarte tu cotización o propuesta formal, coordinar tu sesión de briefing 1 a 1 y responder dudas comerciales.',
        'Apollo Studio no vende, alquila ni cede bases de datos personales a terceros ni utiliza tu correo o teléfono para listas de correo masivo no solicitadas.',
      ],
    },
    {
      title: '3. Confidencialidad de tu proyecto',
      paragraphs: [
        'Toda idea de negocio, alcance, referencia visual, presupuesto estimado o información operativa compartida en el cotizador o durante nuestras reuniones se mantiene bajo estricta confidencialidad profesional.',
      ],
    },
    {
      title: '4. Conservación, modificación o eliminación de datos',
      paragraphs: [
        'Conservamos tus datos únicamente durante el tiempo necesario para atender tu solicitud o mientras exista una relación profesional activa.',
        'Puedes solicitar en cualquier momento el acceso, corrección, actualización o eliminación definitiva de tu información personal escribiendo al correo oficial contacto@apollostudiohn.com.',
      ],
    },
  ],
};

const PRIVACY_CONTENT_EN: {
  kicker: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
} = {
  kicker: 'Privacy & data · Apollo Studio',
  title: 'Privacy Policy',
  updated: 'Updated: December 2026 · Tegucigalpa, Honduras',
  intro:
    'At Apollo Studio (apollostudiohn.com), we respect your privacy and protect every piece of contact or project information you share when requesting a quote or contacting our studio.',
  sections: [
    {
      title: '1. Information collected via forms and quotes',
      paragraphs: [
        'When you submit our interactive quote estimator or custom inquiry form, we collect only the details you voluntarily enter: your name, brand or company name, email address, phone or WhatsApp number, and project scope notes.',
        'We never request credit card numbers or sensitive personal records through public website forms.',
      ],
    },
    {
      title: '2. Exclusive use for contact and quoting',
      paragraphs: [
        'Your details are used strictly to evaluate your project requirements, prepare your custom estimate or formal proposal, schedule your 1-on-1 briefing, and answer inquiries you initiated.',
        'Apollo Studio never sells, rents, or distributes client contact data to third parties or marketing brokers.',
      ],
    },
    {
      title: '3. Project confidentiality',
      paragraphs: [
        'All business concepts, functional scopes, visual references, and operational notes shared during quoting or briefings are treated with strict professional confidentiality.',
      ],
    },
    {
      title: '4. Data access, updates, and deletion requests',
      paragraphs: [
        'We retain contact information only as long as needed to handle your quote request or active project relationship.',
        'You may request to review, update, or permanently delete your personal data at any time by writing directly to contacto@apollostudiohn.com.',
      ],
    },
  ],
};

export const LegalPage: React.FC<LegalPageProps> = ({
  type,
  onBackHome,
  onSwitchLegal,
  onOpenWarranty,
}) => {
  const { language } = useLocale();
  const { isLight } = useTheme();
  const isEn = language === 'en';

  const content =
    type === 'terms'
      ? isEn
        ? TERMS_CONTENT_EN
        : TERMS_CONTENT_ES
      : isEn
      ? PRIVACY_CONTENT_EN
      : PRIVACY_CONTENT_ES;

  const isTerms = type === 'terms';

  return (
    <section
      aria-label={content.title}
      className={`min-h-screen pt-28 pb-20 sm:pt-32 sm:pb-24 transition-colors duration-200 ${
        isLight ? 'bg-[#fafafa] text-zinc-950' : 'bg-[#080809] text-zinc-100'
      }`}
    >
      <div className="mx-auto max-w-4xl px-6">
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
            <button
              type="button"
              onClick={onOpenWarranty}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                isLight ? 'text-zinc-600 hover:text-zinc-950' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {isEn ? 'Warranty & Costs' : 'Garantía y costos'}
            </button>
            <button
              type="button"
              onClick={() => onSwitchLegal('terms')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                isTerms
                  ? isLight
                    ? 'bg-zinc-950 text-white font-semibold shadow-sm'
                    : 'bg-white text-zinc-950 font-semibold'
                  : isLight
                    ? 'text-zinc-600 hover:text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
              }`}
            >
              {isEn ? 'Terms' : 'Términos'}
            </button>
            <button
              type="button"
              onClick={() => onSwitchLegal('privacy')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                !isTerms
                  ? isLight
                    ? 'bg-zinc-950 text-white font-semibold shadow-sm'
                    : 'bg-white text-zinc-950 font-semibold'
                  : isLight
                    ? 'text-zinc-600 hover:text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
              }`}
            >
              {isEn ? 'Privacy' : 'Privacidad'}
            </button>
          </div>
        </div>

        <header className="mb-10">
          <p
            className={`text-xs uppercase tracking-[0.2em] font-semibold mb-2.5 ${
              isLight ? 'text-zinc-500' : 'text-zinc-400'
            }`}
          >
            {content.kicker}
          </p>
          <h1
            className={`text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] leading-[1.08] ${
              isLight ? 'text-zinc-950' : 'text-white'
            }`}
            style={{ textWrap: 'balance' }}
          >
            {content.title}
          </h1>
          <p className="mt-3 text-xs font-mono text-zinc-500">{content.updated}</p>
          <p
            className={`mt-5 text-sm sm:text-base leading-relaxed max-w-3xl ${
              isLight ? 'text-zinc-600' : 'text-zinc-300'
            }`}
          >
            {content.intro}
          </p>
        </header>

        <div className="space-y-4">
          {content.sections.map((section) => (
            <article
              key={section.title}
              className={`rounded-[28px] border p-6 sm:p-8 space-y-3 ${
                isLight
                  ? 'bg-white border-zinc-200/90 shadow-[0_12px_32px_rgba(0,0,0,0.05)]'
                  : 'bg-gradient-to-b from-[#141418] to-[#0c0c0f] border-white/[0.08] shadow-[0_14px_36px_rgba(0,0,0,0.3)]'
              }`}
            >
              <h2
                className={`text-base sm:text-lg font-semibold tracking-tight ${
                  isLight ? 'text-zinc-950' : 'text-white'
                }`}
              >
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isLight ? 'text-zinc-600' : 'text-zinc-300'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>

        <div
          className={`mt-8 rounded-[28px] border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            isLight
              ? 'bg-white border-zinc-200/90 shadow-[0_12px_32px_rgba(0,0,0,0.05)]'
              : 'bg-[#101013] border-white/[0.08]'
          }`}
        >
          <div className={`text-xs sm:text-sm ${isLight ? 'text-zinc-600' : 'text-zinc-300'}`}>
            <span>
              {isEn
                ? 'Questions or data requests: '
                : 'Consultas o solicitudes sobre tus datos: '}
            </span>
            <a
              href="mailto:contacto@apollostudiohn.com"
              className={`font-semibold hover:underline ${
                isLight ? 'text-zinc-950' : 'text-white'
              }`}
            >
              contacto@apollostudiohn.com
            </a>
          </div>
          <button
            type="button"
            onClick={onBackHome}
            className={`inline-flex items-center justify-center rounded-full border px-5 py-2.5 text-xs font-semibold transition-colors self-start sm:self-center shrink-0 cursor-pointer ${
              isLight
                ? 'border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                : 'border-white/25 bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            {isEn ? 'Back to Apollo Studio' : 'Volver a Apollo Studio'}
          </button>
        </div>
      </div>
    </section>
  );
};
