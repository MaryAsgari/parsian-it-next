import Link from 'next/link';
import { type Locale, localeConfig } from '@/lib/i18n';
import { startingPrices } from '@/config/starting-prices';

/**
 * "Where our prices start", right under the hero: one card per service with its lowest published price,
 * so visitors never have to hunt for a number before booking. Server-rendered, no script.
 */
const COPY: Record<Locale, { eyebrow: string; title: string; sub: string; estimate: string; book: string; all: string; allHref: string }> = {
  fa: {
    eyebrow: 'قیمت‌ها',
    title: 'شروع قیمت هر خدمت',
    sub: 'قیمت پایه را همین‌جا ببینید؛ قیمت دقیق پروژهٔ شما را در مشاورهٔ رایگان می‌گوییم.',
    estimate: 'برآورد رایگان',
    book: 'رزرو مشاورهٔ رایگان',
    all: 'جدول کامل قیمت طراحی سایت',
    allHref: '/fa/packages/',
  },
  en: {
    eyebrow: 'Pricing',
    title: 'Where our prices start',
    sub: 'See the starting price now; we confirm the exact price for your project on a free call.',
    estimate: 'Free estimate',
    book: 'Book a free consultation',
    all: 'All fixed-price packages',
    allHref: '/en/packages/',
  },
  ar: {
    eyebrow: 'الأسعار',
    title: 'من أين تبدأ أسعارنا',
    sub: 'اطّلع على السعر المبدئي الآن، ونؤكد السعر الدقيق لمشروعك في استشارة مجانية.',
    estimate: 'تقدير مجاني',
    book: 'احجز استشارة مجانية',
    all: 'كل الباقات بأسعار ثابتة',
    allHref: '/ar/packages/',
  },
};

export default function StartingPrices({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const items = startingPrices(locale);
  const dir = localeConfig[locale].dir;
  return (
    <section id="prices" className="start-prices" dir={dir} aria-labelledby="start-prices-title">
      <div className="container-proto">
        <div className="start-prices__head">
          <span className="sec-eyebrow-proto">{c.eyebrow}</span>
          <h2 id="start-prices-title" className="start-prices__title">{c.title}</h2>
          <p className="start-prices__sub">{c.sub}</p>
        </div>
        <ul className="start-prices__grid">
          {items.map((p) => (
            <li key={p.title} className="start-prices__card">
              <Link href={p.href} className="start-prices__link">
                <span className="start-prices__name">{p.title}</span>
                <span className={p.from ? 'start-prices__from' : 'start-prices__from start-prices__from--quote'}>
                  {p.from ?? c.estimate}
                </span>
                <span className="start-prices__note">{p.note}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="start-prices__actions">
          <a href="#contact" className="pill-btn pill-btn--solid">
            <span className="pill-btn__icon" aria-hidden="true">{dir === 'rtl' ? '←' : '→'}</span>
            <span>{c.book}</span>
          </a>
          <Link href={c.allHref} className="start-prices__all">{c.all}</Link>
        </div>
      </div>
    </section>
  );
}
