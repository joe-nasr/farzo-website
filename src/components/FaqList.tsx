import { faqKeys } from '@/lib/content-keys';
import type { Dictionary } from '@/content/types';
import { cn } from '@/lib/cn';
import { Reveal } from './Reveal';
import { Plus } from './icons';

type FaqListProps = {
  dict: Dictionary;
  className?: string;
};

/** Native <details> accordion: keyboard accessible and fully functional without JavaScript. */
export function FaqList({ dict, className }: FaqListProps) {
  const { faq } = dict;

  return (
    <div className={cn('grid gap-3', className)}>
      {faqKeys.map((key, index) => {
        const item = faq.items[key];
        return (
          <Reveal key={key} delay={index * 45}>
            <details
              open={index === 0}
              className="group rounded-2xl border border-navy/10 bg-white transition-colors open:border-navy/25"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-5 rounded-2xl px-5 py-4 text-start font-display text-lg font-semibold leading-8 text-navy sm:px-6 sm:text-xl">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-navy/10 bg-sand text-navy transition-transform duration-200 group-open:rotate-45"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <p className="max-w-3xl text-base leading-8 text-navy/70">{item.answer}</p>
              </div>
            </details>
          </Reveal>
        );
      })}
    </div>
  );
}
