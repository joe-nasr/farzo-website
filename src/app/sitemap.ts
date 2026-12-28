import type { MetadataRoute } from 'next';
import { routing, type Locale } from '@/i18n/routing';
import { pageUrl, publicPagePaths, routes } from '@/lib/links';

export const dynamic = 'force-static';

/**
 * Public, indexable pages in both locales. Draft legal pages (/ar-EG/privacy/,
 * /ar-EG/terms/, /en/privacy/, /en/terms/) are intentionally excluded and
 * carry a noindex robots tag instead.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const defaultLocale = routing.defaultLocale;

  return routing.locales.flatMap((locale: Locale) =>
    publicPagePaths.map((path) => {
      const languages: Record<string, string> = {};
      for (const alternate of routing.locales) {
        languages[alternate] = pageUrl(alternate, path);
      }
      languages['x-default'] = pageUrl(defaultLocale, path);

      const isHome = path === routes.home;
      const changeFrequency: 'weekly' | 'monthly' = isHome ? 'weekly' : 'monthly';
      return {
        url: pageUrl(locale, path),
        changeFrequency,
        priority: isHome ? 1 : 0.7,
        alternates: { languages },
      };
    }),
  );
}
