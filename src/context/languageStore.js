import { createContext, useContext } from 'react';

export const LanguageContext = createContext({
  lang: 'id',
  setLang: () => {},
  toggleLanguage: () => {},
  t: (val) => val,
});

export const useLanguage = () => useContext(LanguageContext);
