'use client';

import { useLocale } from 'next-intl';
import { usePathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { Dictionary } from '@/content/types';
import { cn } from '@/lib/cn';
import { localizedPath } from '@/lib/links';

type LanguageToggleProps = {
  labels: Dictionary['language'];
  className?: string;
  /** Optional callback used by overlays/menus that need to close after navigating. */
  onNavigate?: () => void;
  /** Accessible label for the group; defaults to the dictionary's language switcher label. */
  groupLabel?: string;
};

const options: Array<{ locale: Locale; key: 'arabic' | 'english'; lang: string }> = [
  { locale: 'ar-EG', key: 'arabic', lang: 'ar' },
  { locale: 'en', key: 'english', lang: 'en' },
];

/**
 * Switches between Arabic (default, unprefixed, e.g. /about) and English
 * (prefix /en, e.g. /en/about) while preserving the current route. Dynamic
 * experience routes keep the same slug. Links are built explicitly with
 * localizedPath so Arabic never appears with an /ar-EG prefix.
 *
 * Plain anchors are used on purpose: a language switch is a full page load in
 * the new language, and it avoids the client router prefetching missing paths
 * on 404 pages (or expecting the router to translate a locale-prefixed RSC URL).
 */
export function LanguageToggle({ labels, className, onNavigate, groupLabel }: LanguageToggleProps) {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={groupLabel ?? labels.switcherLabel}
      className={cn('inline-flex shrink-0 items-center rounded-full border border-navy/15 bg-sand p-1', className)}
    >
      {options.map((option) => {
        const isActive = locale === option.locale;
        return (
          <a
            key={option.locale}
            href={localizedPath(option.locale, pathname)}
            hrefLang={option.locale}
            lang={option.lang}
            onClick={onNavigate}
            aria-current={isActive ? 'true' : undefined}
            aria-label={option.locale === 'ar-EG' ? labels.switchToArabic : labels.switchToEnglish}
            className={cn(
              'inline-flex min-h-8 items-center justify-center rounded-full px-3 py-1 text-xs font-semibold leading-5 transition-colors duration-200',
              isActive ? 'bg-navy text-white' : 'text-navy/70 hover:bg-white hover:text-navy',
            )}
          >
            {labels[option.key]}
          </a>
        );
      })}
    </div>
  );
}
