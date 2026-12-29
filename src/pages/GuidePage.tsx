import React from 'react';
import { HtmlPageWrapper } from '../components/HtmlPageWrapper';
import { GUIDES, type GuideSection } from '../guides/content';
import type { GuideRoute } from '../seo/routes';
import { PAGE_CSS, PAGE_SCRIPTS } from './FeaturesPage';
import { ACCENTS, FOOTER, HEADER, SERIF, escapeHtml } from './layout';
import { isGuideRoute, type PageProps } from './registry';

// Long German words do not fit small phones otherwise.
const GUIDE_CSS = `${PAGE_CSS}\n:lang(de) :is(h1,h2,h3){hyphens:auto}`;
const GUIDE_ROUTES = Object.keys(GUIDES) as GuideRoute[];

const list = (tag: 'ol' | 'ul', items: string[]) =>
  `<${tag} style="margin:0;padding-left:24px">${items.map((item) => `<li style="margin:0 0 8px">${escapeHtml(item)}</li>`).join('')}</${tag}>`;

function sectionHtml({ title, text, steps, points, link }: GuideSection): string {
  return `<h2 style="${SERIF};font-size:28px;margin:40px 0 12px">${escapeHtml(title)}</h2>${
    text ? `<p style="margin:0">${escapeHtml(text)}</p>` : ''
  }${steps ? list('ol', steps) : ''}${points ? list('ul', points) : ''}${
    link ? `<p style="margin:12px 0 0"><a href="${link.href}" style="display:inline-block;padding:10px 0;font-weight:600">${link.label}</a></p>` : ''
  }`;
}

const cards = (routes: GuideRoute[]) =>
  `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:20px">${routes
    .map(
      (route, i) =>
        `<div style="background:var(--card);border:1px solid var(--line);border-top:4px solid ${ACCENTS[i % 4]};border-radius:10px;padding:22px"><h2 style="${SERIF};font-size:22px;margin:0 0 8px"><a href="${route}">${GUIDES[route].heading}</a></h2><p style="margin:0">${escapeHtml(GUIDES[route].intro)}</p></div>`
    )
    .join('')}</div>`;

/** English text here is translated by HtmlPageWrapper. */
function guideHtml(route: GuideRoute): string {
  const { heading, intro, sections } = GUIDES[route];
  return `${HEADER}<div style="max-width:760px;margin:0 auto;padding:40px 24px 80px">
<p style="margin:0 0 24px;font-size:15px"><a href="/guides/" style="display:inline-block;padding:10px 0">Guides</a></p>
<h1 style="${SERIF};font-size:clamp(32px,5vw,44px);margin:0 0 12px">${escapeHtml(heading)}</h1>
<p style="margin:0">${escapeHtml(intro)}</p>
${sections.map(sectionHtml).join('')}
<h2 style="${SERIF};font-size:26px;margin:56px 0 16px">Journaling guides</h2>
${cards(GUIDE_ROUTES.filter((other) => other !== route)).replace(/<(\/?)h2/g, '<$1h3')}
</div>${FOOTER}`;
}

const HUB_HTML = `${HEADER}<div style="max-width:1000px;margin:0 auto;padding:56px 24px 80px">
<h1 style="${SERIF};font-size:clamp(32px,10vw,44px);margin:0 0 12px">Journaling guides</h1>
<p style="margin:0 0 32px">Short, practical guides to journaling, gratitude and meeting notes.</p>
${cards(GUIDE_ROUTES)}
</div>${FOOTER}`;

export function GuidePage({ onNavigate, route }: PageProps) {
  return (
    <HtmlPageWrapper
      css={GUIDE_CSS}
      html={isGuideRoute(route) ? guideHtml(route) : HUB_HTML}
      scripts={PAGE_SCRIPTS}
      onNavigate={onNavigate}
    />
  );
}
