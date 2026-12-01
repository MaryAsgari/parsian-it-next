import { ct } from '@/lib/content-i18n/server';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import SectionTitle from '@/components/ui/SectionTitle';

/** Scroll-driven story sites, served as static builds from /public/showcase/<slug>/. */
/** seconds is the film length; slide-based sites have no film, so it is left out. */
type Demo = { slug: string; chapters: number; seconds?: number; poster?: string };
const DEMOS: Demo[] = [
  { slug: 'roma', chapters: 6, seconds: 10, poster: '/showcase/roma/media/poster-0.jpg' },
  { slug: 'pizza', chapters: 8, seconds: 38.5 },
  { slug: 'chelowkabab', chapters: 8, seconds: 39.5 },
  { slug: 'lipstick', chapters: 7, seconds: 38 },
  { slug: 'haircare', chapters: 7, seconds: 36 },
  { slug: 'jewelry', chapters: 11, seconds: 46 },
  { slug: 'coffee', chapters: 9, seconds: 90, poster: '/showcase/coffee/poster.jpg' },
  { slug: 'flavours', chapters: 5, poster: '/showcase/flavours/img/latte-sm.webp' },
];

/** Widgets offered together with a web-design project (promotional pages, Persian). */
const ADDONS: Record<Locale, { title: string; sub: string; name: string; desc: string; open: string }> = {
  fa: {
    title: 'ویجت‌های همراه طراحی سایت',
    sub: 'این ویجت‌ها جداگانه فروخته نمی‌شوند؛ همراه پروژهٔ طراحی وبسایت روی سایت شما راه‌اندازی می‌شوند.',
    name: 'نقشه شعب',
    desc: 'نزدیک‌ترین شعبه، وضعیت باز و بسته و مسیریابی، روی یک نقشهٔ زنده.',
    open: 'مشاهده',
  },
  en: {
    title: 'Widgets that come with web design',
    sub: 'Not sold separately: we set them up on your site as part of a web-design project.',
    name: 'Branch Locator',
    desc: 'Nearest branch, live open/closed status and directions on a live map.',
    open: 'View (Persian)',
  },
  ar: {
    title: 'إضافات مع تصميم الموقع',
    sub: 'لا تُباع منفصلة؛ نجهّزها على موقعك ضمن مشروع تصميم الموقع.',
    name: 'خريطة الفروع',
    desc: 'أقرب فرع، حالة الفتح والإغلاق والاتجاهات على خريطة حية.',
    open: 'عرض (بالفارسية)',
  },
};

/** The widgets themselves; their pages are in Persian. */
const ADDON_ITEMS: { href: string; poster: string; name: Record<Locale, string>; desc: Record<Locale, string> }[] = [
  {
    href: '/fa/plugins/branch-locator/',
    poster: '/labs/branch-locator/demo-poster.webp',
    name: { fa: 'نقشه شعب', en: 'Branch Locator', ar: 'خريطة الفروع' },
    desc: {
      fa: 'نزدیک‌ترین شعبه، وضعیت باز و بسته و مسیریابی، روی یک نقشهٔ زنده.',
      en: 'Nearest branch, live open/closed status and directions on a live map.',
      ar: 'أقرب فرع، حالة الفتح والإغلاق والاتجاهات على خريطة حية.',
    },
  },
  {
    href: '/fa/plugins/pizza-builder/',
    poster: '/labs/pizza-builder/demo-poster.webp',
    name: { fa: 'پیتزا ساز', en: 'Pizza Builder', ar: 'صانع البيتزا' },
    desc: {
      fa: 'مشتری مواد را روی پیتزا می‌کشد و فاکتور همان لحظه به‌روز می‌شود.',
      en: 'Shoppers drag toppings onto the pizza and the receipt updates instantly.',
      ar: 'يسحب العميل المكونات إلى البيتزا وتتحدّث الفاتورة فورًا.',
    },
  },
];

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
function num(n: number, locale: Locale) {
  const s = String(n);
  if (locale === 'fa') return s.replace(/\d/g, (d) => ct.l(FA_DIGITS)[+d]).replace('.', '٫');
  if (locale === 'ar') return s.replace(/\d/g, (d) => ct.l(AR_DIGITS)[+d]).replace('.', '٫');
  return s;
}

interface Props {
  locale: Locale;
  messages: Record<string, string>;
}

export default function ScrollingTrends({ locale, messages: m }: Props) {
  const steps = ['how1', 'how2', 'how3', 'how4'];
  return (
    <>
      {/* Separate sections so the page-wide scroll story (PageStory) animates each one:
          the intro holds while the demos slide over it, then every block arrives its own way. */}
      <section id="scrolling-trends" className="wd-trends wd-trends--intro container-proto">
        <header className="wd-trends__head">
          <p className="wd-trends__label">{m['webDesign.label']}</p>
          <SectionTitle title={m['webDesign.title'] ?? 'Scrolling|Trends'} as="h1" />
          <p className="wd-trends__sub">{m['webDesign.sub']}</p>
        </header>
      </section>

      <section className="wd-trends wd-trends--demos container-proto">
      <ul className="wd-trends__grid">
        {DEMOS.map((d) => {
          const href = `/showcase/${d.slug}/index.html`;
          return (
            <li key={d.slug} className="wd-card">
              <a href={href} target="_blank" rel="noopener" className="wd-card__link">
                <div className="wd-card__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.poster ?? `/showcase/${d.slug}/media/poster.webp`} alt="" loading="lazy" />
                </div>
                <div className="wd-card__body">
                  <h2 className="wd-card__title">{m[`webDesign.p_${d.slug}`]}</h2>
                  <p className="wd-card__desc">{m[`webDesign.d_${d.slug}`]}</p>
                  <p className="wd-card__meta">
                    {num(d.chapters, locale)} {d.seconds == null ? m['webDesign.slides'] : m['webDesign.chapters']}
                    {d.seconds != null && <> · {num(d.seconds, locale)} {m['webDesign.seconds']}</>}
                  </p>
                  <span className="wd-card__open">
                    {m['webDesign.open']} <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
      </section>

      <section className="wd-addons container-proto">
        <h2 className="wd-trends__how-title">{ct.l(ADDONS)[locale].title}</h2>
        <p className="wd-trends__sub">{ct.l(ADDONS)[locale].sub}</p>
        <ul className="wd-trends__grid">
          {ct.l(ADDON_ITEMS).map((a) => (
            <li key={a.href} className="wd-card">
              <Link href={a.href} className="wd-card__link">
                <div className="wd-card__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.poster} alt="" loading="lazy" />
                </div>
                <div className="wd-card__body">
                  <h3 className="wd-card__title">{a.name[locale]}</h3>
                  <p className="wd-card__desc">{a.desc[locale]}</p>
                  <span className="wd-card__open">
                    {ct.l(ADDONS)[locale].open} <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wd-trends__how container-proto">
        <h2 className="wd-trends__how-title">{m['webDesign.howTitle']}</h2>
        <ol className="wd-trends__steps">
          {steps.map((k) => (
            <li key={k}>{m[`webDesign.${k}`]}</li>
          ))}
        </ol>
        <Link href={`/${locale}/#contact`} className="btn-primary wd-trends__cta">
          {m['webDesign.cta']}
        </Link>
      </section>
    </>
  );
}
