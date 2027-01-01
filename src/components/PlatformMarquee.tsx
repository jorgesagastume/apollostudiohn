import React from 'react';
import { useLocale } from '../context/LocaleContext';

interface PlatformItem {
  id: string;
  name: string;
  logo: React.ReactNode;
}

const PLATFORMS: PlatformItem[] = [
  {
    id: 'react',
    name: 'React',
    logo: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4.1" stroke="currentColor" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.1"
          stroke="currentColor"
          strokeWidth="1.4"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.1"
          stroke="currentColor"
          strokeWidth="1.4"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    logo: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" fill="none" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM8.5 8.5V16H9.9V10.6L16.3 18.9C16.75 18.62 17.17 18.3 17.56 17.94L10.35 8.5H8.5ZM14.6 8.5H16V14.1L14.6 12.25V8.5Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    logo: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" fill="none" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M4.5 2.5C3.39543 2.5 2.5 3.39543 2.5 4.5V19.5C2.5 20.6046 3.39543 21.5 4.5 21.5H19.5C20.6046 21.5 21.5 20.6046 21.5 19.5V4.5C21.5 3.39543 20.6046 2.5 19.5 2.5H4.5ZM8 12.5H10.5V19H12.2V12.5H14.7V11H8V12.5ZM18.8 17.6C18.5 18.45 17.7 19.1 16.45 19.1C15.5 19.1 14.75 18.8 14.2 18.3L15.1 17.05C15.55 17.4 16 17.6 16.5 17.6C17.1 17.6 17.45 17.35 17.45 16.95C17.45 16.55 17.15 16.35 16.3 16.05L15.85 15.9C14.75 15.5 14.25 14.85 14.25 13.75C14.25 12.45 15.25 11.55 16.7 11.55C17.55 11.55 18.2 11.8 18.75 12.2L17.9 13.4C17.45 13.1 17.05 12.95 16.65 12.95C16.1 12.95 15.8 13.2 15.8 13.55C15.8 13.95 16.1 14.15 16.85 14.4L17.3 14.55C18.55 15 19.05 15.65 19.05 16.7C19.05 17.05 18.95 17.35 18.8 17.6Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    logo: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M12 6C8.8 6 6.8 7.6 6 10.8C7.2 9.2 8.6 8.6 10.2 9C11.11 9.23 11.76 9.89 12.48 10.62C13.65 11.81 15 13.2 18 13.2C21.2 13.2 23.2 11.6 24 8.4C22.8 10 21.4 10.6 19.8 10.2C18.89 9.97 18.24 9.31 17.52 8.58C16.35 7.39 15 6 12 6ZM6 13.2C2.8 13.2 0.8 14.8 0 18C1.2 16.4 2.6 15.8 4.2 16.2C5.11 16.43 5.76 17.09 6.48 17.82C7.65 19.01 9 20.4 12 20.4C15.2 20.4 17.2 18.8 18 15.6C16.8 17.2 15.4 17.8 13.8 17.4C12.89 17.17 12.24 16.51 11.52 15.78C10.35 14.59 9 13.2 6 13.2Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    id: 'figma',
    name: 'Figma',
    logo: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M8.5 2C6.84 2 5.5 3.34 5.5 5C5.5 6.66 6.84 8 8.5 8H11.5V2H8.5Z"
          fill="currentColor"
        />
        <path
          d="M11.5 2V8H14.5C16.16 8 17.5 6.66 17.5 5C17.5 3.34 16.16 2 14.5 2H11.5Z"
          fill="currentColor"
          fillOpacity="0.82"
        />
        <path
          d="M8.5 9C6.84 9 5.5 10.34 5.5 12C5.5 13.66 6.84 15 8.5 15H11.5V9H8.5Z"
          fill="currentColor"
          fillOpacity="0.9"
        />
        <circle cx="14.5" cy="12" r="3" fill="currentColor" fillOpacity="0.72" />
        <path
          d="M8.5 16C6.84 16 5.5 17.34 5.5 19C5.5 20.66 6.84 22 8.5 22C10.16 22 11.5 20.66 11.5 19V16H8.5Z"
          fill="currentColor"
          fillOpacity="0.78"
        />
      </svg>
    ),
  },
  {
    id: 'vercel',
    name: 'Vercel',
    logo: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" fill="none" aria-hidden="true">
        <path d="M12 3.5L22 20.5H2L12 3.5Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'firebase',
    name: 'Firebase',
    logo: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M5.2 17.3L8.2 3.4C8.34 2.75 9.24 2.66 9.52 3.26L11.75 8L15.1 4.8C15.56 4.36 16.32 4.62 16.42 5.25L18.8 17.3L12.35 21C12.13 21.12 11.87 21.12 11.65 21L5.2 17.3Z"
          fill="currentColor"
        />
        <path
          d="M5.2 17.3L15.1 4.8L18.8 17.3L12 21.1L5.2 17.3Z"
          fill="currentColor"
          fillOpacity="0.45"
        />
      </svg>
    ),
  },
  {
    id: 'shopify',
    name: 'Shopify',
    logo: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M19.3 6.2C19.25 5.8 18.9 5.5 18.5 5.5H16.2C15.9 3.6 14.35 2.2 12.5 2.2C10.65 2.2 9.1 3.6 8.8 5.5H6.5C6.1 5.5 5.75 5.8 5.7 6.2L4.1 19.6C4.04 20.14 4.46 20.6 5 20.6H20C20.54 20.6 20.96 20.14 20.9 19.6L19.3 6.2ZM12.5 3.7C13.5 3.7 14.35 4.45 14.6 5.5H10.4C10.65 4.45 11.5 3.7 12.5 3.7ZM12.5 16.5C10.9 16.5 9.8 15.8 9.8 14.6H11.35C11.35 15.05 11.8 15.3 12.5 15.3C13.2 15.3 13.6 15.05 13.6 14.6C13.6 14.15 13.15 13.9 12.2 13.65C10.7 13.25 9.9 12.65 9.9 11.45C9.9 10.25 10.9 9.45 12.4 9.45C13.85 9.45 14.85 10.2 14.9 11.35H13.35C13.3 10.9 12.95 10.65 12.35 10.65C11.8 10.65 11.4 10.9 11.4 11.3C11.4 11.75 11.85 11.95 12.8 12.2C14.35 12.65 15.15 13.2 15.15 14.45C15.15 15.75 14.1 16.5 12.5 16.5Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

export const PlatformMarquee: React.FC = () => {
  const { language } = useLocale();
  const isEn = language === 'en';

  return (
    <section
      id="plataformas"
      aria-label={
        isEn
          ? 'Technologies and platforms we work with'
          : 'Tecnologías y plataformas con las que trabajamos'
      }
      className="relative py-16 sm:py-22 overflow-hidden bg-[#0c0c10] text-zinc-100 border-y border-white/[0.07]"
    >
      {/* Centered Header */}
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.22em] font-semibold text-amber-400/90">
          {isEn ? 'We build with' : 'Trabajamos con'}
        </p>
        <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.025em] text-white">
          {isEn ? 'The Best Technologies' : 'Las Mejores Tecnologías'}
        </h2>
      </div>

      {/* Infinite Smooth Horizontal Marquee */}
      <div className="marquee-container relative mt-10 sm:mt-12 w-full overflow-hidden">
        {/* Soft Fade Edges matching active background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-36 bg-gradient-to-r from-[#0c0c10] via-[#0c0c10]/90 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-36 bg-gradient-to-l from-[#0c0c10] via-[#0c0c10]/90 to-transparent"
        />

        {/* Duplicated Seamless Track */}
        <div className="marquee-track flex w-max items-center">
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              aria-hidden={copyIdx === 1}
              className="flex shrink-0 items-center gap-10 sm:gap-16 pr-10 sm:pr-16"
            >
              {PLATFORMS.map((platform) => (
                <div
                  key={`${copyIdx}-${platform.id}`}
                  className="flex shrink-0 items-center gap-3 transition-colors duration-200 select-none text-zinc-300 hover:text-white"
                >
                  {platform.logo}
                  <span className="text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap">
                    {platform.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
