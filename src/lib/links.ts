import type { ExperienceSlug } from '@/lib/content-keys';
import { routing, type Locale } from '@/i18n/routing';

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

/** Build a public href for a locale. Arabic (the default locale) is unprefixed. */
export function localizedPath(locale: Locale, path: string): string {
  const isDefault = locale === routing.defaultLocale;
  if (isDefault) return path || '/';
  if (!path || path === '/') return `/${locale}`;
  return `/${locale}${path.startsWith('/') ? path : `/${path}`}`;
}

export function absoluteUrl(siteUrl: string, path: string): string {
  return `${siteUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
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
