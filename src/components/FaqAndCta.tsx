import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Globe,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import { Lang, LegalDocId, LocalizedStrings } from '../data/content';
import { BrandLogo, GooglePlayBadge } from './BrandMark';
import { BotanicalSprig } from './IllustratedIcons';
import {
  ParallaxLayer,
  ScrollReveal,
  ScrollScaleFrame,
  ScrollTextDepth,
} from './ScrollMotion';

type LegalKey = LegalDocId;

interface FaqAndCtaProps {
  t: LocalizedStrings;
  lang: Lang;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onChangeLang: (lang: Lang) => void;
  onOpenLegal: (doc: LegalKey) => void;
  onOpenCookieConsent: () => void;
  onNavigateSection: (section: 'features' | 'premium' | 'privacy' | 'pricing' | 'faq') => void;
}

const LANG_OPTIONS: { code: Lang; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'es', short: 'ES', label: 'Español' },
  { code: 'ja', short: '日本語', label: '日本語' },
];

export function FaqAndCta({
  t,
  lang,
  theme,
  onToggleTheme,
  onChangeLang,
  onOpenLegal,
  onOpenCookieConsent,
  onNavigateSection,
}: FaqAndCtaProps) {
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!langOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangOpen(false);
      }
    };
    window.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [langOpen]);

  const currentLang = LANG_OPTIONS.find((l) => l.code === lang) ?? LANG_OPTIONS[0];
  const uiCopy =
    lang === 'es'
      ? {
          cookieSettings: 'Preferencias de cookies',
          contact: '¿Necesitas ayuda? Escríbenos',
          ctaHeading: '¿Lista para organizar tu vida?',
          ctaSub: 'Descarga ePaper Journal y empieza tu prueba gratuita de 7 días hoy.',
          homeAria: 'Inicio de ePaper Journal',
          footerNavAria: 'Pie de página',
          lightAria: 'Cambiar a modo claro',
          darkAria: 'Cambiar a modo oscuro',
          langAria: 'Seleccionar idioma',
          closeAria: 'Cerrar diálogo',
          closeBtn: 'Cerrar',
        }
      : lang === 'ja'
        ? {
            cookieSettings: 'Cookie設定',
            contact: 'サポートへのお問い合わせ',
            ctaHeading: '毎日を心地よく整えませんか？',
            ctaSub: 'ePaper Journalをダウンロードして、7日間無料お試しを始めましょう。',
            homeAria: 'ePaper Journal ホーム',
            footerNavAria: 'フッターナビゲーション',
            lightAria: 'ライトモードに切り替え',
            darkAria: 'ダークモードに切り替え',
            langAria: '言語を選択',
            closeAria: 'ダイアログを閉じる',
            closeBtn: '閉じる',
          }
        : {
            cookieSettings: 'Cookie settings',
            contact: 'Need help? Contact us',
            ctaHeading: 'Ready to organise your life?',
            ctaSub: 'Download ePaper Journal now and start your 7-day free trial today.',
            homeAria: 'ePaper Journal home',
            footerNavAria: 'Footer',
            lightAria: 'Switch to light mode',
            darkAria: 'Switch to dark mode',
            langAria: 'Select language',
            closeAria: 'Close dialog',
            closeBtn: 'Close',
          };

  return (
    <>
      {/* Brand Kit v1.0 Forest #0E6B5E CTA banner */}
      <section aria-labelledby="cta-heading" className="relative bg-paper-soft dark:bg-[#0D2420] border-t border-deep/[0.05] dark:border-mint/10 py-12 sm:py-16 lg:py-20 overflow-hidden transition-colors duration-200">
        {/* Soft mint wave curve below banner */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full"
        >
          <path
            d="M0 70C280 24 560 98 880 50C1140 14 1310 42 1440 28V120H0V70Z"
            className="fill-[#E7F7F0] dark:fill-[#0E2E27] transition-colors duration-200"
            opacity="0.82"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10 perspective-scene">
          <ScrollReveal variant="tilt-up">
            <ScrollScaleFrame rounded="rounded-[26px] sm:rounded-[30px]" tiltY={-2}>
              <div
                className="relative overflow-hidden rounded-[26px] sm:rounded-[30px] px-6 py-8 sm:px-10 sm:py-10 md:pr-[148px] lg:pl-14 lg:pr-[180px] shadow-[0_24px_54px_-26px_rgba(18,51,46,0.52)]"
                style={{
                  background:
                    'linear-gradient(108deg, #0A5349 0%, #0E6B5E 64%, #127B6C 100%)',
                }}
              >
                {/* Layered translucent wave arcs inside dark Forest banner with subtle parallax */}
                <ParallaxLayer
                  speed={14}
                  horizontal={16}
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <svg
                    viewBox="0 0 1120 180"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="h-full w-full opacity-36"
                  >
                    <path
                      d="M0 110C220 40 420 145 720 85C920 45 1030 30 1120 42V180H0V110Z"
                      fill="#188374"
                    />
                    <path
                      d="M280 180C490 100 760 155 1120 75V180H280Z"
                      fill="#12332E"
                      opacity="0.65"
                    />
                  </svg>
                </ParallaxLayer>

                {/* Fresh botanical leaves peeking cleanly from right corner with parallax drift */}
                <ParallaxLayer
                  speed={-24}
                  rotate={8}
                  depthZ={20}
                  className="pointer-events-none hidden md:block absolute -right-4 -bottom-8 w-[142px] lg:w-[158px]"
                >
                  <BotanicalSprig flip className="w-full opacity-94" />
                </ParallaxLayer>

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-7">
                  <ScrollTextDepth direction="left" className="max-w-xl">
                    <h2
                      id="cta-heading"
                      className="font-editorial text-[26px] min-[400px]:text-[30px] sm:text-[36px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white text-balance"
                    >
                      {uiCopy.ctaHeading}
                    </h2>
                    <p className="mt-2 text-[15px] sm:text-[18px] font-semibold text-mint">
                      {uiCopy.ctaSub}
                    </p>
                  </ScrollTextDepth>

                  <div className="shrink-0">
                    <GooglePlayBadge
                      medium="footer"
                      size="lg"
                      topText={t.hero.playTop}
                      mainText={t.hero.playMain}
                    />
                  </div>
                </div>
              </div>
            </ScrollScaleFrame>
          </ScrollReveal>
        </div>
      </section>

      {/* Spacious footer matching brand aesthetic */}
      <footer className="relative bg-white dark:bg-[#0A1F1B] dot-paper-bg border-t border-deep/[0.08] dark:border-mint/14 transition-colors duration-200">
        <ScrollReveal
          variant="fade-up"
          className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10 xl:px-12 pt-12 sm:pt-14 lg:pt-16 pb-0"
        >
          {/* Main structured footer grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12">
            {/* Brand, tagline & utility controls */}
            <div className="sm:col-span-2 lg:col-span-4 flex flex-col items-start gap-5">
              <a
                href={lang === 'es' ? '/es/' : lang === 'ja' ? '/ja/' : '/'}
                aria-label={uiCopy.homeAria}
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center whitespace-nowrap shrink-0"
              >
                <BrandLogo size="lg" />
              </a>

              <p className="text-[14px] leading-relaxed text-ink-muted dark:text-[#9FC2B6] max-w-xs">
                {t.footer.tagline} · {t.footer.madeWith}
              </p>

              {/* Controls: Theme toggle | Language selector | Contact */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1 text-[13.5px] font-semibold text-ink dark:text-[#EAF5F0]">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={theme === 'dark' ? uiCopy.lightAria : uiCopy.darkAria}
                  title={theme === 'dark' ? uiCopy.lightAria : uiCopy.darkAria}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-deep/12 dark:border-mint/20 bg-paper-soft/80 dark:bg-[#112B26] text-ink dark:text-mint hover:text-forest hover:border-forest/35 dark:hover:border-mint/45 transition-colors cursor-pointer shrink-0"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Moon className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                <div ref={langRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setLangOpen((o) => !o)}
                    aria-expanded={langOpen}
                    aria-label={uiCopy.langAria}
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-deep/12 dark:border-mint/20 bg-paper-soft/80 dark:bg-[#112B26] hover:text-forest dark:hover:text-mint hover:border-forest/35 dark:hover:border-mint/45 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Globe className="h-4 w-4 text-forest dark:text-mint" aria-hidden="true" />
                    <span>{currentLang.short}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-ink/60 dark:text-[#9FC2B6] transition-transform ${
                        langOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {langOpen && (
                    <div
                      role="listbox"
                      aria-label={uiCopy.langAria}
                      className="absolute bottom-full left-0 mb-2 w-36 rounded-2xl bg-white dark:bg-[#0F2A25] border border-deep/10 dark:border-mint/18 p-1.5 tile-shadow z-50"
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
                              ? 'bg-mint-wash dark:bg-forest/70 text-deep dark:text-mint'
                              : 'text-ink/80 dark:text-[#DDEEE8] hover:bg-paper-soft dark:hover:bg-[#153931]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          <span className="text-[11px] opacity-65">{opt.short}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenLegal('data-security')}
                  className="inline-flex items-center gap-2 h-9 px-3.5 rounded-full border border-deep/12 dark:border-mint/20 bg-paper-soft/80 dark:bg-[#112B26] hover:text-forest dark:hover:text-mint hover:border-forest/35 dark:hover:border-mint/45 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 text-deep dark:text-mint fill-deep/12 dark:fill-mint/15" aria-hidden="true" />
                  <span>{uiCopy.contact}</span>
                </button>
              </div>
            </div>

            {/* Product Navigation */}
            <nav aria-label={uiCopy.footerNavAria} className="lg:col-span-2 flex flex-col gap-4">
              <h3 className="text-[15.5px] font-bold tracking-[-0.01em] text-deep dark:text-[#EAF5F0]">
                Product
              </h3>
              <ul className="flex flex-col gap-2.5 text-[14px] font-medium text-ink-muted dark:text-[#9FC2B6]">
                {(
                  [
                    { id: 'features', href: '#features', label: t.nav.features },
                    { id: 'premium', href: '#premium', label: t.nav.premium },
                    { id: 'privacy', href: '#privacy', label: t.nav.privacy },
                    { id: 'pricing', href: '#pricing', label: t.nav.pricing },
                    { id: 'faq', href: '#faq', label: 'FAQs' },
                  ] as const
                ).map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection(item.id);
                      }}
                      className="inline-block leading-snug underline-offset-4 decoration-forest/45 dark:decoration-mint/45 hover:underline hover:text-forest dark:hover:text-mint hover:translate-x-0.5 transition-all duration-150"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Legal & Policies */}
            <nav aria-label="Legal and policies" className="lg:col-span-3 flex flex-col gap-4">
              <h3 className="text-[15.5px] font-bold tracking-[-0.01em] text-deep dark:text-[#EAF5F0]">
                Legal
              </h3>
              <ul className="flex flex-col gap-2.5 text-[14px] font-medium text-ink-muted dark:text-[#9FC2B6]">
                {(
                  [
                    { doc: 'privacy', href: '/privacy/', label: t.footer.privacyPolicy },
                    {
                      doc: 'subscription-terms',
                      href: '/subscription-terms/',
                      label: 'Subscription & Purchase Terms',
                    },
                    {
                      doc: 'deletion',
                      href: '/account-deletion/',
                      label: 'Account & Data Deletion',
                    },
                  ] as const
                ).map((item) => (
                  <li key={item.doc}>
                    <a
                      href={lang === 'en' ? item.href : `/${lang}${item.href}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenLegal(item.doc);
                      }}
                      className="inline-block leading-snug underline-offset-4 decoration-forest/45 dark:decoration-mint/45 hover:underline hover:text-forest dark:hover:text-mint hover:translate-x-0.5 transition-all duration-150"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Trust & Documentation */}
            <nav aria-label="Trust and documentation" className="lg:col-span-3 flex flex-col gap-4">
              <h3 className="text-[15.5px] font-bold tracking-[-0.01em] text-deep dark:text-[#EAF5F0]">
                Trust &amp; Support
              </h3>
              <ul className="flex flex-col gap-2.5 text-[14px] font-medium text-ink-muted dark:text-[#9FC2B6]">
                {(
                  [
                    {
                      doc: 'data-security',
                      href: '/data-security/',
                      label: 'Data Security Statement',
                    },
                    {
                      doc: 'data-safety',
                      href: '/google-play-data-safety/',
                      label: 'Google Play Data Safety',
                    },
                  ] as const
                ).map((item) => (
                  <li key={item.doc}>
                    <a
                      href={lang === 'en' ? item.href : `/${lang}${item.href}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenLegal(item.doc);
                      }}
                      className="inline-block leading-snug underline-offset-4 decoration-forest/45 dark:decoration-mint/45 hover:underline hover:text-forest dark:hover:text-mint hover:translate-x-0.5 transition-all duration-150"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Bottom copyright */}
          <div className="mt-10 py-6 border-t border-deep/[0.08] dark:border-mint/14 flex items-center justify-center text-[13px] font-medium text-ink-muted dark:text-[#9FC2B6]">
            <p className="text-center">
              © {new Date().getFullYear()} ePaper Journal. All rights reserved.
            </p>
          </div>
        </ScrollReveal>
      </footer>
    </>
  );
}
