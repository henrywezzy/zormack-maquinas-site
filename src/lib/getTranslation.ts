/**
 * Gets the translated value for a field based on the current language.
 * Falls back to the default Portuguese value if no translation exists.
 */
export function getTranslatedField<T>(
  defaultValue: T,
  translations: Record<string, T> | null | undefined,
  language: string
): T {
  // Portuguese is the default language, return original value
  if (language === 'pt-BR' || !translations) {
    return defaultValue;
  }

  // Map language codes to translation keys
  const langKey = language === 'en' ? 'en' : language === 'es' ? 'es' : language === 'fr' ? 'fr' : null;
  
  if (langKey && translations[langKey] !== undefined && translations[langKey] !== null) {
    return translations[langKey];
  }

  // Fallback to default value
  return defaultValue;
}

/**
 * Gets translated array field (for features, optionals, etc.)
 */
export function getTranslatedArrayField(
  defaultValue: string[] | null | undefined,
  translations: Record<string, string[]> | null | undefined,
  language: string
): string[] {
  const result = getTranslatedField(defaultValue || [], translations, language);
  return Array.isArray(result) ? result : [];
}
