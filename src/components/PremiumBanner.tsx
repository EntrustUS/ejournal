import React, { useState } from 'react';
import { ArrowRight, Check, Lock, Share2, Sparkles, Smartphone } from 'lucide-react';
import {
  APP_THEMES,
  Lang,
  LocalizedStrings,
  PAPER_STYLES,
} from '../data/content';
import {
  Interactive3DCard,
  ParallaxLayer,
  ScrollReveal,
  ScrollScaleFrame,
  ScrollTextDepth,
} from './ScrollMotion';

interface PremiumBannerProps {
  t: LocalizedStrings;
  lang: Lang;
  onGoToPricing: () => void;
}

type CraftTabId = 'paper' | 'themes' | 'mood' | 'extras';

interface CraftCopy {
  badge: string;
  heading: string;
  subtitle: string;
  cta: string;
  tabs: { id: CraftTabId; label: string; stat: string }[];
  paperLabel: string;
  themesLabel: string;
  moodTitle: string;
  moodSub: string;
  moodChoices: { label: string; level: number; haiku: string[] }[];
  widgetTitle: string;
  widgetName: string;
  pinToggle: string;
  pinHidden: string;
  pinVisible: string;
  shortcuts: { title: string; desc: string }[];
}

const CRAFT_COPY: Record<Lang, CraftCopy> = {
  en: {
    badge: 'Tactile craft · 7-day free trial',
    heading: 'Feels like real paper. Built for everyday calm.',
    subtitle:
      'Switch between 22 paper textures, adapt 10+ calm themes to your eyes, log 53 moods on an ensō ring, and capture thoughts straight from home-screen widgets.',
    cta: 'Start 7-day free trial',
    tabs: [
      { id: 'paper', label: 'Paper Styles', stat: '22 textures' },
      { id: 'themes', label: 'Themes', stat: '10+ themes' },
      { id: 'mood', label: 'Mood & Haiku', stat: '53 moods' },
      { id: 'extras', label: 'Phone Extras', stat: 'Widgets & share' },
    ],
    paperLabel: 'Tap any paper texture to preview',
    themesLabel: 'Tap any theme colourway',
    moodTitle: 'Ensō mood intensity',
    moodSub: 'Morning & evening pages in prose or 5-7-5 haiku',
    moodChoices: [
      {
        label: 'Calm',
        level: 78,
        haiku: ['Soft mist on the glass', 'Warm tea beside quiet pages', 'Mind settles like snow'],
      },
      {
        label: 'Grateful',
        level: 92,
        haiku: ['Golden afternoon', 'Three small wins inked on Kraft pad', 'Enough for today'],
      },
      {
        label: 'Reflective',
        level: 64,
        haiku: ['Evening bell fades out', 'Tomorrow stays a fresh page', 'Rest comes without noise'],
      },
    ],
    widgetTitle: 'Today home-screen widget',
    widgetName: 'Today · ePaper Journal',
    pinToggle: 'PIN privacy mode',
    pinHidden: 'Hidden behind PIN: 4 tasks · 1 mood log',
    pinVisible: 'Finish reading notes · 8 glasses water · Calm mood',
    shortcuts: [
      { title: 'App-icon shortcut', desc: 'Long-press icon → "Write a note"' },
      { title: 'Share sheet capture', desc: 'Send text from any app into Paper Notes' },
    ],
  },
  es: {
    badge: 'Diseño táctil · Prueba de 7 días',
    heading: 'Se siente como papel real. Pensada para tu día.',
    subtitle:
      'Elige entre 22 texturas de papel, adapta más de 10 temas a tu vista, registra 53 estados de ánimo en un anillo ensō y escribe desde widgets en tu pantalla.',
    cta: 'Probar 7 días gratis',
    tabs: [
      { id: 'paper', label: 'Papeles', stat: '22 texturas' },
      { id: 'themes', label: 'Temas', stat: '10+ temas' },
      { id: 'mood', label: 'Ánimo y Haiku', stat: '53 emociones' },
      { id: 'extras', label: 'Extras móviles', stat: 'Widgets y atajos' },
    ],
    paperLabel: 'Toca un estilo de papel para probar',
    themesLabel: 'Toca una paleta de color',
    moodTitle: 'Intensidad en anillo ensō',
    moodSub: 'Páginas de mañana y noche en prosa o haiku',
    moodChoices: [
      {
        label: 'Calma',
        level: 78,
        haiku: ['Lluvia en el cristal', 'Té tibio junto al cuaderno', 'La mente descansa'],
      },
      {
        label: 'Agradecido',
        level: 92,
        haiku: ['Luz de tarde clara', 'Tres logros en papel kraft', 'Hoy fue suficiente'],
      },
      {
        label: 'Reflexivo',
        level: 64,
        haiku: ['Cae la tarde en paz', 'Mañana es página nueva', 'Silencio al dormir'],
      },
    ],
    widgetTitle: 'Widget "Hoy" en inicio',
    widgetName: 'Hoy · ePaper Journal',
    pinToggle: 'Modo privado con PIN',
    pinHidden: 'Protegido con PIN: 4 tareas · 1 registro',
    pinVisible: 'Repasar notas · 8 vasos de agua · Ánimo en calma',
    shortcuts: [
      { title: 'Atajo en icono', desc: 'Mantén pulsado → "Escribir una nota"' },
      { title: 'Compartir directo', desc: 'Envía texto de cualquier app a Notas en papel' },
    ],
  },
  ja: {
    badge: '手触りのある設計 · 7日間無料お試し',
    heading: '本物の紙のような心地よさ。毎日を穏やかに。',
    subtitle:
      '22種類の紙質感、目に優しい10種類以上のテーマ、円相リングでの53種類の気分記録、ホーム画面ウィジェットからの素早いメモをひとつに。',
    cta: '7日間無料で試す',
    tabs: [
      { id: 'paper', label: '紙の質感', stat: '22種類' },
      { id: 'themes', label: 'テーマ', stat: '10種類+' },
      { id: 'mood', label: '気分・俳句', stat: '53種類の気分' },
      { id: 'extras', label: '便利機能', stat: 'ウィジェット等' },
    ],
    paperLabel: 'タップして紙の質感を切り替え',
    themesLabel: 'テーマカラーを選ぶ',
    moodTitle: '円相（エンソウ）気分リング',
    moodSub: '朝・夜の日記を文章や五・七・五の俳句で記録',
    moodChoices: [
      {
        label: '穏やか',
        level: 78,
        haiku: ['朝の雨音', 'ノートを開く静かな時間', '深呼吸ひとつ'],
      },
      {
        label: '感謝',
        level: 92,
        haiku: ['夕暮れの光', 'クラフト紙に小さな喜び', '今日にありがとう'],
      },
      {
        label: '内省',
        level: 64,
        haiku: ['夜の静けさ', '明日は新しい白紙から', '心を休める'],
      },
    ],
    widgetTitle: '「今日」ホーム画面ウィジェット',
    widgetName: '今日 · ePaper Journal',
    pinToggle: 'PINプライバシー保護',
    pinHidden: 'PIN保護中：タスク4件・気分記録1件',
    pinVisible: '読書メモを整理 · 水8杯 · 穏やかな気分',
    shortcuts: [
      { title: 'アプリアイコン長押し', desc: '「ノートを書く」へダイレクト起動' },
      { title: '共有メニュー連携', desc: '他アプリのテキストを直接ノートへ保存' },
    ],
  },
};

export function PremiumBanner({ t, lang, onGoToPricing }: PremiumBannerProps) {
  const copy = CRAFT_COPY[lang];
  const [activeTab, setActiveTab] = useState<CraftTabId>('paper');
  const [paperIndex, setPaperIndex] = useState(0);
  const [themeIndex, setThemeIndex] = useState(0);
  const [moodIndex, setMoodIndex] = useState(0);
  const [pinMasked, setPinMasked] = useState(true);

  const previewPapers = PAPER_STYLES.slice(0, 6);
  const previewThemes = APP_THEMES.slice(0, 6);
  const activePaper = previewPapers[paperIndex] ?? previewPapers[0];
  const activeTheme = previewThemes[themeIndex] ?? previewThemes[0];
  const activeMood = copy.moodChoices[moodIndex] ?? copy.moodChoices[0];

  const ringCircumference = 2 * Math.PI * 36;
  const ringDashOffset = ringCircumference * (1 - activeMood.level / 100);

  return (
    <section
      id="premium"
      aria-labelledby="craft-heading"
      className="bg-paper dark:bg-[#081A17] py-6 sm:py-8 scroll-mt-24 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10 perspective-scene">
        <ScrollReveal variant="tilt-up">
          <ScrollScaleFrame rounded="rounded-[26px] sm:rounded-[30px]" tiltY={2.5}>
            <div className="mint-banner-surface relative overflow-hidden rounded-[26px] sm:rounded-[30px] border border-deep/[0.06] dark:border-mint/18 px-5 py-7 sm:px-9 sm:py-10 lg:px-10 xl:px-14 lg:py-11">
              {/* Subtle organic background wave shapes with gentle parallax */}
              <ParallaxLayer
                speed={16}
                horizontal={-14}
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <svg
                  viewBox="0 0 1100 260"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="h-full w-full opacity-80"
                >
                  <path
                    d="M680 260C790 190 940 105 1100 72V260H680Z"
                    className="fill-[#C4E8D7] dark:fill-[#15453B] transition-colors duration-200"
                    opacity="0.58"
                  />
                  <path
                    d="M0 212C160 172 300 226 460 188V260H0V212Z"
                    className="fill-[#CBEBD9] dark:fill-[#123A32] transition-colors duration-200"
                    opacity="0.42"
                  />
                </svg>
              </ParallaxLayer>

              <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-8 xl:gap-10">
                {/* Left text block */}
                <div className="lg:col-span-5">
                  <ScrollTextDepth direction="left">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/85 dark:bg-forest/80 px-4 py-1 text-[13px] sm:text-[13.5px] font-bold text-ink dark:text-mint mb-3.5 sm:mb-4">
                      <Sparkles className="h-3.5 w-3.5 text-forest dark:text-mint" aria-hidden="true" />
                      <span>{copy.badge}</span>
                    </span>
                    <h2
                      id="craft-heading"
                      className="font-editorial text-[27px] min-[400px]:text-[30px] sm:text-[34px] lg:text-[32px] xl:text-[38px] font-extrabold leading-[1.09] tracking-[-0.02em] text-ink dark:text-[#F2F9F6] text-balance"
                    >
                      {copy.heading}
                    </h2>
                    <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.54] font-semibold text-ink/80 dark:text-[#B9DDD1] max-w-[440px]">
                      {copy.subtitle}
                    </p>
                  </ScrollTextDepth>

                  <a
                    href="#pricing"
                    onClick={(e) => {
                      e.preventDefault();
                      onGoToPricing();
                    }}
                    className="mt-6 min-h-[44px] inline-flex items-center gap-2 rounded-full bg-forest hover:bg-ink dark:hover:bg-mint dark:hover:text-ink text-white px-6.5 py-2.5 text-[15px] font-bold transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_20px_-8px_rgba(14,107,94,0.45)] cursor-pointer whitespace-nowrap"
                  >
                    <span>{copy.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                {/* Right interactive Craft & Tactile Preview surface */}
                <div className="lg:col-span-7 perspective-scene">
                  <Interactive3DCard maxTilt={5} sheen={true} className="rounded-[24px]">
                    <div className="rounded-[24px] bg-white/96 dark:bg-[#0B201C] border border-deep/10 dark:border-mint/18 p-4 sm:p-5 xl:p-6 tile-shadow">
                      {/* 4 switcher tabs */}
                      <div
                        role="tablist"
                        aria-label={t.nav.premium}
                        className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                      >
                        {copy.tabs.map((tab) => {
                          const selected = activeTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              onClick={() => setActiveTab(tab.id)}
                              className={`rounded-xl px-3 py-2 text-left transition-all cursor-pointer border ${
                                selected
                                  ? 'bg-forest text-white border-forest dark:border-mint/30 shadow-xs'
                                  : 'bg-paper-soft dark:bg-[#112C26] text-ink dark:text-[#EAF5F0] border-deep/8 dark:border-mint/14 hover:border-forest/30 dark:hover:border-mint/40'
                              }`}
                            >
                              <span className="block text-[13px] font-extrabold leading-tight truncate">
                                {tab.label}
                              </span>
                              <span
                                className={`block text-[11px] font-semibold mt-0.5 truncate ${
                                  selected ? 'text-mint' : 'text-ink-muted dark:text-[#9FC2B6]'
                                }`}
                              >
                                {tab.stat}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Interactive preview stage */}
                      <div className="mt-4 rounded-2xl border border-deep/8 dark:border-mint/14 bg-[#FAFDFB] dark:bg-[#081A17] p-4 sm:p-5 min-h-[214px] flex flex-col justify-between">
                        {activeTab === 'paper' && (
                          <div className="space-y-3.5 animate-fade-up">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[12px] font-bold text-ink-muted dark:text-[#9FC2B6]">
                                {copy.paperLabel}
                              </span>
                              <span className="text-[12px] font-extrabold text-forest dark:text-mint">
                                {activePaper.name}
                              </span>
                            </div>

                            {/* Live ruled/dot/blueprint miniature paper sheet */}
                            <div
                              className="relative overflow-hidden rounded-xl border border-deep/12 p-4 transition-colors duration-300"
                              style={{
                                backgroundColor: activePaper.bg,
                                color: activePaper.ink,
                                backgroundImage:
                                  activePaper.pattern === 'dot'
                                    ? `radial-gradient(${activePaper.line} 1.4px, transparent 1.4px)`
                                    : activePaper.pattern === 'grid' || activePaper.pattern === 'blueprint'
                                      ? `linear-gradient(${activePaper.line} 1px, transparent 1px), linear-gradient(90deg, ${activePaper.line} 1px, transparent 1px)`
                                      : `repeating-linear-gradient(0deg, transparent, transparent 22px, ${activePaper.line} 23px)`,
                                backgroundSize:
                                  activePaper.pattern === 'dot' ||
                                  activePaper.pattern === 'grid' ||
                                  activePaper.pattern === 'blueprint'
                                    ? '16px 16px'
                                    : undefined,
                              }}
                            >
                              {activePaper.pattern === 'cornell' && (
                                <div
                                  aria-hidden="true"
                                  className="absolute inset-y-0 left-10 w-px bg-coral/55"
                                />
                              )}
                              <div className={activePaper.pattern === 'cornell' ? 'pl-9' : ''}>
                                <p className="font-editorial text-[16px] font-extrabold leading-snug">
                                  {activePaper.sampleTitle}
                                </p>
                                <p className="mt-1 text-[13.5px] font-semibold opacity-85">
                                  {activePaper.sampleLine}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {previewPapers.map((p, idx) => (
                                <button
                                  key={p.id}
                                  type="button"
                                  onClick={() => setPaperIndex(idx)}
                                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-bold transition-all cursor-pointer border ${
                                    idx === paperIndex
                                      ? 'border-forest bg-forest text-white dark:border-mint/35'
                                      : 'border-deep/12 dark:border-mint/18 bg-white dark:bg-[#102B25] text-ink dark:text-[#EAF5F0] hover:border-forest/40 dark:hover:border-mint/45'
                                  }`}
                                >
                                  <span
                                    className="h-3 w-3 rounded-full border border-black/15 dark:border-white/20 shrink-0"
                                    style={{ backgroundColor: p.bg }}
                                    aria-hidden="true"
                                  />
                                  <span>{p.name}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {activeTab === 'themes' && (
                          <div className="space-y-3.5 animate-fade-up">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[12px] font-bold text-ink-muted dark:text-[#9FC2B6]">
                                {copy.themesLabel}
                              </span>
                              <span className="text-[12px] font-extrabold text-forest dark:text-mint">
                                {activeTheme.name}
                                {activeTheme.isAccessible ? ' · Atkinson Hyperlegible' : ''}
                              </span>
                            </div>

                            <div
                              className="rounded-xl p-4 transition-colors duration-300 border"
                              style={{
                                backgroundColor: activeTheme.bg,
                                color: activeTheme.text,
                                borderColor: activeTheme.border,
                                fontFamily: activeTheme.isAccessible
                                  ? 'var(--font-accessible)'
                                  : undefined,
                              }}
                            >
                              <div className="flex items-center justify-between gap-3">
                                <div>
                                  <p className="font-editorial text-[16px] font-extrabold">
                                    Good morning!
                                  </p>
                                  <p
                                    className="text-[13px] font-semibold mt-0.5"
                                    style={{ color: activeTheme.muted }}
                                  >
                                    3 tasks planned · Streak day 7
                                  </p>
                                </div>
                                <span
                                  className="rounded-full px-3 py-1 text-[11.5px] font-extrabold shrink-0"
                                  style={{
                                    backgroundColor: activeTheme.accent,
                                    color: activeTheme.accentText,
                                  }}
                                >
                                  {activeTheme.name}
                                </span>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {previewThemes.map((th, idx) => (
                                <button
                                  key={th.id}
                                  type="button"
                                  onClick={() => setThemeIndex(idx)}
                                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-bold transition-all cursor-pointer border ${
                                    idx === themeIndex
                                      ? 'border-forest bg-forest text-white dark:border-mint/35'
                                      : 'border-deep/12 dark:border-mint/18 bg-white dark:bg-[#102B25] text-ink dark:text-[#EAF5F0] hover:border-forest/40 dark:hover:border-mint/45'
                                  }`}
                                >
                                  <span
                                    className="h-3 w-3 rounded-full border border-black/20 dark:border-white/25 shrink-0"
                                    style={{ backgroundColor: th.swatch }}
                                    aria-hidden="true"
                                  />
                                  <span>{th.name}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {activeTab === 'mood' && (
                          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 animate-fade-up my-auto">
                            <div className="flex items-center gap-4">
                              <div className="relative h-22 w-22 shrink-0 flex items-center justify-center">
                                <svg viewBox="0 0 88 88" className="h-22 w-22 -rotate-90">
                                  <circle
                                    cx="44"
                                    cy="44"
                                    r="36"
                                    fill="none"
                                    className="stroke-[#0E6B5E]/14 dark:stroke-mint/16"
                                    strokeWidth="7"
                                  />
                                  <circle
                                    cx="44"
                                    cy="44"
                                    r="36"
                                    fill="none"
                                    strokeWidth="7"
                                    strokeLinecap="round"
                                    strokeDasharray={ringCircumference}
                                    strokeDashoffset={ringDashOffset}
                                    className="stroke-forest dark:stroke-mint transition-all duration-500"
                                  />
                                </svg>
                                <span className="absolute font-editorial text-[15px] font-extrabold text-ink dark:text-[#F2F9F6] tabular-nums">
                                  {activeMood.level}%
                                </span>
                              </div>
                              <div>
                                <p className="text-[12px] font-extrabold text-forest dark:text-mint">
                                  {copy.moodTitle}
                                </p>
                                <p className="mt-0.5 text-[13px] font-semibold text-ink-muted dark:text-[#A9CCC1] max-w-[230px]">
                                  {copy.moodSub}
                                </p>
                                <div className="mt-2.5 flex flex-wrap gap-1.5">
                                  {copy.moodChoices.map((m, idx) => (
                                    <button
                                      key={m.label}
                                      type="button"
                                      onClick={() => setMoodIndex(idx)}
                                      className={`rounded-full px-3 py-1 text-[11.5px] font-bold cursor-pointer transition-colors ${
                                        idx === moodIndex
                                          ? 'bg-forest text-white'
                                          : 'bg-white dark:bg-[#102B25] border border-deep/12 dark:border-mint/18 text-ink dark:text-[#EAF5F0] hover:border-forest/40 dark:hover:border-mint/45'
                                      }`}
                                    >
                                      {m.label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div className="w-full sm:w-auto rounded-xl bg-white dark:bg-[#102B25] border border-deep/10 dark:border-mint/16 px-4 py-3 text-[13px] italic font-semibold text-ink/85 dark:text-[#EAF5F0] leading-[1.55]">
                              {activeMood.haiku.map((line) => (
                                <p key={line}>{line}</p>
                              ))}
                            </div>
                          </div>
                        )}

                        {activeTab === 'extras' && (
                          <div className="space-y-3 animate-fade-up my-auto">
                            <div className="rounded-xl bg-white dark:bg-[#102B25] border border-deep/10 dark:border-mint/16 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <Smartphone className="h-4 w-4 text-forest dark:text-mint shrink-0" aria-hidden="true" />
                                  <span className="text-[13px] font-extrabold text-ink dark:text-[#F2F9F6]">
                                    {copy.widgetName}
                                  </span>
                                </div>
                                <p className="mt-1 text-[12.5px] font-semibold text-ink-muted dark:text-[#A9CCC1]">
                                  {pinMasked ? copy.pinHidden : copy.pinVisible}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => setPinMasked((v) => !v)}
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-bold cursor-pointer shrink-0 border transition-colors ${
                                  pinMasked
                                    ? 'bg-mint-wash dark:bg-forest/65 border-forest/30 dark:border-mint/35 text-forest dark:text-mint'
                                    : 'bg-paper-soft dark:bg-[#13332C] border-deep/12 dark:border-mint/16 text-ink dark:text-[#EAF5F0]'
                                }`}
                              >
                                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{copy.pinToggle}</span>
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {copy.shortcuts.map((item, idx) => (
                                <div
                                  key={item.title}
                                  className="rounded-xl bg-white dark:bg-[#102B25] border border-deep/10 dark:border-mint/16 px-3.5 py-2.5 flex items-start gap-2.5"
                                >
                                  <span className="mt-0.5 rounded-lg bg-mint-wash dark:bg-[#173D35] p-1.5 text-forest dark:text-mint shrink-0">
                                    {idx === 0 ? (
                                      <Check className="h-3.5 w-3.5 stroke-[2.6]" aria-hidden="true" />
                                    ) : (
                                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    )}
                                  </span>
                                  <div>
                                    <p className="text-[12.5px] font-extrabold text-ink dark:text-[#F2F9F6]">
                                      {item.title}
                                    </p>
                                    <p className="text-[11.5px] font-semibold text-ink-muted dark:text-[#A9CCC1]">
                                      {item.desc}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </Interactive3DCard>
                </div>
              </div>
            </div>
          </ScrollScaleFrame>
        </ScrollReveal>
      </div>
    </section>
  );
}
