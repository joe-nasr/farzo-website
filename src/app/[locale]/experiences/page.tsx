import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getDictionary } from '@/content';
import { isLocale, routing } from '@/i18n/routing';
import { experienceSlugs } from '@/lib/content-keys';
import { routes } from '@/lib/links';
import { buildPageMetadata } from '@/lib/metadata';
import { ButtonLink } from '@/components/ButtonLink';
import { ExperienceCard } from '@/components/ExperienceCard';
import { PageHero } from '@/components/PageHero';
import { RegisterCta } from '@/components/RegisterCta';
import { ArrowRight } from '@/components/icons';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  setRequestLocale(locale);
  const dict = await getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: routes.experiences,
    meta: dict.meta.pages.experiences,
    ogImageAlt: dict.meta.ogImageAlt,
  });
}

export default async function ExperiencesPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const dict = await getDictionary(locale);
  const { experiences, common } = dict;

  return (
    <>
      <PageHero eyebrow={experiences.eyebrow} title={experiences.title} intro={experiences.intro} />

      <section className="bg-white py-14 sm:py-16 lg:py-20" aria-label={experiences.title}>
        <div className="container">
          <div className="flex flex-col gap-5 rounded-3xl border border-navy/10 bg-sand p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange" />
              <p className="max-w-3xl text-sm leading-7 text-navy/75 sm:text-base sm:leading-8">{experiences.note}</p>
            </div>
            <ButtonLink
              href={routes.contact}
              variant="secondary"
              className="shrink-0 self-start sm:self-auto"
              iconEnd={<ArrowRight className="h-4 w-4 flip-x-rtl" />}
            >
              {common.askAboutExperience}
            </ButtonLink>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {experienceSlugs.map((slug, index) => (
              <ExperienceCard key={slug} slug={slug} index={index} dict={dict} />
            ))}
          </div>
        </div>
      </section>

      <RegisterCta dict={dict} />
    </>
  );
}
