import React, { useContext, useMemo, useRef } from 'react';
import { LanguageContext } from '../i18n/LanguageContext';
import { localizeHtml } from '../i18n/localizeHtml';
import { usePageBehaviour, type PageScript } from './usePageBehaviour';

export type { PageScript };

interface HtmlPageWrapperProps {
  css: string;
  html: string;
  scripts: PageScript[];
  onNavigate: (url: string) => void;
}

export function HtmlPageWrapper({ css, html, scripts, onNavigate }: HtmlPageWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { language, dictionary } = useContext(LanguageContext);
  const localized = useMemo(() => localizeHtml(html, language, dictionary), [html, language, dictionary]);

  usePageBehaviour(containerRef, localized, scripts, onNavigate);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {/* Browser extensions can edit this HTML before React starts, which is harmless. */}
      <div ref={containerRef} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: localized }} />
    </>
  );
}
