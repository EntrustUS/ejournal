import type { ComponentType } from 'react';
import type { Locale } from '../i18n/locales';
import type { GuideRoute, FeatureRoute, RouteId } from '../seo/routes';

export interface PageProps {
  onNavigate: (url: string) => void;
  route: RouteId;
  locale: Locale;
}
export type PageComponent = ComponentType<PageProps>;

const loaders: Record<Exclude<RouteId, FeatureRoute | GuideRoute>, () => Promise<PageComponent>> = {
  '/': () => import('./home/HomePage').then((m) => m.HomePage),
  '/features/': () => import('./features/FeaturesPage').then((m) => m.FeaturesPage),
  '/highlights/': () => import('./highlights/HighlightsPage').then((m) => m.HighlightsPage),
  '/privacy/': () => import('./privacy/PrivacyPage').then((m) => m.PrivacyPage),
  '/privacy-policy/': () => import('./privacy-policy/PrivacyPolicyPage').then((m) => m.PrivacyPolicyPage),
  '/account-deletion/': () => import('./account-deletion/AccountDeletionPage').then((m) => m.AccountDeletionPage),
  '/cookie-policy/': () => import('./cookie-policy/CookiePolicyPage').then((m) => m.CookiePolicyPage),
  '/terms/': () => import('./terms/TermsPage').then((m) => m.TermsPage),
  '/pricing/': () => import('./pricing/PricingPage').then((m) => m.PricingPage),
  '/faq/': () => import('./faq/FaqPage').then((m) => m.FaqPage),
  '/tour/': () => import('./tour/TourPage').then((m) => m.TourPage),
  '/help/': () => import('./help/HelpPage').then((m) => m.HelpPage),
  '/guides/': () => import('./guides/GuidePage').then((m) => m.GuidePage),
  '/feedback/': () => import('./feedback/FeedbackPage').then((m) => m.FeedbackPage),
  '404': () => import('./not-found/NotFoundPage').then((m) => m.NotFoundPage),
};

export const isFeatureRoute = (route: RouteId): route is FeatureRoute => /^\/features\/.+/.test(route);

export const isGuideRoute = (route: RouteId): route is GuideRoute => /^\/guides\/.+/.test(route);

export const loadPage = (route: RouteId): Promise<PageComponent> =>
  isFeatureRoute(route) ? import('./feature-detail/FeatureDetailPage').then((m) => m.FeatureDetailPage) : loaders[isGuideRoute(route) ? '/guides/' : route]();
