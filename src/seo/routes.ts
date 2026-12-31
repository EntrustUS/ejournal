import { SITE_URL } from '../config.ts';
import { LOCALES, type Locale } from '../i18n/locales.ts';
import { NOT_FOUND_SEO, ROUTES, type PageMeta } from './metadata.ts';

export type RoutePath = keyof typeof ROUTES;
export type FeatureRoute = Extract<RoutePath, `/features/${string}/`>;
export type GuideRoute = Extract<RoutePath, `/guides/${string}/`>;
export type RouteId = RoutePath | '404';

export const ROUTE_PATHS = Object.keys(ROUTES) as RoutePath[];

export const pageMeta = (route: RouteId, locale: Locale): PageMeta =>
  route === '404' ? NOT_FOUND_SEO : ROUTES[route][locale];

/** Splits /es/pricing/ into its language and page. Also accepts /pricing and the older /pricing.html. */
export function matchUrl(pathname: string): { locale: Locale; route: RouteId } {
  const clean = pathname.replace(/\.html$/i, '').replace(/\/+$/, '').replace(/\/index$/, '');
  const prefix = LOCALES.find((l) => l !== 'en' && (clean === `/${l}` || clean.startsWith(`/${l}/`)));
  const path = `${prefix ? clean.slice(prefix.length + 1) : clean}/`;
  if (!Object.hasOwn(ROUTES, path)) return { locale: 'en', route: '404' };
  return { locale: prefix ?? 'en', route: path as RoutePath };
}

/** Old addresses that Google may still list, and the page that replaced each one. */
const MOVED: Record<string, RoutePath> = {
  '/modules/': '/features/',
  '/modules/dashboard/': '/features/dashboard/',
  '/modules/planner/': '/features/planner/',
  '/modules/mood/': '/features/mood/',
  '/modules/reminder/': '/features/reminders/',
  '/modules/paper-notes/': '/features/paper-notes/',
  '/modules/inventory/': '/features/inventory/',
  '/modules/meetings/': '/features/meetings/',
  '/modules/trip/': '/features/trips/',
  '/modules/envelopes/': '/features/budget-envelopes/',
  '/modules/wellness/': '/features/wellness/',
  '/modules/greetings/': '/features/greetings/',
  '/security/': '/privacy/',
  '/delete-account/': '/account-deletion/',
};

/** The current URL for an old address, keeping its language, or null if it never moved. */
export function movedUrl(pathname: string): string | null {
  const [, prefix = '', rest] = /^(?:\/(es|ja))?(\/.*)$/.exec(pathname) ?? [];
  const path = rest?.replace(/\.html$/i, '').replace(/\/*$/, '/');
  return path && Object.hasOwn(MOVED, path) ? urlFor((prefix || 'en') as Locale, MOVED[path]) : null;
}

export const urlFor = (locale: Locale, route: RoutePath) => (locale === 'en' ? route : `/${locale}${route}`);

export const canonicalUrl = (locale: Locale, route: RoutePath) => `${SITE_URL}${urlFor(locale, route)}`;
