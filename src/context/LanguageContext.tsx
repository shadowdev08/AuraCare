import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import th from '../locales/th.json';
import en from '../locales/en.json';

type LanguageType = 'th' | 'en';

const translations = { th, en };

interface LanguageContextType {
  language: LanguageType;
  setLanguage: (lang: LanguageType) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<LanguageType>('th'); // Default to Thai

  // Memoized translation function
  const t = useCallback(
    (key: string): string => {
      const keys = key.split('.');
      let current: any = translations[language];

      for (const k of keys) {
        if (current && current[k] !== undefined) {
          current = current[k];
        } else {
          // Fallback to English if Thai key is missing
          let englishFallback: any = translations['en'];
          for (const ek of keys) {
            if (englishFallback && englishFallback[ek] !== undefined) {
              englishFallback = englishFallback[ek];
            } else {
              englishFallback = null;
              break;
            }
          }
          return englishFallback || key;
        }
      }

      return typeof current === 'string' ? current : key;
    },
    [language]
  );

  const contextValue = useMemo(
    () => ({
      language,
      setLanguage,
      t,
    }),
    [language, t]
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
