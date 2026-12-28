import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getDictionary } from '@/content';
import { isLocale, routing } from '@/i18n/routing';
import { experienceSlugs } from '@/lib/content-keys';
import { routes } from '@/lib/links';
import { buildPageMetadata } from '@/lib/metadata';
import { AudienceGrid } from '@/components/AudienceGrid';
import { ButtonLink } from '@/components/ButtonLink';
import { ExperienceCard } from '@/components/ExperienceCard';
import { FaqList } from '@/components/FaqList';
import { LeafMotif } from '@/components/LeafMotif';
import { PhotoPlaceholder } from '@/components/PhotoPlaceholder';
import { PrinciplesGrid } from '@/components/PrinciplesGrid';
import { RegisterCta } from '@/components/RegisterCta';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { Swoosh } from '@/components/Swoosh';
import { HomeHero } from '@/components/home/HomeHero';
import { ArrowRight, Building, Quote } from '@/components/icons';
import { cn } from '@/lib/cn';

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  setRequestLocale(locale);
  const dict = await getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: routes.home,
    meta: dict.meta.pages.home,
    ogImageAlt: dict.meta.ogImageAlt,
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const dict = await getDictionary(locale);
  const { home, brand } = dict;

  const themeKeys = ['nile', 'desert', 'heritage'] as const;
  const themeNumbers = ['01', '02', '03'];

  return (
    <>
      <HomeHero dict={dict} />

      {/* Five non-negotiable principles */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="home-principles-title">
        <div className="container">
          <SectionHeading
            eyebrow={home.trust.eyebrow}
            title={home.trust.title}
            intro={home.trust.intro}
            titleId="home-principles-title"
            className="max-w-3xl"
          />
          <PrinciplesGrid dict={dict} cardTone="sand" className="mt-10" />
        </div>
      </section>

      {/* Initial experiences */}
      <section
        className="border-y border-navy/10 bg-sand py-16 sm:py-20 lg:py-24"
        aria-labelledby="home-experiences-title"
      >
        <div className="container">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <SectionHeading
              eyebrow={home.experiences.eyebrow}
              title={home.experiences.title}
              intro={home.experiences.intro}
              titleId="home-experiences-title"
              className="max-w-3xl"
            />
            <Reveal delay={120} className="shrink-0">
              <ButtonLink
                href={routes.experiences}
                variant="secondary"
                iconEnd={<ArrowRight className="h-4 w-4 flip-x-rtl" />}
              >
                {home.experiences.cta}
              </ButtonLink>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {experienceSlugs.map((slug, index) => (
              <ExperienceCard key={slug} slug={slug} index={index} dict={dict} />
            ))}
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="home-audiences-title">
        <div className="container">
          <SectionHeading
            eyebrow={home.audiences.eyebrow}
            title={home.audiences.title}
            intro={home.audiences.intro}
            titleId="home-audiences-title"
            className="max-w-3xl"
          />
          <AudienceGrid dict={dict} cardTone="sand" className="mt-10" />
        </div>
      </section>

      {/* Aswan identity */}
      <section
        className="relative isolate overflow-hidden border-y border-navy/10 bg-sand py-16 sm:py-20 lg:py-24"
        aria-labelledby="home-aswan-title"
      >
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={home.aswan.eyebrow}
                title={home.aswan.title}
                titleId="home-aswan-title"
              />
              <Reveal delay={90}>
                <p className="mt-5 max-w-xl text-base leading-8 text-navy/75 sm:text-lg sm:leading-9">
                  {home.aswan.body1}
                </p>
                <p className="mt-4 max-w-xl text-base leading-8 text-navy/70 sm:text-lg sm:leading-9">
                  {home.aswan.body2}
                </p>
              </Reveal>

              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {themeKeys.map((key, index) => (
                  <Reveal
                    as="li"
                    key={key}
                    delay={140 + index * 70}
                    className="rounded-2xl border border-navy/10 bg-white p-4"
                  >
                    <span aria-hidden="true" className="font-display text-sm font-semibold text-forest">
                      {themeNumbers[index]}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold leading-snug">{home.aswan.themes[key].title}</h3>
                    <p className="mt-1.5 text-sm leading-7 text-navy/70">{home.aswan.themes[key].line}</p>
                  </Reveal>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={120}>
                <PhotoPlaceholder
                  label={home.aswan.placeholderLabel}
                  note={home.aswan.placeholderNote}
                  artDirectionTitle={home.aswan.artDirectionTitle}
                  artDirection={home.aswan.artDirection}
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="home-story-title">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={home.story.eyebrow}
                title={brand.storyTitle}
                titleId="home-story-title"
              />
              <Reveal delay={90}>
                <p className="mt-6 max-w-2xl text-xl font-medium leading-9 text-navy/80 sm:text-2xl sm:leading-[2.5rem]">
                  {brand.story}
                </p>
                <div className="mt-7">
                  <ButtonLink
                    href={routes.ourStory}
                    variant="link"
                    iconEnd={<ArrowRight className="h-4 w-4 flip-x-rtl" />}
                  >
                    {home.story.cta}
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={150} className="relative">
                <div
                  className="pointer-events-none absolute -end-5 -top-5 h-20 w-20 rounded-full bg-green/30"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[2rem] border border-navy/10 bg-sand p-7 sm:p-9">
                  <div
                    className="pointer-events-none absolute -bottom-10 -end-8 w-36 rotate-[-12deg] opacity-70"
                    aria-hidden="true"
                  >
                    <LeafMotif tone="soft" className="w-full" />
                  </div>
                  <Quote className="h-10 w-10 text-orange" />
                  <p className="eyebrow mt-5">{brand.purpose.label}</p>
                  <p className="mt-3 font-display text-2xl font-semibold leading-[1.6] text-navy sm:text-[1.85rem] sm:leading-[1.6]">
                    {brand.purpose.body}
                  </p>
                  <Swoosh className="mt-6 w-28" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Partner CTA */}
      <section
        className="border-y border-navy/10 bg-sand py-16 sm:py-20 lg:py-24"
        aria-labelledby="home-partners-title"
      >
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <SectionHeading
              eyebrow={home.partners.eyebrow}
              title={home.partners.title}
              intro={home.partners.intro}
              titleId="home-partners-title"
              className="lg:col-span-7"
            />
            <Reveal delay={120} className="lg:col-span-5 lg:justify-self-end">
              <ButtonLink
                href={routes.partners}
                variant="primary"
                iconEnd={<ArrowRight className="h-4 w-4 flip-x-rtl" />}
              >
                {home.partners.cta}
              </ButtonLink>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal
              as="article"
              delay={80}
              className="flex flex-col rounded-3xl border border-navy/10 bg-white p-7 sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-navy/10 bg-sand text-navy">
                <Building className="h-5 w-5" />
              </span>
              <p className="mt-5 text-sm font-semibold text-forest">{home.partners.hotelsAudience}</p>
              <h3 className="mt-2 text-2xl font-semibold leading-snug sm:text-[1.75rem]">
                {home.partners.hotelsTitle}
              </h3>
            </Reveal>

            <Reveal
              as="article"
              delay={150}
              className={cn(
                'on-dark flex flex-col rounded-3xl border border-navy bg-navy p-7 sm:p-8',
              )}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-green">
                <Building className="h-5 w-5" />
              </span>
              <p className="mt-5 text-sm font-semibold text-green">{home.partners.agenciesAudience}</p>
              <h3 className="mt-2 text-2xl font-semibold leading-snug text-white sm:text-[1.75rem]">
                {home.partners.agenciesTitle}
              </h3>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="home-faq-title">
        <div className="container">
          <SectionHeading
            eyebrow={home.faq.eyebrow}
            title={home.faq.title}
            intro={home.faq.intro}
            titleId="home-faq-title"
            align="center"
            className="mx-auto max-w-2xl"
          />
          <FaqList dict={dict} className="mx-auto mt-10 max-w-3xl" />
        </div>
      </section>

      <RegisterCta dict={dict} className="bg-sand" />
    </>
  );
}
