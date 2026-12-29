/** Languages with their own URLs. English has no prefix. */
export const LOCALES = ['en', 'es', 'ja'] as const;
export type Locale = (typeof LOCALES)[number];
