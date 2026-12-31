import fs from 'node:fs/promises';
import type { IncomingMessage, ServerResponse } from 'node:http';
import path from 'node:path';
import { createFeedbackReader } from '../feedback/store.ts';
import { HttpError, readJson, sendJson } from '../http.ts';
import { createAuth } from './auth.ts';
import { queryFeedback } from './query.ts';
import { summariseFeedback } from './stats.ts';

const UI = path.join(import.meta.dirname, 'ui');
const MAX_LOGIN_BYTES = 4 * 1024;

/** Files anyone may load. They contain no feedback. */
const ASSETS: Record<string, [file: string, type: string]> = {
  '/admin/admin.css': ['admin.css', 'text/css; charset=utf-8'],
  '/admin/login.js': ['login.client.js', 'text/javascript; charset=utf-8'],
  '/admin/shared.js': ['shared.client.js', 'text/javascript; charset=utf-8'],
  '/admin/dashboard.js': ['dashboard.client.js', 'text/javascript; charset=utf-8'],
  '/admin/feedback.js': ['feedback.client.js', 'text/javascript; charset=utf-8'],
  '/admin/fonts/figtree.woff2': ['fonts/figtree.woff2', 'font/woff2'],
  '/admin/fonts/shippori-mincho.woff2': ['fonts/shippori-mincho.woff2', 'font/woff2'],
};

/** Pages that need a login. Each is placed inside shell.html. */
const PAGES: Record<string, [file: string, title: string]> = {
  '/admin/dashboard': ['dashboard.html', 'Dashboard'],
  '/admin/feedback': ['feedback.html', 'Feedback'],
};

const HEADERS = {
  'Cache-Control': 'no-store',
  'Content-Security-Policy':
    "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; " +
    "form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow',
};

const redirect = (res: ServerResponse, location: string) => {
  res.statusCode = 302;
  res.setHeader('Location', location);
  res.end();
};

function requireMethod(req: IncomingMessage, ...allowed: string[]) {
  if (!allowed.includes(req.method ?? '')) throw new HttpError(405, `Use ${allowed[0]}`);
}

/** Browsers say where a request came from, so other sites cannot sign the admin in or out. */
function requireSameOrigin(req: IncomingMessage) {
  const site = req.headers['sec-fetch-site'];
  if (site && site !== 'same-origin') throw new HttpError(403, 'Request blocked');
}

/** Answers everything under /admin and passes other requests on. */
export function createAdminHandler({ feedbackFile, envFile }: { feedbackFile: string; envFile: string }) {
  const auth = createAuth(envFile);
  const readFeedback = createFeedbackReader(feedbackFile);

  const sendFile = async (res: ServerResponse, file: string, type = 'text/html; charset=utf-8') => {
    const content = await fs.readFile(path.join(UI, file));
    res.setHeader('Content-Type', type);
    res.end(content);
  };

  const sendPage = async (res: ServerResponse, pathname: string) => {
    const [file, title] = PAGES[pathname];
    const [shell, icons, content] = await Promise.all(
      ['shell.html', 'icons.html', file].map((name) => fs.readFile(path.join(UI, name), 'utf8'))
    );
    const parts: Record<string, string> = { icons, content, title };
    const html = shell
      .replace(/\{\{(\w+)\}\}/g, (_, name: string) => parts[name])
      .replace(`<a href="${pathname}"`, '$& aria-current="page"');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(html);
  };

  async function respond(req: IncomingMessage, res: ServerResponse, pathname: string, query: URLSearchParams) {
    switch (pathname) {
      case '/admin':
        requireMethod(req, 'GET', 'HEAD');
        return auth.isSignedIn(req) ? redirect(res, '/admin/dashboard') : sendFile(res, 'login.html');

      case '/admin/api/login': {
        requireMethod(req, 'POST');
        requireSameOrigin(req);
        const { username, password } = await readJson(req, MAX_LOGIN_BYTES);
        res.setHeader('Set-Cookie', await auth.signIn(req, username, password));
        return sendJson(res, 200, { ok: true });
      }

      case '/admin/api/logout':
        requireMethod(req, 'POST');
        requireSameOrigin(req);
        res.setHeader('Set-Cookie', auth.signOut(req));
        return sendJson(res, 200, { ok: true });
    }

    if (Object.hasOwn(PAGES, pathname)) {
      requireMethod(req, 'GET', 'HEAD');
      return auth.isSignedIn(req) ? sendPage(res, pathname) : redirect(res, '/admin');
    }
    if (Object.hasOwn(ASSETS, pathname)) {
      requireMethod(req, 'GET', 'HEAD');
      if (pathname.startsWith('/admin/fonts/')) res.setHeader('Cache-Control', 'public, max-age=604800');
      return sendFile(res, ...ASSETS[pathname]);
    }

    // Everything below needs a login, including the answer that an address does not exist.
    if (!auth.isSignedIn(req)) throw new HttpError(401, 'Please sign in');
    const read = { '/admin/api/feedback': queryFeedback, '/admin/api/stats': summariseFeedback }[pathname];
    if (!read) throw new HttpError(404, 'Not found');
    requireMethod(req, 'GET', 'HEAD');
    return sendJson(res, 200, read(await readFeedback(), query));
  }

  return async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const [address, query] = (req.url ?? '/').split('?');
    if (!/^\/admin(\/|$)/.test(address)) return next();
    for (const [name, value] of Object.entries(HEADERS)) res.setHeader(name, value);
    try {
      await respond(req, res, address.replace(/\/+$/, ''), new URLSearchParams(query));
    } catch (error) {
      const known = error instanceof HttpError;
      if (!known) console.error('[admin] Request failed (is feedback.xlsx open in Excel?)', error);
      sendJson(res, known ? error.status : 500, {
        ok: false,
        error: known ? error.message : 'Could not read feedback.xlsx. Close it if it is open in Excel, then try again.',
      });
    }
  };
}
