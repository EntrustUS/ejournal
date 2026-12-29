import React from 'react';
import { HtmlPageWrapper, type PageScript } from '../components/HtmlPageWrapper';

const PAGE_CSS = `
body{margin:0;background:#F3F6F2;color:#12231F;font-family:var(--sans);font-size:18px;line-height:1.6}
main{max-width:640px;margin:0 auto;padding:72px 24px;text-align:center}
main h1{font-family:var(--serif);font-size:40px;line-height:1.25;margin:32px 0 12px}
main a{color:#0E6B5E;display:inline-block;padding:10px 12px;font-weight:600}
:root[data-theme=dark] body{background:#0F1917;color:#EAF1EE}
:root[data-theme=dark] main a{color:#7FD0BF}
:root[data-theme=dark] main img{background:#fff;border-radius:8px;padding:4px 8px}
`;

const PAGE_HTML = `<main>
<img src="/images/logo.webp" width="347" height="132" alt="ePaper Journal" style="height:56px;width:auto">
<h1>Page not found</h1>
<p>That page doesn’t exist or has moved.</p>
<nav aria-label="Main pages"><a href="/">Home</a><a href="/features/">Features</a><a href="/pricing/">Pricing</a><a href="/faq/">FAQ</a></nav>
</main>`;

const PAGE_SCRIPTS: PageScript[] = [];

export function NotFoundPage({ onNavigate }: { onNavigate: (url: string) => void }) {
  return <HtmlPageWrapper css={PAGE_CSS} html={PAGE_HTML} scripts={PAGE_SCRIPTS} onNavigate={onNavigate} />;
}
