import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getDictionary } from '@/content';
import { isLocale, routing } from '@/i18n/routing';
import { positioningKeys } from '@/lib/content-keys';
import { routes } from '@/lib/links';
import { buildPageMetadata } from '@/lib/metadata';
import { BrandBlocks } from '@/components/BrandBlocks';
import { ButtonLink } from '@/components/ButtonLink';
import { PageHero } from '@/components/PageHero';
import { PrinciplesGrid } from '@/components/PrinciplesGrid';
import { RegisterCta } from '@/components/RegisterCta';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ArrowRight, Check, TrendingUp, X } from '@/components/icons';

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
    path: routes.about,
    meta: dict.meta.pages.about,
    ogImageAlt: dict.meta.ogImageAlt,
  });
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const dict = await getDictionary(locale);
  const { pages, brand, common } = dict;
  const page = pages.about;

  return (
    <>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} intro={page.hero.intro} />

      {/* Model */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="about-model-title">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={page.model.eyebrow}
                title={page.model.title}
                titleId="about-model-title"
              />
            </div>
            <Reveal delay={100} className="lg:col-span-7">
              <p className="max-w-2xl text-base leading-8 text-navy/75 sm:text-lg sm:leading-9">{page.model.body}</p>
              <p className="mt-5 max-w-2xl font-display text-xl font-semibold leading-[1.7] text-navy sm:text-2xl sm:leading-[1.7]">
                {brand.positioningLine}
              </p>
            </Reveal>
          </div>

          {/* What we sell / do not sell */}
          <Reveal className="mt-14">
            <p className="eyebrow">{page.offer.eyebrow}</p>
            <p className="mt-3 font-display text-2xl font-semibold leading-snug text-navy sm:text-3xl">
              {page.offer.title}
            </p>
          </Reveal>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <Reveal
              as="article"
              delay={60}
              className="flex h-full flex-col rounded-[2rem] border border-navy/10 bg-sand p-6 sm:p-8"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-navy/10 bg-white text-forest">
                <Check className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold leading-snug text-navy">{brand.whatWeSell.label}</h3>
              <p className="mt-3 text-base leading-8 text-navy/75">{brand.whatWeSell.body}</p>
            </Reveal>

            <Reveal
              as="article"
              delay={130}
              className="flex h-full flex-col rounded-[2rem] border border-navy/10 bg-sand p-6 sm:p-8"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-navy/10 bg-white text-navy">
                <X className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold leading-snug text-navy">{brand.whatWeDoNotSell.label}</h3>
              <p className="mt-3 text-base leading-8 text-navy/75">{brand.whatWeDoNotSell.body}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Commercial principle */}
      <section className="border-y border-navy/10 bg-sand py-16 sm:py-20 lg:py-24" aria-labelledby="about-commercial-title">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={page.commercial.eyebrow}
                title={page.commercial.title}
                titleId="about-commercial-title"
              />
            </div>
            <Reveal delay={100} className="lg:col-span-7">
              <p className="max-w-2xl text-base leading-8 text-navy/75 sm:text-lg sm:leading-9">{page.commercial.body}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission, vision, purpose */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="about-brand-title">
        <div className="container">
          <SectionHeading
            eyebrow={page.brandSection.eyebrow}
            title={page.brandSection.title}
            titleId="about-brand-title"
            className="max-w-3xl"
          />
          <BrandBlocks dict={dict} cardTone="sand" className="mt-10" />
        </div>
      </section>

      {/* Five principles */}
      <section
        className="border-y border-navy/10 bg-sand py-16 sm:py-20 lg:py-24"
        aria-labelledby="about-principles-title"
      >
        <div className="container">
          <SectionHeading
            eyebrow={page.principlesSection.eyebrow}
            title={page.principlesSection.title}
            intro={page.principlesSection.intro}
            titleId="about-principles-title"
            className="max-w-3xl"
          />
          <PrinciplesGrid dict={dict} cardTone="white" className="mt-10" />
        </div>
      </section>

      {/* Positioning */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="about-positioning-title">
        <div className="container">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <SectionHeading
              eyebrow={page.positioning.eyebrow}
              title={page.positioning.title}
              intro={page.positioning.intro}
              titleId="about-positioning-title"
              className="max-w-3xl"
            />
            <Reveal delay={120} className="shrink-0">
              <ButtonLink
                href={routes.safetyWelfare}
                variant="secondary"
                iconEnd={<ArrowRight className="h-4 w-4 flip-x-rtl" />}
              >
                {dict.nav.safetyWelfare}
              </ButtonLink>
            </Reveal>
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {positioningKeys.map((key, index) => (
              <Reveal
                as="li"
                key={key}
                delay={index * 60}
                className="flex h-full flex-col rounded-3xl border border-navy/10 bg-sand p-5"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-navy/10 bg-white text-navy">
                    <TrendingUp className="h-4 w-4" />
                  </span>
                  <span aria-hidden="true" className="font-display text-sm font-semibold text-forest">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </span>
                <span className="mt-4 block font-display text-lg font-semibold leading-7 text-navy">
                  {page.positioning.items[key]}
                </span>
              </Reveal>
            ))}
          </ul>

          {/* Cross-links */}
          <Reveal delay={120} className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href={routes.experiences} variant="primary" iconEnd={<ArrowRight className="h-4 w-4 flip-x-rtl" />}>
              {common.viewAllExperiences}
            </ButtonLink>
            <ButtonLink href={routes.partners} variant="secondary" iconEnd={<ArrowRight className="h-4 w-4 flip-x-rtl" />}>
              {dict.nav.partners}
            </ButtonLink>
            <ButtonLink href={routes.contact} variant="secondary" iconEnd={<ArrowRight className="h-4 w-4 flip-x-rtl" />}>
              {dict.nav.contact}
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <RegisterCta dict={dict} />
    </>
  );
}
