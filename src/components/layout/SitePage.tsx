import { useContext, useMemo, useRef, type ReactNode } from 'react';
import { LanguageContext } from '../../i18n/LanguageContext';
import { localizeHtml } from '../../i18n/localizeHtml';
import { usePageBehaviour } from '../../hooks/usePageBehaviour';
import { FOOTER, HEADER, SITE_CSS, SITE_SCRIPTS } from './shell';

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
  usePageBehaviour(containerRef, header, SITE_SCRIPTS, onNavigate);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: SITE_CSS + SITE_PAGE_CSS + css }} />
      <div ref={containerRef} suppressHydrationWarning>
        <div className="site-page" suppressHydrationWarning>
          <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: header }} />
          <main>{children}</main>
          <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: footer }} />
        </div>
      </div>
    </>
  );
}
