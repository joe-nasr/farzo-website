import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getDictionary } from '@/content';
import { isLocale, routing } from '@/i18n/routing';
import { routes } from '@/lib/links';
import { buildPageMetadata } from '@/lib/metadata';
import { BrandBlocks } from '@/components/BrandBlocks';
import { HorseLineArt } from '@/components/HorseLineArt';
import { LeafMotif } from '@/components/LeafMotif';
import { PageHero } from '@/components/PageHero';
import { RegisterCta } from '@/components/RegisterCta';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { Swoosh } from '@/components/Swoosh';
import { Quote } from '@/components/icons';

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
    path: routes.ourStory,
    meta: dict.meta.pages.ourStory,
    ogImageAlt: dict.meta.ogImageAlt,
  });
}

export default async function OurStoryPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const dict = await getDictionary(locale);
  const { pages, brand, home } = dict;
  const page = pages.ourStory;

  return (
    <>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} intro={page.hero.intro} />

      {/* Owner-supplied Our Story wording */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="our-story-editorial-title">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow={page.editorial.eyebrow}
                title={page.editorial.title}
                titleId="our-story-editorial-title"
              />
              <Reveal delay={110} className="mt-6">
                <p className="max-w-sm text-base leading-8 text-navy/70">{brand.description}</p>
                <Swoosh className="mt-6 w-28" />
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <Reveal
                delay={80}
                className="relative isolate overflow-hidden rounded-[2rem] border border-navy/10 bg-sand p-7 sm:p-10 lg:p-12"
              >
                <LeafMotif
                  tone="soft"
                  className="pointer-events-none absolute -bottom-10 -end-8 -z-10 w-44 rotate-[-12deg]"
                />
                <Quote className="h-11 w-11 text-orange" />
                <p className="mt-5 font-display text-2xl font-semibold leading-[1.65] text-navy sm:text-[1.85rem] sm:leading-[1.65] lg:text-[2.15rem] lg:leading-[1.65]">
                  {brand.story}
                </p>
                <p className="eyebrow mt-7">{brand.storyTitle}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, vision and purpose */}
      <section
        className="border-y border-navy/10 bg-sand py-16 sm:py-20 lg:py-24"
        aria-labelledby="our-story-brand-title"
      >
        <div className="container">
          <SectionHeading
            eyebrow={page.brandSection.eyebrow}
            title={page.brandSection.title}
            titleId="our-story-brand-title"
            className="max-w-3xl"
          />
          <BrandBlocks dict={dict} cardTone="white" className="mt-10" />
        </div>
      </section>

      {/* Purpose accent with equine line art */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="our-story-purpose-title">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <Reveal className="relative mx-auto w-full max-w-[460px] rounded-[2rem] border border-navy/10 bg-sand p-6 sm:p-8">
                <div
                  className="pointer-events-none absolute -end-4 -top-4 h-20 w-20 rounded-full bg-green/30"
                  aria-hidden="true"
                />
                <HorseLineArt label={home.hero.artLabel} className="relative mx-auto max-w-[300px]" />
                <Swoosh className="mx-auto mt-2 w-36" />
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={page.accent.eyebrow}
                title={page.accent.title}
                titleId="our-story-purpose-title"
              />
              <Reveal delay={90}>
                <p className="mt-5 max-w-xl font-display text-2xl font-semibold leading-[1.6] text-navy sm:text-[1.9rem] sm:leading-[1.6]">
                  {page.accent.body}
                </p>
                <p className="mt-5 max-w-xl text-base leading-8 text-navy/70">{brand.beginnerLine}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <RegisterCta dict={dict} />
    </>
  );
}
