'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Maximum vertical travel in pixels. Kept intentionally small. */
  strength?: number;
};

/**
 * Slow, subtle vertical parallax for the hero artwork only.
 * Disabled for reduced motion, on small screens, and when JS is unavailable.
 */
export function Parallax({ children, className, strength = 22 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrapper = ref.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const smallScreen = window.matchMedia('(max-width: 767px)');
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduceMotion.matches || smallScreen.matches) {
        inner.style.transform = '';
        return;
      }
      const rect = wrapper.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(rect.height, 1)));
      const offset = progress * strength;
      inner.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    reduceMotion.addEventListener('change', update);
    smallScreen.addEventListener('change', update);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      reduceMotion.removeEventListener('change', update);
      smallScreen.removeEventListener('change', update);
    };
  }, [strength]);

  return (
    <div ref={ref} className={cn(className)}>
      <div
        ref={innerRef}
        className="will-change-transform"
        style={{ '--parallax-strength': strength } as CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}
