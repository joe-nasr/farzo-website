import type { ReactNode } from 'react';
import type { Dictionary } from '@/content/types';
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL } from '@/lib/config';
import { routes } from '@/lib/links';
import { PageHero } from './PageHero';
import { Reveal } from './Reveal';
import { ArrowRight, Mail, Phone } from './icons';
import { Link } from '@/i18n/navigation';

type LegalSection = {
  title: string;
  body: string;
};

type LegalDraftProps = {
  dict: Dictionary;
  hero: Dictionary['pages']['privacy']['hero'];
  sections: LegalSection[];
  breadcrumb: ReactNode;
};

/**
 * Shared layout for the two draft legal pages. Both are noindex and excluded
 * from the sitemap until approved wording is supplied (see CONTENT_TODO.md).
 */
export function LegalDraft({ dict, hero, sections, breadcrumb }: LegalDraftProps) {
  const { legal, common } = dict;

  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} intro={hero.intro} breadcrumb={breadcrumb}>
        <span className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-semibold leading-5 text-navy sm:text-sm">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-orange" />
          {legal.draftBadge}
        </span>
      </PageHero>

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <Reveal className="rounded-[2rem] border border-dashed border-navy/25 bg-sand p-6 sm:p-8">
                <p className="eyebrow">{legal.draftBadge}</p>
                <h2 className="mt-3 text-2xl font-semibold leading-snug text-navy sm:text-[1.75rem]">
                  {legal.noticeTitle}
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-8 text-navy/75">{legal.noticeBody}</p>
              </Reveal>

              <ol className="mt-8 grid gap-4">
                {sections.map((section, index) => (
                  <Reveal
                    as="li"
                    key={section.title}
                    delay={index * 55}
                    className="rounded-2xl border border-navy/10 bg-white p-5 sm:p-6"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sand font-display text-sm font-semibold text-forest"
                      >
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-xl font-semibold leading-snug text-navy">{section.title}</h3>
                        <p className="mt-2 text-base leading-8 text-navy/70">{section.body}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>

            <aside className="lg:col-span-4">
              <Reveal delay={100} className="rounded-[2rem] border border-navy/10 bg-sand p-6 lg:sticky lg:top-28 sm:p-8">
                <h2 className="text-xl font-semibold leading-snug text-navy">{legal.contactTitle}</h2>
                <p className="mt-2 text-sm leading-7 text-navy/70">{legal.contactBody}</p>
                <ul className="mt-5 grid gap-2.5">
                  <li>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="flex items-center gap-3 rounded-2xl border border-navy/10 bg-white p-3.5 text-sm font-semibold text-navy transition-colors hover:border-navy/30"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sand text-navy">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span className="break-all">
                        <span dir="ltr" className="ltr-isolate">
                          {CONTACT_EMAIL}
                        </span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={CONTACT_PHONE_TEL}
                      className="flex items-center gap-3 rounded-2xl border border-navy/10 bg-white p-3.5 text-sm font-semibold text-navy transition-colors hover:border-navy/30"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sand text-navy">
                        <Phone className="h-4 w-4" />
                      </span>
                      <span dir="ltr" className="ltr-isolate">
                        {CONTACT_PHONE}
                      </span>
                    </a>
                  </li>
                </ul>
                <Link
                  href={routes.contact}
                  className="mt-5 inline-flex items-center gap-2 rounded-md text-sm font-semibold leading-6 text-navy underline decoration-orange decoration-2 underline-offset-[6px] hover:text-forest"
                >
                  {common.askAboutExperience}
                  <ArrowRight className="h-4 w-4 flip-x-rtl" aria-hidden="true" />
                </Link>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
