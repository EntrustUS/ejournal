import { renderToString } from 'react-dom/server';
import { JA_FONTS_URL, PLAY_URL, SITE_NAME, SITE_URL } from '../config';
import { GUIDES, GUIDES_PUBLISHED } from '../content/guides';
import { LanguageContext } from '../i18n/LanguageContext';
import { loadDictionary, type Dictionary } from '../i18n/languages';
import { LOCALES, type Locale } from '../i18n/locales';
import { isGuideRoute, isFeatureRoute, loadPage } from '../pages/registry';
import { ROUTES } from './metadata';
import { ROUTE_PATHS, canonicalUrl, pageMeta, urlFor, type RouteId, type RoutePath } from './routes';

// Loaded up front because the build closes its module loader after importing this file.
const PAGES = new Map(
  await Promise.all(
    [...ROUTE_PATHS, '404' as const].map(async (route) => [route, await loadPage(route)] as const)
  )
);
const DICTIONARIES = new Map<Locale, Dictionary | null>(
  await Promise.all(LOCALES.map(async (locale) => [locale, await loadDictionary(locale)] as const))
);

const OG_LOCALES: Record<Locale, string> = { en: 'en_US', es: 'es_ES', ja: 'ja_JP' };
const ogImage = (locale: Locale) => `${SITE_URL}/og-image${locale === 'en' ? '' : `-${locale}`}.jpg`;
const ogImageObject = (locale: Locale) => ({ '@type': 'ImageObject', url: ogImage(locale), width: 1200, height: 630 });
const translate = (locale: Locale, text: string) => DICTIONARIES.get(locale)?.[text] ?? text;

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const toText = (html: string) =>
  html.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

/** Builds FAQ data from the visible questions, so the two cannot drift apart. */
const faqEntities = (html: string) =>
  [...html.matchAll(/<details class="q"><summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map(
    ([, question, answer]) => ({
      '@type': 'Question',
      name: toText(question),
      acceptedAnswer: { '@type': 'Answer', text: toText(answer) },
    })
  );

function structuredData(route: RoutePath, locale: Locale, html: string) {
  const { title, description } = pageMeta(route, locale);
  const { schemaType } = ROUTES[route];
  const url = canonicalUrl(locale, route);
  const parent: RoutePath[] = isFeatureRoute(route) ? ['/features/'] : isGuideRoute(route) ? ['/guides/'] : [];
  const crumbs: RoutePath[] = ['/', ...parent, route];
  const id = (name: string) => ({ '@id': `${SITE_URL}/#${name}` });
  const graph: object[] = [
    {
      '@type': 'Organization',
      ...id('organization'),
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      email: 'admin@epaperjournal.com',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.png`, width: 347, height: 132 },
    },
    {
      '@type': 'WebSite',
      ...id('website'),
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: ['ePaperJournal', 'epaperjournal.com'],
      inLanguage: LOCALES,
      publisher: id('organization'),
    },
    {
      '@type': schemaType,
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: locale,
      isPartOf: id('website'),
      about: id('app'),
      primaryImageOfPage: ogImageObject(locale),
      ...(route !== '/' && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
      ...(schemaType === 'FAQPage' && { mainEntity: faqEntities(html) }),
      ...(schemaType === 'CollectionPage' && {
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: ROUTE_PATHS.filter((path) => path !== route && path.startsWith(route)).map((path, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: translate(locale, ROUTES[path].name),
            url: canonicalUrl(locale, path),
          })),
        },
      }),
    },
    // Prices, availability and ratings are left out until the site shows them.
    {
      '@type': 'MobileApplication',
      ...id('app'),
      name: SITE_NAME,
      description: ROUTES['/'][locale].description,
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Android',
      url: `${SITE_URL}/`,
      image: ogImage(locale),
      screenshot: `${SITE_URL}/images/dashboard-preview.webp`,
      installUrl: PLAY_URL,
      featureList: ROUTE_PATHS.filter(isFeatureRoute).map((path) => translate(locale, ROUTES[path].name)),
      publisher: id('organization'),
    },
  ];
  if (isGuideRoute(route)) {
    graph.push({
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: translate(locale, GUIDES[route].heading),
      datePublished: GUIDES_PUBLISHED,
      description,
      image: ogImage(locale),
      inLanguage: locale,
      author: id('organization'),
      publisher: id('organization'),
      mainEntityOfPage: { '@id': `${url}#webpage` },
    });
  }
  if (route !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbs.map((crumb, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: translate(locale, ROUTES[crumb].name),
        item: canonicalUrl(locale, crumb),
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function headTags(route: RouteId, locale: Locale, html: string): string {
  const meta = pageMeta(route, locale);
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  if (route === '404') {
    return `<title>${title}</title>
  <meta name="description" content="${description}" />
  <meta name="robots" content="noindex" />`;
  }
  const url = canonicalUrl(locale, route);
  const image = ogImage(locale);
  const alt = escapeHtml(`${SITE_NAME}: ${translate(locale, 'A diary that stays on your device.')}`);
  const others = LOCALES.filter((l) => l !== locale);
  // A script adds them instead when a visitor switches to Japanese (applyHead.ts).
  const fonts =
    locale === 'ja'
      ? `\n  <link rel="stylesheet" media="print" onload="this.media='all'" href="${escapeHtml(JA_FONTS_URL)}" />`
      : '';
  return `<title>${title}</title>${fonts}
  <meta name="description" content="${description}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${url}" />
  ${LOCALES.map((l) => `<link rel="alternate" hreflang="${l}" href="${canonicalUrl(l, route)}" />`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${canonicalUrl('en', route)}" />
  <meta property="og:type" content="${isGuideRoute(route) ? 'article' : 'website'}" />
  <meta property="og:site_name" content="${SITE_NAME}" />
  <meta property="og:locale" content="${OG_LOCALES[locale]}" />
  ${others.map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALES[l]}" />`).join('\n  ')}
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${image}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${alt}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${image}" />
  <meta name="twitter:image:alt" content="${alt}" />
  <script type="application/ld+json">${structuredData(route, locale, html)}</script>`;
}

/** Fills the index.html template with one page's metadata and content. */
export function renderPage(template: string, route: RouteId, locale: Locale, extraHead = ''): string {
  const Page = PAGES.get(route)!;
  const html = renderToString(
    <LanguageContext.Provider
      value={{ language: locale, dictionary: DICTIONARIES.get(locale) ?? null, onLanguageChange: () => { } }}
    >
      <Page onNavigate={() => { }} route={route} locale={locale} />
    </LanguageContext.Provider>
  );
  const seoBlock = /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/;
  const rootDiv = '<div id="root"></div>';
  if (!seoBlock.test(template) || !template.includes(rootDiv)) {
    throw new Error('index.html must keep the SEO:START/SEO:END comments and an empty #root element');
  }
  const page = route === '404' ? route : urlFor(locale, route);
  return template
    .replace('<html lang="en"', `<html lang="${locale}"`)
    .replace(seoBlock, () => `<!-- SEO:START -->\n  ${headTags(route, locale, html)}\n  ${extraHead}<!-- SEO:END -->`)
    .replace(rootDiv, () => `<div id="root" data-page="${page}">${html}</div>`);
}

export function renderSitemap(): string {
  const entries = ROUTE_PATHS.flatMap((route) =>
    LOCALES.map((locale) => {
      const alternates = [...LOCALES.map((l) => [l, l] as const), ['x-default', 'en'] as const]
        .map(([tag, l]) => `    <xhtml:link rel="alternate" hreflang="${tag}" href="${canonicalUrl(l, route)}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${canonicalUrl(locale, route)}</loc>\n${alternates}\n  </url>`;
    })
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}
