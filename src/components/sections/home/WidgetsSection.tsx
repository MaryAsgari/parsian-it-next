import { ct } from '@/lib/content-i18n/server';
import Link from 'next/link';
import {
  ArrowUpLeft, ArrowUpRight, Boxes, Brush, Clapperboard, Coffee, Feather, Flower2, Footprints, Gem, Gift,
  GitCompare, Image, Layers, MapPin, Package, Palette, Pizza, Ruler, ScanFace, Search, Shirt, Sofa,
  Sparkles, SlidersHorizontal, Star,
} from 'lucide-react';
import { type Locale, localeConfig } from '@/lib/i18n';
import { WIDGETS_LABEL, WIDGETS_NAV, localizeNavHref } from '@/config/widgets-nav';
import { getLabsPricing } from '@/config/products/pricing';
import { localizeDigits } from '@/lib/numerals';

/** pricing-data key and icon per widget page */
const META: Record<string, { key?: string; Icon: typeof Sparkles }> = {
  'outfit-adviser': { key: 'ai-outfit-advisor', Icon: Sparkles },
  'shoppable-reels': { key: 'shoppable-reels', Icon: Clapperboard },
  'ai-try-on': { key: 'ai-virtual-try-on', Icon: Shirt },
  'garment-rack': { key: 'virtual-clothing-rack', Icon: Layers },
  'hair-color': { Icon: Palette },
  'lip-studio': { Icon: Brush },
  'pizza-builder': { Icon: Pizza },
  'coffee-slider': { Icon: Coffee },
  'branch-locator': { Icon: MapPin },
  'smart-size-finder': { Icon: Ruler },
  'ai-product-finder': { Icon: ScanFace },
  'gift-box': { Icon: Gift },
  'smart-bundle': { Icon: Package },
  'smart-compare': { Icon: GitCompare },
  'fabric-gallery': { Icon: Image },
  'jewelry-tryon': { Icon: Gem },
  'jewelry-engraving': { Icon: Feather },
  'sofa-studio': { Icon: Sofa },
  'fit-tryon': { Icon: Footprints },
  'product-configurator': { Icon: SlidersHorizontal },
  'product-finder': { Icon: Search },
  'ramp-slider': { Icon: Boxes },
  'skin-routine-advisor': { Icon: Flower2 },
  'scrolling-trends': { Icon: Star },
};

/** قیمت دلاری «شروع از» برای en/ar */
const USD_FROM: Record<string, number> = {
  'outfit-adviser': 29,
  'shoppable-reels': 39,
  'ai-try-on': 49,
  'garment-rack': 29,
};

const COPY: Record<Locale, { title: string; sub: string; free: string; from: (m: string) => string; all: string; more: string }> = {
  fa: {
    title: 'ویجت‌های آماده برای فروشگاه آنلاین',
    sub: 'افزونه‌های وردپرس و ووکامرس پارسیان؛ با نسخهٔ رایگان شروع کن.',
    free: 'نسخهٔ رایگان',
    from: (m) => ct.t("پایه از ${m} میلیون تومان", [m]),
    all: 'مشاهده',
    more: 'همهٔ ۲۱ محصول و قیمت‌ها',
  },
  en: {
    title: 'Ready-made widgets for online stores',
    sub: 'Parsian WordPress & WooCommerce plugins. Start with the free edition.',
    free: 'Free edition',
    from: () => 'Price on request',
    all: 'View',
    more: 'All 21 products',
  },
  ar: {
    title: 'إضافات جاهزة للمتاجر الإلكترونية',
    sub: 'إضافات ووردبريس وووكومرس من بارسيان؛ ابدأ بالنسخة المجانية.',
    free: 'نسخة مجانية',
    from: () => 'السعر عند الطلب',
    all: 'عرض',
    more: 'كل المنتجات الـ21',
  },
};

/** A small strip of the Labs widgets, each linking straight to its page. */
/** Full rows only: 8 items on 4 columns, 6 items on 3 columns, so no row is left half empty. */
function WIDGET_COLS(limit?: number) {
  if (!limit) return '';
  return limit % 4 === 0 ? 'widgets-mini__grid--c4' : limit % 3 === 0 ? 'widgets-mini__grid--c3' : '';
}

export default function WidgetsSection({ locale, limit }: { locale: Locale; limit?: number }) {
  const c = ct.l(COPY)[locale];
  const Go = localeConfig[locale].dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;
  return (
    <section id="widgets" className="section section--proto widgets-mini" aria-labelledby="widgets-title">
      <div className="container-proto">
        <div className="section-head-proto widgets-mini__head">
          <div>
            <span className="sec-eyebrow-proto">{ct.l(WIDGETS_LABEL)[locale]}</span>
            <h2 id="widgets-title" className="widgets-mini__title">{c.title}</h2>
          </div>
          <p className="section-desc-proto">{c.sub}</p>
        </div>
        <ul className={`widgets-mini__grid ${WIDGET_COLS(limit)}`}>
          {ct.l(WIDGETS_NAV).filter((w) => w.slug !== 'pricing').slice(0, limit).map((w) => {
            const meta = META[w.slug];
            const Icon = meta?.Icon ?? Sparkles;
            const basic = meta?.key ? getLabsPricing(meta.key).basic / 1_000_000 : 0;
            const usd = USD_FROM[w.slug];
            const priceText = locale === 'fa'
              ? (basic ? c.from(localizeDigits(String(basic), locale).replace('.', '٫')) : null)
              : usd
                ? (locale === 'ar' ? `الأساسية من ${localizeDigits(`$${usd}`, locale)}` : `Basic from $${usd}`)
                : null;
            return (
              <li key={w.slug}>
                <Link href={localizeNavHref(w.href, locale)} className="widget-mini glass">
                  <span className="widget-mini__icon" aria-hidden="true"><Icon size={20} strokeWidth={1.8} /></span>
                  <span className="widget-mini__name">{w.label[locale]}</span>
                  <span className="widget-mini__note">{w.note[locale]}</span>
                  <span className="widget-mini__meta">
                    <span className="widget-mini__free">{c.free}</span>
                    {priceText ? <span>{priceText}</span> : null}
                  </span>
                  <span className="widget-mini__go" aria-hidden="true"><Go size={16} /></span>
                  <span className="sr-only">{c.all}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="widgets-mini__more">
          <Link href={ct("/fa/pricing/")}>
            {c.more} <Go size={14} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
