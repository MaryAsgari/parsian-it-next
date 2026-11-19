import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, Clapperboard, Layers, Shirt, Sparkles } from 'lucide-react';
import { type Locale, localeConfig } from '@/lib/i18n';
import { WIDGETS_LABEL, WIDGETS_NAV } from '@/config/widgets-nav';
import { getLabsPricing } from '@/config/products/pricing';
import { localizeDigits } from '@/lib/numerals';

/** pricing-data key and icon per widget page */
const META: Record<string, { key: string; Icon: typeof Sparkles }> = {
  'outfit-adviser': { key: 'ai-outfit-advisor', Icon: Sparkles },
  'shoppable-reels': { key: 'shoppable-reels', Icon: Clapperboard },
  'ai-try-on': { key: 'ai-virtual-try-on', Icon: Shirt },
  'garment-rack': { key: 'virtual-clothing-rack', Icon: Layers },
};

const COPY: Record<Locale, { title: string; sub: string; free: string; from: (m: string) => string; all: string; more: string }> = {
  fa: {
    title: 'ویجت‌های آماده برای فروشگاه آنلاین',
    sub: 'افزونه‌های وردپرس و ووکامرس پارسیان؛ با نسخهٔ رایگان شروع کن.',
    free: 'نسخهٔ رایگان',
    from: (m) => `پایه از ${m} میلیون تومان`,
    all: 'مشاهده',
    more: 'همهٔ ۲۱ محصول و قیمت‌ها',
  },
  en: {
    title: 'Ready-made widgets for online stores',
    sub: 'Parsian WordPress & WooCommerce plugins. Start with the free edition.',
    free: 'Free edition',
    from: (m) => `Basic from ${m}M toman`,
    all: 'View',
    more: 'All 21 products and pricing (Persian)',
  },
  ar: {
    title: 'إضافات جاهزة للمتاجر الإلكترونية',
    sub: 'إضافات ووردبريس وووكومرس من بارسيان؛ ابدأ بالنسخة المجانية.',
    free: 'نسخة مجانية',
    from: (m) => `الأساسية من ${m} مليون تومان`,
    all: 'عرض',
    more: 'كل المنتجات الـ٢١ والأسعار (بالفارسية)',
  },
};

/** A small strip of the Labs widgets, each linking straight to its page. */
export default function WidgetsSection({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const Go = localeConfig[locale].dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;
  return (
    <section id="widgets" className="section section--proto widgets-mini" aria-labelledby="widgets-title">
      <div className="container-proto">
        <div className="section-head-proto widgets-mini__head">
          <div>
            <span className="sec-eyebrow-proto">{WIDGETS_LABEL[locale]}</span>
            <h2 id="widgets-title" className="widgets-mini__title">{c.title}</h2>
          </div>
          <p className="section-desc-proto">{c.sub}</p>
        </div>
        <ul className="widgets-mini__grid">
          {WIDGETS_NAV.filter((w) => w.slug !== 'pricing').map((w) => {
            const meta = META[w.slug];
            const Icon = meta?.Icon ?? Sparkles;
            const basic = meta ? getLabsPricing(meta.key).basic / 1_000_000 : 0;
            return (
              <li key={w.slug}>
                <Link href={w.href} className="widget-mini glass">
                  <span className="widget-mini__icon" aria-hidden="true"><Icon size={20} strokeWidth={1.8} /></span>
                  <span className="widget-mini__name">{w.label[locale]}</span>
                  <span className="widget-mini__note">{w.note[locale]}</span>
                  <span className="widget-mini__meta">
                    <span className="widget-mini__free">{c.free}</span>
                    {basic ? <span>{c.from(localizeDigits(String(basic), locale).replace('.', locale === 'en' ? '.' : '٫'))}</span> : null}
                  </span>
                  <span className="widget-mini__go" aria-hidden="true"><Go size={16} /></span>
                  <span className="sr-only">{c.all}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="widgets-mini__more">
          <Link href="/fa/pricing/">
            {c.more} <Go size={14} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
