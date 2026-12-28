'use client';

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in milliseconds, applied through a CSS variable. */
  delay?: number;
  as?: ElementType;
  variant?: 'up' | 'fade';
  id?: string;
};

/**
 * Reveals content once as it scrolls into view.
 * Motion is disabled for visitors who prefer reduced motion, and every animated
 * element stays visible if JavaScript is unavailable (see the noscript rule in the layout).
 */
export function Reveal({ children, className, delay = 0, as: Tag = 'div', variant = 'up', id }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      element.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.classList.add('is-visible');
            observer.unobserve(element);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const style = {
    '--reveal-delay': `${delay}ms`,
  } as CSSProperties;

  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal={variant}
      className={cn('reveal', className)}
      style={style}
    >
      {children}
    </Tag>
  );
}
