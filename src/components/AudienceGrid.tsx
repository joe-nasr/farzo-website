import type { ReactNode } from 'react';
import { audienceKeys, type AudienceKey } from '@/lib/content-keys';
import type { Dictionary } from '@/content/types';
import { cn } from '@/lib/cn';
import { Reveal } from './Reveal';
import { Briefcase, Building, MapPin, Plane, Sparkle, TrendingUp } from './icons';

const audienceIcons: Record<AudienceKey, (props: { className?: string }) => ReactNode> = {
  tourists: Plane,
  beginners: Sparkle,
  developing: TrendingUp,
  locals: MapPin,
  hotels: Building,
  agencies: Briefcase,
};

type AudienceGridProps = {
  dict: Dictionary;
  cardTone?: 'white' | 'sand';
  className?: string;
};

export function AudienceGrid({ dict, cardTone = 'sand', className }: AudienceGridProps) {
  const { audiences } = dict;

  return (
    <div className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5', className)}>
      {audienceKeys.map((key, index) => {
        const item = audiences.items[key];
        const Icon = audienceIcons[key];
        return (
          <Reveal
            key={key}
            as="article"
            delay={index * 65}
            className={cn(
              'flex h-full flex-col rounded-3xl border border-navy/10 p-6',
              cardTone === 'white' ? 'bg-white' : 'bg-sand',
            )}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-navy/10 bg-white text-navy">
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-xl font-semibold leading-snug">{item.title}</h3>
            <p className="mt-2 text-base leading-8 text-navy/70">{item.offer}</p>
          </Reveal>
        );
      })}
    </div>
  );
}
