import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider, hasLocale, type AbstractIntlMessages } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Baloo_2, Baloo_Bhaijaan_2, IBM_Plex_Sans_Arabic, Inter } from 'next/font/google';
import { getDictionary } from '@/content';
import { routing } from '@/i18n/routing';
import { getDirection, isLocale } from '@/i18n/routing';
import { LOGO_PATH } from '@/lib/config';
import { assetUrl } from '@/lib/links';
import { buildOrganizationJsonLd } from '@/lib/metadata';
import { getSiteUrl } from '@/lib/seo';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { OnboardingOverlay } from '@/components/OnboardingOverlay';
import '../globals.css';

const baloo2 = Baloo_2({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-baloo-2',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const balooBhaijaan2 = Baloo_Bhaijaan_2({
  subsets: ['arabic', 'latin'],
  weight: ['600', '700'],
  variable: '--font-baloo-bhaijaan-2',
  display: 'swap',
});

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-sans-arabic',
  display: 'swap',
});

const fontVariables = [
  baloo2.variable,
  inter.variable,
  balooBhaijaan2.variable,
  ibmPlexSansArabic.variable,
].join(' ');

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Omit<LocaleLayoutProps, 'children'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  setRequestLocale(locale);

  const dict = await getDictionary(locale);
  const siteUrl = getSiteUrl().replace(/\/+$/, '');
  const logoUrl = assetUrl(LOGO_PATH);

  return {
    metadataBase: new URL(`${siteUrl}/`),
    applicationName: dict.meta.siteName,
    title: {
      default: dict.meta.pages.home.title,
      template: '%s',
    },
    description: dict.meta.pages.home.description,
    icons: {
      icon: [{ url: logoUrl, type: 'image/png', sizes: '4000x4000' }],
      apple: [{ url: logoUrl, type: 'image/png', sizes: '4000x4000' }],
    },
    formatDetection: {
      telephone: false,
      address: false,
      email: false,
    },
  };
}

const noscriptStyles = `
.reveal{opacity:1 !important;transform:none !important}
.horse-path,.swoosh-path{stroke-dashoffset:0 !important;animation:none !important}
`;

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const dict = await getDictionary(locale);
  const direction = getDirection(locale);
  const organizationJsonLd = buildOrganizationJsonLd(locale, dict);

  return (
    <html lang={locale} dir={direction} className={fontVariables}>
      <head>
        <noscript>
          <style>{noscriptStyles}</style>
        </noscript>
      </head>
      <body className="min-h-dvh bg-sand font-sans text-navy antialiased">
        <NextIntlClientProvider locale={locale} messages={dict as unknown as AbstractIntlMessages}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
          >
            {dict.common.skipToContent}
          </a>

          <div className="flex min-h-dvh flex-col">
            <Header nav={dict.nav} common={dict.common} language={dict.language} brand={dict.brand} />
            <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
              {children}
            </main>
            <Footer dict={dict} />
          </div>

          <OnboardingOverlay onboarding={dict.onboarding} common={dict.common} brand={dict.brand} />
        </NextIntlClientProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
