import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { cn } from '@/lib/cn';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: 'start' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
  titleId?: string;
  reveal?: boolean;
  children?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'start',
  tone = 'light',
  className,
  titleId,
  reveal = true,
  children,
}: SectionHeadingProps) {
  const content = (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h2
        id={titleId}
        className={cn(
          'mt-3 text-3xl font-semibold leading-[1.3] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.25]',
          tone === 'dark' ? 'text-white' : 'text-navy',
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            'mt-4 max-w-2xl text-base leading-8 sm:text-lg sm:leading-9',
            tone === 'dark' ? 'text-white/75' : 'text-navy/70',
            align === 'center' && 'mx-auto',
          )}
        >
          {intro}
        </p>
      ) : null}
      {children}
    </>
  );

  const wrapperClass = cn(
    'flex flex-col',
    align === 'center' ? 'items-center text-center' : 'items-start',
    className,
  );

  if (!reveal) {
    return <div className={wrapperClass}>{content}</div>;
  }

  return <Reveal className={wrapperClass}>{content}</Reveal>;
}
