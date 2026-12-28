import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    // Required because the root layout lives under the [locale] segment.
    // Provides a bilingual 404 for URLs that never reach a locale route.
    globalNotFound: true,
  },
};

export default withNextIntl(nextConfig);
