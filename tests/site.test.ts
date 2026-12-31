import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { SITE_URL } from '../src/config.ts';
import { LOCALES } from '../src/i18n/locales.ts';
import { ROUTE_PATHS, matchUrl, movedUrl, urlFor } from '../src/seo/routes.ts';

const file = (path: string) => new URL(`../dist${path}`, import.meta.url);
assert.ok(existsSync(file('/index.html')), 'dist/ is missing. Run `npm run build` first.');

const pages = new Map(
  LOCALES.flatMap((locale) =>
    ROUTE_PATHS.map((route) => {
      const url = urlFor(locale, route);
      return [url, readFileSync(file(`${url}index.html`), 'utf8')] as const;
    })
  )
);
const all = (html: string, pattern: RegExp) => [...html.matchAll(pattern)].map((match) => match[1]);

test('every page has its own title and description', () => {
  for (const pattern of [/<title>(.*?)<\/title>/g, /name="description" content="(.*?)"/g]) {
    const values = [...pages.values()].flatMap((html) => all(html, pattern));
    assert.equal(values.length, pages.size);
    assert.equal(new Set(values).size, pages.size);
  }
});

test('every page has one h1, one main and the right canonical URL', () => {
  for (const [url, html] of pages) {
    assert.equal(all(html, /<(h1)[\s>]/g).length, 1, url);
    assert.equal(all(html, /<(main)[\s>]/g).length, 1, url);
    assert.deepEqual(all(html, /rel="canonical" href="(.*?)"/g), [SITE_URL + url]);
  }
});

test('internal links lead to real pages', () => {
  for (const [url, html] of pages) {
    for (const link of all(html, /<a\b[^>]*?href="(.*?)"/g)) {
      assert.ok(link && link !== '#', `Empty link on ${url}`);
      if (link.startsWith('/')) assert.ok(pages.has(link.split(/[?#]/)[0]), `${url} links to ${link}`);
    }
  }
});

test('the sitemap lists every page', () => {
  const urls = all(readFileSync(file('/sitemap.xml'), 'utf8'), /<loc>(.*?)<\/loc>/g);
  assert.deepEqual(urls.sort(), [...pages.keys()].map((url) => SITE_URL + url).sort());
});

test('old addresses redirect and unknown ones do not', () => {
  assert.equal(movedUrl('/modules/dashboard/'), '/features/dashboard/');
  assert.equal(movedUrl('/es/modules/trip'), '/es/features/trips/');
  assert.equal(movedUrl('/security.html'), '/privacy/');
  assert.equal(movedUrl('/nope/'), null);
  assert.equal(matchUrl('/nope/').route, '404');
});
