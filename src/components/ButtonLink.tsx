import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'light' | 'outlineLight' | 'link' | 'linkLight';

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  /** Adds target="_blank" and rel="noopener noreferrer", plus a screen-reader note. */
  newTab?: boolean;
  newTabNote?: string;
  ariaLabel?: string;
  onClick?: () => void;
};

const filledBase =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-center text-sm font-semibold leading-6 transition-colors duration-200 sm:px-6';

const linkBase =
  'inline-flex items-center gap-1.5 rounded-md text-sm font-semibold leading-6 transition-colors duration-200';

const variantClasses: Record<ButtonVariant, string> = {
  primary: `${filledBase} bg-navy text-white hover:bg-forest`,
  secondary: `${filledBase} border border-navy/20 bg-white text-navy hover:border-navy hover:bg-sand`,
  light: `${filledBase} bg-white text-navy hover:bg-green`,
  outlineLight: `${filledBase} border border-white/40 text-white hover:border-white hover:bg-white/10`,
  link: `${linkBase} text-navy underline decoration-orange decoration-2 underline-offset-[6px] hover:text-forest hover:decoration-forest`,
  linkLight: `${linkBase} text-white underline decoration-green decoration-2 underline-offset-[6px] hover:text-green`,
};

/** Shared button styling, also used by the bilingual 404 page's plain anchors. */
export function buttonClassName(variant: ButtonVariant = 'primary', className?: string): string {
  return cn(variantClasses[variant], className);
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className,
  iconStart,
  iconEnd,
  newTab = false,
  newTabNote,
  ariaLabel,
  onClick,
}: ButtonLinkProps) {
  const isInternal = href.startsWith('/');
  const classes = buttonClassName(variant, className);

  const content = (
    <>
      {iconStart ? (
        <span className="shrink-0" aria-hidden="true">
          {iconStart}
        </span>
      ) : null}
      <span>{children}</span>
      {iconEnd ? (
        <span className="shrink-0" aria-hidden="true">
          {iconEnd}
        </span>
      ) : null}
      {newTab && newTabNote ? <span className="sr-only"> ({newTabNote})</span> : null}
    </>
  );

  if (isInternal) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick}
      {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  );
}
