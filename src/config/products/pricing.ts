/**
 * قیمت‌گذاری Labs: داده از pricing-data.ts (تولیدشده از Parsian-IT-Pricing.xlsx) و شرایط از شیت «مفروضات».
 * هر صفحهٔ محصول جدید: getLabsPricing('<key>') و کامپوننت <LabsPricingSection>.
 */
import { LABS_PRICING, type LabsPricing } from './pricing-data';

export type { LabsPricing };

export const PRICING_TERMS = {
  /** تمدید اختیاری Basic/Pro از سال دوم، درصد قیمت روز */
  renewalPercent: 25,
  /** تخفیف آغاز فروش: ۱۰ لایسنس نخست هر محصول یا ۳۰ روز نخست، هرکدام زودتر؛ فقط Basic و Pro */
  launchDiscountPercent: 10,
  /** ساعت راهنمایی سالانه */
  supportHours: { basic: 2, pro: 6 },
  /** پشتیبانی خارج از سهمیه، تومان */
  extraSupportHour: 600_000,
  extraSupportPack: { hours: 10, price: 5_400_000, months: 3 },
  /** پرداخت Custom: شروع / تأیید نسخهٔ آزمایشی / تحویل */
  customPayments: [40, 40, 20],
  customWarrantyDays: 60,
  customMaintenancePercent: 18,
  apiManagementFeePercent: 10,
  version: '۱٫۰، ۱۴۰۵/۰۸/۰۲',
} as const;

/**
 * Launch offer (۱۰٪ for Basic/Pro): on until PLUGIN_LAUNCH_OFFER_UNTIL (default: 30 days after the
 * price list, 1405/09/02 end of day Tehran), or until PLUGIN_LAUNCH_OFFER=off. The same function decides
 * the price on the product pages (re-rendered hourly) and the amount the checkout charges, so the two
 * can never disagree. When the first 10 licences of a product are sold, set PLUGIN_LAUNCH_OFFER=off.
 */
export const LAUNCH_OFFER_UNTIL_DEFAULT = '2026-11-23T23:59:59+03:30';

export function launchOfferUntil(): Date | null {
  const t = Date.parse(process.env.PLUGIN_LAUNCH_OFFER_UNTIL || LAUNCH_OFFER_UNTIL_DEFAULT);
  return Number.isNaN(t) ? null : new Date(t);
}

/** «۲ آذر ۱۴۰۵» — the last day of the launch offer, for the cards and terms */
export function launchOfferUntilFa(): string {
  const d = launchOfferUntil();
  if (!d) return '';
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Tehran' }).format(d);
}

export function launchOfferOn(now: Date = new Date()): boolean {
  if ((process.env.PLUGIN_LAUNCH_OFFER ?? 'on').toLowerCase() === 'off') return false;
  const until = launchOfferUntil();
  return !until || now.getTime() <= until.getTime();
}

export function getLabsPricing(key: string): LabsPricing {
  const p = LABS_PRICING.find((x) => x.key === key);
  if (!p) throw new Error(`No pricing row for "${key}" in pricing-data.ts`);
  return p;
}

export const renewalOf = (price: number) => Math.round((price * PRICING_TERMS.renewalPercent) / 100);
export const launchPriceOf = (price: number) => Math.round((price * (100 - PRICING_TERMS.launchDiscountPercent)) / 100);

/** What the customer pays today for a Basic/Pro list price (launch price while the offer runs). */
export function payablePrice(listPrice: number): number {
  return launchOfferOn() ? launchPriceOf(listPrice) : listPrice;
}

export const fa = (n: number) => n.toLocaleString('fa-IR');
export const tomanFa = (n: number) => `${fa(n)} تومان`;

/** «۲۵ میلیون» برای مبالغ گرد میلیونی، در غیر این صورت عدد کامل */
export function millionFa(n: number): string {
  return n % 1_000_000 === 0 ? `${fa(n / 1_000_000)} میلیون` : fa(n);
}

/** پیشنهادهای JSON-LD: رایگان (در صورت وجود)، Basic و Pro؛ ریال = تومان × ۱۰ */
export function ldOffers(name: string, p: LabsPricing, withFree = true) {
  const offer = (tier: string, toman: number) => ({
    '@type': 'Offer',
    name: `${name} ${tier}`,
    price: String(toman * 10),
    priceCurrency: 'IRR',
    availability: 'https://schema.org/InStock',
  });
  return [...(withFree ? [offer('Free', 0)] : []), offer('Basic', p.basic), offer('Pro', p.pro)];
}
