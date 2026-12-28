import type { ExperienceSlug } from '@/lib/content-keys';
import { cn } from '@/lib/cn';

type ExperienceMotifProps = {
  slug: ExperienceSlug;
  className?: string;
};

/** Purely decorative, abstract geometric motifs. They do not depict real places or facilities. */
export function ExperienceMotif({ slug, className }: ExperienceMotifProps) {
  const shared = {
    viewBox: '0 0 160 160',
    fill: 'none',
    className: cn('h-auto w-auto', className),
    'aria-hidden': true,
    focusable: false,
  } as const;

  if (slug === 'nile-sunrise-sunset') {
    return (
      <svg {...shared}>
        <circle cx="80" cy="58" r="28" className="text-orange" stroke="currentColor" strokeWidth="4" />
        <path d="M80 14v12M34 30l9 9M126 30l-9 9" className="text-orange" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M14 98c16-12 32-12 48 0s32 12 48 0c12-8 24-9 36-2"
          className="text-navy"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M14 120c16-12 32-12 48 0s32 12 48 0c12-8 24-9 36-2"
          className="text-forest"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M32 140c14-8 28-8 42 0s28 8 42 0"
          className="text-green"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (slug === 'desert-explorer') {
    return (
      <svg {...shared}>
        <circle cx="112" cy="44" r="21" className="text-orange" stroke="currentColor" strokeWidth="4" />
        <path
          d="M10 112c28-32 52-34 78-14 20 16 38 10 62-12"
          className="text-navy"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M10 134c30-28 58-26 84-8 18 12 38 8 56-6"
          className="text-forest"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M18 150c30-14 72-12 124-2"
          className="text-green"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path d="M32 62l10 10M22 82h14" className="text-green" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (slug === 'nubian-heritage-journey') {
    return (
      <svg {...shared}>
        <path
          d="M24 134V74c0-30 24-54 56-54s56 24 56 54v60"
          className="text-navy"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M46 134V84c0-20 14-36 34-36s34 16 34 36v50"
          className="text-forest"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M64 134V94c0-10 6-18 16-18s16 8 16 18v40"
          className="text-orange"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M14 144h132" className="text-green" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M18 36l7 7-7 7-7-7 7-7Z" className="fill-green" />
        <path d="M142 50l6 6-6 6-6-6 6-6Z" className="fill-orange" />
      </svg>
    );
  }

  // First Ride - Aswan: an abstract stirrup.
  return (
    <svg {...shared}>
      <circle cx="80" cy="80" r="62" className="text-navy/15" stroke="currentColor" strokeWidth="2" />
      <path
        d="M44 78c0 36 16 56 36 56s36-20 36-56V54"
        className="text-navy"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M62 86c0 18 8 28 18 28s18-10 18-28"
        className="text-forest"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M80 134v20" className="text-orange" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M58 48c12-14 32-14 44 0" className="text-green" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <circle cx="80" cy="80" r="5" className="fill-orange" />
    </svg>
  );
}
