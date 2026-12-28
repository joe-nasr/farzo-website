function normalizeUrl(url: string): string {
  const withProtocol = /^https?:\/\//i.test(url) ? url : `https://${url}`;
  return withProtocol.replace(/\/+$/, '');
}

/**
 * Resolve the public site URL. Priority:
 * 1. NEXT_PUBLIC_SITE_URL (set this to the real domain before launch)
 * 2. Vercel production URL
 * 3. Vercel deployment URL
 * 4. Local development fallback
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return normalizeUrl(explicit);

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProduction) return normalizeUrl(vercelProduction);

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return normalizeUrl(vercel);

  return 'http://localhost:3000';
}
