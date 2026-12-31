import { LOCALES, type Locale } from './locales.ts';

export type Dictionary = Record<string, string>;

const dictionaries = {
  es: () => import('./translations/es.json'),
  ja: () => import('./translations/ja.json'),
  // Offered in the language menu on the English URLs.
  hi: () => import('./translations/hi.json'),
  de: () => import('./translations/de.json'),
  fr: () => import('./translations/fr.json'),
  it: () => import('./translations/it.json'),
  or: () => import('./translations/or.json'),
  gu: () => import('./translations/gu.json'),
};

export type Language = 'en' | keyof typeof dictionaries;

export const isLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);
export const isLanguage = (value: string): value is Language =>
  value === 'en' || Object.hasOwn(dictionaries, value);

export async function loadDictionary(language: Language): Promise<Dictionary | null> {
  return language === 'en' ? null : (await dictionaries[language]()).default;
}
