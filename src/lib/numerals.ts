import type { Locale } from '@/lib/i18n';

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

/** Western digits → locale-appropriate numerals (FA/AR) */
export function localizeDigits(value: string, locale: Locale): string {
  if (locale === 'en') return value;
  const map = locale === 'ar' ? AR_DIGITS : FA_DIGITS;
  return value.replace(/\d/g, (d) => map[Number(d)] ?? d);
}
