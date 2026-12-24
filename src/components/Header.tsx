import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { Lang, LocalizedStrings, playStoreUrl } from '../data/content';
import { BrandLogo, GooglePlayBadge } from './BrandMark';

export type NavSectionKey = 'home' | 'features' | 'premium' | 'privacy' | 'pricing' | 'faq';

interface HeaderProps {
  t: LocalizedStrings;
  lang: Lang;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onChangeLang: (lang: Lang) => void;
  onNavigateSection: (section: NavSectionKey) => void;
}

const NAV_SECTIONS: NavSectionKey[] = [
  'features',
  'premium',
  'privacy',
  'pricing',
  'faq',
];

const LANG_OPTIONS: { code: Lang; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'ja', label: '日本語', short: '日本語' },
];

export function Header({
  t,
  lang,
  theme,
  onToggleTheme,
  onChangeLang,
  onNavigateSection,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionKey | null>('home');
  const langRef = useRef<HTMLDivElement>(null);
  const clickLockRef = useRef<{ key: NavSectionKey | null; until: number } | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      setScrolled(window.scrollY > 18);

      const lock = clickLockRef.current;
      if (lock && Date.now() < lock.until) {
        return;
      }
      clickLockRef.current = null;

      // Near the top of the page (Hero / TrustStrip), Home is active
      if (window.scrollY < 120) {
        setActiveSection('home');
        return;
      }

      const triggerY = Math.min(220, window.innerHeight * 0.32);
      let current: NavSectionKey = 'home';

      for (const key of NAV_SECTIONS) {
        const el = document.getElementById(key);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = key;
        }
      }

      // If scrolled to the very bottom, activate the last mounted section
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        for (let i = NAV_SECTIONS.length - 1; i >= 0; i -= 1) {
          if (document.getElementById(NAV_SECTIONS[i])) {
            current = NAV_SECTIONS[i];
            break;
          }
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangOpen(false);
      }
    };
    window.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [langOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const currentLang = LANG_OPTIONS.find((l) => l.code === lang) ?? LANG_OPTIONS[0];
  const homeHref = lang === 'es' ? '/es/' : lang === 'ja' ? '/ja/' : '/';
  const a11y =
    lang === 'es'
      ? {
          home: 'Inicio de ePaper Journal',
          nav: 'Navegación principal',
          langSelect: 'Seleccionar idioma',
          openMenu: 'Abrir menú',
          closeMenu: 'Cerrar menú',
          navMenu: 'Menú de navegación',
          toLight: 'Cambiar a modo claro',
          toDark: 'Cambiar a modo oscuro',
          light: 'Claro',
          dark: 'Oscuro',
        }
      : lang === 'ja'
        ? {
            home: 'ePaper Journal ホーム',
            nav: 'メインナビゲーション',
            langSelect: '言語を選択',
            openMenu: 'メニューを開く',
            closeMenu: 'メニューを閉じる',
            navMenu: 'ナビゲーションメニュー',
            toLight: 'ライトモードに切り替え',
            toDark: 'ダークモードに切り替え',
            light: 'ライト',
            dark: 'ダーク',
          }
        : {
            home: 'ePaper Journal home',
            nav: 'Primary',
            langSelect: 'Select language',
            openMenu: 'Open menu',
            closeMenu: 'Close menu',
            navMenu: 'Navigation menu',
            toLight: 'Switch to light mode',
            toDark: 'Switch to dark mode',
            light: 'Light',
            dark: 'Dark',
          };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    key: NavSectionKey
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveSection(key);
    clickLockRef.current = { key, until: Date.now() + 750 };
    onNavigateSection(key);
  };

  const navLinks: {
    key: NavSectionKey;
    href: string;
    label: string;
  }[] = [
    { key: 'home', href: homeHref, label: t.nav.home },
    { key: 'features', href: '#features', label: t.nav.features },
    { key: 'premium', href: '#premium', label: t.nav.premium },
    { key: 'privacy', href: '#privacy', label: t.nav.privacy },
    { key: 'pricing', href: '#pricing', label: t.nav.pricing },
    { key: 'faq', href: '#faq', label: t.nav.faq },
  ];

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'bg-white/96 dark:bg-[#0A1F1B]/95 backdrop-blur-md border-b border-deep/10 dark:border-mint/14 shadow-[0_4px_20px_-14px_rgba(9,67,56,0.18)]'
            : 'bg-white dark:bg-[#0A1F1B] border-b border-deep/[0.06] dark:border-mint/10'
        }`}
      >
        <div className="mx-auto flex h-[66px] sm:h-[74px] max-w-[1380px] items-center justify-between xl:grid xl:grid-cols-[1fr_auto_1fr] gap-4 lg:gap-6 px-4 sm:px-8 lg:px-10 xl:px-12">
          {/* Zone 1: Brand logo lockup */}
          <a
            href={homeHref}
            aria-label={a11y.home}
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('home');
              clickLockRef.current = { key: 'home', until: Date.now() + 750 };
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center whitespace-nowrap shrink-0 xl:justify-self-start"
          >
            <BrandLogo size="sm" />
          </a>

          {/* Zone 2: Clean centered single-line links */}
          <nav
            aria-label={a11y.nav}
            className="hidden lg:flex items-center justify-center gap-6 xl:gap-10 text-[14.5px] xl:text-[15px] font-semibold text-ink dark:text-[#E8F5EF]"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.key;
              return (
                <a
                  key={link.key}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(e) => handleNavClick(e, link.key)}
                  className={`whitespace-nowrap shrink-0 transition-colors underline-offset-4 ${
                    isActive
                      ? 'text-forest dark:text-mint underline decoration-2'
                      : 'hover:text-forest dark:hover:text-mint hover:underline'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language dropdown pill + Google Play badge + mobile menu + far-right Theme toggle */}
          <div className="flex items-center justify-end gap-2 sm:gap-3 shrink-0 xl:justify-self-end">
            <div ref={langRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                aria-label={a11y.langSelect}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E2DC] dark:border-mint/20 bg-white dark:bg-[#102A25] px-3.5 sm:px-4 py-2 min-h-[40px] text-[13.5px] font-semibold text-ink dark:text-[#EDF7F3] hover:border-forest/40 dark:hover:border-mint/45 shadow-[0_2px_10px_-4px_rgba(9,67,56,0.12)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Globe className="h-4 w-4 text-forest dark:text-mint" aria-hidden="true" />
                <span>{currentLang.short}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-ink/60 dark:text-[#A9CCC1] transition-transform ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {langOpen && (
                <div
                  role="listbox"
                  aria-label={a11y.langSelect}
                  className="absolute right-0 mt-2 w-36 rounded-2xl bg-white dark:bg-[#0F2C26] border border-deep/10 dark:border-mint/20 p-1.5 tile-shadow z-50"
                >
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      role="option"
                      aria-selected={lang === opt.code}
                      onClick={() => {
                        onChangeLang(opt.code);
                        setLangOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                        lang === opt.code
                          ? 'bg-mint-wash dark:bg-[#173F37] text-deep dark:text-mint'
                          : 'text-ink/80 dark:text-[#D5ECE4] hover:bg-paper-soft dark:hover:bg-[#143730]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="text-[11px] opacity-65">{opt.short}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden sm:block">
              <GooglePlayBadge
                medium="header"
                size="sm"
                topText={lang === 'en' ? 'Get it on' : t.hero.playTop}
                mainText={t.hero.playMain}
              />
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={a11y.openMenu}
              className="inline-flex lg:hidden items-center justify-center rounded-xl p-2 min-h-[44px] min-w-[44px] text-ink dark:text-[#EDF7F3] hover:bg-mint-wash dark:hover:bg-[#163B34] transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? a11y.toLight : a11y.toDark}
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? a11y.toLight : a11y.toDark}
              className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-[#D4E2DC] dark:border-mint/20 bg-white dark:bg-[#102A25] text-ink dark:text-mint hover:border-forest/40 dark:hover:border-mint/45 shadow-[0_2px_10px_-4px_rgba(9,67,56,0.12)] transition-colors cursor-pointer shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <Moon className="h-4.5 w-4.5 text-forest" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & tablet navigation sheet */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[70] flex flex-col justify-between gap-6 overflow-y-auto bg-[#F6FBF8] dark:bg-[#081A17] text-ink dark:text-[#EDF7F3] px-5 sm:px-8 py-5 sm:py-6 lg:hidden animate-fade-up"
          role="dialog"
          aria-modal="true"
          aria-label={a11y.navMenu}
        >
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center">
              <BrandLogo size="sm" />
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={a11y.closeMenu}
              className="rounded-xl p-2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center hover:bg-mint-wash dark:hover:bg-[#163B34] cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="flex flex-col text-[15px] sm:text-base font-medium text-ink dark:text-[#F2F9F6]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.key;
              return (
                <a
                  key={link.key}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(e) => handleNavClick(e, link.key)}
                  className={`border-b border-deep/10 dark:border-mint/14 py-3 transition-colors ${
                    isActive
                      ? 'text-forest dark:text-mint font-semibold'
                      : 'hover:text-forest dark:hover:text-mint'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex flex-col gap-4 sm:gap-5 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => {
                    onChangeLang(opt.code);
                    setMenuOpen(false);
                  }}
                  className={`rounded-full px-4 py-2 text-sm font-semibold min-h-[44px] transition-colors cursor-pointer ${
                    lang === opt.code
                      ? 'bg-deep dark:bg-mint text-white dark:text-ink'
                      : 'bg-white dark:bg-[#102A25] border border-deep/14 dark:border-mint/20 text-ink dark:text-[#EDF7F3] hover:bg-mint-wash dark:hover:bg-[#163B34]'
                  }`}
                >
                  {opt.short}
                </button>
              ))}
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold min-h-[44px] bg-white dark:bg-[#102A25] border border-deep/14 dark:border-mint/20 text-ink dark:text-[#EDF7F3] hover:bg-mint-wash dark:hover:bg-[#163B34] transition-colors cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4 text-mint" aria-hidden="true" />
                    <span>{a11y.light}</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-forest" aria-hidden="true" />
                    <span>{a11y.dark}</span>
                  </>
                )}
              </button>
            </div>
            <a
              href={playStoreUrl('header')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="w-full rounded-full bg-deep dark:bg-mint py-3.5 min-h-[48px] inline-flex items-center justify-center text-center text-base font-bold text-white dark:text-ink hover:bg-forest dark:hover:bg-white transition-colors"
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
