import React, { useContext, useMemo, useRef, type ReactNode } from 'react';
import { LanguageContext } from '../i18n/LanguageContext';
import { localizeHtml } from '../i18n/localizeHtml';
import { PAGE_CSS, PAGE_HTML, PAGE_SCRIPTS } from '../pages/FeaturesPage';
import { usePageBehaviour } from './usePageBehaviour';

// The header and footer are shared with the Features page.
const HEADER = PAGE_HTML.slice(PAGE_HTML.indexOf('<header'), PAGE_HTML.indexOf('</header>') + '</header>'.length);
const FOOTER = PAGE_HTML.slice(PAGE_HTML.indexOf('<footer'), PAGE_HTML.indexOf('</footer>') + '</footer>'.length);

const SITE_PAGE_CSS = `
.site-page{background:var(--bg);color:var(--ink);font-family:var(--sans);font-size:18px;line-height:1.6}
`;

interface SitePageProps {
  css: string;
  children: ReactNode;
  onNavigate: (url: string) => void;
}

/**
 * Wraps interactive React content in the site's header and footer. Browser
 * extensions may edit any <div>, so each one here suppresses hydration warnings.
 */
export function SitePage({ css, children, onNavigate }: SitePageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { language, dictionary } = useContext(LanguageContext);
  const [header, footer] = useMemo(
    () => [HEADER, FOOTER].map((html) => localizeHtml(html, language, dictionary)),
    [language, dictionary]
  );
  usePageBehaviour(containerRef, header, PAGE_SCRIPTS, onNavigate);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS + SITE_PAGE_CSS + css }} />
      <div ref={containerRef} suppressHydrationWarning>
        <main className="site-page">
          <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: header }} />
          {children}
          <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: footer }} />
        </main>
      </div>
    </>
  );
}
