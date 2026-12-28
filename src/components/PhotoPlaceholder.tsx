import { cn } from '@/lib/cn';
import { ImageIcon } from './icons';

type PhotoPlaceholderProps = {
  label: string;
  note: string;
  artDirectionTitle: string;
  artDirection: string;
  className?: string;
};

/**
 * Clearly labelled stand-in for authentic FARZO photography. It never pretends
 * to be a real photo, a horse, a facility or a customer.
 */
export function PhotoPlaceholder({
  label,
  note,
  artDirectionTitle,
  artDirection,
  className,
}: PhotoPlaceholderProps) {
  return (
    <div
      className={cn(
        'relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-dashed border-navy/20 bg-white p-6 sm:p-8',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-sand px-3 py-1.5 text-xs font-semibold leading-5 text-navy/70">
          <ImageIcon className="h-4 w-4" />
          {label}
        </span>
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-green" />
          <span className="h-2 w-2 rounded-full bg-orange" />
          <span className="h-2 w-2 rounded-full bg-navy/20" />
        </span>
      </div>

      <div className="flex flex-col items-center px-2 py-8 text-center">
        <svg
          viewBox="0 0 260 120"
          className="h-auto w-full max-w-[260px]"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="196" cy="34" r="18" className="text-orange" stroke="currentColor" strokeWidth="2" />
          <path
            d="M8 102c36-34 66-38 96-14 18 14 34 12 52-4 14-12 30-18 48-14 18 4 32 14 46 28"
            className="text-navy"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M34 114c24-14 48-16 72-6 22 10 44 10 68 0 18-8 36-8 54 0"
            className="text-forest"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path d="M22 46c14-10 28-10 42 0s28 10 42 0" className="text-green" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M14 64c8-5 16-5 24 0s16 5 24 0" className="text-green" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
        <p className="mt-5 max-w-xs font-display text-xl font-semibold leading-snug text-navy">{note}</p>
      </div>

      <div className="rounded-2xl bg-sand p-4 sm:p-5">
        <p className="text-xs font-semibold leading-5 text-forest">{artDirectionTitle}</p>
        <p className="mt-1.5 text-sm leading-7 text-navy/70">{artDirection}</p>
      </div>
    </div>
  );
}
