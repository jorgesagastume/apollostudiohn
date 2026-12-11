import React, { createContext, useContext, useEffect, useState } from 'react';

export type LanguageCode = 'es' | 'en';
export type CurrencyCode = 'HNL' | 'USD';

export const HNL_PER_USD = 25.4;

interface LocaleContextValue {
  language: LanguageCode;
  currency: CurrencyCode;
  setLanguage: (lang: LanguageCode) => void;
  setCurrency: (curr: CurrencyCode) => void;
  formatFromHnl: (amountHnl: number, includeCode?: boolean) => string;
  convertFromHnl: (amountHnl: number) => number;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

const STORAGE_LANG_KEY = 'apollo_lang';
const STORAGE_CURR_KEY = 'apollo_currency';

export const HondurasFlag: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    className={`rounded-full overflow-hidden shrink-0 ${className}`}
    aria-hidden="true"
  >
    <defs>
      <clipPath id="hn-circle-clip">
        <circle cx="12" cy="12" r="12" />
      </clipPath>
    </defs>
    <g clipPath="url(#hn-circle-clip)">
      <rect width="24" height="24" fill="#FFFFFF" />
      <rect width="24" height="8" y="0" fill="#00BCE4" />
      <rect width="24" height="8" y="16" fill="#00BCE4" />
      <circle cx="12" cy="12" r="0.9" fill="#00BCE4" />
      <circle cx="9" cy="10.6" r="0.75" fill="#00BCE4" />
      <circle cx="9" cy="13.4" r="0.75" fill="#00BCE4" />
      <circle cx="15" cy="10.6" r="0.75" fill="#00BCE4" />
      <circle cx="15" cy="13.4" r="0.75" fill="#00BCE4" />
    </g>
  </svg>
);

export const USFlag: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    className={`rounded-full overflow-hidden shrink-0 ${className}`}
    aria-hidden="true"
  >
    <defs>
      <clipPath id="us-circle-clip">
        <circle cx="12" cy="12" r="12" />
      </clipPath>
    </defs>
    <g clipPath="url(#us-circle-clip)">
      <rect width="24" height="24" fill="#FFFFFF" />
      <rect width="24" height="1.85" y="0" fill="#B22234" />
      <rect width="24" height="1.85" y="3.7" fill="#B22234" />
      <rect width="24" height="1.85" y="7.4" fill="#B22234" />
      <rect width="24" height="1.85" y="11.1" fill="#B22234" />
      <rect width="24" height="1.85" y="14.8" fill="#B22234" />
      <rect width="24" height="1.85" y="18.5" fill="#B22234" />
      <rect width="24" height="1.85" y="22.15" fill="#B22234" />
      <rect width="12.5" height="12.95" x="0" y="0" fill="#3C3B6E" />
      <circle cx="3.2" cy="3.2" r="0.6" fill="#FFFFFF" />
      <circle cx="6.4" cy="3.2" r="0.6" fill="#FFFFFF" />
      <circle cx="9.6" cy="3.2" r="0.6" fill="#FFFFFF" />
      <circle cx="4.8" cy="5.6" r="0.6" fill="#FFFFFF" />
      <circle cx="8" cy="5.6" r="0.6" fill="#FFFFFF" />
      <circle cx="3.2" cy="8" r="0.6" fill="#FFFFFF" />
      <circle cx="6.4" cy="8" r="0.6" fill="#FFFFFF" />
      <circle cx="9.6" cy="8" r="0.6" fill="#FFFFFF" />
      <circle cx="4.8" cy="10.4" r="0.6" fill="#FFFFFF" />
      <circle cx="8" cy="10.4" r="0.6" fill="#FFFFFF" />
    </g>
  </svg>
);

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    if (typeof window === 'undefined') return 'es';
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    return saved === 'en' ? 'en' : 'es';
  });

  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    if (typeof window === 'undefined') return 'HNL';
    const saved = window.localStorage.getItem(STORAGE_CURR_KEY);
    return saved === 'USD' ? 'USD' : 'HNL';
  });

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  };

  const setCurrency = (curr: CurrencyCode) => {
    setCurrencyState(curr);
    try {
      window.localStorage.setItem(STORAGE_CURR_KEY, curr);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const convertFromHnl = (amountHnl: number) =>
    currency === 'HNL' ? amountHnl : Math.round(amountHnl / HNL_PER_USD);

  const formatFromHnl = (amountHnl: number, includeCode = false) => {
    if (currency === 'HNL') {
      const base = `L ${amountHnl.toLocaleString('en-US')}`;
      return includeCode ? `${base} HNL` : base;
    }
    const usd = Math.round(amountHnl / HNL_PER_USD);
    return `$${usd.toLocaleString('en-US')} USD`;
  };

  return (
    <LocaleContext.Provider
      value={{
        language,
        currency,
        setLanguage,
        setCurrency,
        formatFromHnl,
        convertFromHnl,
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
};

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used inside LocaleProvider');
  }
  return ctx;
}
