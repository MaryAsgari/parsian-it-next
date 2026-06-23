import { locales, type Locale } from './i18n';

const cache: Record<string, unknown> = {};

export async function getMessages(locale: Locale) {
  if (!locales.includes(locale)) {
    return {};
  }
  if (!cache[locale]) {
    cache[locale] = (await import(`../../messages/${locale}.json`)).default;
  }
  return cache[locale] as Record<string, unknown>;
}

type PathInto<T> = T extends object
  ? { [K in keyof T]: K extends string ? K | `${K}.${PathInto<T[K]>}` : never }[keyof T]
  : never;

export function t(messages: Record<string, unknown>, key: string): string {
  const parts = key.split('.');
  let cur: unknown = messages;
  for (const part of parts) {
    if (cur && typeof cur === 'object' && part in (cur as object)) {
      cur = (cur as Record<string, unknown>)[part];
    } else return key;
  }
  return typeof cur === 'string' ? cur : key;
}
