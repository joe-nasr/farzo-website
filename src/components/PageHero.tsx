import type { CSSProperties, ReactNode } from 'react';
import { LeafMotif } from './LeafMotif';
import { Swoosh } from './Swoosh';
import { cn } from '@/lib/cn';

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: ReactNode;
  breadcrumb?: ReactNode;
  className?: string;
};

/** Editorial hero used by every inner page. Entrance motion is CSS-only for a fast LCP. */
export function PageHero({ eyebrow, title, intro, children, breadcrumb, className }: PageHeroProps) {
  return (
    <section className={cn('relative isolate overflow-hidden border-b border-navy/10 bg-sand', className)}>
      <div
        className="pointer-events-none absolute -top-28 end-[-5.5rem] h-72 w-72 rounded-full border-[28px] border-green/20 sm:h-96 sm:w-96"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-8 start-[-2.5rem] hidden w-44 rotate-[-8deg] opacity-70 md:block"
        aria-hidden="true"
      >
        <LeafMotif tone="soft" className="w-full" />
      </div>

      <div className="container relative py-12 sm:py-16 lg:py-20">
        {breadcrumb ? <div className="enter mb-7">{breadcrumb}</div> : null}
        <div className="enter max-w-5xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-[2.05rem] font-semibold leading-[1.35] sm:text-5xl sm:leading-[1.3] lg:text-[3.5rem] lg:leading-[1.25]">
            {title}
          </h1>
          <Swoosh className="mt-5 w-28 sm:w-36" />
        </div>
        {intro ? (
          <p
            className="enter mt-6 max-w-2xl text-base leading-8 text-navy/75 sm:text-lg sm:leading-9"
            style={{ '--enter-delay': '110ms' } as CSSProperties}
          >
            {intro}
          </p>
        ) : null}
        {children ? (
          <div
            className="enter mt-8 flex flex-wrap items-center gap-3"
            style={{ '--enter-delay': '180ms' } as CSSProperties}
          >
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
