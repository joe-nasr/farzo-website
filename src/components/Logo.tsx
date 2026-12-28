import Image from 'next/image';
import { LOGO_PATH } from '@/lib/config';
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
 * the mark everywhere without changing this API.
 */
export function Logo({ alt, size = 72, priority = false, className }: LogoProps) {
  return (
    <Image
      src={LOGO_PATH}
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
