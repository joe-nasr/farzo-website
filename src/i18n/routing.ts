import { defineRouting } from 'next-intl/routing';

export const locales = ['ar-EG', 'en'] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: 'ar-EG',
  localePrefix: 'as-needed',
  // Arabic is always served at `/` and English at `/en`, regardless of the
  // browser's Accept-Language header. Visitors switch languages explicitly
  // with the toggle in the header and footer.
  localeDetection: false,
});

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'ar-EG' ? 'rtl' : 'ltr';
}
