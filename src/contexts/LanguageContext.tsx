import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, translations, TranslationKey } from '@/i18n/translations';

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Detecta o idioma do navegador e retorna o idioma suportado mais próximo
function detectBrowserLanguage(): Language {
  const browserLang = navigator.language || (navigator as any).userLanguage || 'pt-BR';
  
  // Mapeamento de códigos de idioma para os idiomas suportados
  const langMap: Record<string, Language> = {
    'pt': 'pt-BR',
    'pt-BR': 'pt-BR',
    'pt-PT': 'pt-BR',
    'en': 'en',
    'en-US': 'en',
    'en-GB': 'en',
    'en-AU': 'en',
    'es': 'es',
    'es-ES': 'es',
    'es-MX': 'es',
    'es-AR': 'es',
    'fr': 'fr',
    'fr-FR': 'fr',
    'fr-CA': 'fr',
  };

  // Tenta encontrar correspondência exata
  if (langMap[browserLang]) {
    return langMap[browserLang];
  }

  // Tenta encontrar correspondência pelo prefixo do idioma (ex: "en-US" -> "en")
  const langPrefix = browserLang.split('-')[0];
  if (langMap[langPrefix]) {
    return langMap[langPrefix];
  }

  // Fallback para português
  return 'pt-BR';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('pt-BR');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Primeiro verifica se há idioma salvo no localStorage
    const savedLang = localStorage.getItem('language') as Language;
    
    if (savedLang && translations[savedLang]) {
      // Usa o idioma salvo pelo usuário
      setLanguageState(savedLang);
      document.documentElement.lang = savedLang;
    } else {
      // Se não há preferência salva, detecta o idioma do navegador
      const detectedLang = detectBrowserLanguage();
      setLanguageState(detectedLang);
      document.documentElement.lang = detectedLang;
      // Não salva automaticamente - só salva quando o usuário escolher manualmente
    }
    
    setIsInitialized(true);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    // Atualiza o atributo lang do HTML
    document.documentElement.lang = lang;
  };

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations['pt-BR'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
