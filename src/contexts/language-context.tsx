"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import es from '@/locales/es.json';
import en from '@/locales/en.json';

type Language = 'es' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, replacements?: Record<string, string | number>) => string;
}

const translations: Record<Language, any> = { es, en };

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('es');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('gameLanguage') as Language;
    if (savedLanguage && ['es', 'en'].includes(savedLanguage)) {
      setLanguageState(savedLanguage);
    }
  }, []);
  
  const setLanguage = (lang: Language) => {
    localStorage.setItem('gameLanguage', lang);
    setLanguageState(lang);
  };


  const t = useCallback((key: string, replacements?: Record<string, string | number>) => {
    let translation = translations[language];
    const keys = key.split('.');
    for (const k of keys) {
      if (translation === undefined) break;
      translation = translation[k];
    }
    
    let translatedText = translation || key;

    if (replacements && typeof translatedText === 'string') {
        Object.keys(replacements).forEach(placeholder => {
            translatedText = translatedText.replace(`{{${placeholder}}}`, String(replacements[placeholder]));
        });
    }
    
    return translatedText;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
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
