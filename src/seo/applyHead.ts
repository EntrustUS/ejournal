import { isLocale, type Dictionary, type Language } from '../i18n/languages';
import type { Locale } from '../i18n/locales';
import { JA_FONTS_URL, SITE_NAME } from '../config';
import { ROUTES } from './metadata';
import { canonicalUrl, pageMeta, type RouteId } from './routes';

/** Languages without their own URLs have no written titles, so theirs come from the dictionary. */
function pageTitle(route: RouteId, locale: Locale, language: Language, dictionary: Dictionary | null) {
  if (!dictionary || (isLocale(language) && route !== '404')) return pageMeta(route, locale).title;
  const name =
    route === '404' ? 'Page not found' : route === '/' ? 'A diary that stays on your device.' : ROUTES[route].name;
  return `${(dictionary[name] ?? name).replace(/[.。।]$/, '')} | ${SITE_NAME}`;
}

/**
 * Updates the head after in-app navigation. Structured data, hreflang and social
 * tags are only read from the served HTML, which prerender.tsx generates per URL.
 */
export function applyHead(route: RouteId, locale: Locale, language: Language, dictionary: Dictionary | null) {
  const { description } = pageMeta(route, locale);
  document.documentElement.lang = language;
  if (language === 'ja' && !document.querySelector(`link[href="${JA_FONTS_URL}"]`)) {
    const fonts = document.createElement('link');
    fonts.rel = 'stylesheet';
    fonts.href = JA_FONTS_URL;
    document.head.appendChild(fonts);
  }
  document.title = pageTitle(route, locale, language, dictionary);
  document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  document
    .querySelector('meta[name="robots"]')
    ?.setAttribute('content', route === '404' ? 'noindex' : 'index, follow, max-image-preview:large');

  let canonical = document.querySelector('link[rel="canonical"]');
  if (route === '404') {
    canonical?.remove();
    return;
  }
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl(locale, route));
}
