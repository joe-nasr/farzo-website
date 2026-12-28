import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getDictionary } from '@/content';
import { isLocale, routing } from '@/i18n/routing';
import { REGISTRATION_FORM_URL } from '@/lib/config';
import { routes } from '@/lib/links';
import { buildPageMetadata } from '@/lib/metadata';
import { ButtonLink } from '@/components/ButtonLink';
import { ContactChannels } from '@/components/ContactChannels';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { ArrowUpRight, Chat, ClipboardCheck, MapPin } from '@/components/icons';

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
    path: routes.contact,
    meta: dict.meta.pages.contact,
    ogImageAlt: dict.meta.ogImageAlt,
  });
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const dict = await getDictionary(locale);
  const { pages, common, registerCta } = dict;
  const page = pages.contact;

  return (
    <>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} intro={page.hero.intro} />

      {/* Registration form + direct channels */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-label={page.register.title}>
        <div className="container">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <Reveal className="on-dark relative isolate flex flex-col overflow-hidden rounded-[2rem] bg-navy p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div
                className="pointer-events-none absolute -top-20 -end-20 -z-10 h-64 w-64 rounded-full border-[26px] border-green/15"
                aria-hidden="true"
              />
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-green">
                <ClipboardCheck className="h-5 w-5" />
              </span>
              <p className="eyebrow mt-6 text-green">{page.register.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.3] text-white sm:text-4xl">{page.register.title}</h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-white/75 sm:text-lg sm:leading-9">
                {page.register.body}
              </p>
              <div className="mt-7">
                <ButtonLink
                  href={REGISTRATION_FORM_URL}
                  variant="light"
                  newTab
                  newTabNote={common.opensInNewTab}
                  iconEnd={<ArrowUpRight className="h-4 w-4" />}
                >
                  {common.registerInterest}
                </ButtonLink>
              </div>
              <p className="mt-5 flex items-start gap-2 border-t border-white/10 pt-5 text-sm leading-7 text-white/70">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                <span>{page.register.note}</span>
              </p>
              <p className="mt-1 text-sm leading-6 text-white/60">{registerCta.note}</p>
            </Reveal>

            <Reveal
              delay={100}
              className="flex flex-col rounded-[2rem] border border-navy/10 bg-sand p-6 sm:p-8 lg:col-span-5"
            >
              <p className="eyebrow">{page.channels.eyebrow}</p>
              <h2 className="mt-3 text-2xl font-semibold leading-snug text-navy sm:text-[1.75rem]">
                {page.channels.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-navy/70 sm:text-base sm:leading-8">{page.channels.intro}</p>
              <ContactChannels common={common} variant="light" className="mt-6" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Location and help */}
      <section
        className="border-t border-navy/10 bg-sand py-16 sm:py-20 lg:py-24"
        aria-labelledby="contact-location-title"
      >
        <div className="container">
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
            <Reveal className="rounded-[2rem] border border-navy/10 bg-white p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-navy/10 bg-sand text-navy">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="eyebrow">{page.location.eyebrow}</p>
                  <h2
                    id="contact-location-title"
                    className="mt-2 text-2xl font-semibold leading-snug text-navy sm:text-[1.75rem]"
                  >
                    {page.location.title}
                  </h2>
                </div>
              </div>
              <p className="mt-5 max-w-2xl text-base leading-8 text-navy/75">{page.location.body}</p>
              <p className="mt-4 inline-flex items-start gap-2 rounded-2xl bg-sand px-4 py-3 text-sm leading-7 text-navy/75">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                <span>{page.location.pending}</span>
              </p>
            </Reveal>

            <Reveal delay={100} className="rounded-[2rem] border border-navy/10 bg-green p-6 sm:p-8 lg:col-span-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-navy/10 bg-white text-navy">
                <Chat className="h-5 w-5" />
              </span>
              <h2 className="mt-5 text-2xl font-semibold leading-[1.4] text-navy sm:text-[1.75rem]">
                {page.help.title}
              </h2>
              <p className="mt-3 text-base leading-8 text-navy/80">{page.help.body}</p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
