import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import en from '../i18n/en';
import kn from '../i18n/kn';

const LanguageContext = createContext();

const translationsMap = { en, kn };

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      return localStorage.getItem('agroguide-lang') || 'kn';
    } catch {
      return 'kn';
    }
  });

  const translations = useMemo(() => translationsMap[language] || kn, [language]);

  const setLanguage = useCallback((lang) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('agroguide-lang', lang);
    } catch {
      // localStorage unavailable
    }
  }, []);

  const t = useCallback(
    (key) => {
      const keys = key.split('.');
      let value = translations;
      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = value[k];
        } else {
          // Fallback to English
          let fallback = en;
          for (const fk of keys) {
            if (fallback && typeof fallback === 'object' && fk in fallback) {
              fallback = fallback[fk];
            } else {
              return key; // Return the key itself as last resort
            }
          }
          return fallback;
        }
      }
      return value;
    },
    [translations]
  );

  const value = useMemo(
    () => ({ t, language, setLanguage, translations }),
    [t, language, setLanguage, translations]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export default LanguageContext;
