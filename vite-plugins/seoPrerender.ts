import fs from 'node:fs/promises';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { loadEnv, runnerImport, type Plugin, type ResolvedConfig } from 'vite';
import { SITE_URL } from '../src/config.ts';
import { LOCALES, type Locale } from '../src/i18n/locales.ts';
import { ROUTE_PATHS, matchUrl, movedUrl, urlFor, type RouteId } from '../src/seo/routes.ts';

type Prerender = typeof import('../src/seo/prerender');
const PRERENDER = 'src/seo/prerender.tsx';

/** Vite answers unknown URLs with an HTML page and status 200. Search engines need a real 404. */
function sendHtmlAs404(res: ServerResponse) {
  const writeHead = res.writeHead;
  res.writeHead = function (this: ServerResponse, status: number, ...rest: unknown[]) {
    const isHtml = String(res.getHeader('Content-Type') ?? '').startsWith('text/html');
    return Reflect.apply(writeHead, this, [status === 200 && isHtml ? 404 : status, ...rest]);
  } as typeof res.writeHead;
}

/** Sends /features, /features.html and old addresses to the current URL, so each page has one URL. */
function redirectToCanonical(req: IncomingMessage, res: ServerResponse, next: () => void) {
  const [pathname, query] = (req.url ?? '/').split('?');
  const { locale, route } = matchUrl(pathname);
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  // www shows the same pages, so search engines would see two copies of the site.
  if (req.headers.host?.split(':')[0] === `www.${new URL(SITE_URL).host}`) {
    res.statusCode = 301;
    res.setHeader('Location', `${SITE_URL}/${(req.url ?? '/').replace(/^\/+/, '')}`);
    return void res.end();
  }
  const url = route === '404' ? movedUrl(pathname) : urlFor(locale, route);
  if (!url) {
    sendHtmlAs404(res);
    return next();
  }
  if (url === pathname) return next();
  res.statusCode = 301;
  res.setHeader('Location', query ? `${url}?${query}` : url);
  res.end();
}

/** The component that renders a route, so its script can be preloaded. */
function pageComponent(route: RouteId): string {
  if (route === '404') return 'NotFoundPage';
  if (route === '/') return 'HomePage';
  if (route.startsWith('/guides/')) return 'GuidePage';
  if (/^\/features\/.+/.test(route)) return 'FeatureDetailPage';
  // The others are named after their URL: /cookie-policy/ is CookiePolicyPage.
  return `${route.replace(/\W+(\w)?/g, (_, letter: string = '') => letter.toUpperCase())}Page`;
}

/** Search Console, Bing and Analytics tags. Each is left out of the build until its value is set (see .env.example). */
function integrationTags(env: Record<string, string>): string {
  const ga = env.SEO_GA_MEASUREMENT_ID;
  let tags = '';
  for (const [key, name] of [
    ['SEO_GOOGLE_VERIFICATION', 'google-site-verification'],
    ['SEO_BING_VERIFICATION', 'msvalidate.01'],
  ]) {
    const value = env[key];
    if (!value) continue;
    if (!/^[\w-]+$/.test(value)) throw new Error(`${key} must be the content value only, not the whole tag`);
    tags += `<meta name="${name}" content="${value}" />\n  `;
  }
  if (ga) {
    if (!/^G-[A-Z0-9]+$/.test(ga)) throw new Error('SEO_GA_MEASUREMENT_ID must look like G-XXXXXXXXXX');
    // Consent starts as denied, so Analytics sets no cookies until a consent banner grants it.
    tags += `<script async src="https://www.googletagmanager.com/gtag/js?id=${ga}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
    gtag('js', new Date());
    gtag('config', '${ga}');
  </script>
  `;
  }
  return tags;
}

/** Serves every page as complete HTML with its own metadata, in dev and in the build. */
export function seoPrerenderPlugin(): Plugin {
  let config: ResolvedConfig;
  return {
    name: 'seo-prerender',
    configResolved(resolved) {
      config = resolved;
    },
    configureServer(server) {
      server.middlewares.use(redirectToCanonical);
      server.middlewares.use('/sitemap.xml', async (_req, res, next) => {
        try {
          const { renderSitemap } = (await server.ssrLoadModule(`/${PRERENDER}`)) as Prerender;
          res.setHeader('Content-Type', 'application/xml');
          res.end(renderSitemap());
        } catch (error) {
          next(error);
        }
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirectToCanonical);
    },
    transformIndexHtml: {
      order: 'post',
      async handler(html, ctx) {
        if (!ctx.server) return html;
        // Vite also calls this for page fragments such as /src/pages/home/home.html. Only index.html is the
        // template. An error here would be shown to every open browser.
        if (path.resolve(ctx.filename) !== path.resolve(config.root, 'index.html')) return html;
        const { renderPage } = (await ctx.server.ssrLoadModule(`/${PRERENDER}`)) as Prerender;
        const pathname = (ctx.originalUrl ?? '/').split(/[?#]/)[0];
        const { locale, route } = matchUrl(pathname);
        return renderPage(html, route, locale);
      },
    },
    writeBundle: {
      order: 'post',
      async handler(_options, bundle) {
        const outDir = path.resolve(config.root, config.build.outDir);
        const template = await fs.readFile(path.join(outDir, 'index.html'), 'utf8');
        const { module } = await runnerImport<Prerender>(path.resolve(config.root, PRERENDER));
        const integrations = integrationTags(loadEnv(config.mode, config.root, 'SEO_'));
        const chunks = Object.values(bundle).filter((item) => item.type === 'chunk');

        const chunkFor = (file: string) => {
          const chunk = chunks.find((c) => c.moduleIds.some((id) => id.endsWith(file)));
          if (!chunk) throw new Error(`No script was built for ${file}`);
          return chunk;
        };
        const write = async (file: string, content: string) => {
          const target = path.join(outDir, file);
          await fs.mkdir(path.dirname(target), { recursive: true });
          await fs.writeFile(target, content);
        };

        const targets: Array<[RouteId, Locale, string]> = [
          ...LOCALES.flatMap((locale) =>
            ROUTE_PATHS.map((route): [RouteId, Locale, string] => [
              route, locale, path.join(urlFor(locale, route), 'index.html'),
            ])
          ),
          ['404', 'en', '404.html'],
        ];
        for (const [route, locale, file] of targets) {
          const page = chunkFor(`/${pageComponent(route)}.tsx`);
          const files = new Set([page.fileName, ...page.imports]);
          if (locale !== 'en') files.add(chunkFor(`/translations/${locale}.json`).fileName);
          const preload = [...files]
            .filter((file) => !template.includes(file))
            .map((chunk) => `<link rel="modulepreload" crossorigin href="/${chunk}" />\n  `)
            .join('');
          await write(file, module.renderPage(template, route, locale, preload + integrations));
        }
        await write('sitemap.xml', module.renderSitemap());
      },
    },
  };
}
