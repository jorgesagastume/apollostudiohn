import React from 'react';
import { useTheme } from '../context/ThemeContext';

export const SectionTransition: React.FC = () => {
  const { isLight } = useTheme();
  return (
    <div
      id="transition-dark-to-light"
      aria-hidden="true"
      className={`w-full py-6 sm:py-8 transition-colors duration-200 ${
        isLight ? 'bg-[#fafafa]' : 'bg-[#080809]'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div
          className={`h-px w-full ${
            isLight
              ? 'bg-gradient-to-r from-transparent via-zinc-300/80 to-transparent'
              : 'bg-gradient-to-r from-transparent via-white/[0.1] to-transparent'
          }`}
        />
      </div>
    </div>
  );
};
