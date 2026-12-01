/**
 * Parsian AI Outfit Adviser (مشاور هوشمند استایل پارسیان) — تنظیمات صفحهٔ محصول
 *
 * سه نسخه: رایگان (دانلود مستقیم)، Basic و Pro. جدول مقایسه از outfit-adviser-editions.xlsx
 * و قابلیت‌ها از کد نسخهٔ ۲.۰.۰ برداشته شده‌اند.
 *
 * قیمت‌ها از pricing-data.ts (Parsian-IT-Pricing.xlsx) خوانده می‌شوند. Basic و Pro هنوز خرید آنلاین و سرور لایسنس
 * ندارند، پس دکمهٔ خرید فرم درخواست را با نام پلن باز می‌کند. فایل‌های Basic و Pro عمداً در سایت منتشر نمی‌شوند.
 */
import type { Plan } from './shoppable-reels';
import { getLabsPricing } from './pricing';

export const PRODUCT_SLUG = 'outfit-adviser';
export const PRODUCT_NAME = 'Parsian AI Outfit Adviser';
export const PRODUCT_NAME_FA = 'مشاور هوشمند استایل';
export const PRODUCT_PATH = `/fa/plugins/${PRODUCT_SLUG}/`;
export const PLUGIN_VERSION = '2.0.0';

/** متن صفحه — از outfit-adviser-site-copy.xlsx */
export const INTRO =
  'مشاور هوشمند استایل افزونه‌ای برای وردپرس و ووکامرس است که نقش یک فروشنده‌ی باتجربه را در فروشگاه آنلاین شما بازی می‌کند. مشتری مناسبت، سلیقه و بودجه‌اش را می‌نویسد و هوش مصنوعی از میان محصولات موجود فروشگاه خودتان چند ست پیشنهاد می‌دهد. پیشنهادها فقط از کاتالوگ شماست و محصول ساختگی یا ناموجود نشان داده نمی‌شود.';

export const FREE_FILE = '/downloads/parsian-outfit-adviser-free-2.0.0.zip';
export const FREE_FILE_SIZE_KB = 259;

export const DEMO_VIDEO = {
  src: '/labs/outfit-adviser/demo.mp4',
  poster: '/labs/outfit-adviser/demo-poster.webp',
  width: 1280,
  height: 720,
};

/** فقط برای ثبت محصول در رجیستری؛ تا قیمت و فایل تعیین نشده، از درگاه قابل خرید نیست. */
export const PLANS: Plan[] = [];

export type EditionId = 'free' | 'basic' | 'pro';

export interface Edition {
  id: EditionId;
  name: string;
  tagline: string;
  /** 0 = رایگان */
  priceToman: number;
  highlights: string[];
  recommended?: boolean;
}

export function getEditions(): Edition[] {
  const { basic, pro } = getLabsPricing('ai-outfit-advisor');
  return [
    {
      id: 'free',
      name: 'رایگان',
      tagline: 'برای شروع و آزمایش روی فروشگاه.',
      priceToman: 0,
      highlights: ['مشاوره با کلید API خودت', 'پیشنهاد از ۲۵ محصول پرفروش', 'کارت محصول با لینک', 'ویجت المنتور و شورت‌کد'],
    },
    {
      id: 'basic',
      name: 'Basic',
      tagline: 'برای فروشگاهی که می‌خواهد از مشاوره بفروشد.',
      priceToman: basic,
      highlights: ['همهٔ محصولات و انتخاب دسته‌ها', 'افزودن به سبد بدون رفرش', 'تحلیل عکس کاربر', 'رنگ و CSS دلخواه، بدون لینک پارسیان'],
      recommended: true,
    },
    {
      id: 'pro',
      name: 'Pro',
      tagline: 'برای فروشگاهی که پرو مجازی و آمار می‌خواهد.',
      priceToman: pro,
      highlights: ['همهٔ امکانات Basic', 'پرو مجازی', 'داشبورد آمار', 'لینک اشتراک ست و فرم شمارهٔ مشتری با خروجی CSV'],
    },
  ];
}

/** جدول مقایسه — عیناً از outfit-adviser-editions.xlsx */
export const COMPARISON: { label: string; free: boolean | string; basic: boolean | string; pro: boolean | string }[] = [
  { label: 'مشاوره با کلید API خود کاربر', free: true, basic: true, pro: true },
  { label: 'پیشنهاد از محصولات فروشگاه', free: '۲۵ محصول پرفروش', basic: 'همه', pro: 'همه' },
  { label: 'انتخاب دسته‌ها و اتصال جنسیت به دسته', free: false, basic: true, pro: true },
  { label: 'افزودن به سبد (بدون رفرش صفحه)', free: false, basic: true, pro: true },
  { label: 'تحلیل عکس کاربر', free: false, basic: true, pro: true },
  { label: 'رنگ و CSS دلخواه، استایل کامل المنتور', free: false, basic: true, pro: true },
  { label: 'بدون لینک «قدرت گرفته از پارسیان آی‌تی»', free: false, basic: true, pro: true },
  { label: 'پرو مجازی', free: false, basic: false, pro: true },
  { label: 'داشبورد آمار', free: false, basic: false, pro: true },
  { label: 'لینک اشتراک‌گذاری ست', free: false, basic: false, pro: true },
  { label: 'فرم شماره یا ایمیل مشتری + خروجی CSV', free: false, basic: false, pro: true },
];

export const STEPS_SHOPPER = [
  'می‌گوید برای چه کسی، کجا و با چه سبک، فصل، رنگ و بودجه‌ای لباس می‌خواهد.',
  'هوش مصنوعی از محصولات همین فروشگاه چند ست کامل می‌چیند و دلیل و نکتهٔ هر ست را می‌گوید.',
  'هر محصول را مستقیم به سبد اضافه می‌کند یا صفحه‌اش را باز می‌کند.',
  'در نسخهٔ Pro، لباس را روی عکس خودش پرو می‌کند و ست را با لینک برای دیگران می‌فرستد.',
];

export const STEPS_OWNER = [
  'افزونه را از «افزونه‌ها ← افزودن ← بارگذاری» نصب و فعال کن.',
  'از «مشاور استایل ← API مشاوره» ارائه‌دهنده و کلید API را وارد کن و «تست اتصال» را بزن.',
  'از «محصولات فروشگاه» تعیین کن پیشنهادها از کدام دسته‌ها و فقط از محصولات موجود باشد.',
  'ویجت «مشاور استایل هوشمند» را در المنتور بگذار، یا شورت‌کد [parsian_outfit_adviser] را.',
];

export type AdviserIcon = 'sparkles' | 'store' | 'cart' | 'camera' | 'shirt' | 'chart' | 'shield' | 'palette';

export const FEATURES: { icon: AdviserIcon; title: string; body: string; edition?: 'Basic' | 'Pro' }[] = [
  {
    icon: 'store',
    title: 'فقط از محصولات خود فروشگاه',
    body: 'محصولات مرتبط با پاسخ‌های مشتری انتخاب و برای ساخت ست کامل (بالاتنه، پایین‌تنه، کفش، کیف) به هوش مصنوعی داده می‌شوند. هر محصولی که مدل برگرداند با فهرست فروشگاه چک می‌شود؛ محصول ساختگی هرگز نمایش داده نمی‌شود.',
  },
  {
    icon: 'sparkles',
    title: 'هر هوش مصنوعی که بخواهی',
    body: 'Google Gemini، OpenAI، OpenRouter، Anthropic Claude یا هر API سازگار با OpenAI؛ از تنظیمات و بدون دست زدن به کد عوض می‌شود.',
  },
  {
    icon: 'cart',
    title: 'افزودن به سبد بدون رفرش',
    body: 'کارت محصول با عکس، قیمت و دکمهٔ افزودن به سبد ووکامرس، همان‌جا در نتیجهٔ مشاوره.',
    edition: 'Basic',
  },
  {
    icon: 'camera',
    title: 'تحلیل عکس',
    body: 'مشتری می‌تواند عکس خودش یا لباسی که دارد را بگذارد تا پیشنهادها با آن هماهنگ شود.',
    edition: 'Basic',
  },
  {
    icon: 'shirt',
    title: 'پرو مجازی',
    body: 'لباس از محصولات فروشگاه (با جستجو) یا با آپلود عکس انتخاب و روی عکس مشتری پوشانده می‌شود؛ با fal.ai و مدل FASHN یا هر سرویس دیگر.',
    edition: 'Pro',
  },
  {
    icon: 'chart',
    title: 'آمار و جذب مشتری',
    body: 'داشبورد نمایش، کلیک، افزودن به سبد و پرو؛ لینک اشتراک ست؛ فرم شماره یا ایمیل مشتری با خروجی CSV.',
    edition: 'Pro',
  },
  {
    icon: 'palette',
    title: 'فارسی و هماهنگ با فروشگاه',
    body: 'راست‌چین، با پوستهٔ تیره و روشن پارسیان و فونت استعداد داخل افزونه (بدون CDN). در Basic و Pro رنگ و CSS دلخواه و استایل کامل المنتور.',
  },
  {
    icon: 'shield',
    title: 'امن و کنترل‌شده',
    body: 'کلیدهای API فقط روی سرور فروشگاه‌اند، تعداد درخواست هر کاربر در ساعت محدود است (پیش‌فرض ۲۰) و هیچ تصویری ذخیره نمی‌شود.',
  },
];

export const REQUIREMENTS = [
  'وردپرس ۶ یا بالاتر و PHP ۷٫۴ یا بالاتر',
  'ووکامرس برای پیشنهاد از محصولات فروشگاه',
  'کلید API یکی از سرویس‌های هوش مصنوعی (هزینهٔ هر درخواست را همان سرویس می‌گیرد)',
  'المنتور اختیاری است؛ بدون آن با شورت‌کد کار می‌کند',
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'آیا به کلید API نیاز دارم؟',
    a: 'بله، کلید سرویس هوش مصنوعی خودتان را در تنظیمات وارد می‌کنید.',
  },
  {
    q: 'آیا فقط محصولات فروشگاه من پیشنهاد داده می‌شود؟',
    a: 'بله، در حالت «فقط فروشگاه» هر پیشنهاد با کاتالوگ شما اعتبارسنجی می‌شود.',
  },
  {
    q: 'با المنتور کار می‌کند؟',
    a: 'بله، هم ویجت المنتور دارد و هم شورت‌کد.',
  },
  {
    q: 'نسخهٔ رایگان چه محدودیتی دارد؟',
    a: 'مشاوره با کلید API خودت کامل کار می‌کند، اما فقط از ۲۵ محصول پرفروش پیشنهاد می‌دهد، افزودن به سبد و تحلیل عکس ندارد و لینک «قدرت گرفته از پارسیان آی‌تی» نمایش داده می‌شود. جدول مقایسه را ببین.',
  },
  {
    q: 'ارتقا از رایگان به Basic یا Pro چطور است؟',
    a: 'هر سه نسخه یک پوشه دارند. فایل zip نسخهٔ جدید را از «افزونه‌ها ← افزودن ← بارگذاری» نصب کن و «جایگزین کردن» را بزن؛ تنظیمات حفظ می‌شوند.',
  },
  {
    q: 'روی هاست ایرانی کار می‌کند؟',
    a: 'Google و OpenAI درخواست از IP ایران را رد می‌کنند. یا هاست خارج از ایران بگیر، یا در فیلد «آدرس پایه» آدرس یک پراکسی بگذار. OpenRouter هم گزینهٔ خوبی است.',
  },
  {
    q: 'هزینهٔ هوش مصنوعی با کیست؟',
    a: 'با کلید API خود فروشگاه کار می‌کند و هزینهٔ هر درخواست را همان سرویس می‌گیرد. Gemini 2.5 Flash-Lite ارزان‌ترین گزینهٔ پیشنهادی است و سقف درخواست ساعتی جلوی هزینهٔ ناخواسته را می‌گیرد.',
  },
  {
    q: 'با عکس مشتری چه می‌شود؟',
    a: 'عکس در مرورگر کوچک می‌شود، در سرور از نظر نوع و حجم بررسی و برای ساخت پاسخ به سرویس انتخاب‌شده فرستاده می‌شود. هیچ تصویری روی سرور ذخیره نمی‌شود.',
  },
];

export function formatTomanFa(n: number): string {
  return `${n.toLocaleString('fa-IR')} تومان`;
}
