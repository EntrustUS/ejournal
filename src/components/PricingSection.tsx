import React from 'react';
import { Calendar, Check, Crown, Sparkles } from 'lucide-react';
import { Lang, LocalizedStrings, playStoreUrl } from '../data/content';
import {
  Interactive3DCard,
  ScrollFanCard,
  ScrollFloatingPoly,
  ScrollHairlineProgress,
  ScrollReveal,
  ScrollTextDepth,
} from './ScrollMotion';

interface PricingSectionProps {
  t: LocalizedStrings;
  lang: Lang;
}

const SECTION_COPY: Record<
  Lang,
  {
    kicker: string;
    subtitle: string;
    highlights: [string, string, string];
  }
> = {
  en: {
    kicker: 'Simple & honest pricing',
    subtitle:
      'All 11 modules, 22 paper styles, themes, encrypted local backups, and JSON export are paid features — explore everything free for 7 days with no credit card required.',
    highlights: [
      '7-day free trial included',
      'No card required',
      'All 11 modules unlocked',
    ],
  },
  es: {
    kicker: 'Precios claros y justos',
    subtitle:
      'Los 11 módulos, 22 estilos de papel, temas, copias cifradas y exportación JSON son funciones de pago: pruébalo todo gratis durante 7 días sin tarjeta.',
    highlights: [
      'Prueba de 7 días incluida',
      'Sin tarjeta requerida',
      'Todos los 11 módulos',
    ],
  },
  ja: {
    kicker: 'シンプルで明確な料金プラン',
    subtitle:
      '全11モジュール、22種類の紙質感、テーマ、暗号化バックアップ、JSON書き出しはすべて有料機能です。クレジットカード不要で7日間すべての機能を無料体験できます。',
    highlights: [
      '7日間無料お試し付き',
      'クレジットカード不要',
      '全11モジュール利用可能',
    ],
  },
};

export function PricingSection({ t, lang }: PricingSectionProps) {
  const copy = SECTION_COPY[lang];

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative overflow-hidden bg-[#F5FBF8] dark:bg-[#0A201C] border-y border-deep/[0.06] dark:border-mint/12 py-12 sm:py-16 lg:py-20 scroll-mt-24 transition-colors duration-200"
    >
      {/* Subtle ambient background glows & e-paper dot matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.42] dark:opacity-[0.22]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(14, 107, 94, 0.16) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage:
              'radial-gradient(ellipse 78% 68% at 50% 48%, black 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 78% 68% at 50% 48%, black 35%, transparent 100%)',
          }}
        />
        <div className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-mint/20 dark:bg-mint/10 blur-3xl" />
        <div className="absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-forest/10 dark:bg-forest/25 blur-3xl" />
      </div>

      {/* Quiet organic paper curve along top edge */}
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-10 sm:h-14 w-full"
      >
        <path
          d="M0 0H1440V26C1160 66 840 12 520 44C260 70 95 40 0 24V0Z"
          className="fill-white dark:fill-[#081A17] transition-colors duration-200"
        />
      </svg>

      <ScrollFloatingPoly
        shape="slab"
        size={88}
        speed={48}
        spin={0.85}
        className="hidden xl:block absolute right-10 top-20 opacity-55"
      />
      <ScrollFloatingPoly
        shape="diamond"
        size={64}
        speed={36}
        spin={-0.65}
        className="hidden xl:block absolute left-10 bottom-24 opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10 xl:px-14">
        <ScrollTextDepth className="text-center max-w-2xl mx-auto">
          <p className="text-[13.5px] sm:text-[14.5px] font-extrabold tracking-[0.02em] text-forest dark:text-mint mb-2">
            {copy.kicker}
          </p>
          <h2
            id="pricing-heading"
            className="font-editorial text-[28px] min-[400px]:text-[32px] sm:text-[40px] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink dark:text-[#F2F9F6] text-balance"
          >
            {t.pricing.h2}
          </h2>
          <p className="mt-3 text-[15.5px] sm:text-[17.5px] leading-[1.58] font-semibold text-ink-muted dark:text-[#A9CCC1] text-balance">
            {copy.subtitle}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] sm:text-[13.5px] font-semibold text-ink/75 dark:text-[#CBE5DC]">
            <span>{copy.highlights[0]}</span>
            <span aria-hidden="true" className="text-forest/50 dark:text-mint/50">·</span>
            <span>{copy.highlights[1]}</span>
            <span aria-hidden="true" className="text-forest/50 dark:text-mint/50">·</span>
            <span>{copy.highlights[2]}</span>
          </div>
          <ScrollHairlineProgress className="mx-auto mt-5 w-24 rounded-full opacity-75" />
        </ScrollTextDepth>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-7 max-w-[540px] lg:max-w-[1180px] mx-auto items-stretch perspective-scene">
          {/* Plan 1: Monthly Access */}
          <ScrollFanCard
            index={0}
            columns={{ base: 1, sm: 1, lg: 3 }}
            intensity={0.95}
            rounded="rounded-[24px] sm:rounded-[28px]"
          >
            <Interactive3DCard
              maxTilt={5}
              sheen={true}
              className="h-full rounded-[24px] sm:rounded-[28px]"
            >
              <article className="relative h-full overflow-hidden rounded-[24px] sm:rounded-[28px] bg-white dark:bg-[#102A25] border border-deep/10 dark:border-mint/16 p-6 sm:p-7 xl:p-8 tile-shadow flex flex-col justify-between">
                {/* Subtle e-paper dot matrix, soft glow & geometric watermark */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                >
                  <div
                    className="absolute inset-0 opacity-75 dark:opacity-40"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(14, 107, 94, 0.22) 1.1px, transparent 1.1px)',
                      backgroundSize: '16px 16px',
                      maskImage:
                        'radial-gradient(circle at 86% 16%, black 15%, transparent 75%)',
                      WebkitMaskImage:
                        'radial-gradient(circle at 86% 16%, black 15%, transparent 75%)',
                    }}
                  />
                  <div className="absolute -left-12 -top-12 h-44 w-44 rounded-full bg-mint/14 dark:bg-mint/8 blur-2xl" />
                  <svg
                    viewBox="0 0 220 220"
                    className="absolute -right-10 -bottom-10 h-52 w-52 text-forest/[0.08] dark:text-mint/[0.09]"
                    fill="none"
                  >
                    <rect x="24" y="24" width="172" height="172" rx="36" stroke="currentColor" strokeWidth="1.25" />
                    <rect x="52" y="52" width="116" height="116" rx="24" stroke="currentColor" strokeWidth="1.25" strokeDasharray="4 5" />
                    <rect x="80" y="80" width="60" height="60" rx="14" stroke="currentColor" strokeWidth="1.25" />
                  </svg>
                </div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-editorial text-[21px] sm:text-[22px] font-extrabold text-ink dark:text-[#F2F9F6]">
                      {t.pricing.monthly.name}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-paper-warm dark:bg-[#163730] border border-deep/8 dark:border-mint/15 text-forest dark:text-mint"
                    >
                      <Calendar className="h-4 w-4" />
                    </span>
                  </div>
                  {/* Hidden price & period per request
                  <div className="mt-3 flex flex-col">
                    <span className="font-editorial text-[34px] sm:text-[38px] leading-none font-extrabold tracking-[-0.025em] tabular-nums text-forest dark:text-mint">
                      {t.pricing.monthly.price}
                    </span>
                    <span className="text-[13.5px] font-semibold text-ink-muted dark:text-[#A9CCC1] mt-1.5">
                      {t.pricing.monthly.period}
                    </span>
                  </div>
                  */}

                  <div className="my-6 h-px bg-gradient-to-r from-deep/10 via-deep/[0.06] to-transparent dark:from-mint/20 dark:via-mint/10 dark:to-transparent" aria-hidden="true" />

                  <ul className="space-y-3 text-[14.5px] font-semibold text-ink/85 dark:text-[#DCEEE7]">
                    {t.pricing.monthly.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest/10 dark:bg-mint/15 text-forest dark:text-mint">
                          <Check className="h-3.5 w-3.5 stroke-[2.8]" aria-hidden="true" />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={playStoreUrl('pricing')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 mt-8 w-full min-h-[46px] inline-flex items-center justify-center rounded-full bg-paper-warm dark:bg-[#163730] border border-deep/12 dark:border-mint/20 px-5 py-2.5 text-center text-[15px] font-bold text-ink dark:text-[#EDF7F3] hover:bg-forest dark:hover:bg-forest hover:text-white hover:border-forest transition-colors whitespace-nowrap"
                >
                  {t.pricing.monthly.cta}
                </a>
              </article>
            </Interactive3DCard>
          </ScrollFanCard>

          {/* Plan 2: Yearly Access */}
          <ScrollFanCard
            index={1}
            columns={{ base: 1, sm: 1, lg: 3 }}
            intensity={0.95}
            rounded="rounded-[24px] sm:rounded-[28px]"
          >
            <Interactive3DCard
              maxTilt={5}
              sheen={true}
              className="h-full rounded-[24px] sm:rounded-[28px]"
            >
              <article className="relative h-full overflow-hidden rounded-[24px] sm:rounded-[28px] bg-white dark:bg-[#102A25] border border-forest/25 dark:border-mint/35 p-6 sm:p-7 xl:p-8 tile-shadow flex flex-col justify-between">
                {/* Top accent bar, diagonal line texture, soft glow & editorial arc watermark */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-forest/40 via-mint to-forest/40"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                >
                  <div
                    className="absolute inset-0 opacity-75 dark:opacity-40"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(135deg, rgba(14, 107, 94, 0.12) 0px, rgba(14, 107, 94, 0.12) 1px, transparent 1px, transparent 12px)',
                      maskImage:
                        'radial-gradient(circle at 86% 14%, black 15%, transparent 75%)',
                      WebkitMaskImage:
                        'radial-gradient(circle at 86% 14%, black 15%, transparent 75%)',
                    }}
                  />
                  <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-mint/22 dark:bg-mint/12 blur-2xl" />
                  <svg
                    viewBox="0 0 220 220"
                    className="absolute -right-12 -bottom-12 h-56 w-56 text-forest/[0.09] dark:text-mint/[0.1]"
                    fill="none"
                  >
                    <circle cx="110" cy="110" r="94" stroke="currentColor" strokeWidth="1.25" />
                    <path d="M36 154C68 106 118 76 184 66" stroke="currentColor" strokeWidth="1.25" strokeDasharray="4 5" />
                    <circle cx="110" cy="110" r="46" stroke="currentColor" strokeWidth="1.25" />
                  </svg>
                </div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-editorial text-[21px] sm:text-[22px] font-extrabold text-ink dark:text-[#F2F9F6]">
                      {t.pricing.yearly.name}
                    </h3>
                    {t.pricing.yearly.badge && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-mint-wash dark:bg-forest/55 border border-forest/20 dark:border-mint/30 px-2.5 py-0.5 text-[11.5px] font-extrabold text-forest dark:text-mint shrink-0">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        <span>{t.pricing.yearly.badge}</span>
                      </span>
                    )}
                  </div>
                  {/* Hidden price & period per request
                  <div className="mt-3 flex flex-col">
                    <span className="font-editorial text-[34px] sm:text-[38px] leading-none font-extrabold tracking-[-0.025em] tabular-nums text-forest dark:text-mint">
                      {t.pricing.yearly.price}
                    </span>
                    <span className="text-[13.5px] font-semibold text-ink-muted dark:text-[#A9CCC1] mt-1.5">
                      {t.pricing.yearly.period}
                    </span>
                  </div>
                  */}

                  <div className="my-6 h-px bg-gradient-to-r from-forest/20 via-forest/10 to-transparent dark:from-mint/25 dark:via-mint/12 dark:to-transparent" aria-hidden="true" />

                  <ul className="space-y-3 text-[14.5px] font-semibold text-ink/85 dark:text-[#DCEEE7]">
                    {t.pricing.yearly.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest/12 dark:bg-mint/18 text-forest dark:text-mint">
                          <Check className="h-3.5 w-3.5 stroke-[2.8]" aria-hidden="true" />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={playStoreUrl('pricing')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 mt-8 w-full min-h-[46px] inline-flex items-center justify-center rounded-full bg-forest px-5 py-2.5 text-center text-[15px] font-bold text-white hover:bg-ink dark:hover:bg-mint dark:hover:text-ink transition-colors shadow-[0_8px_20px_-10px_rgba(14,107,94,0.45)] whitespace-nowrap"
                >
                  {t.pricing.yearly.cta}
                </a>
              </article>
            </Interactive3DCard>
          </ScrollFanCard>

          {/* Plan 3: Lifetime Access (Featured Forest card) */}
          <ScrollFanCard
            index={2}
            columns={{ base: 1, sm: 1, lg: 3 }}
            intensity={0.95}
            rounded="rounded-[24px] sm:rounded-[28px]"
          >
            <Interactive3DCard
              maxTilt={5}
              sheen={true}
              className="h-full rounded-[24px] sm:rounded-[28px]"
            >
              <article
                className="relative h-full overflow-hidden rounded-[24px] sm:rounded-[28px] text-white p-6 sm:p-7 xl:p-8 shadow-[0_24px_54px_-22px_rgba(14,107,94,0.52)] dark:ring-1 dark:ring-mint/25 flex flex-col justify-between"
                style={{
                  background:
                    'linear-gradient(145deg, #0B594E 0%, #0E6B5E 56%, #12332E 100%)',
                }}
              >
                {/* Decorative organic rings, dot matrix & mint glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                >
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(126, 232, 199, 0.45) 1px, transparent 1px)',
                      backgroundSize: '18px 18px',
                      maskImage:
                        'radial-gradient(circle at 88% 14%, black 5%, transparent 62%)',
                      WebkitMaskImage:
                        'radial-gradient(circle at 88% 14%, black 5%, transparent 62%)',
                    }}
                  />
                  <div className="absolute -left-12 -top-12 h-48 w-48 rounded-full bg-mint/18 blur-2xl" />
                  <svg
                    viewBox="0 0 220 220"
                    className="absolute -right-12 -bottom-12 h-56 w-56 text-mint/12"
                    fill="none"
                  >
                    <circle cx="110" cy="110" r="96" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="110" cy="110" r="70" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 5" />
                    <circle cx="110" cy="110" r="44" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-editorial text-[21px] sm:text-[22px] font-extrabold text-white">
                      {t.pricing.lifetime.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-mint/15 border border-mint/35 px-2.5 py-0.5 text-[11.5px] font-extrabold text-mint shrink-0">
                      <Crown className="h-3 w-3" aria-hidden="true" />
                      <span>{t.pricing.lifetime.badge}</span>
                    </span>
                  </div>

                  {/* Hidden price & period per request
                  <div className="mt-3 flex flex-col">
                    <span className="font-editorial text-[34px] sm:text-[38px] leading-none font-extrabold tracking-[-0.025em] tabular-nums text-mint">
                      {t.pricing.lifetime.price}
                      <span className="ml-0.5 text-[18px] sm:text-[20px] align-top text-white/95">*</span>
                    </span>
                    <span className="text-[13.5px] font-semibold text-white/80 mt-1.5">
                      {t.pricing.lifetime.period}
                    </span>
                  </div>
                  */}

                  <div className="my-6 h-px bg-gradient-to-r from-white/25 via-white/12 to-transparent" aria-hidden="true" />

                  <ul className="space-y-3 text-[14.5px] font-semibold text-white/92">
                    {t.pricing.lifetime.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/18 text-mint">
                          <Check className="h-3.5 w-3.5 stroke-[2.8]" aria-hidden="true" />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={playStoreUrl('pricing')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 mt-8 w-full min-h-[46px] inline-flex items-center justify-center rounded-full bg-mint px-5 py-2.5 text-center text-[15px] font-extrabold text-ink hover:bg-white transition-colors shadow-[0_10px_24px_-10px_rgba(126,232,199,0.55)] whitespace-nowrap"
                >
                  {t.pricing.lifetime.cta}
                </a>
              </article>
            </Interactive3DCard>
          </ScrollFanCard>
        </div>

        <ScrollReveal variant="fade-up" delay={100}>
          <p className="mt-8 max-w-2xl mx-auto text-center text-[13.5px] sm:text-[14.5px] leading-[1.6] font-semibold text-ink-muted dark:text-[#A9CCC1]">
            {t.pricing.note}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
