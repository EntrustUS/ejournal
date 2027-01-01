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

test('titles and descriptions fit in search results', () => {
  for (const [url, html] of pages) {
    const [title] = all(html, /<title>(.*?)<\/title>/g).map((text) => text.replace(/&amp;/g, '&'));
    const [description] = all(html, /name="description" content="(.*?)"/g).map((text) => text.replace(/&amp;/g, '&'));
    assert.ok(title.length <= 60, `${url} title has ${title.length} characters`);
    assert.ok(description.length >= 50 && description.length <= 160, `${url} description has ${description.length} characters`);
  }
});

test('every page lists all its language versions', () => {
  for (const [url, html] of pages) {
    const { route } = matchUrl(url);
    const expected = [...LOCALES.map((locale) => SITE_URL + urlFor(locale, route as never)), `${SITE_URL}${route}`];
    assert.deepEqual(all(html, /rel="alternate" hreflang="[^"]*" href="(.*?)"/g), expected, url);
  }
});

test('structured data is valid and its links are real pages', () => {
  for (const [url, html] of pages) {
    const [json] = all(html, /<script type="application\/ld\+json">(.*?)<\/script>/gs);
    const graph: Array<Record<string, any>> = JSON.parse(json)['@graph'];
    const lists = [
      ...graph.filter((item) => item['@type'] === 'BreadcrumbList').map((item) => item.itemListElement),
      ...graph.filter((item) => item['@type'] === 'CollectionPage').map((item) => item.mainEntity.itemListElement),
    ];
    for (const entry of lists.flat()) {
      assert.ok(pages.has((entry.item ?? entry.url).replace(SITE_URL, '')), `${url}: ${JSON.stringify(entry)}`);
    }
  }
});

test('only Japanese pages load the large Japanese fonts', () => {
  for (const [url, html] of pages) assert.equal(html.includes('Noto+Sans+JP'), url.startsWith('/ja/'), url);
});

test('images have alt text and a size, so the page does not jump', () => {
  for (const [url, html] of pages) {
    for (const image of all(html, /(<img\b[^>]*>)/g)) {
      for (const attribute of ['alt', 'width', 'height']) assert.match(image, new RegExp(`\\b${attribute}="[^"]+"`), url);
    }
  }
});
