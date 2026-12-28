import type { ExperienceSlug } from '@/lib/content-keys';
import { routes } from '@/lib/links';
import type { Dictionary } from '@/content/types';
import { cn } from '@/lib/cn';
import { Link } from '@/i18n/navigation';
import { ExperienceMotif } from './ExperienceMotif';
import { Reveal } from './Reveal';
import { ArrowRight, Check } from './icons';

type ExperienceCardProps = {
  slug: ExperienceSlug;
  index: number;
  dict: Dictionary;
  className?: string;
};

export function ExperienceCard({ slug, index, dict, className }: ExperienceCardProps) {
  const item = dict.experiences.items[slug];
  const { common } = dict;
  const isCore = item.status === 'core';
  const badge = isCore ? common.coreLaunchExperience : common.initialRangeStatus;
  const number = String(index + 1).padStart(2, '0');

  return (
    <Reveal as="article" delay={index * 80} className={cn('h-full', className)}>
      <Link
        href={routes.experience(slug)}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white transition-colors duration-200 hover:border-navy/35"
      >
        <div className="relative h-56 overflow-hidden border-b border-navy/10 bg-sand p-5 sm:h-52">
          <span
            className={cn(
              'relative z-10 inline-flex max-w-[calc(100%-7.25rem)] items-start rounded-full px-3 py-1.5 text-xs font-semibold leading-5',
              isCore
                ? 'bg-green text-navy'
                : 'border border-navy/10 bg-white text-navy/80',
            )}
          >
            {badge}
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 start-5 font-display text-[7.5rem] font-bold leading-none text-navy/[0.07]"
          >
            {number}
          </span>
          <ExperienceMotif
            slug={slug}
            className="pointer-events-none absolute bottom-4 end-4 h-28 w-28 sm:h-32 sm:w-32"
          />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-2xl font-semibold leading-[1.35]">{item.name}</h3>
          <p className="mt-3 text-sm leading-7 text-navy/70">{item.summary}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-sand px-3 py-1 text-xs font-medium leading-5 text-navy/75">
              <Check className="h-3.5 w-3.5 text-forest" />
              {common.detailsToConfirm}
            </span>
            <span className="inline-flex items-center rounded-full border border-navy/10 bg-sand px-3 py-1 text-xs font-medium leading-5 text-navy/75">
              {common.availabilityToConfirm}
            </span>
          </div>

          <div className="mt-auto flex items-center justify-between gap-4 pt-6">
            <span className="text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-[6px] group-hover:text-forest">
              {common.viewExperience}
            </span>
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy/15 bg-sand text-navy transition-colors duration-200 group-hover:border-navy group-hover:bg-navy group-hover:text-white"
            >
              <ArrowRight className="h-4 w-4 flip-x-rtl" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
