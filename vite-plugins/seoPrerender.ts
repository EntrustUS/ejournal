import fs from 'node:fs/promises';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { runnerImport, type Plugin, type ResolvedConfig } from 'vite';
import { LOCALES, type Locale } from '../src/i18n/locales.ts';
import { ROUTE_PATHS, matchUrl, urlFor, type RouteId } from '../src/seo/routes.ts';

type Prerender = typeof import('../src/seo/prerender');
const PRERENDER = 'src/seo/prerender.tsx';

/** Sends /features and /features.html to /features/, so each page has one URL. */
function redirectToCanonical(req: IncomingMessage, res: ServerResponse, next: () => void) {
  const [pathname, query] = (req.url ?? '/').split('?');
  const { locale, route } = matchUrl(pathname);
  if (route === '404' || req.method !== 'GET') return next();
  const url = urlFor(locale, route);
  if (url === pathname) return next();
  res.statusCode = 301;
  res.setHeader('Location', query ? `${url}?${query}` : url);
  res.end();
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
        const chunks = Object.values(bundle).filter((item) => item.type === 'chunk');

        const chunkFor = (file: string) => chunks.find((c) => c.facadeModuleId?.endsWith(file))?.fileName;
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
          const name =
            route === '404' ? 'NotFound'
            : route === '/' ? 'Home'
            : /^\/features\/.+/.test(route) ? 'Module'
            : route[1].toUpperCase() + route.slice(2, -1);
          const preload = [chunkFor(`/pages/${name}Page.tsx`), chunkFor(`/i18n/${locale}.json`)]
            .filter(Boolean)
            .map((chunk) => `<link rel="modulepreload" crossorigin href="/${chunk}" />\n  `)
            .join('');
          await write(file, module.renderPage(template, route, locale, preload));
        }
        await write('sitemap.xml', module.renderSitemap());
      },
    },
  };
}
