export const locales = ['fa', 'en', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fa';

export const localeConfig = {
  fa: { dir: 'rtl' as const, name: 'فارسی', flag: '🇮🇷', font: 'Vazirmatn' },
  en: { dir: 'ltr' as const, name: 'English', flag: '🇬🇧', font: 'Inter' },
  ar: { dir: 'rtl' as const, name: 'العربية', flag: '🇸🇦', font: 'Cairo' },
};

export function getDir(locale: Locale) { return localeConfig[locale].dir; }
