import React from 'react';
import { Lang, LocalizedStrings } from '../data/content';
import { ScrollReveal, ScrollScaleFrame } from './ScrollMotion';

const TRUST_ARIA: Record<Lang, string> = {
  en: 'Trust commitments',
  es: 'Compromisos de privacidad y confianza',
  ja: 'プライバシーと信頼への約束',
};

export function TrustStrip({ t, lang }: { t: LocalizedStrings; lang: Lang }) {
  const items = [
    {
      icon: (
        <svg viewBox="0 0 32 32" className="h-7.5 w-7.5 shrink-0" aria-hidden="true">
          <path
            d="M10 14.5V10.5C10 7.19 12.69 4.5 16 4.5C19.31 4.5 22 7.19 22 10.5V14.5"
            stroke="#3CB089"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="6.5" y="13.5" width="19" height="14.5" rx="3.8" fill="#178C67" />
          <circle cx="16" cy="19.8" r="2" fill="#F2FBF7" />
          <rect x="15.1" y="21" width="1.8" height="3.6" rx="0.9" fill="#F2FBF7" />
        </svg>
      ),
      line1: 'Encrypted',
      line2: 'On your phone',
      fallback: t.trust[0],
    },
    {
      icon: (
        <svg viewBox="0 0 36 32" className="h-7.5 w-8.5 shrink-0" aria-hidden="true">
          <path
            d="M10.5 24H25.5C28.81 24 31.5 21.31 31.5 18C31.5 14.95 29.22 12.43 26.27 12.05C25.35 8.15 21.86 5.25 17.7 5.25C13.07 5.25 9.27 8.81 8.92 13.34C6.15 13.94 4.08 16.41 4.08 19.36C4.08 21.92 6.95 24 10.5 24Z"
            fill="#F4FBF8"
            stroke="#1A926C"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M5.5 6L30.5 26" stroke="#E06F2D" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      ),
      line1: 'No cloud',
      line2: 'No account or server required',
      fallback: t.trust[1],
    },
    {
      icon: (
        <svg viewBox="0 0 32 32" className="h-7.5 w-7.5 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="11.5" fill="#FFF7F4" stroke="#D95335" strokeWidth="2.4" />
          {/* Tiny crossed-out ad megaphone silhouette */}
          <path d="M10 15.5L19 11.5V20.5L10 17V15.5Z" fill="#D95335" opacity="0.85" />
          <path d="M12.5 17.5L13.5 21" stroke="#D95335" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8.5 8.5L23.5 23.5" stroke="#D95335" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      ),
      line1: 'No ads',
      line2: 'No trackers',
      fallback: t.trust[2],
    },
    {
      icon: (
        <svg viewBox="0 0 32 32" className="h-7.5 w-7.5 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="11.2" fill="#F2FBF7" stroke="#18916A" strokeWidth="2" />
          <ellipse cx="16" cy="16" rx="5.2" ry="11.2" stroke="#18916A" strokeWidth="1.7" fill="none" />
          <path d="M5.5 12.2H26.5M5.5 19.8H26.5" stroke="#18916A" strokeWidth="1.6" />
        </svg>
      ),
      line1: 'English · Español · 日本語',
      line2: 'Available in multiple languages',
      fallback: t.trust[3],
    },
    {
      icon: (
        <svg viewBox="0 0 32 32" className="h-7.5 w-7.5 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="trHeart" x1="8" y1="6" x2="24" y2="27" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3CC496" />
              <stop offset="100%" stopColor="#148E68" />
            </linearGradient>
          </defs>
          <path
            d="M16 26.8C16 26.8 5 19.9 5 12.2C5 8.5 7.9 5.8 11.3 5.8C13.4 5.8 15.1 6.9 16 8.6C16.9 6.9 18.6 5.8 20.7 5.8C24.1 5.8 27 8.5 27 12.2C27 19.9 16 26.8 16 26.8Z"
            fill="url(#trHeart)"
          />
        </svg>
      ),
      line1: '7-day free trial',
      line2: 'No credit card required',
      fallback: t.trust[4],
    },
  ];

  const isEn = lang === 'en';

  return (
    <section aria-label={TRUST_ARIA[lang]} className="relative z-20 bg-paper dark:bg-[#081A17] py-6 sm:py-8 transition-colors duration-200">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10 perspective-scene">
        <ScrollScaleFrame rounded="rounded-[20px]" tiltY={1.5}>
          <div className="rounded-[20px] bg-white dark:bg-[#0F2A25] border border-deep/[0.06] dark:border-mint/14 trust-shadow px-4 sm:px-6 lg:px-6 xl:px-8 py-4 lg:py-4 min-h-[82px] flex items-center transition-colors">
            <ul className="w-full grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-6 lg:grid-cols-[1fr_1.15fr_0.95fr_1.35fr_1fr] items-center gap-y-4 gap-x-4 lg:gap-x-0 lg:divide-x divide-deep/12 dark:divide-mint/14">
              {items.map((item, idx) => (
                <li
                  key={idx}
                  className={`flex items-center lg:min-h-[44px] lg:px-3 xl:px-5 ${
                    idx < 3
                      ? 'sm:col-span-2 lg:col-span-1'
                      : idx === 3
                        ? 'min-[420px]:col-span-2 sm:col-span-3 lg:col-span-1'
                        : 'min-[420px]:col-span-2 sm:col-span-3 lg:col-span-1'
                  }`}
                >
                  <ScrollReveal
                    variant="depth-pop"
                    delay={idx * 55}
                    className="flex w-full items-center justify-start min-[420px]:justify-center gap-2.5 sm:gap-3"
                  >
                    {item.icon}
                    {isEn ? (
                      <span className="text-[13px] sm:text-[13.5px] xl:text-[14px] font-semibold text-ink dark:text-[#F2F9F6] leading-[1.28]">
                        <span className="block">{item.line1}</span>
                        {item.line2 && (
                          <span className="block text-ink/85 dark:text-[#B9DDD1]">{item.line2}</span>
                        )}
                      </span>
                    ) : (
                      <span className="text-[13px] sm:text-[13.5px] xl:text-[14px] font-semibold text-ink dark:text-[#F2F9F6] leading-tight">
                        {item.fallback}
                      </span>
                    )}
                  </ScrollReveal>
                </li>
              ))}
            </ul>
          </div>
        </ScrollScaleFrame>
      </div>
    </section>
  );
}
