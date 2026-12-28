import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
  INSTAGRAM_URL,
  WHATSAPP_URL,
} from '@/lib/config';
import type { Dictionary } from '@/content/types';
import { cn } from '@/lib/cn';
import { Instagram, Mail, Phone, WhatsApp } from './icons';

type ContactChannelsProps = {
  common: Dictionary['common'];
  variant?: 'light' | 'dark';
  className?: string;
  /** Optional callback for use inside modals (for example, close the onboarding overlay). */
  onNavigate?: () => void;
};

function getInstagramHandle(url: string): string {
  try {
    const parsed = new URL(url);
    const parts = parsed.pathname.split('/').filter(Boolean);
    const last = parts[parts.length - 1];
    if (last) return `@${last.replace(/^@/, '')}`;
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/**
 * The published FARZO contact channels. Phone, email and handles are always
 * isolated as LTR values so they read correctly inside Arabic RTL text.
 */
export function ContactChannels({ common, variant = 'light', className, onNavigate }: ContactChannelsProps) {
  const isDark = variant === 'dark';
  const instagramHandle = getInstagramHandle(INSTAGRAM_URL);
  const whatsappDigits = WHATSAPP_URL ? WHATSAPP_URL.split('/').pop() ?? '' : '';

  const rowClass = cn(
    'group flex min-w-0 items-center gap-3 rounded-2xl border p-3.5 transition-colors',
    isDark
      ? 'border-white/15 hover:border-white/45 hover:bg-white/[0.06]'
      : 'border-navy/10 bg-white hover:border-navy/30 hover:bg-sand',
  );
  const iconClass = cn(
    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border',
    isDark ? 'border-white/10 bg-white/10 text-green' : 'border-navy/10 bg-sand text-navy',
  );
  const labelClass = cn('text-xs font-medium leading-5', isDark ? 'text-white/65' : 'text-navy/60');
  const valueClass = cn(
    'text-sm font-semibold leading-6',
    isDark ? 'text-white group-hover:text-green' : 'text-navy group-hover:text-forest',
  );

  return (
    <ul aria-label={common.contactChannelsLabel} className={cn('grid gap-3', className)}>
      <li className="min-w-0">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          className={rowClass}
        >
          <span className={iconClass} aria-hidden="true">
            <Instagram className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className={cn('block', labelClass)}>{common.instagram}</span>
            <span className={cn('block break-all', valueClass)}>
              <span dir="ltr" className="ltr-isolate">
                {instagramHandle}
              </span>
              <span className="sr-only"> ({common.opensInNewTab})</span>
            </span>
          </span>
        </a>
      </li>

      <li className="min-w-0">
        <a href={`mailto:${CONTACT_EMAIL}`} onClick={onNavigate} className={rowClass}>
          <span className={iconClass} aria-hidden="true">
            <Mail className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className={cn('block', labelClass)}>{common.email}</span>
            <span className={cn('block break-all', valueClass)}>
              <span dir="ltr" className="ltr-isolate">
                {CONTACT_EMAIL}
              </span>
            </span>
          </span>
        </a>
      </li>

      <li className="min-w-0">
        <a href={CONTACT_PHONE_TEL} onClick={onNavigate} className={rowClass}>
          <span className={iconClass} aria-hidden="true">
            <Phone className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className={cn('block', labelClass)}>{common.phone}</span>
            <span className={cn('block', valueClass)}>
              <span dir="ltr" className="ltr-isolate">
                {CONTACT_PHONE}
              </span>
            </span>
          </span>
        </a>
      </li>

      {WHATSAPP_URL ? (
        <li className="min-w-0">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={onNavigate} className={rowClass}>
            <span className={iconClass} aria-hidden="true">
              <WhatsApp className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className={cn('block', labelClass)}>{common.whatsapp}</span>
              <span className={cn('block', valueClass)}>
                <span dir="ltr" className="ltr-isolate">
                  +{whatsappDigits}
                </span>
                <span className="sr-only"> ({common.opensInNewTab})</span>
              </span>
            </span>
          </a>
        </li>
      ) : null}
    </ul>
  );
}
