import type { CSSProperties } from 'react';
import { Reveal } from './Reveal';
import { cn } from '@/lib/cn';

type HorseLineArtProps = {
  /** Accessible description; pass an empty string for purely decorative use. */
  label: string;
  className?: string;
  strokeWidth?: number;
};

/**
 * Original thin-line horse head with a flowing mane. Paths draw in sequence when
 * the artwork enters the viewport, and stay fully drawn for reduced motion.
 */
export function HorseLineArt({ label, className, strokeWidth = 2.4 }: HorseLineArtProps) {
  const path = (index: number) =>
    ({ '--path-index': index }) as CSSProperties;

  return (
    <Reveal variant="fade" className={cn('w-full', className)}>
      <svg
        viewBox="0 0 380 440"
        className="h-auto w-full overflow-visible"
        fill="none"
        role={label ? 'img' : undefined}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
        focusable="false"
      >
        <g strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}>
          {/* Head, ears and neck */}
          <path
            d="M62 268 C44 256 42 230 62 212 C84 194 94 166 104 136 C114 106 130 78 152 54 C152 38 162 22 178 12 C186 28 184 50 174 68 C188 60 204 56 220 58 C222 42 232 26 246 16 C254 34 250 58 240 78 C262 100 274 134 278 174 C282 224 304 270 328 320 C344 354 354 392 350 424 C310 434 244 434 184 424 C188 386 194 344 206 304 C212 284 200 268 180 260 C152 248 114 248 90 264 C80 274 70 278 62 268 Z"
            pathLength={1}
            className="horse-path text-navy"
            stroke="currentColor"
            style={path(0)}
          />

          {/* Flowing mane */}
          <path
            d="M244 78 C280 90 302 122 308 160"
            pathLength={1}
            className="horse-path text-forest"
            stroke="currentColor"
            style={path(1)}
          />
          <path
            d="M274 128 C304 146 322 180 326 222"
            pathLength={1}
            className="horse-path text-forest"
            stroke="currentColor"
            style={path(2)}
          />
          <path
            d="M282 178 C316 206 334 246 338 290"
            pathLength={1}
            className="horse-path text-green"
            stroke="currentColor"
            style={path(3)}
          />
          <path
            d="M304 250 C332 286 346 324 344 366"
            pathLength={1}
            className="horse-path text-green"
            stroke="currentColor"
            style={path(4)}
          />
          <path
            d="M330 326 C346 358 354 390 352 422"
            pathLength={1}
            className="horse-path text-forest"
            stroke="currentColor"
            style={path(5)}
          />
          <path
            d="M176 68 C198 78 210 96 208 118"
            pathLength={1}
            className="horse-path text-orange"
            stroke="currentColor"
            style={path(6)}
          />

          {/* Eye, nostril and jaw */}
          <path
            d="M143 156 C151 146 165 144 175 150 C168 160 154 164 143 156 Z"
            pathLength={1}
            className="horse-path text-navy"
            stroke="currentColor"
            style={path(7)}
          />
          <path
            d="M64 232 C72 224 84 227 89 236 C81 240 71 239 64 232 Z"
            pathLength={1}
            className="horse-path text-navy"
            stroke="currentColor"
            style={path(8)}
          />
          <path
            d="M84 262 C108 250 142 248 166 258"
            pathLength={1}
            className="horse-path text-orange"
            stroke="currentColor"
            style={path(9)}
          />
        </g>
        <circle cx="160" cy="153" r="2.4" fill="currentColor" className="text-navy" />
      </svg>
    </Reveal>
  );
}
