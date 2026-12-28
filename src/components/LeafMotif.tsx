import { cn } from '@/lib/cn';

type LeafMotifProps = {
  className?: string;
  tone?: 'brand' | 'night' | 'soft' | 'mono';
};

/** Decorative pair of leaves echoing the FARZO wordmark. Always aria-hidden. */
export function LeafMotif({ className, tone = 'brand' }: LeafMotifProps) {
  const tones = {
    brand: { large: 'fill-forest', small: 'fill-green', vein: 'stroke-sand' },
    night: { large: 'fill-green/30', small: 'fill-green/70', vein: 'stroke-navy' },
    soft: { large: 'fill-navy/[0.08]', small: 'fill-green/20', vein: 'stroke-transparent' },
    mono: { large: 'fill-current', small: 'fill-current opacity-60', vein: 'stroke-sand' },
  }[tone];

  return (
    <svg
      viewBox="0 0 160 104"
      className={cn('h-auto', className)}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 84 C32 38 82 14 150 10 C142 58 100 86 40 86 C26 86 16 86 8 84 Z"
        className={tones.large}
      />
      <path
        d="M28 78 C58 54 94 34 134 22"
        className={tones.vein}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <path
        d="M42 98 C64 70 100 58 148 62 C134 88 96 102 52 100 C48 100 45 99 42 98 Z"
        className={tones.small}
      />
    </svg>
  );
}
