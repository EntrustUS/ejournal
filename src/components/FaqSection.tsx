import React, { useState } from 'react';
import { ChevronDown, Mail } from 'lucide-react';
import { Lang, LocalizedStrings } from '../data/content';
import {
  ScrollHairlineProgress,
  ScrollReveal,
  ScrollTextDepth,
} from './ScrollMotion';

interface FaqSectionProps {
  t: LocalizedStrings;
  lang: Lang;
  onOpenHelp: () => void;
}

function renderFaqLinks(text: string): React.ReactNode[] {
  const linkRegex = /(https?:\/\/[^\s\])>,]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const parts = text.split(linkRegex);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (/^https?:\/\//.test(part)) {
      const cleanUrl = part.replace(/[.,;:!?]+$/, '');
      const trailing = part.slice(cleanUrl.length);
      return (
        <React.Fragment key={idx}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-extrabold underline decoration-forest/40 dark:decoration-mint/40 underline-offset-2 text-forest dark:text-mint hover:text-ink dark:hover:text-[#F2F9F6] transition-colors"
          >
            {cleanUrl}
          </a>
          {trailing}
        </React.Fragment>
      );
    }
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className="font-extrabold underline decoration-forest/40 dark:decoration-mint/40 underline-offset-2 text-forest dark:text-mint hover:text-ink dark:hover:text-[#F2F9F6] transition-colors"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const FAQ_COPY: Record<
  Lang,
  {
    kicker: string;
    subtitle: string;
    supportLead: string;
    supportAction: string;
  }
> = {
  en: {
    kicker: 'Answers & details',
    subtitle:
      'Everything you want to know about local encryption, backups, pricing, exports, and how ePaper Journal stays private.',
    supportLead: 'Still have a question?',
    supportAction: 'Contact support',
  },
  es: {
    kicker: 'Respuestas y detalles',
    subtitle:
      'Todo lo que quieres saber sobre cifrado local, copias de seguridad, precios, exportación y privacidad.',
    supportLead: '¿Te queda alguna duda?',
    supportAction: 'Contactar soporte',
  },
  ja: {
    kicker: 'よくあるご質問と詳細',
    subtitle:
      '端末内の暗号化、バックアップ、料金プラン、データの書き出し、プライバシー設計について詳しくご案内します。',
    supportLead: '解決しない場合は',
    supportAction: 'サポートに連絡する',
  },
};

export function FaqSection({ t, lang, onOpenHelp }: FaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const copy = FAQ_COPY[lang];

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-paper dark:bg-[#081A17] py-12 sm:py-16 lg:py-20 scroll-mt-24 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10 xl:px-14">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16 max-w-[1220px] mx-auto">
          {/* Left editorial sticky intro column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ScrollTextDepth direction="left">
              <p className="text-[13.5px] sm:text-[14.5px] font-extrabold tracking-[0.02em] text-forest dark:text-mint mb-2">
                {copy.kicker}
              </p>
              <h2
                id="faq-heading"
                className="font-editorial text-[28px] min-[400px]:text-[32px] sm:text-[38px] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink dark:text-[#F2F9F6] text-balance"
              >
                {t.faq.h2}
              </h2>
              <p className="mt-3.5 text-[15.5px] sm:text-[17px] leading-[1.6] font-semibold text-ink-muted dark:text-[#A9CCC1] max-w-[420px]">
                {copy.subtitle}
              </p>
              <ScrollHairlineProgress className="mt-5 w-24 rounded-full opacity-75" />
            </ScrollTextDepth>

            <ScrollReveal variant="fade-up" delay={80}>
              <div className="mt-7 pt-6 border-t border-deep/[0.08] dark:border-mint/12 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14.5px] font-semibold text-ink-muted dark:text-[#A9CCC1]">
                <span>{copy.supportLead}</span>
                <button
                  type="button"
                  onClick={onOpenHelp}
                  className="inline-flex items-center gap-1.5 font-bold text-forest dark:text-mint hover:text-ink dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="underline underline-offset-4">{copy.supportAction}</span>
                </button>
              </div>
            </ScrollReveal>
          </div>

          {/* Right crisp hairline accordion list */}
          <div className="lg:col-span-7">
            <ScrollReveal variant="fade-up">
              <div className="divide-y divide-deep/10 dark:divide-mint/14 border-y border-deep/10 dark:border-mint/14">
              {t.faq.items.map((item, idx) => {
                const isOpen = openIdx === idx;
                const buttonId = `faq-question-${idx}`;
                const panelId = `faq-answer-${idx}`;

                return (
                  <div
                    key={item.q}
                    className={`transition-colors duration-150 ${
                      isOpen
                        ? 'bg-[#F7FCF9]/70 dark:bg-[#102A25]/85'
                        : 'hover:bg-[#F9FCFA] dark:hover:bg-[#0D2420]'
                    }`}
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIdx(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 py-5 px-2 sm:px-3 text-left cursor-pointer min-h-[56px]"
                      >
                        <span className="text-[16px] sm:text-[17.5px] font-extrabold text-ink dark:text-[#F2F9F6] leading-snug">
                          {item.q}
                        </span>
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-full shrink-0 transition-colors duration-200 ${
                            isOpen
                              ? 'bg-forest text-white dark:bg-mint dark:text-ink'
                              : 'bg-mint-wash dark:bg-[#153931] text-forest dark:text-mint'
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown
                            className={`h-4.5 w-4.5 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-2 sm:px-3 pb-5 pr-10 sm:pr-12 text-[14.5px] sm:text-[15.5px] leading-[1.68] font-semibold text-ink-muted dark:text-[#B5D6CA]">
                          {renderFaqLinks(item.a)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
