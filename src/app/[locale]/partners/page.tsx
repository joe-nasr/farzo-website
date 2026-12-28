import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getDictionary } from '@/content';
import { isLocale, routing } from '@/i18n/routing';
import { partnerStrengthKeys } from '@/lib/content-keys';
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL } from '@/lib/config';
import { routes } from '@/lib/links';
import { buildPageMetadata } from '@/lib/metadata';
import { ButtonLink } from '@/components/ButtonLink';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { Building, Check, Mail, Phone } from '@/components/icons';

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
    path: routes.partners,
    meta: dict.meta.pages.partners,
    ogImageAlt: dict.meta.ogImageAlt,
  });
}

export default async function PartnersPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const dict = await getDictionary(locale);
  const { pages, brand } = dict;
  const page = pages.partners;

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Partnership inquiry — FARZO')}`;

  return (
    <>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} intro={page.hero.intro} />

      {/* Two partner offers */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="partners-offers-title">
        <div className="container">
          <h2 id="partners-offers-title" className="sr-only">
            {page.segments.hotelsTitle} / {page.segments.agenciesTitle}
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal
              as="article"
              className="flex h-full flex-col rounded-[2rem] border border-navy/10 bg-sand p-7 sm:p-9"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-navy/10 bg-white text-navy">
                <Building className="h-5 w-5" />
              </span>
              <p className="eyebrow mt-6">{page.segments.hotelsAudience}</p>
              <h3 className="mt-3 text-2xl font-semibold leading-[1.4] text-navy sm:text-[2rem]">
                {page.segments.hotelsTitle}
              </h3>
            </Reveal>

            <Reveal
              as="article"
              delay={100}
              className="on-dark flex h-full flex-col rounded-[2rem] bg-navy p-7 sm:p-9"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-green">
                <Building className="h-5 w-5" />
              </span>
              <p className="mt-6 text-sm font-semibold leading-6 text-green">{page.segments.agenciesAudience}</p>
              <h3 className="mt-3 text-2xl font-semibold leading-[1.4] text-white sm:text-[2rem]">
                {page.segments.agenciesTitle}
              </h3>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Partnership approach */}
      <section
        className="border-y border-navy/10 bg-sand py-16 sm:py-20 lg:py-24"
        aria-labelledby="partners-approach-title"
      >
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={page.approach.eyebrow}
                title={page.approach.title}
                titleId="partners-approach-title"
              />
            </div>
            <Reveal delay={100} className="lg:col-span-7">
              <p className="max-w-2xl text-base leading-8 text-navy/75 sm:text-lg sm:leading-9">{page.approach.body}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  brand.partnersLine,
                  brand.safetyLine,
                  brand.beginnerLine,
                  brand.aswanLine,
                ].map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 rounded-2xl border border-navy/10 bg-white p-4 text-sm leading-7 text-navy/80"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-forest" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="partners-strengths-title">
        <div className="container">
          <SectionHeading
            eyebrow={page.strengths.eyebrow}
            title={page.strengths.title}
            titleId="partners-strengths-title"
            className="max-w-3xl"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {partnerStrengthKeys.map((key, index) => {
              const item = page.strengths.items[key];
              return (
                <Reveal
                  as="article"
                  key={key}
                  delay={index * 70}
                  className="flex h-full flex-col rounded-3xl border border-navy/10 bg-sand p-6"
                >
                  <span aria-hidden="true" className="font-display text-sm font-semibold text-forest">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-navy">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-navy/70">{item.body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* B2B contact */}
      <section
        className="border-t border-navy/10 bg-sand py-16 sm:py-20 lg:py-24"
        aria-labelledby="partners-b2b-title"
      >
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={page.b2b.eyebrow}
                title={page.b2b.title}
                titleId="partners-b2b-title"
              />
              <Reveal delay={90}>
                <p className="mt-5 max-w-xl text-base leading-8 text-navy/75 sm:text-lg sm:leading-9">{page.b2b.body}</p>
                <p className="mt-4 inline-flex items-start gap-2 text-sm leading-6 text-navy/65">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                  <span>{page.b2b.note}</span>
                </p>
              </Reveal>
            </div>

            <Reveal delay={140} className="lg:col-span-6">
              <div className="rounded-[2rem] border border-navy/10 bg-white p-6 sm:p-8">
                <div className="grid gap-3 sm:grid-cols-2">
                  <ButtonLink
                    href={mailtoHref}
                    variant="primary"
                    iconStart={<Mail className="h-4 w-4" />}
                    className="w-full"
                  >
                    {page.b2b.emailCta}
                  </ButtonLink>
                  <ButtonLink
                    href={CONTACT_PHONE_TEL}
                    variant="secondary"
                    iconStart={<Phone className="h-4 w-4" />}
                    className="w-full"
                  >
                    {page.b2b.phoneCta}
                  </ButtonLink>
                </div>

                <dl className="mt-6 grid gap-3 border-t border-navy/10 pt-6 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <dt className="font-semibold text-navy">{dict.common.email}</dt>
                    <dd>
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="rounded-sm font-semibold text-navy underline decoration-navy/20 underline-offset-4 hover:decoration-orange"
                      >
                        <span dir="ltr" className="ltr-isolate">
                          {CONTACT_EMAIL}
                        </span>
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <dt className="font-semibold text-navy">{dict.common.phone}</dt>
                    <dd>
                      <a
                        href={CONTACT_PHONE_TEL}
                        className="rounded-sm font-semibold text-navy underline decoration-navy/20 underline-offset-4 hover:decoration-orange"
                      >
                        <span dir="ltr" className="ltr-isolate">
                          {CONTACT_PHONE}
                        </span>
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
