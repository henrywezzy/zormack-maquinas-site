import { supabase } from '@/integrations/supabase/client';

interface TextToTranslate {
  key: string;
  value: string;
}

interface TranslationResult {
  key: string;
  en: string;
  es: string;
  fr: string;
}

type ContentType = 'product' | 'category' | 'menu' | 'content' | 'portfolio';

/**
 * Calls the translate-content edge function to get translations
 */
export async function translateTexts(
  texts: TextToTranslate[],
  contentType: ContentType
): Promise<TranslationResult[]> {
  // Filter out empty texts
  const validTexts = texts.filter(t => t.value && t.value.trim().length > 0);
  
  if (validTexts.length === 0) {
    return [];
  }

  try {
    const { data, error } = await supabase.functions.invoke('translate-content', {
      body: { texts: validTexts, contentType }
    });

    if (error) {
      console.error('Translation error:', error);
      return [];
    }

    return data?.translations || [];
  } catch (err) {
    console.error('Failed to translate:', err);
    return [];
  }
}

/**
 * Builds translation JSONB object from translation result
 */
export function buildTranslationObject(
  translations: TranslationResult[],
  key: string
): Record<string, string> | null {
  const translation = translations.find(t => t.key === key);
  if (!translation) return null;
  
  return {
    en: translation.en,
    es: translation.es,
    fr: translation.fr
  };
}

/**
 * Builds translation JSONB object for arrays
 */
export function buildArrayTranslationObject(
  translations: TranslationResult[],
  keys: string[]
): Record<string, string[]> | null {
  const en: string[] = [];
  const es: string[] = [];
  const fr: string[] = [];

  for (const key of keys) {
    const translation = translations.find(t => t.key === key);
    if (translation) {
      en.push(translation.en);
      es.push(translation.es);
      fr.push(translation.fr);
    }
  }

  if (en.length === 0) return null;

  return { en, es, fr };
}
