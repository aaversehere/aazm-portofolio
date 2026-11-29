import React from 'react';
import { Languages } from 'lucide-react';
import { useLanguage } from '../context/languageStore';
import { useTheme } from '../context/themeStore';
import { uiText } from '../data/portfolioData';

export const LanguageToggle = ({ className = '' }) => {
  const { lang, toggleLanguage, t } = useLanguage();
  const { isDark } = useTheme();

  return (
    <button
      onClick={toggleLanguage}
      type="button"
      id="language-toggle-button"
      aria-label={t(uiText.navbar.langSwitchLabel)}
      title={t(uiText.navbar.langSwitchLabel)}
      className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-500 ${
        isDark
          ? 'bg-neutral-800 text-neutral-200 hover:bg-neutral-700 border border-neutral-700'
          : 'bg-neutral-200 text-neutral-800 hover:bg-neutral-300 border border-neutral-300/80 shadow-sm'
      } ${className}`}
    >
      <Languages className="w-3.5 h-3.5 text-accent-blue dark:text-accent-cyan" />
      <span className={lang === 'id' ? 'text-neutral-950 dark:text-white font-black' : 'opacity-50'}>
        ID
      </span>
      <span className="opacity-30">/</span>
      <span className={lang === 'en' ? 'text-neutral-950 dark:text-white font-black' : 'opacity-50'}>
        EN
      </span>
    </button>
  );
};

export default LanguageToggle;
