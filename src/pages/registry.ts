import type { ComponentType } from 'react';
import type { Locale } from '../i18n/locales';
import type { GuideRoute, ModuleRoute, RouteId } from '../seo/routes';

export interface PageProps {
  onNavigate: (url: string) => void;
  route: RouteId;
  locale: Locale;
}
export type PageComponent = ComponentType<PageProps>;

const loaders: Record<Exclude<RouteId, ModuleRoute | GuideRoute>, () => Promise<PageComponent>> = {
  '/': () => import('./HomePage').then((m) => m.HomePage),
  '/features/': () => import('./FeaturesPage').then((m) => m.FeaturesPage),
  '/highlights/': () => import('./HighlightsPage').then((m) => m.HighlightsPage),
  '/privacy/': () => import('./SecurityPage').then((m) => m.SecurityPage),
  '/account-deletion/': () => import('./DataDeletionPage').then((m) => m.DataDeletionPage),
  '/cookie-policy/': () => import('./CookiePolicyPage').then((m) => m.CookiePolicyPage),
  '/terms/': () => import('./TermsPage').then((m) => m.TermsPage),
  '/pricing/': () => import('./PricingPage').then((m) => m.PricingPage),
  '/faq/': () => import('./FaqPage').then((m) => m.FaqPage),
  '/tour/': () => import('./TourPage').then((m) => m.TourPage),
  '/help/': () => import('./HelpPage').then((m) => m.HelpPage),
  '/guides/': () => import('./GuidePage').then((m) => m.GuidePage),
  '/feedback/': () => import('./FeedbackPage').then((m) => m.FeedbackPage),
  '404': () => import('./NotFoundPage').then((m) => m.NotFoundPage),
};

export const isModuleRoute = (route: RouteId): route is ModuleRoute => /^\/features\/.+/.test(route);

export const isGuideRoute = (route: RouteId): route is GuideRoute => /^\/guides\/.+/.test(route);

export const loadPage = (route: RouteId): Promise<PageComponent> =>
  isModuleRoute(route) ? import('./ModulePage').then((m) => m.ModulePage) : loaders[isGuideRoute(route) ? '/guides/' : route]();
