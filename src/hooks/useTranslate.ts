import { useCallback, useContext } from 'react';
import { LanguageContext } from '../i18n/LanguageContext';

/** Translates English text and fills in {placeholders}. Falls back to English. */
export function useTranslate() {
  const { dictionary } = useContext(LanguageContext);
  return useCallback(
    (text: string, values: Record<string, string | number> = {}) =>
      (dictionary?.[text] ?? text).replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match)),
    [dictionary]
  );
}
