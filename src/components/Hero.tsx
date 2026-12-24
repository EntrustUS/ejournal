import React, { useEffect, useState } from 'react';
import { ArrowDown, Leaf } from 'lucide-react';
import { Lang, LocalizedStrings } from '../data/content';
import { GooglePlayBadge } from './BrandMark';
import { BotanicalSprig } from './IllustratedIcons';
import { Interactive3DCard, ParallaxLayer, ScrollDepthHero } from './ScrollMotion';

const HERO_IMG_ALT: Record<Lang, string> = {
  en: 'ePaper Journal mobile app Today dashboard showing Planner, Meetings, Conferences, Trips, Envelopes, and Mood modules',
  es: 'Panel Hoy de la app móvil ePaper Journal con los módulos Agenda, Reuniones, Conferencias, Viajes, Sobres y Mood',
  ja: 'プランナー・会議・カンファレンス・旅行・封筒家計簿・Moodモジュールを表示したePaper Journalモバイルアプリの「今日」ダッシュボード画面',
};

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
}

export function Hero({ t, lang }: { t: LocalizedStrings; lang: Lang }) {
  const isDefaultEn = t.hero.h1 === 'Your Life, Beautifully Organized.';
  const dashSplit = t.hero.h1.split('—');
  const line1 = isDefaultEn ? 'Your Life,' : (dashSplit[0]?.trim() ?? t.hero.h1);
  const line2 = isDefaultEn ? 'Beautifully Organized.' : (dashSplit[1]?.trim() ?? '');
  const totalChars = line1.length + line2.length;

  const [typedCount, setTypedCount] = useState<number>(() =>
    prefersReducedMotion() ? totalChars : 0
  );

  useEffect(() => {
    if (prefersReducedMotion()) {
      setTypedCount(totalChars);
      return;
    }

    setTypedCount(0);
    let current = 0;
    let timerId: number | undefined;

    const tick = () => {
      current += 1;
      setTypedCount(current);
      if (current >= totalChars) {
        return;
      }
      const pauseBeforeLine2 = current === line1.length && line2.length > 0;
      timerId = window.setTimeout(tick, pauseBeforeLine2 ? 320 : 55);
    };

    timerId = window.setTimeout(tick, 220);
    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [line1, line2, totalChars]);

  const typedLine1 = line1.slice(0, Math.min(typedCount, line1.length));
  const typedLine2 =
    line2 && typedCount > line1.length
      ? line2.slice(0, typedCount - line1.length)
      : '';

  return (
    <section
      id="top"
      className="hero-surface relative overflow-x-clip pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-[52px] lg:pb-[74px] transition-colors duration-300"
    >
      {/* Delicate organic wave layers sweeping continuously across the hero floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 2880 560"
          preserveAspectRatio="none"
          className="animate-hero-wave-1 absolute bottom-0 left-0 h-full w-[200%] max-w-none"
        >
          <path
            d="M0 290C360 220 540 370 900 285C1140 228 1280 245 1440 290C1800 220 1980 370 2340 285C2580 228 2720 245 2880 290V560H0Z"
            className="fill-[#CFEFE0] dark:fill-[#10322B]"
            opacity="0.58"
          />
        </svg>
        <svg
          viewBox="0 0 2880 560"
          preserveAspectRatio="none"
          className="animate-hero-wave-2 absolute bottom-0 left-0 h-full w-[200%] max-w-none"
        >
          <path
            d="M0 410C320 355 620 465 960 400C1180 358 1310 385 1440 410C1760 355 2060 465 2400 400C2620 358 2750 385 2880 410V560H0Z"
            className="fill-[#BFE8D4] dark:fill-[#0C2721]"
            opacity="0.55"
          />
        </svg>
        <svg
          viewBox="0 0 2880 560"
          preserveAspectRatio="none"
          className="animate-hero-wave-3 absolute bottom-0 left-0 h-full w-[200%] max-w-none"
        >
          <path
            d="M0 482C360 442 720 518 1080 476C1260 455 1360 470 1440 482C1800 442 2160 518 2520 476C2700 455 2800 470 2880 482V560H0Z"
            className="fill-[#FFFFFF] dark:fill-[#081A17]"
          />
        </svg>
      </div>

      {/* Soft ambient mint radiance behind phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[6%] h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] rounded-full bg-mint/40 dark:bg-forest/30 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10 xl:px-14">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left copy column */}
          <div className="lg:col-span-6 animate-fade-up lg:pb-6">
            <span className="inline-flex items-center rounded-full bg-mint/80 dark:bg-forest/70 px-3.5 sm:px-4.5 py-1.5 text-[12.5px] sm:text-[14.5px] font-bold text-ink dark:text-mint tracking-[-0.01em] mb-4 sm:mb-5 max-w-full leading-snug">
              {t.hero.eyebrow}
            </span>

            <h1
              className={`relative font-editorial font-extrabold text-ink dark:text-[#F4FAF7] ${
                isDefaultEn
                  ? 'text-[clamp(26px,7.5vw,46px)] sm:text-[48px] md:text-[52px] lg:text-[40px] xl:text-[50px] 2xl:text-[55px] leading-[1.08] tracking-[-0.024em]'
                  : 'text-[32px] min-[390px]:text-[36px] sm:text-[48px] lg:text-[44px] xl:text-[54px] 2xl:text-[58px] leading-[1.08] tracking-[-0.025em]'
              }`}
            >
              <span className="sr-only">{t.hero.h1}</span>
              {/* Reserve final dimensions to prevent layout shift while typing */}
              <span aria-hidden="true" className="invisible block select-none pointer-events-none">
                <span className={`block ${isDefaultEn ? 'sm:whitespace-nowrap' : ''}`}>{line1}</span>
                {line2 && (
                  <span
                    className={`block pb-1 ${
                      isDefaultEn ? 'sm:whitespace-nowrap' : 'mt-1'
                    }`}
                  >
                    {line2}
                  </span>
                )}
              </span>
              {/* Visible typed headline */}
              <span aria-hidden="true" className="absolute inset-0 block">
                <span className={`block ${isDefaultEn ? 'sm:whitespace-nowrap' : ''}`}>
                  {typedLine1}
                </span>
                {line2 && (
                  <span
                    className={`block pb-1 ${
                      isDefaultEn ? 'sm:whitespace-nowrap' : 'mt-1'
                    }`}
                  >
                    <span className="bg-gradient-to-r from-[#F2845C] via-[#EA754B] to-[#D96038] bg-clip-text text-transparent">
                      {typedLine2}
                    </span>
                  </span>
                )}
              </span>
            </h1>

            {isDefaultEn ? (
              <p className="mt-4 sm:mt-5 max-w-[610px] text-[15.5px] sm:text-[17.5px] xl:text-[18px] leading-[1.6] font-semibold text-ink/85 dark:text-[#CBE5DC]">
                Plan your day, log your mood, keep notes and never miss a reminder.
                <br className="hidden sm:block" /> Everything stays encrypted on your phone. No cloud. No ads. No tracking.
              </p>
            ) : (
              <p className="mt-4 sm:mt-5 max-w-[610px] text-[15.5px] sm:text-[17.5px] xl:text-[18px] leading-[1.6] font-semibold text-ink/85 dark:text-[#CBE5DC]">
                {t.hero.sub}
              </p>
            )}

            <div className="mt-6 sm:mt-7">
              <div className="inline-grid grid-cols-1 auto-rows-fr min-[520px]:grid-cols-2 items-stretch gap-3.5 max-w-full">
                <GooglePlayBadge
                  medium="hero"
                  size="md"
                  topText={t.hero.playTop}
                  mainText={t.hero.playMain}
                  className="w-full h-full justify-center"
                />
                <a
                  href="#features"
                  className="w-full h-full inline-flex items-center justify-center gap-2 rounded-[11px] border border-forest/45 dark:border-mint/35 bg-white/60 dark:bg-[#11312B]/80 backdrop-blur-xs px-4 sm:px-5 py-2.5 text-[14.5px] sm:text-[15.5px] font-bold text-ink dark:text-[#EDF7F3] hover:bg-white dark:hover:bg-[#173E36] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <p className="mt-5 sm:mt-6 inline-flex items-start sm:items-center gap-2 text-[13.5px] sm:text-[14.5px] font-semibold text-ink/85 dark:text-[#CBE5DC] leading-snug">
              <Leaf className="h-4.5 w-4.5 mt-0.5 sm:mt-0 text-forest dark:text-mint fill-mint shrink-0" aria-hidden="true" />
              <span>{t.hero.micro}</span>
            </p>
          </div>

          {/* Right focal column: bounded 3D depth stage keeping phone + paper cards + sprigs aligned at every viewport */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-end perspective-scene">
            <div className="relative flex items-center justify-center lg:justify-end w-full max-w-[340px] min-[420px]:max-w-[400px] sm:max-w-[500px] lg:max-w-[500px] xl:max-w-[540px] min-h-[430px] min-[420px]:min-h-[480px] sm:min-h-[540px] lg:min-h-[470px] xl:min-h-[500px]">
              {/* Large soft pale-mint circular backdrop strictly behind phone (z-0) */}
              <ParallaxLayer
                speed={14}
                horizontal={0}
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:left-auto lg:translate-x-0 lg:right-4 z-0"
              >
                <div
                  aria-hidden="true"
                  className="h-[270px] w-[270px] min-[420px]:h-[320px] min-[420px]:w-[320px] sm:h-[400px] sm:w-[400px] lg:h-[370px] lg:w-[370px] xl:h-[405px] xl:w-[405px] rounded-full bg-gradient-to-br from-[#BCEAD6] via-[#D8F3E8] to-[#B6E6D1] dark:from-[#0E4D40] dark:via-[#145C4D] dark:to-[#0A3B31] opacity-92"
                />
              </ParallaxLayer>

              {/* Tilted lined paper note card left side */}
              <ParallaxLayer
                speed={32}
                horizontal={-18}
                rotate={-8}
                rotateX={12}
                rotateY={18}
                className="pointer-events-none hidden sm:block absolute left-2 lg:left-6 bottom-[64px] lg:bottom-[44px] -rotate-[11deg] w-[144px] lg:w-[132px] xl:w-[144px] h-[118px] lg:h-[108px] xl:h-[118px] rounded-[12px] bg-[#FCFCFA] dark:bg-[#12332C] shadow-[0_14px_30px_-14px_rgba(9,67,56,0.24)] border border-deep/[0.06] dark:border-mint/15 px-4 py-4 z-0"
              >
                <div className="space-y-3 pt-1">
                  <div className="h-[2px] w-full rounded bg-[#CBDAD3] dark:bg-mint/25" />
                  <div className="h-[2px] w-[92%] rounded bg-[#CBDAD3] dark:bg-mint/25" />
                  <div className="h-[2px] w-full rounded bg-[#CBDAD3] dark:bg-mint/25" />
                  <div className="h-[2px] w-[82%] rounded bg-[#CBDAD3] dark:bg-mint/25" />
                  <div className="h-[2px] w-[88%] rounded bg-[#CBDAD3] dark:bg-mint/25" />
                </div>
              </ParallaxLayer>

              {/* Tilted lined paper note card right side — positioned upper-mid right so it clears the lower sprig cleanly */}
              <ParallaxLayer
                speed={-28}
                horizontal={18}
                rotate={9}
                rotateX={-10}
                rotateY={-18}
                className="pointer-events-none hidden sm:block absolute -right-4 sm:-right-5 lg:-right-7 top-[128px] sm:top-[144px] rotate-[15deg] w-[132px] xl:w-[142px] h-[110px] xl:h-[118px] rounded-[12px] bg-[#FCFCFA] dark:bg-[#12332C] shadow-[0_14px_30px_-14px_rgba(9,67,56,0.22)] border border-deep/[0.06] dark:border-mint/15 px-3.5 py-4 z-0"
              >
                <div className="space-y-3 pt-1">
                  <div className="h-[2px] w-[85%] rounded bg-[#CBDAD3] dark:bg-mint/25" />
                  <div className="h-[2px] w-full rounded bg-[#CBDAD3] dark:bg-mint/25" />
                  <div className="h-[2px] w-[72%] rounded bg-[#CBDAD3] dark:bg-mint/25" />
                  <div className="h-[2px] w-[90%] rounded bg-[#CBDAD3] dark:bg-mint/25" />
                </div>
              </ParallaxLayer>

              {/* Botanical green leaf sprig behind left edge of phone */}
              <ParallaxLayer
                speed={32}
                horizontal={-12}
                rotate={-5}
                className="pointer-events-none absolute -left-2 sm:left-2 top-[34px] sm:top-[52px] w-[112px] min-[420px]:w-[138px] sm:w-[190px] xl:w-[205px] z-0"
              >
                <BotanicalSprig />
              </ParallaxLayer>

              {/* Botanical green leaf sprig emerging behind lower-right phone edge */}
              <ParallaxLayer
                speed={-26}
                horizontal={12}
                rotate={6}
                className="pointer-events-none absolute -right-5 sm:-right-7 lg:-right-9 bottom-[8px] sm:bottom-[14px] w-[110px] min-[420px]:w-[134px] sm:w-[172px] xl:w-[186px] z-0"
              >
                <BotanicalSprig flip />
              </ParallaxLayer>

              {/* Cute 3-ray accent burst radiating cleanly outside phone top-right corner */}
              <ParallaxLayer
                speed={-18}
                rotate={10}
                className="pointer-events-none absolute -right-1 sm:right-0 lg:-right-2 -top-1 sm:top-0 z-0"
              >
                <svg
                  viewBox="0 0 56 56"
                  fill="none"
                  aria-hidden="true"
                  className="h-10 w-10 sm:h-12 sm:w-12 text-forest/70 dark:text-mint/80"
                >
                  <path d="M12 24L22 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                  <path d="M21 31L40 16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                  <path d="M29 38L47 32" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </ParallaxLayer>

              {/* Dimensional tilted smartphone displaying the real mobile app dashboard screen */}
              <ScrollDepthHero className="relative z-10 lg:mr-10 xl:mr-14">
                <div className="rotate-[5deg] sm:rotate-[8deg] hover:rotate-[5deg] transition-transform duration-500 ease-out">
                  <Interactive3DCard maxTilt={7} sheen={true} className="rounded-[34px] sm:rounded-[42px]">
                    {/* Outer metallic chamfered chassis for 3D side edge */}
                    <div className="relative rounded-[34px] sm:rounded-[42px] bg-gradient-to-br from-[#6C7774] via-[#414C49] to-[#8C9995] p-[2px] pr-[5px] pb-[5px] sm:pr-[6px] sm:pb-[6px] shadow-[0_38px_72px_-24px_rgba(9,45,38,0.48),0_16px_32px_-12px_rgba(9,45,38,0.3)]">
                      {/* Black glass bezel */}
                      <div className="w-[228px] min-[400px]:w-[248px] sm:w-[278px] lg:w-[236px] xl:w-[254px] rounded-[32px] sm:rounded-[40px] bg-[#141A18] p-[7px] sm:p-[8px]">
                        <div className="rounded-[26px] sm:rounded-[32px] bg-white overflow-hidden scroll-glass-sweep">
                          {/* Classic notch + status bar seamless with screenshot header */}
                          <div className="relative flex items-center justify-between bg-white px-4 sm:px-5 pt-2 pb-1">
                            <span className="text-[9.5px] sm:text-[10px] font-bold text-[#102A24]/75 tabular-nums w-8">9:41</span>
                            <div
                              className="h-[15px] sm:h-[18px] w-[86px] sm:w-[100px] rounded-b-[11px] sm:rounded-b-[13px] rounded-t-[4px] bg-[#141A18] -mt-2 flex items-center justify-center gap-2"
                              aria-hidden="true"
                            >
                              <span className="h-[3px] w-7 sm:w-8 rounded-full bg-white/18" />
                              <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#1E3B4A] ring-1 ring-white/15" />
                            </div>
                            <div className="flex items-center justify-end gap-1 w-8" aria-hidden="true">
                              <span className="flex items-end gap-[1.5px] h-2">
                                <span className="w-[2px] h-[3px] rounded-full bg-[#102A24]/65" />
                                <span className="w-[2px] h-[5px] rounded-full bg-[#102A24]/65" />
                                <span className="w-[2px] h-[7px] rounded-full bg-[#102A24]/65" />
                              </span>
                              <span className="inline-block h-2 w-3.5 rounded-[2px] border border-[#102A24]/55 relative">
                                <span className="absolute inset-[1px] right-[2px] bg-[#102A24]/75 rounded-[1px]" />
                              </span>
                            </div>
                          </div>

                          {/* Original mobile app dashboard screen */}
                          <picture>
                            <source
                              type="image/webp"
                              srcSet="/assets/aistudio/mobile-app-dashboard-screen_fd704365-540w.webp 540w, /assets/aistudio/mobile-app-dashboard-screen_fd704365.webp 1079w"
                              sizes="(max-width: 640px) 280px, 340px"
                            />
                            <img
                              src="/assets/aistudio/mobile-app-dashboard-screen_fd704365.jpg"
                              alt={HERO_IMG_ALT[lang]}
                              width={1079}
                              height={2242}
                              loading="eager"
                              fetchPriority="high"
                              decoding="async"
                              className="block w-full h-auto select-none pointer-events-none dark:brightness-[0.96] transition-[filter] duration-300"
                            />
                          </picture>
                        </div>
                      </div>
                    </div>
                  </Interactive3DCard>
                </div>
              </ScrollDepthHero>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
