import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Lang, LocalizedStrings } from '../data/content';
import {
  PhoneCheckStepIcon,
  PlayStoreStepIcon,
  StarStepIcon,
} from './IllustratedIcons';
import {
  Interactive3DCard,
  ScrollFloatingPoly,
  ScrollHairlineProgress,
  ScrollReveal,
  ScrollTextDepth,
  ScrollTiltStage,
} from './ScrollMotion';

const HOW_IT_WORKS_COPY: Record<
  Lang,
  {
    heading: string;
    subtitle: string;
    steps: { num: string; title: string; sub: string }[];
  }
> = {
  en: {
    heading: 'How it works',
    subtitle: 'Get started in 3 simple steps.',
    steps: [
      { num: '1', title: 'Install', sub: 'from Google Play' },
      { num: '2', title: 'Open & Explore', sub: 'your Dashboard' },
      { num: '3', title: 'Start your', sub: 'journey' },
    ],
  },
  es: {
    heading: 'Cómo funciona',
    subtitle: 'Empieza en 3 sencillos pasos.',
    steps: [
      { num: '1', title: 'Instala', sub: 'desde Google Play' },
      { num: '2', title: 'Abre y explora', sub: 'tu Panel' },
      { num: '3', title: 'Comienza', sub: 'tu diario' },
    ],
  },
  ja: {
    heading: 'はじめかた',
    subtitle: '3つの簡単なステップで始められます。',
    steps: [
      { num: '1', title: 'インストール', sub: 'Google Playから' },
      { num: '2', title: '開いて確認', sub: 'ダッシュボード' },
      { num: '3', title: '最初の1ページ', sub: 'を書き始める' },
    ],
  },
};

export function HowItWorksAndExtras({ lang }: { t: LocalizedStrings; lang: Lang }) {
  const copy = HOW_IT_WORKS_COPY[lang];
  const icons = [
    <PlayStoreStepIcon key="play" className="h-7 w-7" />,
    <PhoneCheckStepIcon key="phone" className="h-8 w-8" />,
    <StarStepIcon key="star" className="h-8 w-8" />,
  ];

  const steps = copy.steps.map((s, i) => ({
    ...s,
    icon: icons[i],
  }));

  return (
    <section aria-labelledby="how-it-works-heading" className="relative overflow-hidden bg-paper dark:bg-[#081A17] py-12 sm:py-16 lg:py-20 transition-colors duration-200">
      <ScrollFloatingPoly
        shape="diamond"
        size={74}
        speed={36}
        spin={1.1}
        className="hidden xl:block absolute right-12 top-10 opacity-55"
      />
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
        <ScrollTextDepth className="text-center max-w-xl mx-auto">
          <h2
            id="how-it-works-heading"
            className="font-editorial text-[28px] min-[400px]:text-[32px] sm:text-[38px] font-extrabold leading-[1.12] tracking-[-0.02em] text-ink dark:text-[#F2F9F6] text-balance"
          >
            {copy.heading}
          </h2>
          <p className="mt-1.5 text-[15.5px] sm:text-[18px] font-semibold text-ink-muted dark:text-[#A9CCC1]">
            {copy.subtitle}
          </p>
          <ScrollHairlineProgress className="mx-auto mt-4 w-24 rounded-full opacity-75" />
        </ScrollTextDepth>

        <div className="mt-8 flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-4 xl:gap-5 max-w-[440px] lg:max-w-[1140px] mx-auto perspective-scene">
          {steps.map((step, idx) => (
            <React.Fragment key={step.num}>
              <ScrollReveal
                variant="depth-pop"
                delay={idx * 75}
                className="w-full lg:flex-1 lg:min-w-0 lg:max-w-[322px]"
              >
                <ScrollTiltStage
                  rotateX={[16, -6]}
                  rotateY={[idx === 0 ? 15 : idx === 2 ? -15 : 0, 0]}
                  translateY={[26, -10]}
                  translateZ={[-48, 18]}
                  scale={[0.92, 1.02]}
                >
                  <Interactive3DCard maxTilt={6} sheen={true} className="rounded-full">
                    <div className="flex items-center gap-3 sm:gap-3.5 rounded-full bg-white dark:bg-[#102A25] border border-deep/[0.05] dark:border-mint/16 px-3 sm:px-3.5 py-2.5 min-h-[74px] sm:h-[78px] tile-shadow">
                      <span className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full bg-forest text-white text-[14.5px] font-extrabold shrink-0 tabular-nums shadow-xs">
                        {step.num}
                      </span>
                      <span className="inline-flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-mint-wash/60 dark:bg-[#163A32] shadow-[0_2px_8px_-3px_rgba(14,107,94,0.14)] border border-deep/[0.04] dark:border-mint/14 shrink-0">
                        {step.icon}
                      </span>
                      <div className="min-w-0 text-left leading-tight pr-2">
                        <p className="text-[15px] sm:text-[15.5px] font-extrabold text-ink dark:text-[#F2F9F6] truncate">
                          {step.title}
                        </p>
                        <p className="text-[13px] sm:text-[13.5px] font-semibold text-ink-muted dark:text-[#A9CCC1] truncate mt-0.5">
                          {step.sub}
                        </p>
                      </div>
                    </div>
                  </Interactive3DCard>
                </ScrollTiltStage>
              </ScrollReveal>

              {idx < steps.length - 1 && (
                <ScrollReveal variant="fade-in" delay={idx * 90 + 120} className="hidden lg:block shrink-0">
                  <ArrowRight
                    aria-hidden="true"
                    className="h-5.5 w-5.5 text-[#A1BCB2] dark:text-mint/45"
                  />
                </ScrollReveal>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
