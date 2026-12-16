import { en } from '@/i18n/en';
import { sn } from '@/i18n/sn';
import type { Locale } from '@/i18n/routes';

export type Dictionary = typeof en;

export function getDict(locale: Locale): Dictionary {
  return locale === 'sn' ? (sn as unknown as Dictionary) : en;
}

export function pickText(
  text: { en: string; sn: string },
  locale: Locale,
): string {
  return locale === 'sn' ? text.sn : text.en;
}
