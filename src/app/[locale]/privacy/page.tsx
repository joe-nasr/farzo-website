import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getDictionary } from '@/content';
import { isLocale } from '@/i18n/routing';
import { privacySectionKeys } from '@/lib/content-keys';
import { routes } from '@/lib/links';
import { buildPageMetadata } from '@/lib/metadata';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { LegalDraft } from '@/components/LegalDraft';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: 'ar-EG' }, { locale: 'en' }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  setRequestLocale(locale);
  const dict = await getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: routes.privacy,
    meta: dict.meta.pages.privacy,
    ogImageAlt: dict.meta.ogImageAlt,
    noIndex: true,
  });
}

export default async function PrivacyPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const dict = await getDictionary(locale);
  const page = dict.pages.privacy;
  const sections = privacySectionKeys.map((key) => page.sections[key]);

  return (
    <LegalDraft
      dict={dict}
      hero={page.hero}
      sections={sections}
      breadcrumb={
        <Breadcrumbs
          label={dict.common.breadcrumbLabel}
          items={[
            { label: dict.common.backHome, href: routes.home },
            { label: dict.nav.privacy },
          ]}
        />
      }
    />
  );
}
