import React, { useState, useEffect, useCallback } from 'react';
import { LanguageContext } from './languageStore';

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    const stored = localStorage.getItem('azzam_portfolio_lang');
    if (stored === 'id' || stored === 'en') return stored;
    return 'id';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('azzam_portfolio_lang', lang);
  }, [lang]);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'id' ? 'en' : 'id'));
  }, []);

  const t = useCallback(
    (value) => {
      if (value && typeof value === 'object' && ('id' in value || 'en' in value)) {
        return value[lang] ?? value.id ?? value.en ?? '';
      }
      return value ?? '';
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
