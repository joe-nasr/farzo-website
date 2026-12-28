import type { ExperienceSlug } from '@/lib/content-keys';
import type { Locale } from '@/i18n/routing';
import { BASE_PATH, withBasePath } from '@/lib/base-path';
import { getSiteUrl } from '@/lib/seo';

export const routes = {
  home: '/',
  experiences: '/experiences',
  experience: (slug: ExperienceSlug) => `/experiences/${slug}`,
  ourStory: '/our-story',
  safetyWelfare: '/safety-welfare',
  about: '/about',
  partners: '/partners',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
} as const;

/** Stable route keys, shared by the language toggle and structured data. */
export const navRoutes = {
  home: routes.home,
  experiences: routes.experiences,
  safetyWelfare: routes.safetyWelfare,
  ourStory: routes.ourStory,
  partners: routes.partners,
  contact: routes.contact,
  about: routes.about,
  privacy: routes.privacy,
  terms: routes.terms,
} as const;

/** Ensure an app path has a leading slash and a trailing slash (never a double slash). */
export function normalizeAppPath(path: string): string {
  if (!path || path === '/') return '/';
  const withLeading = path.startsWith('/') ? path : `/${path}`;
  const collapsed = withLeading.replace(/\/{2,}/g, '/');
  return collapsed.endsWith('/') ? collapsed : `${collapsed}/`;
}

/**
 * Build a locale-prefixed public path with a trailing slash, without the
 * basePath. next-intl adds the basePath itself for `<Link>`; use `sitePath`
 * for plain anchors and `pageUrl` for absolute SEO URLs.
 */
export function localizedPath(locale: Locale, path: string): string {
  const normalized = normalizeAppPath(path);
  return normalized === '/' ? `/${locale}/` : `/${locale}${normalized}`;
}

/** Build a site-relative href including the production basePath and trailing slash. */
export function sitePath(locale: Locale, path: string): string {
  return withBasePath(localizedPath(locale, path));
}

export function absoluteUrl(siteUrl: string, path: string): string {
  return `${siteUrl.replace(/\/+$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
}

function siteHasBasePath(siteUrl: string): boolean {
  if (!BASE_PATH) return false;
  try {
    return new URL(siteUrl).pathname.replace(/\/+$/, '') === BASE_PATH;
  } catch {
    return siteUrl.replace(/\/+$/, '').endsWith(BASE_PATH);
  }
}

/**
 * Absolute, indexable URL for a localized page, always including the
 * production basePath and trailing slash (for example
 * https://joe-nasr.github.io/farzo-website/ar-EG/).
 */
export function pageUrl(locale: Locale, path: string): string {
  const siteUrl = getSiteUrl().replace(/\/+$/, '');
  const localized = localizedPath(locale, path);
  return `${siteUrl}${siteHasBasePath(siteUrl) ? localized : withBasePath(localized)}`;
}

/** Absolute URL for a file in /public, with the production basePath applied once. */
export function assetUrl(path: string): string {
  const siteUrl = getSiteUrl();
  let origin = siteUrl;
  try {
    origin = new URL(siteUrl).origin;
  } catch {
    origin = siteUrl.replace(/\/+$/, '');
  }
  return `${origin}${withBasePath(path)}`;
}

export const publicPagePaths = [
  routes.home,
  routes.experiences,
  ...(['first-ride-aswan', 'nile-sunrise-sunset', 'desert-explorer', 'nubian-heritage-journey'] as const).map(routes.experience),
  routes.ourStory,
  routes.safetyWelfare,
  routes.about,
  routes.partners,
  routes.contact,
] as const;

export const legalDraftPaths = [routes.privacy, routes.terms] as const;
