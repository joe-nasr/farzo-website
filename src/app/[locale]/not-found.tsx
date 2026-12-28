import { dictionaries } from '@/content';
import { REGISTRATION_FORM_URL } from '@/lib/config';
import { routes, sitePath } from '@/lib/links';
import { ButtonLink, buttonClassName } from '@/components/ButtonLink';
import { ArrowRight, ArrowUpRight } from '@/components/icons';

/**
 * Bilingual 404 page rendered inside the locale layout with header and footer.
 * Each language block links to its own home and experiences page using explicit
 * paths (Arabic under /ar-EG, English under /en), including the production
 * basePath and trailing slash.
 */
export default function LocaleNotFound() {
  const ar = dictionaries['ar-EG'];
  const en = dictionaries.en;

  return (
    <section className="border-b border-navy/10 bg-sand py-14 sm:py-20">
      <div className="container">
        <div className="mx-auto max-w-5xl">
          <h1 className="sr-only">
            404 — {ar.notFound.eyebrow} / {en.notFound.eyebrow}
          </h1>

          <p
            aria-hidden="true"
            className="font-display text-[5.5rem] font-bold leading-none text-green sm:text-[8rem]"
          >
            404
          </p>

          <div className="mt-6 grid gap-10 md:grid-cols-2 md:gap-0">
            <div lang="ar-EG" dir="rtl" className="md:pe-10">
              <p className="eyebrow">{ar.notFound.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.4] sm:text-4xl">{ar.notFound.title}</h2>
              <p className="mt-4 text-base leading-8 text-navy/70">{ar.notFound.body}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={sitePath('ar-EG', routes.home)}
                  hrefLang="ar-EG"
                  className={buttonClassName('primary')}
                >
                  <span>{ar.notFound.homeCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 flip-x-rtl" aria-hidden="true" />
                </a>
                <a
                  href={sitePath('ar-EG', routes.experiences)}
                  hrefLang="ar-EG"
                  className={buttonClassName('secondary')}
                >
                  {ar.notFound.experiencesCta}
                </a>
              </div>
              <div className="mt-4">
                <ButtonLink
                  href={REGISTRATION_FORM_URL}
                  newTab
                  newTabNote={ar.common.opensInNewTab}
                  variant="link"
                  iconEnd={<ArrowUpRight className="h-4 w-4" />}
                >
                  {ar.common.registerInterest}
                </ButtonLink>
              </div>
            </div>

            <div
              lang="en"
              dir="ltr"
              className="border-t border-navy/10 pt-10 md:border-s md:border-t-0 md:ps-10 md:pt-0"
            >
              <p className="eyebrow">{en.notFound.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.3] sm:text-4xl">{en.notFound.title}</h2>
              <p className="mt-4 text-base leading-8 text-navy/70">{en.notFound.body}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={sitePath('en', routes.home)} hrefLang="en" className={buttonClassName('primary')}>
                  <span>{en.notFound.homeCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={sitePath('en', routes.experiences)}
                  hrefLang="en"
                  className={buttonClassName('secondary')}
                >
                  {en.notFound.experiencesCta}
                </a>
              </div>
              <div className="mt-4">
                <ButtonLink
                  href={REGISTRATION_FORM_URL}
                  newTab
                  newTabNote={en.common.opensInNewTab}
                  variant="link"
                  iconEnd={<ArrowUpRight className="h-4 w-4" />}
                >
                  {en.common.registerInterest}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
