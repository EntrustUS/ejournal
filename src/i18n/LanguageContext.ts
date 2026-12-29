import { createContext } from 'react';
import type { Dictionary, Language } from './languages';

export interface LanguageState {
  language: Language;
  dictionary: Dictionary | null;
  onLanguageChange: (language: Language) => void;
}

export const LanguageContext = createContext<LanguageState>({
  language: 'en',
  dictionary: null,
  onLanguageChange: () => {},
});
