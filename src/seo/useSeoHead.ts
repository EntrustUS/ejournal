import { useEffect } from 'react';
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_URL,
  OG_IMAGE_WIDTH,
  SeoRouteState,
  buildJsonLdGraph,
  getPageSeoMeta,
} from './seoConfig.ts';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>) {
  const selector = extra?.hreflang
    ? `link[rel="${rel}"][hreflang="${extra.hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (extra) {
      for (const [k, v] of Object.entries(extra)) {
        el.setAttribute(k, v);
      }
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useSeoHead(state: SeoRouteState) {
  useEffect(() => {
    const meta = getPageSeoMeta(state);

    document.documentElement.lang = meta.lang;
    document.title = meta.title;

    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'keywords', meta.keywords);
    upsertMeta('name', 'robots', meta.robots);

    upsertLink('canonical', meta.canonicalUrl);

    // Sync hreflang links cleanly
    document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((node) => node.remove());
    if (meta.hreflangs) {
      for (const h of meta.hreflangs) {
        upsertLink('alternate', h.href, { hreflang: h.lang });
      }
    }

    // Open Graph
    upsertMeta('property', 'og:type', meta.ogType);
    upsertMeta('property', 'og:site_name', 'ePaper Journal');
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', meta.canonicalUrl);
    upsertMeta('property', 'og:locale', meta.ogLocale);
    upsertMeta('property', 'og:image', OG_IMAGE_URL);
    upsertMeta('property', 'og:image:secure_url', OG_IMAGE_URL);
    upsertMeta('property', 'og:image:type', 'image/jpeg');
    upsertMeta('property', 'og:image:width', String(OG_IMAGE_WIDTH));
    upsertMeta('property', 'og:image:height', String(OG_IMAGE_HEIGHT));
    upsertMeta('property', 'og:image:alt', meta.ogImageAlt);

    document.head
      .querySelectorAll('meta[property="og:locale:alternate"]')
      .forEach((node) => node.remove());
    for (const altLocale of meta.ogLocaleAlternates) {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:locale:alternate');
      m.setAttribute('content', altLocale);
      document.head.appendChild(m);
    }

    // Twitter / X
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', OG_IMAGE_URL);
    upsertMeta('name', 'twitter:image:alt', meta.ogImageAlt);

    // Replace managed JSON-LD graph (and remove any static duplicates if present)
    const jsonLd = buildJsonLdGraph(state);
    const existingScripts = document.head.querySelectorAll(
      'script[type="application/ld+json"]'
    );
    let managedScript = document.head.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"][data-seo-managed="true"]'
    );
    existingScripts.forEach((script) => {
      if (script !== managedScript) {
        script.remove();
      }
    });
    if (!managedScript) {
      managedScript = document.createElement('script');
      managedScript.type = 'application/ld+json';
      managedScript.setAttribute('data-seo-managed', 'true');
      document.head.appendChild(managedScript);
    }
    managedScript.textContent = JSON.stringify(jsonLd);
  }, [state]);
}
