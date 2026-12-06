import { cache } from 'react';
import { makeCt, normalizeLocale, type ContentLocale, type Ct, type Dict } from './core';
import en from './dict.en.json';
import ar from './dict.ar.json';

/**
 * Server-side content translation. Pages call setContentLocale(locale) first;
 * server components then call ct('متن') or ct.l(CONFIG) with no locale prop.
 * Do not import this file from 'use client' components — use useCt() from ./client instead.
 */
const DICTS: Record<ContentLocale, Dict | null> = { fa: null, en: en as Dict, ar: ar as Dict };

const store = cache(() => ({ locale: 'fa' as ContentLocale }));

export function setContentLocale(locale: unknown) {
  store().locale = normalizeLocale(locale);
}

export function getContentLocale(): ContentLocale {
  return store().locale;
}

export function ctFor(locale: unknown): Ct {
  const l = normalizeLocale(locale);
  return makeCt(DICTS[l], l);
}

function current(): Ct {
  return ctFor(getContentLocale());
}

/** ct('فارسی') → translated text for the request's locale */
export const ct: Ct = new Proxy((() => '') as unknown as Ct, {
  apply(_t, _this, args: [string]) {
    return current()(args[0]);
  },
  get(_t, prop) {
    return (current() as unknown as Record<PropertyKey, unknown>)[prop];
  },
});

/** strings for 'use client' components, sent once per page by the [locale] layout */
export async function clientDict(locale: unknown): Promise<Dict | null> {
  const l = normalizeLocale(locale);
  if (l === 'en') return (await import('./client.en.json')).default as Dict;
  if (l === 'ar') return (await import('./client.ar.json')).default as Dict;
  return null;
}

/**
 * hreflang links for a page that lives at /fa/..., /en/... and /ar/...
 * x-default is English: visitors whose language is none of the three (the international market) land on /en/.
 */
export function languageAlternates(faPath: string, site = 'https://parsianitco.com') {
  const p = faPath.replace(/^\/(fa|en|ar)(?=\/|$)/, '');
  return { fa: `${site}/fa${p}`, en: `${site}/en${p}`, ar: `${site}/ar${p}`, 'x-default': `${site}/en${p}` };
}

/**
 * canonical (this locale's own URL) + hreflang for a page at /{locale}/<path>.
 * Use in generateMetadata: `alternates: pageAlternates(locale, 'services/')`.
 */
export function pageAlternates(locale: string, path = '', site = 'https://parsianitco.com') {
  const l = normalizeLocale(locale);
  const p = `/${path.replace(/^\/+/, '')}`.replace(/\/?$/, '/').replace(/^\/\/$/, '/');
  return { canonical: `${site}/${l}${p}`, languages: languageAlternates(p, site) };
}
