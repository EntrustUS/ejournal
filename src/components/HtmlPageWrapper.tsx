import React, { useEffect, useRef } from 'react';

export interface PageScript {
  type: 'src' | 'inline';
  value: string;
}

interface HtmlPageWrapperProps {
  title: string;
  description: string;
  css: string;
  html: string;
  scripts: PageScript[];
  onNavigate: (path: string) => void;
}

const INTERNAL_ROUTES: Record<string, string> = {
  'index.html': '/',
  './index.html': '/',
  '/index.html': '/',
  '/': '/',
  'features.html': '/features',
  './features.html': '/features',
  '/features.html': '/features',
  '/features': '/features',
  'highlights.html': '/highlights',
  './highlights.html': '/highlights',
  '/highlights.html': '/highlights',
  '/highlights': '/highlights',
  'pricing.html': '/pricing',
  './pricing.html': '/pricing',
  '/pricing.html': '/pricing',
  '/pricing': '/pricing',
  'security.html': '/security',
  './security.html': '/security',
  '/security.html': '/security',
  '/security': '/security',
  'faq.html': '/faq',
  './faq.html': '/faq',
  '/faq.html': '/faq',
  '/faq': '/faq',
  'feedback.html': '/feedback',
  './feedback.html': '/feedback',
  '/feedback.html': '/feedback',
  '/feedback': '/feedback',
};

export function HtmlPageWrapper({
  title,
  description,
  css,
  html,
  scripts,
  onNavigate,
}: HtmlPageWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = title;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href) return;

      const [rawPath, hash] = href.split('#');
      const mapped = INTERNAL_ROUTES[rawPath];
      if (mapped) {
        e.preventDefault();
        onNavigate(hash ? `${mapped}#${hash}` : mapped);
      }
    };

    container.addEventListener('click', handleClick);

    const injectedScripts: HTMLScriptElement[] = [];
    let cancelled = false;

    const runScripts = async () => {
      for (const s of scripts) {
        if (cancelled) break;
        const el = document.createElement('script');
        if (s.type === 'src') {
          const srcPath = s.value.startsWith('/') || s.value.startsWith('http')
            ? s.value
            : `/${s.value}`;
          await new Promise<void>((resolve) => {
            el.src = `${srcPath}?t=${Date.now()}`;
            el.onload = () => resolve();
            el.onerror = () => resolve();
            document.body.appendChild(el);
            injectedScripts.push(el);
          });
        } else {
          el.textContent = s.value;
          document.body.appendChild(el);
          injectedScripts.push(el);
        }
      }
    };

    runScripts();

    return () => {
      cancelled = true;
      container.removeEventListener('click', handleClick);
      for (const el of injectedScripts) {
        el.remove();
      }
    };
  }, [html, scripts, onNavigate]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div ref={containerRef} dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
