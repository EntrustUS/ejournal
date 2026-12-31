import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import CookieConsentModal from './components/CookieConsentModal';
import { LanguageContext } from './i18n/LanguageContext';
import { isLanguage, isLocale, loadDictionary, type Dictionary, type Language } from './i18n/languages';
import type { Locale } from './i18n/locales';
import { currentEntryId, currentUrl, maskCurrentEntry, startMasking, takeResumeScroll, writeEntry } from './navigation/addressBar';
import { loadPage, type PageComponent } from './pages/registry';
import { applyHead } from './seo/applyHead';
import { matchUrl, urlFor, type RouteId } from './seo/routes';

export interface View {
  route: RouteId;
  locale: Locale;
  language: Language;
  Page: PageComponent;
  dictionary: Dictionary | null;
}

/** The language a visitor asked for, by link, earlier choice or browser setting. */
function preferredLanguage(): Language {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem('lang');
  } catch {
    // Storage can be blocked.
  }
  const requested = currentUrl().searchParams.get('lang');
  const candidates = [requested, saved, navigator.language.slice(0, 2)];
  return candidates.find((l): l is Language => !!l && isLanguage(l)) ?? 'en';
}

export default function App({ initialView }: { initialView: View }) {
  const [view, setView] = useState(initialView);
  const latest = useRef(0);
  // Languages without their own URLs are applied on top of the English pages.
  const overlay = useRef<Language>('en');
  // Scroll positions by history entry. The browser restores too early, before the page has loaded.
  const positions = useRef(new Map<string, number>());
  const currentEntry = useRef('');
  const pendingScroll = useRef<(() => void) | null>(null);

  // The old page stays visible until the next one has loaded.
  const show = useCallback(async (scroll?: () => void) => {
    const request = ++latest.current;
    const { locale, route } = matchUrl(currentUrl().pathname);
    const language = locale === 'en' ? overlay.current : locale;
    try {
      const [Page, dictionary] = await Promise.all([loadPage(route), loadDictionary(language)]);
      if (request !== latest.current) return;
      pendingScroll.current = scroll ?? null;
      setView({ route, locale, language, Page, dictionary });
      applyHead(route, locale, language, dictionary);
    } catch {
      // Page files change on each deploy; a full load fetches the current ones.
      window.location.reload();
    }
  }, []);

  useLayoutEffect(() => {
    currentEntry.current = currentEntryId();
    pendingScroll.current?.();
    pendingScroll.current = null;
  }, [view]);

  useEffect(() => {
    const onScroll = () => positions.current.set(currentEntry.current, window.scrollY);
    // Reloads and visits from other sites still use the browser's own restoration.
    const onPageHide = () => (window.history.scrollRestoration = 'auto');
    const onPageShow = () => (window.history.scrollRestoration = 'manual');
    onPageShow();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, []);

  const applyLanguage = useCallback(
    (language: Language, replace: boolean) => {
      const { pathname, search, hash } = currentUrl();
      const { route } = matchUrl(pathname);
      const locale: Locale = isLocale(language) ? language : 'en';
      // The 404 page has no language URLs, so every language is an overlay there.
      overlay.current = isLocale(language) && route !== '404' ? 'en' : language;
      if (route !== '404') {
        const url = urlFor(locale, route) + hash;
        if (url !== pathname + hash || search) writeEntry(url, replace);
      }
      void show();
    },
    [show]
  );

  useEffect(() => {
    const onPopState = () => {
      maskCurrentEntry();
      const y = positions.current.get(currentEntryId()) ?? 0;
      void show(() => window.scrollTo({ top: y, behavior: 'instant' }));
    };
    window.addEventListener('popstate', onPopState);
    // A language URL always wins; only English URLs follow the visitor's preference.
    if (initialView.locale === 'en') {
      const prefix = currentUrl().pathname.split('/')[1];
      const language = initialView.route === '404' && isLocale(prefix) ? prefix : preferredLanguage();
      if (language !== 'en') applyLanguage(language, true);
    }
    return () => window.removeEventListener('popstate', onPopState);
  }, [show, applyLanguage, initialView]);

  // After the language effect above, which reads the address the visitor arrived at.
  useEffect(() => {
    const y = takeResumeScroll();
    if (y) window.scrollTo({ top: y, behavior: 'instant' });
    return startMasking();
  }, []);

  const handleNavigate = useCallback(
    (url: string) => {
      const target = new URL(url, window.location.origin);
      if (target.href !== currentUrl().href) writeEntry(target.href);
      void show(() => {
        const el = target.hash && document.getElementById(target.hash.slice(1));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'instant' });
      });
    },
    [show]
  );

  const languageState = useMemo(
    () => ({
      language: view.language,
      dictionary: view.dictionary,
      onLanguageChange: (language: Language) => {
        try {
          localStorage.setItem('lang', language);
        } catch {
          // The choice still applies to this visit.
        }
        applyLanguage(language, false);
      },
    }),
    [view.language, view.dictionary, applyLanguage]
  );

  return (
    <LanguageContext.Provider value={languageState}>
      <view.Page key={view.route} onNavigate={handleNavigate} route={view.route} locale={view.locale} />
      <CookieConsentModal locale={view.locale} onNavigate={handleNavigate} />
    </LanguageContext.Provider>
  );
}
