/**
 * Garment Rack Showcase (رگال لباس) — تنظیمات صفحهٔ محصول (رایگان)
 *
 * همهٔ ادعاها با کد افزونهٔ ۱.۱.۲ تطبیق داده شده‌اند
 * (garment-rack-1.1.2.zip، SHA256 5bbca31f…d15c). قبل از افزودن قابلیت جدید، آن را در کد افزونه بررسی کنید.
 *
 * دموی صفحه همان CSS و JS خود افزونه را اجرا می‌کند؛ لباس‌ها و قیمت‌های دمو نمونه‌اند.
 */
import type { Plan } from './shoppable-reels';

export const PRODUCT_SLUG = 'garment-rack';
export const PRODUCT_NAME = 'Garment Rack Showcase';
export const PRODUCT_NAME_FA = 'رگال لباس';
export const PRODUCT_PATH = `/fa/plugins/${PRODUCT_SLUG}/`;
export const PLUGIN_VERSION = '1.1.2';

/** رایگان؛ پلن پولی ندارد و به درگاه نمی‌رسد. */
export const PLANS: Plan[] = [];

export const PLUGIN_FILE = '/downloads/garment-rack-1.1.2.zip';
export const PLUGIN_FILE_SIZE_KB = 41;
/** فایل JS افزونه برای دمو (نام نسخه‌دار تا کش قدیمی مشکلی نسازد) */
export const DEMO_SCRIPT = '/labs/garment-rack/garment-rack-1.1.2.js';

/* ───────────────────────── Demo products (sample) ───────────────────────── */

export interface DemoGarment {
  slug: string;
  name: string;
  subtitle: string;
  priceToman: number;
  excerpt: string;
}

/**
 * نماها (روبه‌رو، پشت، کنار، جزئیات) و ویدئوی چرخش از مدل‌های سه‌بعدی واقعی رندر شده‌اند.
 * مجوز CC BY 4.0 است؛ اگر لباسی عوض شد، DEMO_CREDITS هم باید عوض شود.
 */
export const DEMO_GARMENTS: DemoGarment[] = [
  { slug: 'denim-jacket', name: 'کت جین', subtitle: 'کت · آبی', priceToman: 2_890_000, excerpt: 'جین با دو جیب سینه و دکمهٔ فلزی.' },
  { slug: 'checked-shirt', name: 'پیراهن چهارخانه', subtitle: 'پیراهن · آبی و قرمز', priceToman: 1_480_000, excerpt: 'چهارخانه با دو جیب درپوش‌دار.' },
  { slug: 'wool-coat', name: 'پالتوی پشمی', subtitle: 'پالتو · خاکستری', priceToman: 5_600_000, excerpt: 'یقه‌ایستاده با جیب مورب.' },
  { slug: 'hoodie', name: 'هودی', subtitle: 'هودی · قرمز', priceToman: 1_750_000, excerpt: 'کلاه‌دار با زیپ جلو.' },
  { slug: 'silk-dress', name: 'پیراهن بلند', subtitle: 'پیراهن زنانه · آبی روشن', priceToman: 4_250_000, excerpt: 'یقهٔ پاپیونی با کمربند پارچه‌ای.' },
  { slug: 'shearling-jacket', name: 'کت یقه‌خزدار', subtitle: 'کت · سرمه‌ای', priceToman: 4_900_000, excerpt: 'آستر و یقهٔ خزدار با دکمهٔ فلزی.' },
];

/** سازندگان مدل‌های سه‌بعدی (شرط مجوز CC BY 4.0) */
export const DEMO_LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/';
export const DEMO_CREDITS: { author: string; title: string; url: string }[] = [
  { author: 'Sircher', title: 'Jeans Jacket', url: 'https://sketchfab.com/3d-models/4348be24475c45dd9a5bdf6e62ba7ebc' },
  { author: 'Artyom Tarakanov', title: 'Checkered Jacket', url: 'https://sketchfab.com/3d-models/796531a764284083803f6f8d6030d249' },
  { author: '3DECraft', title: 'Wool Coat', url: 'https://sketchfab.com/3d-models/216b5f7332b5475099c930c29acf9f37' },
  { author: '3Dshoot.co', title: 'sweat-shirt 3d scan', url: 'https://sketchfab.com/3d-models/bf173dc731214db99257617e2a7b3f6e' },
  { author: 'Effigy', title: 'Silk Dress', url: 'https://sketchfab.com/3d-models/26640d041edf4570b396c555efd4f818' },
  { author: 'Thomas Flynn', title: 'Cheap Shearling Jacket', url: 'https://sketchfab.com/3d-models/7a83e42df056449cae4465039a73a691' },
];

/* ───────────────────────── Content ───────────────────────── */

export const STEPS_SHOPPER = [
  'لباس‌ها مثل ویترین فروشگاه، از کنار روی میله آویزان‌اند.',
  'با بردن نشانگر روی هر لباس، رو به مشتری می‌چرخد؛ همسایه‌هایش کنار می‌روند.',
  'با کلیک، لباس از رگال بیرون می‌آید و نمای روبه‌رو، پشت و جزئیات، با نام و قیمت باز می‌شود.',
  'با پیکان‌ها یا صفحه‌کلید بین لباس‌ها می‌رود و از همان‌جا به صفحهٔ محصول می‌رسد.',
];

export const STEPS_OWNER = [
  'افزونه را از «افزونه‌ها ← افزودن ← بارگذاری» نصب و فعال کن (ووکامرس ۷ یا جدیدتر لازم است).',
  'یک دسته‌بندی محصول دقیقاً با نام «رگال» بساز و لباس‌هایی را که می‌خواهی روی رگال باشند، مستقیماً عضو آن کن.',
  'در ویرایش هر محصول، از جعبهٔ «رگال لباس» تصویر روبه‌رو و پشت (PNG شفاف، بوم هم‌اندازه) را انتخاب کن.',
  'شورت‌کد [garment_rack] را در برگه بگذار، یا در المنتور ابزارک «رگال لباس» را اضافه کن.',
];

export type RackIcon = 'rotate' | 'eye' | 'film' | 'layout' | 'sliders' | 'keyboard' | 'zap' | 'filter';

export const FEATURES: { icon: RackIcon; title: string; body: string }[] = [
  {
    icon: 'rotate',
    title: 'رگال سه‌بعدی واقعی‌نما',
    body: 'لباس‌ها با چوب‌لباسی و نخ روی میله آویزان‌اند، با نسیم آرام تاب می‌خورند و با حرکت نشانگر پرسپکتیو می‌گیرند. همهٔ این حرکت‌ها جداگانه خاموش‌شدنی‌اند.',
  },
  {
    icon: 'eye',
    title: 'نمایش بزرگ محصول',
    body: 'تا شش نما برای هر لباس (روبه‌رو، پشت، جزئیات)، نام، زیرعنوان از دسته و رنگ، قیمت ووکامرس، توضیح کوتاه و پیوند خرید.',
  },
  {
    icon: 'film',
    title: 'چرخش طبیعی با تصویر کناری یا ویدئو',
    body: 'اختیاری: تصویر نمای کناری شفاف، یا ویدئوی کوتاه MP4 یا WebM از کنار به روبه‌رو؛ ویدئوهای خارج از دید با تأخیر بارگیری می‌شوند.',
  },
  {
    icon: 'layout',
    title: 'دو چیدمان و ظاهر رگال',
    body: 'نمایش سه‌بعدی یا گالری؛ چوب‌لباسی چوبی یا سیمی، پایه‌های عمودی، میلهٔ پایین، چرخ و سایهٔ کف.',
  },
  {
    icon: 'sliders',
    title: 'بیش از ۲۰۰ تنظیم',
    body: 'رنگ، قلم، اندازه، سرعت حرکت‌ها و متن‌ها؛ بیشتر اندازه‌ها برای تبلت و موبایل جدا تنظیم می‌شوند، در المنتور یا با پارامترهای شورت‌کد.',
  },
  {
    icon: 'keyboard',
    title: 'صفحه‌کلید و لمس',
    body: 'پیمایش با پیکان‌ها و بستن با Escape؛ در نمایش بزرگ، لباس با کشیدن موس یا انگشت بین روبه‌رو و پشت می‌چرخد. «کاهش حرکت» سیستم رعایت می‌شود.',
  },
  {
    icon: 'zap',
    title: 'سبک و بدون وابستگی',
    body: 'جاوااسکریپت ساده بدون jQuery یا کتابخانهٔ دیگر؛ محتوا بدون جاوااسکریپت هم دیده می‌شود.',
  },
  {
    icon: 'filter',
    title: 'انتخاب دقیق محصولات',
    body: 'فقط محصولات منتشرشده و قابل‌نمایش دستهٔ «رگال»؛ مرتب‌سازی بر اساس ترتیب، تاریخ، نام، قیمت، فروش یا امتیاز.',
  },
];

export const REQUIREMENTS = [
  'وردپرس ۶ یا بالاتر و PHP ۷٫۴ یا بالاتر',
  'ووکامرس ۷ یا جدیدتر',
  'المنتور اختیاری است (ابزارک از نسخهٔ ۳٫۵)؛ بدون آن با شورت‌کد کار می‌کند',
];

export const SHORTCODE_EXAMPLE = '[garment_rack limit="12" shots="3"]';

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'واقعاً رایگان است؟',
    a: 'بله. افزونه رایگان است و با مجوز GPL منتشر شده؛ هزینهٔ جانبی یا سرویس پولی ندارد.',
  },
  {
    q: 'کدام محصولات روی رگال می‌آیند؟',
    a: 'فقط محصولات منتشرشده و قابل‌نمایشی که مستقیماً عضو دسته‌بندی با نام دقیق «رگال» هستند. اگر این دسته وجود نداشته باشد، رگال نمایش داده نمی‌شود و محصول دیگری جایش نمی‌آید.',
  },
  {
    q: 'عکس‌ها را چطور آماده کنم؟',
    a: 'روبه‌رو و پشت را روی دو بوم هم‌اندازه (مثلاً ۱۰۰۰ در ۱۲۵۰ پیکسل) با پس‌زمینهٔ شفاف و PNG آماده کن؛ یقه و شانه‌ها در هر دو روی یک نقطه باشند. چوب‌لباسی و نخ را در عکس نگذار؛ افزونه خودش رسمشان می‌کند. برای عکس‌های زمینه‌سفید گزینهٔ «ترکیب زمینه سفید» هست.',
  },
  {
    q: 'سه‌بعدی واقعی است؟',
    a: 'رگال و حرکت لباس‌ها سه‌بعدی‌اند، اما خود لباس از عکس ساخته می‌شود و مدل سه‌بعدی نیست. برای چرخش طبیعی‌تر، تصویر کناری یا ویدئوی کوتاه چرخش را اضافه کن.',
  },
  {
    q: 'پشتیبانی دارد؟',
    a: 'نسخهٔ رایگان پشتیبانی اختصاصی ندارد. برای نصب، آماده‌سازی عکس‌ها یا شخصی‌سازی روی فروشگاهت، «درخواست راه‌اندازی» را بفرست.',
  },
];

export function formatTomanFa(n: number): string {
  return `${n.toLocaleString('fa-IR')} تومان`;
}

/** ویدیوی دمو (ضبط از همین دموی زنده با لباس‌های نمونه) */
export const DEMO_VIDEO = {
  src: '/labs/garment-rack/demo.mp4',
  poster: '/labs/garment-rack/demo-poster.jpg',
  width: 1280,
  height: 720,
};
