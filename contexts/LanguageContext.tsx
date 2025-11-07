import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Language } from '../types';

// A special empty value that won't crash when used as an array or string
const EMPTY_TRANSLATION = new String('');
(EMPTY_TRANSLATION as any).map = () => [];
EMPTY_TRANSLATION.toString = () => '';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  t: (key: string) => any;
  isLoading: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('bn');
  const [translations, setTranslations] = useState<{ [key in Language]?: any }>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTranslations = async () => {
      setIsLoading(true);
      try {
        const [enRes, bnRes] = await Promise.all([
          fetch('/en.json'),
          fetch('/bn.json')
        ]);
        if (!enRes.ok || !bnRes.ok) {
          throw new Error('Failed to fetch translation files');
        }
        const enData = await enRes.json();
        const bnData = await bnRes.json();
        setTranslations({ en: enData, bn: bnData });
      } catch (error) {
        console.error("Could not load translations:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTranslations();
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prevLang) => (prevLang === 'bn' ? 'en' : 'bn'));
  };

  const t = (key: string): any => {
    if (isLoading || !translations[language]) {
        return EMPTY_TRANSLATION;
    }
    
    const findValue = (langData: any, keys: string[]) => {
        let result = langData;
        for (const k of keys) {
            if (result === undefined || result === null || typeof result !== 'object') return undefined;
            result = result[k];
        }
        return result;
    };

    const keys = key.split('.');
    let result = findValue(translations[language], keys);

    if (result !== undefined) {
        return result;
    }
    
    // If key not found and current language is 'en', try falling back to 'bn'
    if (language === 'en' && translations.bn) {
        const fallbackResult = findValue(translations.bn, keys);
        if (fallbackResult !== undefined) {
             console.warn(`Translation key "${key}" not found for language "en", used fallback "bn".`);
             return fallbackResult;
        }
    }

    console.warn(`Translation key not found: "${key}" for language "${language}" (and no fallback).`);
    return EMPTY_TRANSLATION;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage, t, isLoading }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
