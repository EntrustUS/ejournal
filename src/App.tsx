import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { MessageSquareHeart } from 'lucide-react';
import { CONTENT, LEGAL_DOCS, Lang } from './data/content';
import { Header, NavSectionKey } from './components/Header';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { ScrollProgressBar } from './components/ScrollMotion';
import type { CookieConsentChoice } from './components/CookieConsentModal';

const ModuleOverview = lazy(() =>
  import('./components/ModuleOverview').then((m) => ({ default: m.ModuleOverview }))
);
const PremiumBanner = lazy(() =>
  import('./components/PremiumBanner').then((m) => ({ default: m.PremiumBanner }))
);
const PrivacySection = lazy(() =>
  import('./components/PrivacySection').then((m) => ({ default: m.PrivacySection }))
);
const HowItWorksAndExtras = lazy(() =>
  import('./components/HowItWorksAndExtras').then((m) => ({
    default: m.HowItWorksAndExtras,
  }))
);
const PricingSection = lazy(() =>
  import('./components/PricingSection').then((m) => ({ default: m.PricingSection }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const FeedbackSection = lazy(() =>
  import('./components/FeedbackSection').then((m) => ({
    default: m.FeedbackSection,
  }))
);
const FaqAndCta = lazy(() =>
  import('./components/FaqAndCta').then((m) => ({ default: m.FaqAndCta }))
);
const LegalPage = lazy(() =>
  import('./components/LegalPage').then((m) => ({ default: m.LegalPage }))
);
const ModuleDetailModal = lazy(() =>
  import('./components/InfoModals').then((m) => ({ default: m.ModuleDetailModal }))
);
const CookieConsentModal = lazy(() =>
  import('./components/CookieConsentModal').then((m) => ({
    default: m.CookieConsentModal,
  }))
);
import {
  SeoRouteState,
  buildPathForState,
  parseRouteFromPath,
} from './seo/seoConfig';
import { useSeoHead } from './seo/useSeoHead';

type LegalKey = keyof typeof LEGAL_DOCS;
export type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'epaper-theme';
const COOKIE_STORAGE_KEY = 'epaper-cookie-consent';

function scrollToElementById(id: string, behavior: ScrollBehavior = 'smooth') {
  if (typeof document === 'undefined') return;
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior, block: 'start' });
  }
}

export default function App() {
  const [belowFoldReady, setBelowFoldReady] = useState(false);

  useEffect(() => {
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof idleWindow.requestIdleCallback === 'function') {
      const id = idleWindow.requestIdleCallback(() => setBelowFoldReady(true), { timeout: 1200 });
      return () => idleWindow.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setBelowFoldReady(true), 300);
    return () => window.clearTimeout(timer);
  }, []);

  const initialRoute = useMemo<SeoRouteState>(() => {
    if (typeof window === 'undefined') {
      return { lang: 'en', modal: { kind: 'none' } };
    }
    return parseRouteFromPath(window.location.pathname);
  }, []);

  const [lang, setLang] = useState<Lang>(initialRoute.lang);
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalKey | null>(
    initialRoute.modal.kind === 'legal' ? initialRoute.modal.doc : null
  );
  const [routeFocus, setRouteFocus] = useState<'pricing' | 'faq' | null>(
    initialRoute.modal.kind === 'pricing'
      ? 'pricing'
      : initialRoute.modal.kind === 'faq'
        ? 'faq'
        : null
  );
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(
    initialRoute.modal.kind === 'module' ? initialRoute.modal.moduleId : null
  );

  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [cookieChoice, setCookieChoice] = useState<CookieConsentChoice | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (saved === 'accepted' || saved === 'declined') return saved;
      return null;
    } catch {
      return null;
    }
  });

  const [cookieModalOpen, setCookieModalOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      return saved !== 'accepted' && saved !== 'declined';
    } catch {
      return true;
    }
  });

  const seoState = useMemo<SeoRouteState>(() => {
    if (legalDoc) return { lang, modal: { kind: 'legal', doc: legalDoc } };
    if (selectedModuleId)
      return { lang, modal: { kind: 'module', moduleId: selectedModuleId } };
    if (routeFocus === 'pricing') return { lang, modal: { kind: 'pricing' } };
    if (routeFocus === 'faq') return { lang, modal: { kind: 'faq' } };
    return { lang, modal: { kind: 'none' } };
  }, [lang, legalDoc, selectedModuleId, routeFocus]);

  useSeoHead(seoState);

  const pushRoute = useCallback((next: SeoRouteState, hash = '') => {
    if (typeof window === 'undefined') return;
    const nextPath = buildPathForState(next);
    const nextUrl = `${nextPath}${hash}`;
    if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
  }, []);

  // Scroll to matching section on initial load when visiting /pricing/, /faq/, or a #hash URL
  useEffect(() => {
    if (initialRoute.modal.kind === 'pricing' || initialRoute.modal.kind === 'faq') {
      const target = initialRoute.modal.kind;
      const timer = window.setTimeout(() => scrollToElementById(target, 'auto'), 60);
      return () => window.clearTimeout(timer);
    }
    const rawHash = window.location.hash.replace(/^#/, '');
    if (rawHash) {
      const timer = window.setTimeout(() => scrollToElementById(rawHash, 'auto'), 60);
      return () => window.clearTimeout(timer);
    }
  }, [initialRoute.modal.kind]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseRouteFromPath(window.location.pathname);
      setLang(parsed.lang);
      setLegalDoc(parsed.modal.kind === 'legal' ? parsed.modal.doc : null);
      setSelectedModuleId(
        parsed.modal.kind === 'module' ? parsed.modal.moduleId : null
      );
      if (parsed.modal.kind === 'pricing' || parsed.modal.kind === 'faq') {
        setRouteFocus(parsed.modal.kind);
        window.setTimeout(() => scrollToElementById(parsed.modal.kind, 'smooth'), 40);
      } else {
        setRouteFocus(null);
        const hashId = window.location.hash.replace(/^#/, '');
        if (hashId) {
          window.setTimeout(() => scrollToElementById(hashId, 'smooth'), 40);
        }
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleChangeLang = useCallback(
    (nextLang: Lang) => {
      setLang(nextLang);
      let modal: SeoRouteState['modal'] = { kind: 'none' };
      if (legalDoc) modal = { kind: 'legal', doc: legalDoc };
      else if (selectedModuleId) modal = { kind: 'module', moduleId: selectedModuleId };
      else if (routeFocus === 'pricing') modal = { kind: 'pricing' };
      else if (routeFocus === 'faq') modal = { kind: 'faq' };
      pushRoute({ lang: nextLang, modal });
    },
    [legalDoc, selectedModuleId, routeFocus, pushRoute]
  );

  const handleNavigateSection = useCallback(
    (section: NavSectionKey) => {
      setLegalDoc(null);
      setSelectedModuleId(null);
      setRouteFocus(null);
      if (section === 'home') {
        pushRoute({ lang, modal: { kind: 'none' } });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      pushRoute({ lang, modal: { kind: 'none' } }, `#${section}`);
      window.requestAnimationFrame(() => scrollToElementById(section, 'smooth'));
    },
    [lang, pushRoute]
  );

  const handleOpenLegal = useCallback(
    (doc: LegalKey) => {
      setSelectedModuleId(null);
      setRouteFocus(null);
      setLegalDoc(doc);
      pushRoute({ lang, modal: { kind: 'legal', doc } });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [lang, pushRoute]
  );

  const handleCloseLegal = useCallback(() => {
    setLegalDoc(null);
    pushRoute({ lang, modal: { kind: 'none' } });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lang, pushRoute]);

  const handleOpenModule = useCallback(
    (id: string) => {
      setLegalDoc(null);
      setRouteFocus(null);
      setSelectedModuleId(id);
      pushRoute({ lang, modal: { kind: 'module', moduleId: id } });
    },
    [lang, pushRoute]
  );

  const handleCloseModule = useCallback(() => {
    setSelectedModuleId(null);
    pushRoute({ lang, modal: { kind: 'none' } });
  }, [lang, pushRoute]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  const handleAcceptCookies = useCallback(() => {
    setCookieChoice('accepted');
    setCookieModalOpen(false);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, 'accepted');
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const handleDeclineCookies = useCallback(() => {
    setCookieChoice('declined');
    setCookieModalOpen(false);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, 'declined');
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  // Sync Tailwind dark class with current theme state
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Lock background page scroll while any blocking modal is open
  useEffect(() => {
    const hasBlockingModal = Boolean(
      selectedModuleId || (cookieModalOpen && cookieChoice !== null)
    );
    if (!hasBlockingModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedModuleId, cookieModalOpen, cookieChoice]);

  // Close open dialogs on Escape
  useEffect(() => {
    if (!selectedModuleId && !(cookieModalOpen && cookieChoice !== null)) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedModuleId) {
          setSelectedModuleId(null);
          pushRoute({ lang, modal: { kind: 'none' } });
          return;
        }
        if (cookieModalOpen && cookieChoice !== null) {
          setCookieModalOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [legalDoc, selectedModuleId, cookieModalOpen, cookieChoice, lang, pushRoute]);

  const t = CONTENT[lang];

  return (
    <div className="min-h-screen overflow-x-clip bg-paper dark:bg-[#081A17] text-ink dark:text-[#EDF7F3] selection:bg-mint/60 selection:text-ink transition-colors duration-200">
      <ScrollProgressBar />
      <Header
        t={t}
        lang={lang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onChangeLang={handleChangeLang}
        onNavigateSection={handleNavigateSection}
      />

      {legalDoc ? (
        <Suspense fallback={null}>
          <LegalPage
            docId={legalDoc}
            lang={lang}
            onNavigateHome={handleCloseLegal}
            onNavigateLegal={handleOpenLegal}
          />
          <FaqAndCta
            t={t}
            lang={lang}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onChangeLang={handleChangeLang}
            onOpenLegal={handleOpenLegal}
            onOpenCookieConsent={() => setCookieModalOpen(true)}
            onNavigateSection={handleNavigateSection}
          />
        </Suspense>
      ) : (
        <main>
          <Hero t={t} lang={lang} />
          <TrustStrip t={t} lang={lang} />
          {belowFoldReady && (
            <Suspense fallback={null}>
              <ModuleOverview
                t={t}
                lang={lang}
                onOpenModule={handleOpenModule}
              />
              <PremiumBanner
                t={t}
                lang={lang}
                onGoToPricing={() => handleNavigateSection('pricing')}
              />
              <PrivacySection t={t} lang={lang} onOpenLegal={handleOpenLegal} />
              <HowItWorksAndExtras t={t} lang={lang} />
              <PricingSection t={t} lang={lang} />
              <FaqSection
                t={t}
                lang={lang}
                onOpenHelp={() => handleOpenLegal('data-security')}
              />
              <FaqAndCta
                t={t}
                lang={lang}
                theme={theme}
                onToggleTheme={handleToggleTheme}
                onChangeLang={handleChangeLang}
                onOpenLegal={handleOpenLegal}
                onOpenCookieConsent={() => setCookieModalOpen(true)}
                onNavigateSection={handleNavigateSection}
              />
            </Suspense>
          )}
        </main>
      )}

      {selectedModuleId && (
        <Suspense fallback={null}>
          <ModuleDetailModal
            moduleId={selectedModuleId}
            t={t}
            lang={lang}
            onClose={handleCloseModule}
            onGoToPricing={() => handleNavigateSection('pricing')}
          />
        </Suspense>
      )}

      {cookieModalOpen && (
        <Suspense fallback={null}>
          <CookieConsentModal
            open={cookieModalOpen}
            lang={lang}
            currentChoice={cookieChoice}
            onAccept={handleAcceptCookies}
            onDecline={handleDeclineCookies}
            onDismiss={() => setCookieModalOpen(false)}
            onOpenPolicy={() => handleOpenLegal('privacy')}
          />
        </Suspense>
      )}
      <button
        type="button"
        onClick={() => setFeedbackModalOpen(true)}
        aria-label="Open feedback form"
        className="feedback-fab fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 overflow-hidden rounded-full bg-forest hover:bg-deep dark:bg-mint dark:hover:bg-mint/90 text-white dark:text-night font-bold text-xs sm:text-sm px-4 py-2.5 shadow-lg cursor-pointer"
      >
        <MessageSquareHeart className="w-4 h-4 relative z-10" aria-hidden="true" />
        <span className="relative z-10">Feedback</span>
      </button>

      {feedbackModalOpen && (
        <Suspense fallback={null}>
          <FeedbackSection
            isOpen={feedbackModalOpen}
            onClose={() => setFeedbackModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
