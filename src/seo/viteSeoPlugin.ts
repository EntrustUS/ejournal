import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';
import { CONTENT, LOCALIZED_LEGAL_DOCS, PLAY_STORE_BASE } from '../data/content.ts';
import {
  BRAND_NAME,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_URL,
  OG_IMAGE_WIDTH,
  SUPPORT_EMAIL,
  SeoRouteState,
  buildJsonLdGraph,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildPathForState,
  buildRobotsTxt,
  buildSitemapXml,
  getAllPublicRoutes,
  getPageSeoMeta,
  parseRouteFromPath,
} from './seoConfig.ts';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildNoscriptHtml(state: SeoRouteState): string {
  const t = CONTENT[state.lang];
  const docs = LOCALIZED_LEGAL_DOCS[state.lang];
  const meta = getPageSeoMeta(state);

  const pathFor = (modal: SeoRouteState['modal']) =>
    buildPathForState({ lang: state.lang, modal });

  let detailBlock = '';
  if (state.modal.kind === 'pricing') {
    detailBlock = `
      <section aria-label="${escapeHtml(t.pricing.h2)}">
        <h2>${escapeHtml(t.pricing.h2)}</h2>
        <ul>
          <li><strong>${escapeHtml(t.pricing.monthly.name)} (${escapeHtml(t.pricing.monthly.price)} ${escapeHtml(t.pricing.monthly.period)}):</strong> ${escapeHtml(t.pricing.monthly.features.join(', '))}</li>
          <li><strong>${escapeHtml(t.pricing.yearly.name)} (${escapeHtml(t.pricing.yearly.price)} ${escapeHtml(t.pricing.yearly.period)}):</strong> ${escapeHtml(t.pricing.yearly.features.join(', '))}</li>
          <li><strong>${escapeHtml(t.pricing.lifetime.name)} (${escapeHtml(t.pricing.lifetime.price)} ${escapeHtml(t.pricing.lifetime.period)}):</strong> ${escapeHtml(t.pricing.lifetime.features.join(', '))}</li>
        </ul>
        <p>${escapeHtml(t.pricing.note)}</p>
      </section>`;
  } else if (state.modal.kind === 'faq') {
    detailBlock = `
      <section aria-label="${escapeHtml(t.faq.h2)}">
        <h2>${escapeHtml(t.faq.h2)}</h2>
        <dl>
          ${t.faq.items
            .map(
              (item) =>
                `<dt>${escapeHtml(item.q)}</dt><dd>${escapeHtml(item.a)}</dd>`
            )
            .join('\n          ')}
        </dl>
      </section>`;
  } else if (state.modal.kind === 'legal') {
    const doc = docs[state.modal.doc];
    detailBlock = `
      <article aria-label="${escapeHtml(doc.title)}">
        <h2>${escapeHtml(doc.title)}</h2>
        ${doc.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n        ')}
      </article>`;
  } else if (state.modal.kind === 'module') {
    const targetModuleId = state.modal.moduleId;
    const mod = t.overview.modules.find((m) => m.id === targetModuleId);
    if (mod) {
      detailBlock = `
      <article aria-label="${escapeHtml(mod.name)}">
        <h2>${escapeHtml(mod.name)} (${escapeHtml(t.overview.freeLabel)})</h2>
        <p>${escapeHtml(mod.oneLiner)}</p>
      </article>`;
    }
  }

  const modulesList = t.overview.modules
    .map((m) => {
      const modHref = pathFor({
        kind: 'module',
        moduleId: m.id === 'conferences' ? 'meetings' : m.id,
      });
      return `<li><a href="${escapeHtml(modHref)}">${escapeHtml(m.name)}</a> — ${escapeHtml(m.oneLiner)} (${escapeHtml(t.overview.freeLabel)})</li>`;
    })
    .join('\n          ');

  const faqList = t.faq.items
    .map((item) => `<dt>${escapeHtml(item.q)}</dt><dd>${escapeHtml(item.a)}</dd>`)
    .join('\n          ');

  const navLabel =
    state.lang === 'es'
      ? 'Navegación principal'
      : state.lang === 'ja'
        ? 'メインナビゲーション'
        : 'Primary';

  return `<noscript>
      <main>
        <header>
          <p>${escapeHtml(BRAND_NAME)} — ${escapeHtml(t.hero.eyebrow)}</p>
          <nav aria-label="${escapeHtml(navLabel)}">
            <a href="/" hreflang="en">English</a> | <a href="/es/" hreflang="es">Español</a> | <a href="/ja/" hreflang="ja">日本語</a> |
            <a href="${escapeHtml(pathFor({ kind: 'pricing' }))}">${escapeHtml(t.nav.pricing)}</a> |
            <a href="${escapeHtml(pathFor({ kind: 'faq' }))}">${escapeHtml(t.nav.faq)}</a> |
            <a href="${escapeHtml(pathFor({ kind: 'legal', doc: 'privacy' }))}">${escapeHtml(t.footer.privacyPolicy)}</a>
          </nav>
        </header>
        <h1>${escapeHtml(meta.schemaMode === 'home' ? t.hero.h1 : meta.title)}</h1>
        <p>${escapeHtml(meta.description)}</p>
        ${detailBlock}
        <section aria-label="${escapeHtml(t.overview.h2)}">
          <h2>${escapeHtml(t.overview.h2)}</h2>
          <p>${escapeHtml(t.overview.intro)}</p>
          <ul>
            ${modulesList}
          </ul>
        </section>
        <section aria-label="${escapeHtml(t.privacy.h2)}">
          <h2>${escapeHtml(t.privacy.h2)}</h2>
          <p>${escapeHtml(t.privacy.sub)}</p>
          <ul>
            ${t.privacy.cards.map((c) => `<li><strong>${escapeHtml(c.title)}:</strong> ${escapeHtml(c.body)}</li>`).join('\n            ')}
          </ul>
        </section>
        <section aria-label="${escapeHtml(t.faq.h2)}">
          <h2>${escapeHtml(t.faq.h2)}</h2>
          <dl>
            ${faqList}
          </dl>
        </section>
        <footer>
          <p><a href="${escapeHtml(PLAY_STORE_BASE)}">${escapeHtml(t.nav.cta)}</a> · <a href="mailto:${escapeHtml(SUPPORT_EMAIL)}">${escapeHtml(SUPPORT_EMAIL)}</a></p>
          <p><a href="${escapeHtml(pathFor({ kind: 'legal', doc: 'privacy' }))}">${escapeHtml(t.footer.privacyPolicy)}</a> · <a href="${escapeHtml(pathFor({ kind: 'legal', doc: 'deletion' }))}">${escapeHtml(t.footer.accountDeletion)}</a></p>
        </footer>
      </main>
    </noscript>`;
}

export function injectRouteSeoHtml(baseHtml: string, state: SeoRouteState): string {
  const meta = getPageSeoMeta(state);
  const jsonLd = buildJsonLdGraph(state);

  const hreflangTags = meta.hreflangs
    ? meta.hreflangs
        .map(
          (h) =>
            `    <link rel="alternate" hreflang="${escapeHtml(h.lang)}" href="${escapeHtml(h.href)}" />`
        )
        .join('\n')
    : '';

  const ogAltLocales = meta.ogLocaleAlternates
    .map(
      (loc) =>
        `    <meta property="og:locale:alternate" content="${escapeHtml(loc)}" />`
    )
    .join('\n');

  const seoHeadBlock = `<!-- SEO:START -->
    <title>${escapeHtml(meta.title)}</title>
    <meta name="description" content="${escapeHtml(meta.description)}" />
    <meta name="keywords" content="${escapeHtml(meta.keywords)}" />
    <meta name="robots" content="${escapeHtml(meta.robots)}" />
    <link rel="canonical" href="${escapeHtml(meta.canonicalUrl)}" />
${hreflangTags}
    <meta property="og:type" content="${meta.ogType}" />
    <meta property="og:site_name" content="${escapeHtml(BRAND_NAME)}" />
    <meta property="og:title" content="${escapeHtml(meta.title)}" />
    <meta property="og:description" content="${escapeHtml(meta.description)}" />
    <meta property="og:url" content="${escapeHtml(meta.canonicalUrl)}" />
    <meta property="og:locale" content="${escapeHtml(meta.ogLocale)}" />
${ogAltLocales}
    <meta property="og:image" content="${escapeHtml(OG_IMAGE_URL)}" />
    <meta property="og:image:secure_url" content="${escapeHtml(OG_IMAGE_URL)}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />
    <meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />
    <meta property="og:image:alt" content="${escapeHtml(meta.ogImageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />
    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />
    <meta name="twitter:image" content="${escapeHtml(OG_IMAGE_URL)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(meta.ogImageAlt)}" />
    <script type="application/ld+json" data-seo-managed="true">${JSON.stringify(jsonLd)}</script>
    <!-- SEO:END -->`;

  let html = baseHtml.replace(
    /<html\s+lang="[^"]*"/i,
    `<html lang="${escapeHtml(meta.lang)}"`
  );

  html = html.replace(
    /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/,
    seoHeadBlock
  );

  const noscriptBlock = buildNoscriptHtml(state);
  html = html.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${noscriptBlock}</div>`
  );

  return html;
}

export function syncPublicSeoFiles(rootDir: string) {
  const publicDir = path.resolve(rootDir, 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), buildRobotsTxt(), 'utf8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), buildSitemapXml(), 'utf8');
  fs.writeFileSync(path.join(publicDir, 'llms.txt'), buildLlmsTxt(), 'utf8');
  fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), buildLlmsFullTxt(), 'utf8');
}

export function seoStaticPrerenderPlugin(rootDir: string): Plugin {
  return {
    name: 'epaper-seo-static-prerender',
    buildStart() {
      syncPublicSeoFiles(rootDir);
    },
    configureServer(server) {
      syncPublicSeoFiles(rootDir);
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0] ?? '/';
        if (url === '/robots.txt') {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.end(buildRobotsTxt());
          return;
        }
        if (url === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.end(buildSitemapXml());
          return;
        }
        if (url === '/llms.txt' || url === '/llms-full.txt') {
          res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
          res.end(url === '/llms.txt' ? buildLlmsTxt() : buildLlmsFullTxt());
          return;
        }
        if (
          req.method === 'GET' &&
          !url.startsWith('/src/') &&
          !url.startsWith('/@') &&
          !url.startsWith('/node_modules/') &&
          !url.includes('.') &&
          url !== '/'
        ) {
          const state = parseRouteFromPath(url);
          const indexPath = path.resolve(rootDir, 'index.html');
          if (fs.existsSync(indexPath)) {
            const rawHtml = fs.readFileSync(indexPath, 'utf8');
            const transformed = await server.transformIndexHtml(url, rawHtml);
            const routeHtml = injectRouteSeoHtml(transformed, state);
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(routeHtml);
            return;
          }
        }
        next();
      });
    },
    closeBundle(error?: Error) {
      if (error) return;
      const distDir = path.resolve(rootDir, 'dist');
      const distIndexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(distIndexPath)) return;

      const baseHtml = fs.readFileSync(distIndexPath, 'utf8');
      const routes = getAllPublicRoutes();

      for (const route of routes) {
        const meta = getPageSeoMeta(route);
        const renderedHtml = injectRouteSeoHtml(baseHtml, route);
        const relPath = meta.path.replace(/^\/+|\/+$/g, '');
        const outDir = relPath ? path.join(distDir, relPath) : distDir;
        fs.mkdirSync(outDir, { recursive: true });
        fs.writeFileSync(path.join(outDir, 'index.html'), renderedHtml, 'utf8');
      }

      // Ensure robots.txt, sitemap.xml, llms.txt, llms-full.txt are in dist/
      fs.writeFileSync(path.join(distDir, 'robots.txt'), buildRobotsTxt(), 'utf8');
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(), 'utf8');
      fs.writeFileSync(path.join(distDir, 'llms.txt'), buildLlmsTxt(), 'utf8');
      fs.writeFileSync(path.join(distDir, 'llms-full.txt'), buildLlmsFullTxt(), 'utf8');

      // Remove unused internal artifacts from dist/assets/aistudio while preserving active site assets
      const activeAiStudioAssets = new Set([
        'image_12752e80.png',
        'image_12752e80.webp',
        'mobile-app-dashboard-screen_fd704365.jpg',
        'mobile-app-dashboard-screen_fd704365.webp',
        'mobile-app-dashboard-screen_fd704365-540w.webp',
      ]);
      const distAiStudio = path.join(distDir, 'assets', 'aistudio');
      if (fs.existsSync(distAiStudio)) {
        for (const entry of fs.readdirSync(distAiStudio)) {
          if (!activeAiStudioAssets.has(entry)) {
            fs.rmSync(path.join(distAiStudio, entry), { recursive: true, force: true });
          }
        }
      }
    },
  };
}
