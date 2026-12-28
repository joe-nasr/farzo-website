import type { CSSProperties } from 'react';
import { REGISTRATION_FORM_URL } from '@/lib/config';
import { routes } from '@/lib/links';
import type { Dictionary } from '@/content/types';
import { ButtonLink } from '@/components/ButtonLink';
import { HorseLineArt } from '@/components/HorseLineArt';
import { LeafMotif } from '@/components/LeafMotif';
import { Parallax } from '@/components/Parallax';
import { Swoosh } from '@/components/Swoosh';
import { ArrowRight, ArrowUpRight, MapPin } from '@/components/icons';

type HomeHeroProps = {
  dict: Dictionary;
};

export function HomeHero({ dict }: HomeHeroProps) {
  const { common, home } = dict;
  const { hero } = home;
  const themes = [hero.artThemes.nile, hero.artThemes.desert, hero.artThemes.heritage];

  return (
    <section className="relative isolate overflow-hidden border-b border-navy/10 bg-sand">
      {/* Decorative mane-like curves, kept away from the copy */}
      <svg
        viewBox="0 0 620 340"
        className="pointer-events-none absolute -top-10 start-[-7rem] -z-10 hidden w-[38rem] text-green/25 lg:block"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M20 300C120 130 300 40 590 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M70 330C170 180 350 100 610 94" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M140 345C230 220 400 155 610 150" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div
        className="pointer-events-none absolute -top-32 end-[-6rem] -z-10 h-80 w-80 rounded-full border-[30px] border-green/15 sm:h-[26rem] sm:w-[26rem]"
        aria-hidden="true"
      />

      <div className="container relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:py-20 xl:py-24">
        <div className="lg:col-span-7">
          <p className="eyebrow enter">{hero.eyebrow}</p>

          <h1
            className="enter mt-4 max-w-3xl text-[2.1rem] font-semibold leading-[1.4] tracking-normal sm:text-[2.9rem] sm:leading-[1.32] lg:text-[3.05rem] lg:leading-[1.3] xl:text-[3.55rem] xl:leading-[1.28]"
            style={{ '--enter-delay': '60ms' } as CSSProperties}
          >
            {hero.title}
          </h1>

          <Swoosh className="mt-5 w-32 sm:w-40" strokeWidth={7} />

          <p
            className="enter mt-6 max-w-2xl text-base leading-8 text-navy/75 sm:text-lg sm:leading-9"
            style={{ '--enter-delay': '150ms' } as CSSProperties}
          >
            {hero.body}
          </p>

          <div
            className="enter mt-8 flex flex-wrap items-center gap-3"
            style={{ '--enter-delay': '220ms' } as CSSProperties}
          >
            <ButtonLink
              href={REGISTRATION_FORM_URL}
              variant="primary"
              newTab
              newTabNote={common.opensInNewTab}
              iconEnd={<ArrowUpRight className="h-4 w-4" />}
            >
              {common.registerInterest}
            </ButtonLink>
            <ButtonLink
              href={routes.experiences}
              variant="secondary"
              iconEnd={<ArrowRight className="h-4 w-4 flip-x-rtl" />}
            >
              {common.exploreInitialExperiences}
            </ButtonLink>
          </div>

          <p
            className="enter mt-4 flex items-start gap-2 text-sm leading-6 text-navy/65"
            style={{ '--enter-delay': '280ms' } as CSSProperties}
          >
            <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>{hero.note}</span>
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="enter" style={{ '--enter-delay': '160ms' } as CSSProperties}>
            <Parallax className="relative mx-auto w-full max-w-[500px]">
              <div
                className="pointer-events-none absolute -end-4 -top-4 h-24 w-24 rounded-full bg-green/30 sm:-end-6 sm:-top-6 sm:h-32 sm:w-32"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-7 -start-5 hidden w-28 rotate-[-10deg] sm:block"
                aria-hidden="true"
              >
                <LeafMotif className="w-full" />
              </div>

              <div className="relative rounded-[2.25rem] border border-navy/10 bg-white p-3 sm:p-4">
                <div className="rounded-[1.75rem] bg-sand p-5 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-3.5 py-1.5 text-xs font-semibold leading-5 text-navy">
                      <MapPin className="h-3.5 w-3.5 text-orange" />
                      {hero.artLocation}
                    </span>
                    <span className="inline-flex gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-green" />
                      <span className="h-2 w-2 rounded-full bg-orange" />
                      <span className="h-2 w-2 rounded-full bg-navy/15" />
                    </span>
                  </div>

                  <div className="mt-3 flex justify-center sm:mt-4">
                    <HorseLineArt label={hero.artLabel} className="max-w-[300px] sm:max-w-[330px]" />
                  </div>

                  <Swoosh className="mx-auto mt-1 w-36 sm:w-44" strokeWidth={7} />

                  <div className="mt-5 border-t border-navy/10 pt-4">
                    <p className="text-center font-display text-lg font-semibold leading-8 text-navy">
                      {hero.artCaption}
                    </p>
                    <ul className="mt-3 flex flex-wrap items-center justify-center gap-2">
                      {themes.map((theme) => (
                        <li
                          key={theme}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium leading-5 text-navy/75"
                        >
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-green" />
                          {theme}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Parallax>
          </div>
        </div>
      </div>
    </section>
  );
}
