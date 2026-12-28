import Image from 'next/image';
import { LOGO_PATH } from '@/lib/config';
import { withBasePath } from '@/lib/base-path';
import { cn } from '@/lib/cn';

type LogoProps = {
  alt: string;
  /** Rendered square size in pixels. The supplied asset is 1:1 and is never cropped or stretched. */
  size?: number;
  priority?: boolean;
  className?: string;
};

/**
 * FARZO logo. The source PNG sits on a white background, so only place this on
 * white or off-white surfaces. Swap the file at /public/brand/logo.png to update
 * the mark everywhere without changing this API. `next/image` requires the
 * basePath to be added manually for static exports on GitHub Pages.
 */
export function Logo({ alt, size = 72, priority = false, className }: LogoProps) {
  return (
    <Image
      src={withBasePath(LOGO_PATH)}
      alt={alt}
      width={320}
      height={320}
      priority={priority}
      draggable={false}
      sizes={`${size}px`}
      className={cn('block h-auto w-auto object-contain', className)}
      style={{ width: size, height: size }}
    />
  );
}
