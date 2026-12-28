import type { MetadataRoute } from 'next';
import { assetUrl } from '@/lib/links';

export const dynamic = 'force-static';

/**
 * Crawlers are allowed everywhere so they can see the noindex tag on draft
 * legal pages. Those pages are simply left out of the sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: assetUrl('/sitemap.xml'),
  };
}
