/**
 * Content translation for text that is written in Persian directly in the code
 * (product pages, plugin configs, pricing). UI strings in messages/*.json are separate.
 *
 * A Persian source string is looked up in dict.<locale>.json; when there is no entry,
 * the Persian text is shown as it is. Site links that start with /fa/ are moved to the
 * current locale. To add or fix a translation, edit dict.en.json / dict.ar.json
 * (key = the exact Persian text in the code).
 */
export type ContentLocale = 'fa' | 'en' | 'ar';
export type Dict = Record<string, string>;

const SITE = 'https://parsianitco.com';
const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

export function normalizeLocale(l: unknown): ContentLocale {
  return l === 'en' || l === 'ar' ? l : 'fa';
}

function mapHref(s: string, locale: ContentLocale): string | null {
  if (locale === 'fa') return null;
  if (s === '/fa' || s === '/fa/') return `/${locale}/`;
  if (s.startsWith('/fa/') || s.startsWith('/fa#') || s.startsWith('/fa?')) return `/${locale}${s.slice(3)}`;
  if (s.startsWith(`${SITE}/fa/`) || s === `${SITE}/fa`) return `${SITE}/${locale}${s.slice(SITE.length + 3)}`;
  return null;
}

export function translate(dict: Dict | null, locale: ContentLocale, s: string): string {
  if (locale === 'fa' || !s) return s;
  const href = mapHref(s, locale);
  if (href) return href;
  if (!dict) return s;
  const hit = dict[s];
  if (hit !== undefined) return hit;
  const trimmed = s.trim();
  if (trimmed !== s) {
    const t = dict[trimmed];
    if (t !== undefined) return s.replace(trimmed, t);
  }
  return amounts(s, locale);
}

/** «۱٬۲۰۰٬۰۰۰ تومان» or «۲۵ میلیون» built at runtime: only digits and units, so they can be converted */
function amounts(s: string, locale: ContentLocale): string {
  const rest = s.replace(/[\u06F0-\u06F9\u0660-\u0669\u066B\u066C٪]/g, '').replace(/تومان|میلیون|ساعت/g, '');
  if (/[\u0600-\u06FF]/.test(rest) || !/[\u06F0-\u06F9]/.test(s)) return s;
  const unit = locale === 'en' ? { تومان: 'tomans', میلیون: 'million', ساعت: 'hours' } : { تومان: 'تومان', میلیون: 'مليون', ساعت: 'ساعات' };
  return localDigits(locale, s).replace(/تومان|میلیون|ساعت/g, (w) => unit[w as keyof typeof unit]).replace(/٪/g, '%');
}

export function localizeDeep<V>(dict: Dict | null, locale: ContentLocale, v: V, seen = new WeakMap<object, unknown>()): V {
  if (locale === 'fa' || v == null) return v;
  if (typeof v === 'string') return translate(dict, locale, v) as V;
  if (typeof v !== 'object') return v;
  if (seen.has(v as object)) return seen.get(v as object) as V;
  if (Array.isArray(v)) {
    const out: unknown[] = [];
    seen.set(v, out);
    for (const x of v) out.push(localizeDeep(dict, locale, x, seen));
    return out as V;
  }
  const proto = Object.getPrototypeOf(v);
  if (proto !== Object.prototype && proto !== null) return v; // Date, class instances, React elements stay
  if ((v as { $$typeof?: unknown }).$$typeof) return v;
  const out: Record<string, unknown> = {};
  seen.set(v as object, out);
  for (const [k, x] of Object.entries(v as Record<string, unknown>)) out[k] = localizeDeep(dict, locale, x, seen);
  return out as V;
}

/** Digits for runtime numbers: Persian digits on fa, Western digits on en and ar. */
export function localDigits(locale: ContentLocale, s: string | number): string {
  const str = String(s);
  if (locale === 'fa') return str.replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
  return str
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)))
    .replace(/٬/g, ',')
    .replace(/٫/g, '.');
}

export const NUMBER_LOCALE: Record<ContentLocale, string> = { fa: 'fa-IR', en: 'en-US', ar: 'en-US' };
export const OG_LOCALE: Record<ContentLocale, string> = { fa: 'fa_IR', en: 'en_US', ar: 'ar_AE' };

export interface Ct {
  (s: string): string;
  /** translate every string inside an object or array */
  l: <V>(v: V) => V;
  locale: ContentLocale;
  dir: 'rtl' | 'ltr';
  lang: ContentLocale;
  /** locale for Number.toLocaleString */
  num: string;
  og: string;
  digits: (s: string | number) => string;
  /** true on fa, where toman prices and the Iranian checkout are shown */
  isFa: boolean;
  /** template with \${...} parts: ct.t('خرید ${name}', [name]) */
  t: (key: string, values: unknown[]) => string;
}

export function makeCt(dict: Dict | null, locale: ContentLocale): Ct {
  const fn = ((s: string) => translate(dict, locale, s)) as Ct;
  fn.l = (v) => localizeDeep(dict, locale, v);
  fn.locale = locale;
  fn.dir = locale === 'en' ? 'ltr' : 'rtl';
  fn.lang = locale;
  fn.num = NUMBER_LOCALE[locale];
  fn.og = OG_LOCALE[locale];
  fn.digits = (s) => localDigits(locale, s);
  fn.isFa = locale === 'fa';
  fn.t = (key, values) => {
    const holes = key.match(/\$\{[^}]*\}/g) || [];
    const byHole = new Map<string, unknown>();
    holes.forEach((h, i) => { if (!byHole.has(h)) byHole.set(h, values[i]); });
    const tpl = locale === 'fa' ? key : translate(dict, locale, key);
    return tpl.replace(/\$\{[^}]*\}/g, (h) => {
      const v = byHole.get(h);
      return v == null ? '' : typeof v === 'string' ? translate(dict, locale, v) : String(v);
    });
  };
  return fn;
}
