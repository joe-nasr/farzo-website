import { REGISTRATION_FORM_URL } from '@/lib/config';
import { routes } from '@/lib/links';
import type { Dictionary } from '@/content/types';
import { cn } from '@/lib/cn';
import { ButtonLink } from './ButtonLink';
import { ContactChannels } from './ContactChannels';
import { LeafMotif } from './LeafMotif';
import { Reveal } from './Reveal';
import { Swoosh } from './Swoosh';
import { ArrowRight, ArrowUpRight } from './icons';

type RegisterCtaProps = {
  dict: Dictionary;
  className?: string;
};

/** Shared registration band used at the end of key pages. */
export function RegisterCta({ dict, className }: RegisterCtaProps) {
  const { common, registerCta } = dict;

  return (
    <section className={cn('bg-sand py-16 sm:py-20 lg:py-24', className)}>
      <div className="container">
        <Reveal className="on-dark relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-10 sm:rounded-[2.5rem] sm:px-10 sm:py-12 lg:px-16 lg:py-16">
          <LeafMotif
            tone="night"
            className="pointer-events-none absolute -bottom-12 -start-10 -z-10 w-48 opacity-70 sm:w-56"
          />
          <div
            className="pointer-events-none absolute -top-24 -end-20 -z-10 h-72 w-72 rounded-full border-[26px] border-green/15"
            aria-hidden="true"
          />
          <Swoosh
            tone="green"
            still
            strokeWidth={6}
            className="pointer-events-none absolute end-10 top-8 -z-10 hidden w-36 opacity-50 lg:block"
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-green">{registerCta.eyebrow}</p>
              <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.3] text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.25]">
                {registerCta.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-white/75 sm:text-lg sm:leading-9">
                {registerCta.body}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink
                  href={REGISTRATION_FORM_URL}
                  variant="light"
                  newTab
                  newTabNote={common.opensInNewTab}
                  iconEnd={<ArrowUpRight className="h-4 w-4" />}
                >
                  {common.registerInterest}
                </ButtonLink>
                <ButtonLink
                  href={routes.contact}
                  variant="outlineLight"
                  iconEnd={<ArrowRight className="h-4 w-4 flip-x-rtl" />}
                >
                  {common.askAboutExperience}
                </ButtonLink>
              </div>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/65">{registerCta.note}</p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 p-5 sm:p-6">
                <p className="text-sm font-semibold text-green">{registerCta.speakFirst}</p>
                <p className="mt-1 font-display text-xl font-semibold text-white">{registerCta.channelsTitle}</p>
                <ContactChannels common={common} variant="dark" className="mt-4" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
