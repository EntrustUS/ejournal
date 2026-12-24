import React from 'react';
import { Check } from 'lucide-react';
import { Lang, LocalizedStrings } from '../data/content';
import { HeroPadlockArt, ShieldLockBadge } from './IllustratedIcons';
import {
  Interactive3DCard,
  ParallaxLayer,
  ScrollReveal,
  ScrollTextDepth,
  ScrollTiltStage,
} from './ScrollMotion';

interface PrivacySectionProps {
  t: LocalizedStrings;
  lang: Lang;
  onOpenLegal: (doc: 'privacy') => void;
}

const PRIVACY_COPY: Record<
  Lang,
  {
    heading: string;
    subheading: string;
    bodyLead: string;
    strong1: string;
    bodyMid: string;
    strong2: string;
    bodyEnd: string;
    guarantees: [string, string, string];
    readPolicyLabel: string;
  }
> = {
  en: {
    heading: 'Privacy & Security',
    subheading: 'Your Data. Your Control.',
    bodyLead: 'ePaper Journal keeps your information safe with ',
    strong1: 'encrypted local storage',
    bodyMid: ' and ',
    strong2: 'hardware key protection',
    bodyEnd: '.',
    guarantees: ['No cloud', 'No ads', 'No tracking'],
    readPolicyLabel: 'Read Privacy Policy',
  },
  es: {
    heading: 'Privacidad y Seguridad',
    subheading: 'Tus datos. Tu control.',
    bodyLead: 'ePaper Journal protege tu información con ',
    strong1: 'almacenamiento local cifrado',
    bodyMid: ' y ',
    strong2: 'protección de clave por hardware',
    bodyEnd: '.',
    guarantees: ['Sin nube', 'Sin anuncios', 'Sin rastreo'],
    readPolicyLabel: 'Leer Política de Privacidad',
  },
  ja: {
    heading: 'プライバシーとセキュリティ',
    subheading: 'あなたのデータは、あなたの管理下に。',
    bodyLead: 'ePaper Journalは、',
    strong1: '端末内暗号化ストレージ',
    bodyMid: 'と',
    strong2: 'ハードウェア鍵保護',
    bodyEnd: 'で大切な記録を安全に守ります。',
    guarantees: ['クラウドなし', '広告なし', '追跡なし'],
    readPolicyLabel: 'プライバシーポリシーを読む',
  },
};

export function PrivacySection({ lang, onOpenLegal }: PrivacySectionProps) {
  const copy = PRIVACY_COPY[lang];

  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className="relative overflow-hidden bg-paper-soft dark:bg-[#0D2420] border-y border-deep/[0.05] dark:border-mint/10 py-12 sm:py-16 lg:py-20 scroll-mt-20 transition-colors duration-200"
    >
      {/* Full-bleed smooth pale mint wave hill behind the right padlock with gentle parallax */}
      <ParallaxLayer
        speed={22}
        horizontal={-16}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full"
      >
        <svg
          viewBox="0 0 1440 280"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <path
            d="M780 280C920 175 1065 112 1230 105C1340 100 1405 122 1440 145V280H780Z"
            className="fill-[#E5F4EC] dark:fill-[#0E2E27] transition-colors duration-200"
            opacity="0.92"
          />
          <path
            d="M920 280C1045 205 1180 165 1335 174C1385 177 1418 188 1440 202V280H920Z"
            className="fill-[#D4EDE0] dark:fill-[#133C33] transition-colors duration-200"
            opacity="0.82"
          />
        </svg>
      </ParallaxLayer>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10 xl:px-14">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left column: Shield icon + heading & copy */}
          <div className="lg:col-span-5 flex items-start gap-4 sm:gap-6">
            <ScrollReveal variant="flip-left" className="shrink-0 mt-1">
              <Interactive3DCard maxTilt={11} sheen={false} className="rounded-2xl">
                <button
                  type="button"
                  aria-label={copy.readPolicyLabel}
                  aria-haspopup="dialog"
                  onClick={() => onOpenLegal('privacy')}
                  title={copy.readPolicyLabel}
                  className="transition-transform duration-200 hover:scale-105 cursor-pointer"
                >
                  <ShieldLockBadge className="h-[72px] w-[62px] sm:h-[96px] sm:w-[84px]" />
                </button>
              </Interactive3DCard>
            </ScrollReveal>
            <ScrollTextDepth direction="left" className="min-w-0">
              <h2
                id="privacy-heading"
                className="font-editorial text-[24px] min-[400px]:text-[28px] sm:text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] text-ink dark:text-[#F2F9F6]"
              >
                {copy.heading}
              </h2>
              <p className="mt-1 text-[16.5px] sm:text-[18px] font-bold text-forest dark:text-mint">
                {copy.subheading}
              </p>
              <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.52] font-semibold text-ink-muted dark:text-[#A9CCC1] max-w-[350px]">
                {copy.bodyLead}
                <strong className="font-bold text-ink dark:text-white">{copy.strong1}</strong>
                {copy.bodyMid}
                <strong className="font-bold text-ink dark:text-white">{copy.strong2}</strong>
                {copy.bodyEnd}
              </p>
            </ScrollTextDepth>
          </div>

          {/* Middle column: horizontal divider on tablet/mobile, vertical divider on desktop + 3 crisp Forest checkmarks */}
          <div className="lg:col-span-3 border-t border-deep/10 dark:border-mint/16 pt-6 lg:border-t-0 lg:pt-0 lg:border-l lg:border-deep/12 dark:lg:border-mint/16 lg:pl-8 xl:pl-12 lg:py-3">
            <ul className="grid grid-cols-1 min-[440px]:grid-cols-3 lg:grid-cols-1 gap-3.5 sm:gap-4">
              {copy.guarantees.map((label, idx) => (
                <li key={label}>
                  <ScrollReveal
                    variant="blur-up"
                    delay={idx * 85}
                    className="flex items-center gap-3 text-[16px] sm:text-[17.5px] font-semibold text-ink dark:text-[#E8F5EF]"
                  >
                    <span className="inline-flex h-5.5 w-5.5 items-center justify-center rounded-full text-forest dark:text-mint shrink-0">
                      <Check className="h-5.5 w-5.5 stroke-[3.2]" aria-hidden="true" />
                    </span>
                    <span>{label}</span>
                  </ScrollReveal>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: Dimensional emerald padlock with scroll-linked 3D rotation & Z-depth */}
          <div className="lg:col-span-4 flex items-center justify-center lg:justify-end perspective-scene">
            <ScrollTiltStage
              rotateX={[12, -5]}
              rotateY={[-14, 8]}
              translateY={[26, -18]}
              translateZ={[-44, 24]}
              scale={[0.92, 1.04]}
              className="w-full max-w-[290px] sm:max-w-[340px] lg:max-w-[360px] -mb-3 lg:-mb-8"
            >
              <Interactive3DCard maxTilt={10} sheen={false}>
                <HeroPadlockArt className="w-full" />
              </Interactive3DCard>
            </ScrollTiltStage>
          </div>
        </div>
      </div>
    </section>
  );
}
