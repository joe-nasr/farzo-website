import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getDictionary } from '@/content';
import { isLocale, routing } from '@/i18n/routing';
import {
  experienceBlockKeys,
  experienceSlugs,
  isExperienceSlug,
  type ExperienceSlug,
} from '@/lib/content-keys';
import { REGISTRATION_FORM_URL } from '@/lib/config';
import { routes } from '@/lib/links';
import { buildPageMetadata } from '@/lib/metadata';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ButtonLink } from '@/components/ButtonLink';
import { ContactChannels } from '@/components/ContactChannels';
import { ExperienceCard } from '@/components/ExperienceCard';
import { ExperienceMotif } from '@/components/ExperienceMotif';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ArrowUpRight, Check } from '@/components/icons';
import { cn } from '@/lib/cn';

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    experienceSlugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isExperienceSlug(slug)) return {};
  setRequestLocale(locale);
  const dict = await getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: routes.experience(slug),
    meta: dict.meta.experiences[slug],
    ogImageAlt: dict.meta.ogImageAlt,
  });
}

export default async function ExperienceDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isExperienceSlug(slug)) notFound();
  setRequestLocale(locale);

  const dict = await getDictionary(locale);
  const { experiences, common } = dict;
  const detail = experiences.detail;
  const item = experiences.items[slug];
  const isCore = item.status === 'core';
  const otherSlugs = experienceSlugs.filter((entry) => entry !== slug);

  const statusNote = isCore ? detail.coreStatusNote : detail.initialStatusNote;

  return (
    <>
      <PageHero
        eyebrow={experiences.eyebrow}
        title={item.name}
        breadcrumb={
          <Breadcrumbs
            label={common.breadcrumbLabel}
            items={[
              { label: common.backHome, href: routes.home },
              { label: experiences.eyebrow, href: routes.experiences },
              { label: item.name },
            ]}
          />
        }
      >
        <span
          className={cn(
            'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold leading-5 sm:text-sm',
            isCore ? 'bg-green text-navy' : 'border border-navy/15 bg-white text-navy',
          )}
        >
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-orange" />
          {isCore ? common.coreLaunchExperience : common.initialRangeStatus}
        </span>
      </PageHero>

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow={experiences.eyebrow} title={detail.overviewTitle} />

              <Reveal delay={80} className="mt-6 overflow-hidden rounded-[2rem] border border-navy/10 bg-sand">
                <div className="flex items-center justify-between gap-4 border-b border-navy/10 p-5 sm:p-6">
                  <span className="font-display text-2xl font-semibold leading-snug text-navy sm:text-3xl">
                    {item.name}
                  </span>
                  <ExperienceMotif slug={slug} className="h-16 w-16 shrink-0 sm:h-20 sm:w-20" />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-base leading-8 text-navy/75 sm:text-lg sm:leading-9">{item.summary}</p>
                  <div className="mt-5 border-t border-navy/10 pt-5">
                    <p className="text-xs font-semibold text-forest">{detail.statusTitle}</p>
                    <p className="mt-1.5 text-base font-medium leading-8 text-navy">{statusNote}</p>
                  </div>
                </div>
              </Reveal>

              <div className="mt-10">
                <Reveal>
                  <h3 className="text-2xl font-semibold leading-snug text-navy">{detail.detailsTitle}</h3>
                  <p className="mt-3 max-w-xl text-base leading-8 text-navy/70">{detail.detailsIntro}</p>
                </Reveal>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  {experienceBlockKeys.map((key, index) => {
                    const isAvailability = key === 'availability';
                    return (
                      <Reveal
                        key={key}
                        delay={index * 55}
                        className="rounded-2xl border border-navy/10 bg-white p-5"
                      >
                        <dt className="text-sm font-semibold leading-6 text-navy">{detail.blocks[key]}</dt>
                        <dd className="mt-2.5 inline-flex items-start gap-2 rounded-full bg-sand px-3 py-1.5 text-xs font-medium leading-5 text-navy/75">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                          <span>{isAvailability ? common.availabilityToConfirm : common.detailsToConfirm}</span>
                        </dd>
                      </Reveal>
                    );
                  })}
                </dl>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="grid gap-5 lg:sticky lg:top-28">
                <Reveal className="on-dark relative isolate overflow-hidden rounded-[2rem] bg-navy p-6 sm:p-8">
                  <div
                    className="pointer-events-none absolute -top-16 -end-16 -z-10 h-48 w-48 rounded-full border-[22px] border-green/15"
                    aria-hidden="true"
                  />
                  <p className="eyebrow text-green">{dict.registerCta.eyebrow}</p>
                  <h3 className="mt-3 text-2xl font-semibold leading-snug text-white sm:text-[1.75rem]">
                    {detail.registerTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/75 sm:text-base sm:leading-8">{detail.registerBody}</p>
                  <ButtonLink
                    href={REGISTRATION_FORM_URL}
                    variant="light"
                    newTab
                    newTabNote={common.opensInNewTab}
                    className="mt-6 w-full"
                    iconEnd={<ArrowUpRight className="h-4 w-4" />}
                  >
                    {common.registerInterest}
                  </ButtonLink>
                  <p className="mt-4 text-sm leading-6 text-white/65">{detail.registerNote}</p>
                </Reveal>

                <Reveal delay={100} className="rounded-[2rem] border border-navy/10 bg-sand p-6 sm:p-8">
                  <h3 className="font-display text-xl font-semibold leading-snug text-navy">{detail.contactTitle}</h3>
                  <p className="mt-2 text-sm leading-7 text-navy/70">{detail.contactBody}</p>
                  <ContactChannels common={common} variant="light" className="mt-5" />
                </Reveal>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-navy/10 bg-sand py-14 sm:py-16 lg:py-20" aria-labelledby="other-experiences-title">
        <div className="container">
          <SectionHeading
            eyebrow={experiences.eyebrow}
            title={detail.otherTitle}
            intro={detail.otherIntro}
            titleId="other-experiences-title"
          />
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {otherSlugs.map((otherSlug, index) => (
              <ExperienceCard key={otherSlug} slug={otherSlug as ExperienceSlug} index={index} dict={dict} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
