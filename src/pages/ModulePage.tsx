import React from 'react';
import { HtmlPageWrapper } from '../components/HtmlPageWrapper';
import type { Locale } from '../i18n/locales';
import { MODULES, MODULE_SECTIONS } from '../modules/content';
import { ROUTES, type ModuleRoute } from '../seo/routes';
import { PAGE_CSS, PAGE_SCRIPTS } from './FeaturesPage';
import { ACCENTS, FOOTER, HEADER, PLAY_URL, SERIF, escapeHtml } from './layout';
import { isModuleRoute, type PageProps } from './registry';

/** English interface text here is translated by HtmlPageWrapper. */
function buildHtml(route: ModuleRoute, locale: Locale): string {
  const { heading, intro, points } = MODULES[route][locale];
  const cards = points
    .map(
      ([title, text], i) =>
        `<div style="background:var(--card);border:1px solid var(--line);border-top:4px solid ${ACCENTS[i % 4]};border-radius:10px;padding:22px"><h2 style="${SERIF};font-size:22px;margin:0 0 8px">${escapeHtml(title)}</h2><p style="margin:0">${escapeHtml(text)}</p></div>`
    )
    .join('');
  const others = (Object.keys(MODULES) as ModuleRoute[])
    .filter((other) => other !== route)
    .map((other) => `<li><a href="${other}" style="display:inline-block;padding:10px 0">${ROUTES[other].name}</a></li>`)
    .join('');

  const extra = MODULE_SECTIONS[route];
  const section = extra
    ? `<h2 style="${SERIF};font-size:28px;margin:48px 0 12px">${escapeHtml(extra.title)}</h2><p style="margin:0;max-width:62ch">${escapeHtml(extra.text)}</p>${
        extra.guide
          ? `<p style="margin:8px 0 0"><a href="${extra.guide}" style="display:inline-block;padding:10px 0;font-weight:600">${ROUTES[extra.guide].name}</a></p>`
          : ''
      }`
    : '';

  return `${HEADER}<div style="max-width:1000px;margin:0 auto;padding:40px 24px 80px">
<p style="margin:0 0 24px;font-size:15px"><a href="/features/" style="display:inline-block;padding:10px 0">Features</a> <span aria-hidden="true">›</span> <span>${ROUTES[route].name}</span></p>
<h1 style="${SERIF};font-size:clamp(32px,5vw,44px);margin:0 0 12px">${escapeHtml(heading)}</h1>
<p style="margin:0 0 36px;max-width:62ch">${escapeHtml(intro)}</p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:20px">${cards}</div>
${section}
<p style="margin:48px 0 0;text-align:center"><a href="${PLAY_URL}" style="display:inline-block;padding:16px 30px;border-radius:6px;background:#0E6B5E;color:#FFFFFF;font-weight:600;text-decoration:none">Start your 7-day free trial</a><br><a href="/pricing/" style="display:inline-block;padding:10px 0">See plans and billing terms</a></p>
<h2 style="${SERIF};font-size:26px;margin:56px 0 8px">Twelve tools, one tap apart</h2>
<ul style="list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:0 28px">${others}</ul>
</div>${FOOTER}`;
}

export function ModulePage({ onNavigate, route, locale }: PageProps) {
  if (!isModuleRoute(route)) return null;
  return (
    <HtmlPageWrapper css={PAGE_CSS} html={buildHtml(route, locale)} scripts={PAGE_SCRIPTS} onNavigate={onNavigate} />
  );
}
