import type { Metadata } from 'next';
import { routing, type Locale } from '@/i18n/routing';
import { localizedPath } from '@/lib/links';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  INSTAGRAM_URL,
  LOGO_PATH,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_NAME,
  WHATSAPP_URL,
} from '@/lib/config';
import { getSiteUrl } from '@/lib/seo';
import type { Dictionary, PageMeta } from '@/content/types';

type BuildMetadataInput = {
  locale: Locale;
  path: string;
  meta: PageMeta;
  ogImageAlt: string;
  noIndex?: boolean;
};

export function buildPageMetadata({
  locale,
  path,
  meta,
  ogImageAlt,
  noIndex = false,
}: BuildMetadataInput): Metadata {
  const siteUrl = getSiteUrl();
  const canonicalPath = localizedPath(locale, path);
  const canonical = `${siteUrl}${canonicalPath === '/' ? '' : canonicalPath}`;

  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    languages[l] = `${siteUrl}${localizedPath(l, path) === '/' ? '' : localizedPath(l, path)}`;
  }
  languages['x-default'] = `${siteUrl}${localizedPath(routing.defaultLocale, path) === '/' ? '' : localizedPath(routing.defaultLocale, path)}`;

  const image = {
    url: `${siteUrl}${OG_IMAGE_PATH}`,
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
    alt: ogImageAlt,
    type: 'image/png',
  };

  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    applicationName: SITE_NAME,
    alternates: noIndex
      ? { canonical }
      : {
          canonical,
          languages,
        },
    robots: noIndex
      ? { index: false, follow: false, nocache: true }
      : { index: true, follow: true },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: meta.title,
      description: meta.description,
      url: canonical,
      locale: locale === 'ar-EG' ? 'ar_EG' : 'en_US',
      alternateLocale: locale === 'ar-EG' ? ['en_US'] : ['ar_EG'],
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [image],
    },
  };
}

export function buildOrganizationJsonLd(locale: Locale, dictionary: Dictionary) {
  const siteUrl = getSiteUrl();
  const base = siteUrl.replace(/\/$/, '');

  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: SITE_NAME,
    url: locale === routing.defaultLocale ? `${base}/` : `${base}/${locale}`,
    logo: `${base}${LOGO_PATH}`,
    description: dictionary.brand.description,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Aswan',
      addressCountry: 'EG',
    },
    sameAs: [INSTAGRAM_URL],
  };

  const contactPoints: Array<Record<string, unknown>> = [
    {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      availableLanguage: ['ar', 'en'],
    },
  ];
  org.contactPoint = contactPoints;

  // Optional WhatsApp is only published if the owner configures it.
  if (WHATSAPP_URL) {
    org.sameAs = [INSTAGRAM_URL, WHATSAPP_URL];
  }

  return org;
}
