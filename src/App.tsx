import React, { useCallback, useEffect, useState } from 'react';
import { HomePage } from './pages/HomePage';
import { FeaturesPage } from './pages/FeaturesPage';
import { HighlightsPage } from './pages/HighlightsPage';
import { PricingPage } from './pages/PricingPage';
import { SecurityPage } from './pages/SecurityPage';
import { FaqPage } from './pages/FaqPage';
import { FeedbackPage } from './pages/FeedbackPage';

function normalizePath(pathname: string): string {
  const clean = pathname.replace(/\.html$/i, '').replace(/\/+$/, '') || '/';
  if (clean === '/index') return '/';
  return clean;
}

export default function App() {
  const [route, setRoute] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback((target: string) => {
    const [rawPath, hash] = target.split('#');
    const nextRoute = normalizePath(rawPath || '/');
    const nextUrl = hash ? `${nextRoute}#${hash}` : nextRoute;

    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setRoute(nextRoute);

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  switch (route) {
    case '/features':
      return <FeaturesPage onNavigate={handleNavigate} />;
    case '/highlights':
      return <HighlightsPage onNavigate={handleNavigate} />;
    case '/pricing':
      return <PricingPage onNavigate={handleNavigate} />;
    case '/security':
      return <SecurityPage onNavigate={handleNavigate} />;
    case '/faq':
      return <FaqPage onNavigate={handleNavigate} />;
    case '/feedback':
      return <FeedbackPage onNavigate={handleNavigate} />;
    case '/':
    default:
      return <HomePage onNavigate={handleNavigate} />;
  }
}
