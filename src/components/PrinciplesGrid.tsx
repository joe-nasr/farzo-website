import type { ReactNode } from 'react';
import { principleKeys, type PrincipleKey } from '@/lib/content-keys';
import type { Dictionary } from '@/content/types';
import { cn } from '@/lib/cn';
import { Reveal } from './Reveal';
import { BookOpen, Compass, Heart, ShieldCheck, Sprout } from './icons';

const principleIcons: Record<PrincipleKey, (props: { className?: string }) => ReactNode> = {
  safety: ShieldCheck,
  welfare: Heart,
  education: BookOpen,
  identity: Compass,
  growth: Sprout,
};

type PrinciplesGridProps = {
  dict: Dictionary;
  /** Background of the card surface; pick the one that contrasts with the section background. */
  cardTone?: 'white' | 'sand';
  className?: string;
};

export function PrinciplesGrid({ dict, cardTone = 'sand', className }: PrinciplesGridProps) {
  const { principles } = dict;

  return (
    <div className={cn('grid gap-4 sm:grid-cols-2 lg:gap-5 xl:grid-cols-5', className)}>
      {principleKeys.map((key, index) => {
        const item = principles.items[key];
        const Icon = principleIcons[key];
        return (
          <Reveal
            key={key}
            as="article"
            delay={index * 70}
            className={cn(
              'flex h-full flex-col rounded-3xl border border-navy/10 p-5 sm:p-6',
              cardTone === 'white' ? 'bg-white' : 'bg-sand',
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-navy/10 bg-white text-navy">
                <Icon className="h-5 w-5" />
              </span>
              <span aria-hidden="true" className="font-display text-sm font-semibold text-forest">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold leading-snug xl:text-xl">{item.title}</h3>
            <p className="mt-2.5 text-sm leading-7 text-navy/70">{item.meaning}</p>
          </Reveal>
        );
      })}
    </div>
  );
}
