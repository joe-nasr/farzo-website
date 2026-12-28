import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

// GitHub Pages serves this project from https://joe-nasr.github.io/farzo-website/.
// Keep the prefix out of local dev (http://localhost:3000) and apply it only to
// production builds, which are exported statically to `out/`.
const isDev = process.env.NODE_ENV === 'development';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: isDev ? '' : '/farzo-website',
  assetPrefix: isDev ? undefined : '/farzo-website/',
  images: {
    // Static export cannot run the Next.js image optimizer.
    unoptimized: true,
  },
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    // Required because the root layouts live under the [locale] and (root) segments.
    // Provides a bilingual 404 for URLs that never reach a locale route.
    globalNotFound: true,
  },
};

export default withNextIntl(nextConfig);
