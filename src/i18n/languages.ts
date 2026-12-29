import { LOCALES, type Locale } from './locales.ts';

export type Dictionary = Record<string, string>;

const dictionaries = {
  es: () => import('./es.json'),
  ja: () => import('./ja.json'),
  // Offered in the language menu on the English URLs.
  hi: () => import('./hi.json'),
  de: () => import('./de.json'),
  fr: () => import('./fr.json'),
  it: () => import('./it.json'),
  or: () => import('./or.json'),
  gu: () => import('./gu.json'),
};

export type Language = 'en' | keyof typeof dictionaries;

export const isLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);
export const isLanguage = (value: string): value is Language =>
  value === 'en' || Object.hasOwn(dictionaries, value);

export async function loadDictionary(language: Language): Promise<Dictionary | null> {
  return language === 'en' ? null : (await dictionaries[language]()).default;
}
