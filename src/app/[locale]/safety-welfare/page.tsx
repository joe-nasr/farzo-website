import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getDictionary } from '@/content';
import { isLocale, routing } from '@/i18n/routing';
import { safetyDocKeys } from '@/lib/content-keys';
import { routes } from '@/lib/links';
import { buildPageMetadata } from '@/lib/metadata';
import { HorseLineArt } from '@/components/HorseLineArt';
import { PageHero } from '@/components/PageHero';
import { PrinciplesGrid } from '@/components/PrinciplesGrid';
import { RegisterCta } from '@/components/RegisterCta';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ClipboardCheck, ShieldCheck } from '@/components/icons';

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
    path: routes.safetyWelfare,
    meta: dict.meta.pages.safetyWelfare,
    ogImageAlt: dict.meta.ogImageAlt,
  });
}

export default async function SafetyWelfarePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const dict = await getDictionary(locale);
  const { pages, home } = dict;
  const page = pages.safety;

  return (
    <>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} intro={page.hero.intro} />

      {/* Foundation statement */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="safety-foundation-title">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={page.foundation.eyebrow}
                title={page.foundation.title}
                titleId="safety-foundation-title"
              />
              <Reveal delay={90}>
                <p className="mt-6 max-w-2xl text-base leading-8 text-navy/75 sm:text-lg sm:leading-9">
                  {page.foundation.body}
                </p>
                <p className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-navy/10 bg-sand px-4 py-2 text-sm font-semibold leading-6 text-navy">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-forest" />
                  {dict.brand.safetyLine}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={140} className="relative mx-auto w-full max-w-[420px]">
                <div
                  className="pointer-events-none absolute -end-3 -top-3 h-20 w-20 rounded-full bg-green/30"
                  aria-hidden="true"
                />
                <div className="relative rounded-[2rem] border border-navy/10 bg-sand p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="eyebrow">{dict.brand.safetyLine}</span>
                    <ShieldCheck className="h-7 w-7 shrink-0 text-navy" />
                  </div>
                  <HorseLineArt label={home.hero.artLabel} className="mx-auto mt-4 max-w-[260px]" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Five principles */}
      <section
        className="border-y border-navy/10 bg-sand py-16 sm:py-20 lg:py-24"
        aria-labelledby="safety-principles-title"
      >
        <div className="container">
          <SectionHeading
            eyebrow={page.principlesSection.eyebrow}
            title={page.principlesSection.title}
            intro={page.principlesSection.intro}
            titleId="safety-principles-title"
            className="max-w-3xl"
          />
          <PrinciplesGrid dict={dict} cardTone="white" className="mt-10" />
        </div>
      </section>

      {/* Documentation status */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="safety-docs-title">
        <div className="container">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={page.docs.eyebrow}
              title={page.docs.title}
              intro={page.docs.intro}
              titleId="safety-docs-title"
              className="max-w-3xl"
            />
            <Reveal delay={120} className="shrink-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-sand px-4 py-2 text-sm font-semibold leading-6 text-navy">
                <ClipboardCheck className="h-4 w-4 shrink-0 text-orange" />
                {page.docs.pendingBadge}
              </span>
            </Reveal>
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {safetyDocKeys.map((key, index) => {
              const item = page.docs.items[key];
              return (
                <Reveal
                  as="li"
                  key={key}
                  delay={index * 70}
                  className="flex items-start gap-4 rounded-3xl border border-dashed border-navy/25 bg-sand p-5 sm:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-navy/10 bg-white text-navy"
                  >
                    <ClipboardCheck className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-lg font-semibold leading-7 text-navy">{item.title}</span>
                    </span>
                    <span className="mt-1.5 block text-sm leading-7 text-navy/70">{item.body}</span>
                    <span className="mt-3 inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-medium leading-5 text-navy/65">
                      {page.docs.pendingBadge}
                    </span>
                  </span>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <RegisterCta dict={dict} />
    </>
  );
}
