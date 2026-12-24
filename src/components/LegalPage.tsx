import React from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Cookie,
  FileText,
  LifeBuoy,
  Mail,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { LOCALIZED_LEGAL_DOCS, Lang, LegalDocId } from '../data/content';
import { LAST_MODIFIED, LEGAL_PATH_MAP } from '../seo/seoConfig';

interface LegalPageProps {
  docId: LegalDocId;
  lang: Lang;
  onNavigateHome: () => void;
  onNavigateLegal: (doc: LegalDocId) => void;
}

const LEGAL_CATEGORY_DOCS: LegalDocId[] = [
  'privacy',
  'subscription-terms',
  'deletion',
];

const SUPPORT_CATEGORY_DOCS: LegalDocId[] = [
  'data-security',
  'data-safety',
];

const PAGE_UI_COPY: Record<
  Lang,
  {
    home: string;
    legalCategory: string;
    supportCategory: string;
    lastUpdated: string;
    backToHome: string;
    relatedTitle: string;
    needHelpTitle: string;
    needHelpBody: string;
  }
> = {
  en: {
    home: 'Home',
    legalCategory: 'Legal',
    supportCategory: 'Trust & Support',
    lastUpdated: 'Last updated',
    backToHome: 'Back to Home',
    relatedTitle: 'Related Legal & Trust Pages',
    needHelpTitle: 'Questions or Support',
    needHelpBody:
      'If you have any questions about this document or need assistance with your account, please contact our team.',
  },
  es: {
    home: 'Inicio',
    legalCategory: 'Legal',
    supportCategory: 'Confianza y Soporte',
    lastUpdated: 'Última actualización',
    backToHome: 'Volver al inicio',
    relatedTitle: 'Páginas legales y de confianza relacionadas',
    needHelpTitle: 'Preguntas o Soporte',
    needHelpBody:
      'Si tienes preguntas sobre este documento o necesitas ayuda con tu cuenta, contáctanos.',
  },
  ja: {
    home: 'ホーム',
    legalCategory: '法務情報',
    supportCategory: '信頼とサポート',
    lastUpdated: '最終更新日',
    backToHome: 'ホームに戻る',
    relatedTitle: '関連する法務・サポートページ',
    needHelpTitle: 'お問い合わせ・サポート',
    needHelpBody:
      '本ページの内容やアカウントについてご不明な点がございましたら、サポートチームまでご連絡ください。',
  },
};

function renderLinks(text: string): React.ReactNode[] {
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

function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|==[^=]+==)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={idx} className="font-extrabold text-ink dark:text-[#F2F9F6]">
          {renderLinks(token.slice(2, -2))}
        </strong>
      );
    }
    if (token.startsWith('==') && token.endsWith('==')) {
      return (
        <mark
          key={idx}
          className="rounded bg-mint-wash/90 dark:bg-[#1B4A40] px-1.5 py-0.5 text-ink dark:text-[#EAF5F0] font-medium"
        >
          {renderLinks(token.slice(2, -2))}
        </mark>
      );
    }
    return <React.Fragment key={idx}>{renderLinks(token)}</React.Fragment>;
  });
}

function getDocIcon(docId: LegalDocId) {
  if (docId === 'privacy') return <ShieldCheck className="h-6 w-6" aria-hidden="true" />;
  if (docId === 'deletion') return <Trash2 className="h-6 w-6" aria-hidden="true" />;
  return <FileText className="h-6 w-6" aria-hidden="true" />;
}

export function LegalPage({
  docId,
  lang,
  onNavigateHome,
  onNavigateLegal,
}: LegalPageProps) {
  const docs = LOCALIZED_LEGAL_DOCS[lang];
  const currentDoc = docs[docId];
  const ui = PAGE_UI_COPY[lang];
  const isSupport = SUPPORT_CATEGORY_DOCS.includes(docId);
  const categoryLabel = isSupport ? ui.supportCategory : ui.legalCategory;
  const homeHref = lang === 'en' ? '/' : `/${lang}/`;

  const relatedIds = (isSupport ? SUPPORT_CATEGORY_DOCS : LEGAL_CATEGORY_DOCS).filter(
    (id) => id !== docId
  );

  return (
    <main className="relative bg-paper dark:bg-[#0A1F1B] dot-paper-bg py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm font-medium text-ink-muted dark:text-[#9FC2B6]">
          <a
            href={homeHref}
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="hover:text-forest dark:hover:text-mint transition-colors"
          >
            {ui.home}
          </a>
          <ChevronRight className="h-4 w-4 opacity-60" aria-hidden="true" />
          <span>{categoryLabel}</span>
          <ChevronRight className="h-4 w-4 opacity-60" aria-hidden="true" />
          <span className="text-ink dark:text-[#EAF5F0] font-semibold truncate">
            {currentDoc.title}
          </span>
        </nav>

        {/* Main Document Card */}
        <article className="rounded-[28px] bg-white/90 dark:bg-[#0F2A25]/95 border border-deep/10 dark:border-mint/16 shadow-sm p-6 sm:p-10 md:p-12">
          <header className="pb-8 border-b border-deep/[0.08] dark:border-mint/14">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-wash dark:bg-[#163D35] text-forest dark:text-mint border border-deep/8 dark:border-mint/16 shrink-0">
                {getDocIcon(docId)}
              </span>
              <span className="inline-flex items-center rounded-full bg-mint-wash/80 dark:bg-[#163D35] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest dark:text-mint">
                {categoryLabel}
              </span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold tracking-tight text-ink dark:text-[#F2F9F6] leading-[1.15]">
              {currentDoc.title}
            </h1>

            <p className="mt-3 text-sm font-medium text-ink-muted dark:text-[#9FC2B6]">
              {ui.lastUpdated}: <time dateTime={LAST_MODIFIED}>{LAST_MODIFIED}</time>
            </p>
          </header>

          <div className="mt-8 space-y-4 text-[16px] leading-[1.75] text-ink/85 dark:text-[#CBE5DC]">
            {currentDoc.body.map((paragraph, index) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h2
                    key={index}
                    className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-ink dark:text-[#F2F9F6] mt-8 mb-3 pt-4 border-t border-deep/[0.06] dark:border-mint/10 first:mt-0 first:pt-0 first:border-t-0"
                  >
                    {renderInlineFormatting(paragraph.slice(4))}
                  </h2>
                );
              }
              if (paragraph.startsWith('• ')) {
                return (
                  <div key={index} className="!mt-0 flex items-start gap-2 pl-2 sm:pl-4">
                    <span
                      className="mt-[6px] h-1.5 w-1.5 rounded-full bg-forest dark:bg-mint shrink-0"
                      aria-hidden="true"
                    />
                    <p className="flex-1 leading-[1.35]">{renderInlineFormatting(paragraph.slice(2))}</p>
                  </div>
                );
              }
              return <p key={index}>{renderInlineFormatting(paragraph)}</p>;
            })}
          </div>

          {/* Support Callout */}
          <section
            aria-labelledby="support-callout-heading"
            className="mt-10 rounded-2xl bg-paper-soft/75 dark:bg-[#0B211D]/80 border border-deep/[0.08] dark:border-mint/14 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <h2
                id="support-callout-heading"
                className="text-base font-bold text-ink dark:text-[#EAF5F0]"
              >
                {ui.needHelpTitle}
              </h2>
              <p className="mt-1 text-sm text-ink-muted dark:text-[#9FC2B6]">
                {ui.needHelpBody}
              </p>
            </div>
            <a
              href="mailto:support@epaperjournal.com"
              className="inline-flex items-center gap-2 rounded-full bg-forest text-white px-5 py-2.5 text-sm font-bold hover:bg-ink dark:hover:bg-mint dark:hover:text-ink transition-colors shrink-0 self-start sm:self-center"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              support@epaperjournal.com
            </a>
          </section>
        </article>

        {/* Related Internal Links */}
        <section aria-labelledby="related-docs-heading" className="mt-12">
          <h2
            id="related-docs-heading"
            className="font-editorial text-xl font-bold text-ink dark:text-[#EAF5F0] mb-4"
          >
            {ui.relatedTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedIds.map((id) => {
              const path = LEGAL_PATH_MAP[id];
              const href = lang === 'en' ? path : `/${lang}${path}`;
              return (
                <a
                  key={id}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateLegal(id);
                  }}
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-white/80 dark:bg-[#0F2A25]/80 border border-deep/10 dark:border-mint/14 px-4 py-3.5 text-sm font-semibold text-ink dark:text-[#EAF5F0] hover:border-forest/40 dark:hover:border-mint/40 hover:text-forest dark:hover:text-mint transition-all"
                >
                  <span className="truncate">{docs[id].title}</span>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </section>

        {/* Back to Home */}
        <div className="mt-10">
          <a
            href={homeHref}
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="inline-flex items-center gap-2 text-sm font-bold text-forest dark:text-mint hover:underline underline-offset-4"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {ui.backToHome}
          </a>
        </div>
      </div>
    </main>
  );
}
