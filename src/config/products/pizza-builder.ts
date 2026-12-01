/**
 * Pizza Builder (پیتزا ساز): promotional page, like Branch Locator.
 *
 * Offered with a restaurant website project; buyers send a message. No price is shown.
 * Live demo: /public/labs/pizza-builder/demo.html (the «Pizza Pizza Builder» build, self-contained).
 * Every feature below was checked in the demo itself. The demo does not place real orders.
 */
import type { Plan } from './shoppable-reels';

export const PRODUCT_SLUG = 'pizza-builder';
export const PRODUCT_NAME = 'Parsian Pizza Builder';
export const PRODUCT_NAME_FA = 'پیتزا ساز';
export const PRODUCT_PATH = `/fa/plugins/${PRODUCT_SLUG}/`;
export const DEMO_PATH = '/labs/pizza-builder/demo.html';
export const DEMO_POSTER = '/labs/pizza-builder/demo-poster.webp';

/** No paid plans: purchase is by message only. */
export const PLANS: Plan[] = [];

export type PizzaIcon = 'drag' | 'menu' | 'size' | 'receipt' | 'delivery' | 'steps' | 'type' | 'mobile';

export const FEATURES: { icon: PizzaIcon; title: string; body: string }[] = [
  {
    icon: 'drag',
    title: 'مواد را روی پیتزا بکش',
    body: 'سینی هر ماده را روی پیتزا بکش یا رویش بزن تا روی خمیر بنشیند؛ برای برداشتن، دوباره بزن.',
  },
  {
    icon: 'menu',
    title: 'منوی دسته‌بندی‌شده با قیمت',
    body: 'پنیر، گوشت و مرغ و سبزیجات، هر ماده با قیمت خودش و شمار انتخاب‌های هر دسته.',
  },
  {
    icon: 'size',
    title: 'اندازه و نوع خمیر',
    body: 'سه اندازهٔ ۱۰، ۱۲ و ۱۴ اینچ، هرکدام با قیمت خودش، و دو نوع خمیر نازک و ضخیم.',
  },
  {
    icon: 'receipt',
    title: 'فاکتور زنده',
    body: 'هر ماده با قیمتش در فاکتور می‌آید، از همان‌جا حذف می‌شود و جمع کل همان لحظه به‌روز می‌شود.',
  },
  {
    icon: 'delivery',
    title: 'ارسال با پیک یا تحویل حضوری',
    body: 'روش تحویل با هزینهٔ پیک، پیش از ثبت سفارش.',
  },
  {
    icon: 'steps',
    title: 'سه مرحله، تا پخت',
    body: 'انتخاب مواد، اندازه و خمیر، پخت و تحویل. بعد از ثبت، پیتزا به تنور می‌رود و شمارهٔ سفارش نشان داده می‌شود.',
  },
  {
    icon: 'type',
    title: 'فارسی و راست‌چین',
    body: 'متن‌ها، قیمت‌ها و اعداد فارسی، با برند و رنگ‌های رستوران شما.',
  },
  {
    icon: 'mobile',
    title: 'روی موبایل',
    body: 'چیدمان جدا برای موبایل، با دکمهٔ ثبت سفارش همیشه در دسترس.',
  },
];

export const FIT = [
  'پیتزافروشی و فست‌فود',
  'رستورانی که سفارش آنلاین دارد یا می‌خواهد داشته باشد',
  'برندی که می‌خواهد سفارش دادن خودش تجربه‌ای دیدنی باشد',
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'چطور می‌توانم این ویجت را بخرم؟',
    a: 'پیتزا ساز همراه پروژهٔ طراحی وبسایت رستوران تحویل می‌شود: منو، قیمت‌ها و برند شما در آن تنظیم می‌شود. برای خرید پیام بدهید تا شرایط و هزینه را بگوییم.',
  },
  {
    q: 'دمو سفارش واقعی ثبت می‌کند؟',
    a: 'نه. نسخهٔ نمایشی سفارش واقعی ثبت نمی‌کند. ثبت سفارش در پروژهٔ شما به روش سفارش‌گیری رستورانتان وصل می‌شود.',
  },
  {
    q: 'مواد و قیمت‌ها را خودمان عوض می‌کنیم؟',
    a: 'در پروژه مشخص می‌کنیم که منو و قیمت‌ها از کجا خوانده شوند و چه کسی آن‌ها را به‌روز کند. این را در پیامتان بنویسید.',
  },
  {
    q: 'فقط برای پیتزاست؟',
    a: 'دمو برای پیتزا ساخته شده. اگر غذای دیگری دارید که مشتری اجزایش را خودش انتخاب می‌کند، در پیامتان بنویسید.',
  },
];
