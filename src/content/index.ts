import 'server-only';
import { arEG } from './ar-EG';
import { en } from './en';
import type { Dictionary } from './types';
import type { Locale } from '@/i18n/routing';

export const dictionaries: Record<Locale, Dictionary> = {
  'ar-EG': arEG,
  en,
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale];
}

export type { Dictionary };
