/**
 * Coffee Flavour Slider (اسلایدر طعم قهوه): priced like the other Labs widgets
 * (row «coffee-flavor-slider» in pricing-data.ts). Free tier = build prompt via Instagram.
 * Live demo: /public/labs/coffee-slider/demo/index.html (self-contained).
 * Every feature below works in the demo. The demo's order window does not place real orders.
 */
import type { Plan } from './shoppable-reels';

export const PRODUCT_SLUG = 'coffee-slider';
export const PRODUCT_NAME = 'Parsian Coffee Flavour Slider';
export const PRODUCT_NAME_FA = 'اسلایدر طعم قهوه';
export const PRODUCT_PATH = `/fa/plugins/${PRODUCT_SLUG}/`;
export const PRICING_KEY = 'coffee-flavor-slider';
export const DEMO_PATH = '/labs/coffee-slider/demo/index.html';
export const DEMO_VIDEO = '/labs/coffee-slider/demo.mp4';
export const DEMO_POSTER = '/labs/coffee-slider/demo-poster.jpg';
export const INSTAGRAM_URL = 'https://instagram.com/masgari.parsianit';
export const PROMPT_KEYWORD = 'کافه';

/** Basic/Pro are sold as a setup service from the price sheet (see config/products/index.ts). */
export const PLANS: Plan[] = [];

export type CoffeeIcon = 'image' | 'motion' | 'info' | 'cart' | 'mobile' | 'brand' | 'keyboard' | 'type';

export const FEATURES: { icon: CoffeeIcon; title: string; body: string }[] = [
  {
    icon: 'image',
    title: 'هر طعم، یک صحنه',
    body: 'هر نوشیدنی با عکس اختصاصی، رنگ پس‌زمینهٔ خودش و توضیح کوتاه نمایش داده می‌شود.',
  },
  {
    icon: 'motion',
    title: 'جابه‌جایی سینمایی',
    body: 'حرکت عمودی نرم بین طعم‌ها، با پخش خودکار و نوار پیشرفت.',
  },
  {
    icon: 'keyboard',
    title: 'کلیک، اسکرول، کیبورد یا لمس',
    body: 'با دایره‌های رنگی، فلش‌ها، چرخ ماوس، کلیدهای جهت یا کشیدن انگشت روی موبایل جابه‌جا می‌شود.',
  },
  {
    icon: 'info',
    title: 'اطلاعات هر نوشیدنی',
    body: 'شدت، حجم، مقدار شیر و قیمت هر نوشیدنی، بدون رفتن به صفحهٔ دیگر.',
  },
  {
    icon: 'cart',
    title: 'انتخاب اندازه و تعداد',
    body: 'پنجرهٔ سفارش با سه اندازه، تعداد و مبلغ زنده. در نسخهٔ حرفه‌ای به سبد خرید ووکامرس وصل می‌شود.',
  },
  {
    icon: 'mobile',
    title: 'موبایل‌محور',
    body: 'روی گوشی عکس بالا و متن پایین قرار می‌گیرد و نسخهٔ سبک‌تر عکس‌ها بارگذاری می‌شود.',
  },
  {
    icon: 'brand',
    title: 'هماهنگ با برند کافه',
    body: 'رنگ‌ها، فونت‌ها و لوگو مطابق هویت کافهٔ شما تنظیم می‌شود.',
  },
  {
    icon: 'type',
    title: 'فارسی و راست‌چین',
    body: 'متن‌ها، اعداد و قیمت‌ها فارسی، با قلم نسخ برای نام نوشیدنی‌ها.',
  },
];

export const FIT = [
  'کافه و کافی‌شاپ',
  'رستوران و فست‌فود',
  'قنادی و شیرینی‌فروشی',
  'روستری و فروش دانهٔ قهوه',
  'بستنی، آبمیوه، چای و دمنوش',
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'نسخهٔ رایگان چیست؟',
    a: `پرامپت ساخت همین اسلایدر. در اینستاگرام زیر ریلز آن کلمهٔ «${PROMPT_KEYWORD}» را کامنت کنید تا برایتان بفرستیم.`,
  },
  {
    q: 'دکمهٔ سفارش واقعاً سفارش ثبت می‌کند؟',
    a: 'در دمو نه. در نسخهٔ پایه، پنجرهٔ سفارش اندازه، تعداد و مبلغ را نشان می‌دهد و می‌تواند مشتری را به تماس یا پیام هدایت کند. در نسخهٔ حرفه‌ای به سبد خرید ووکامرس وصل می‌شود و سفارش واقعی ثبت می‌شود.',
  },
  {
    q: 'عکس حرفه‌ای از محصولاتم ندارم.',
    a: 'عکس‌های محصول را به همین سبک برایتان آماده می‌کنیم؛ هزینهٔ آن جدا از قیمت ویجت حساب می‌شود.',
  },
  {
    q: 'سایت ندارم، باز هم می‌شود؟',
    a: 'بله. طراحی وبسایت کافه را هم انجام می‌دهیم و این اسلایدر می‌تواند صفحهٔ اول آن باشد. برای قیمت پیام بدهید.',
  },
  {
    q: 'سرعت سایتم کم نمی‌شود؟',
    a: 'عکس‌ها با فرمت سبک WebP و در دو اندازه برای موبایل و دسکتاپ بارگذاری می‌شوند و ویجت به کتابخانهٔ سنگینی وابسته نیست.',
  },
];
