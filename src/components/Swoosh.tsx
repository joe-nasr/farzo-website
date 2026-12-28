import { Reveal } from './Reveal';
import { cn } from '@/lib/cn';

type SwooshProps = {
  className?: string;
  tone?: 'orange' | 'green' | 'forest' | 'navy' | 'white';
  /** Static artwork (no draw-in animation). */
  still?: boolean;
  strokeWidth?: number;
};

const toneClasses: Record<NonNullable<SwooshProps['tone']>, string> = {
  orange: 'text-orange',
  green: 'text-green',
  forest: 'text-forest',
  navy: 'text-navy',
  white: 'text-white',
};

/**
 * The orange swoosh from the FARZO wordmark, reused as a section underline.
 * It draws once on reveal and stays static for reduced-motion visitors.
 */
export function Swoosh({ className, tone = 'orange', still = false, strokeWidth = 8 }: SwooshProps) {
  const svg = (
    <svg
      viewBox="0 0 240 36"
      className={cn('block h-auto w-full overflow-visible', toneClasses[tone])}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6 26 C 50 12 98 5 150 9 C 186 12 212 15 234 6"
        pathLength={1}
        className={still ? undefined : 'swoosh-path'}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );

  if (still) {
    return <span className={cn('block', className)} aria-hidden="true">{svg}</span>;
  }

  return (
    <Reveal as="span" variant="fade" className={cn('block', className)}>
      {svg}
    </Reveal>
  );
}
