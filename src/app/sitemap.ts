import type { MetadataRoute } from 'next';
import { routing, type Locale } from '@/i18n/routing';
import { absoluteUrl, localizedPath, publicPagePaths, routes } from '@/lib/links';
import { getSiteUrl } from '@/lib/seo';

/** Home is published at the site origin (no trailing slash), like its canonical URL. */
function pageUrl(siteUrl: string, locale: Locale, path: string): string {
  const localized = localizedPath(locale, path);
  return localized === '/' ? siteUrl : absoluteUrl(siteUrl, localized);
}

/**
 * Public, indexable pages in both locales. Draft legal pages (/privacy, /terms)
 * are intentionally excluded and carry a noindex robots tag instead.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const defaultLocale = routing.defaultLocale;

  return routing.locales.flatMap((locale: Locale) =>
    publicPagePaths.map((path) => {
      const languages: Record<string, string> = {};
      for (const alternate of routing.locales) {
        languages[alternate] = pageUrl(siteUrl, alternate, path);
      }
      languages['x-default'] = pageUrl(siteUrl, defaultLocale, path);

      const isHome = path === routes.home;
      const changeFrequency: 'weekly' | 'monthly' = isHome ? 'weekly' : 'monthly';
      return {
        url: pageUrl(siteUrl, locale, path),
        changeFrequency,
        priority: isHome ? 1 : 0.7,
        alternates: { languages },
      };
    }),
  );
}
