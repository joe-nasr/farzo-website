import type { Dictionary } from '@/content/types';
import { cn } from '@/lib/cn';
import { Reveal } from './Reveal';

type BrandBlocksProps = {
  dict: Dictionary;
  cardTone?: 'white' | 'sand';
  className?: string;
};

export function BrandBlocks({ dict, cardTone = 'sand', className }: BrandBlocksProps) {
  const blocks = [dict.brand.mission, dict.brand.vision, dict.brand.purpose];

  return (
    <div className={cn('grid gap-5 lg:grid-cols-3', className)}>
      {blocks.map((block, index) => (
        <Reveal
          key={block.label}
          as="article"
          delay={index * 90}
          className={cn(
            'flex h-full flex-col rounded-3xl border border-navy/10 p-6 sm:p-7',
            cardTone === 'white' ? 'bg-white' : 'bg-sand',
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="eyebrow">{block.label}</span>
            <span aria-hidden="true" className="font-display text-sm font-semibold text-navy/40">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          <p className="mt-4 text-base leading-8 text-navy/80">{block.body}</p>
        </Reveal>
      ))}
    </div>
  );
}
