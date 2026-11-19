/**
 * Parsian Shoppable Reels — تنظیمات قابل ویرایش صفحهٔ محصول
 *
 * قابلیت‌ها، داده‌های دمو و رسانه‌ها از همین فایل خوانده می‌شوند.
 * قیمت‌ها از pricing-data.ts (Parsian-IT-Pricing.xlsx) می‌آیند و با متغیرهای محیطی قابل بازنویسی‌اند.
 *
 * ⚠️ وضعیت قابلیت‌ها (status) باید پیش از انتشار با فایل ZIP واقعی افزونه تطبیق داده شود.
 *    هر قابلیتی که در افزونه وجود ندارد را روی 'planned' بگذارید تا در صفحه با برچسب «به‌زودی» نمایش داده شود.
 */

import { PRICING_TERMS, getLabsPricing } from './pricing';

const SHEET = getLabsPricing('shoppable-reels');

export const PRODUCT_SLUG = 'shoppable-reels';
export const PRODUCT_NAME = 'Parsian Shoppable Reels';
export const PRODUCT_PATH = `/fa/plugins/${PRODUCT_SLUG}/`;

function priceFromEnv(key: string, fallback: number): number {
  const raw = process.env[key];
  if (!raw) return fallback;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

/* ───────────────────────── Plans ───────────────────────── */

export type PlanId = 'free' | 'basic' | 'pro' | 'custom';
export type PaidPlanId = 'basic' | 'pro';

export interface Plan {
  id: PlanId;
  name: string;
  nameEn: string;
  priceToman: number;
  /** «شروع از» برای پلن اختصاصی */
  priceFrom?: boolean;
  tagline: string;
  features: string[];
  cta: string;
  recommended?: boolean;
  /** ماه پشتیبانی / به‌روزرسانی برای پلن‌های پولی */
  supportMonths?: number;
  /** سقف ساعت راهنمایی در دورهٔ پشتیبانی */
  supportHours?: number;
  updateMonths?: number;
  /** نام فایل نصبی در private/plugins/ (فقط پلن‌های پولی) */
  packageFile?: string;
}

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'رایگان',
    nameEn: 'Free',
    priceToman: 0,
    tagline: 'برای اینکه ایده را خودت امتحان کنی.',
    features: [
      'پرامپت آموزشی برای ساخت نسخهٔ ساده',
      'راهنمای کوتاه استفاده',
      'بدون مجوز تجاری افزونه',
      'بدون پشتیبانی فنی',
    ],
    cta: 'دریافت پرامپت رایگان',
  },
  {
    id: 'basic',
    name: 'پایه',
    nameEn: 'Basic',
    priceToman: priceFromEnv('PLUGIN_PRICE_REELS_BASIC', SHEET.basic),
    tagline: 'افزونهٔ آماده برای نمایش ریلز روی سایت.',
    features: [
      'افزونهٔ قابل نصب Shoppable Reels',
      'تا ۱۰ ویدئوی آماده با لینک محصول',
      'تنظیمات ضروری',
      'شخصی‌سازی ظاهری محدود',
      'مجوز یک وب‌سایت، یک نصب و تنظیم اولیه',
      'سال اول: اصلاح خطا و به‌روزرسانی',
      `تا ${PRICING_TERMS.supportHours.basic.toLocaleString('fa-IR')} ساعت راهنمایی در سال`,
    ],
    cta: 'خرید نسخه پایه',
    supportMonths: 12,
    supportHours: PRICING_TERMS.supportHours.basic,
    updateMonths: 12,
    packageFile: 'parsian-shoppable-reels-basic.zip',
  },
  {
    id: 'pro',
    name: 'حرفه‌ای',
    nameEn: 'Pro',
    priceToman: priceFromEnv('PLUGIN_PRICE_REELS_PRO', SHEET.pro),
    tagline: 'ریلز متصل به ووکامرس با سبد خرید.',
    recommended: true,
    features: [
      'همهٔ امکانات نسخهٔ پایه، تا ۵۰ ویدئو',
      'گزینه‌های نمایش پیشرفته',
      'اتصال به محصولات ووکامرس',
      'کارت محصول و افزودن به سبد خرید',
      'چهار چیدمان: کاروسل، گرید، استوری، حباب شناور',
      'تنظیمات برندینگ',
      'تنظیمات پیشرفتهٔ پنل مدیریت',
      'آمار پایهٔ تعامل (به‌زودی)',
      'مجوز یک وب‌سایت، یک نصب و تنظیم اولیه',
      'سال اول: اصلاح خطا و به‌روزرسانی',
      `تا ${PRICING_TERMS.supportHours.pro.toLocaleString('fa-IR')} ساعت راهنمایی در سال`,
    ],
    cta: 'خرید نسخه حرفه‌ای',
    supportMonths: 12,
    supportHours: PRICING_TERMS.supportHours.pro,
    updateMonths: 12,
    packageFile: 'parsian-shoppable-reels-pro.zip',
  },
  {
    id: 'custom',
    name: 'اختصاصی',
    nameEn: 'Custom',
    priceToman: priceFromEnv('PLUGIN_PRICE_REELS_CUSTOM_FROM', SHEET.customFrom),
    priceFrom: true,
    tagline: 'طراحی و اتصال اختصاصی برای فروشگاه شما.',
    features: [
      'طراحی رابط و تجربهٔ کاربری اختصاصی',
      'انیمیشن‌های اختصاصی',
      'اتصال به سیستم محصولات یا کاتالوگ فعلی',
      'پیاده‌سازی در React/Next.js یا پلتفرم‌های دیگر در صورت امکان',
      'قابلیت‌های پیشرفته',
      'بررسی فنی و پیاده‌سازی اختصاصی',
      `معمولاً تا ${(SHEET.customTo / 1_000_000).toLocaleString('fa-IR')} میلیون تومان، پس از برآورد واقعی`,
      'پرداخت ۴۰٪ / ۴۰٪ / ۲۰٪ و ۶۰ روز رفع نقص',
    ],
    cta: 'درخواست نسخه اختصاصی',
  },
];

export function getPlan(id: string): Plan | undefined {
  return PLANS.find((p) => p.id === id);
}

export function isPaidPlan(id: string): id is PaidPlanId {
  return id === 'basic' || id === 'pro';
}

/** تمدید سالانه: درصدی از قیمت فعلی مجوز (پیشنهادی، منوط به تأیید کسب‌وکار) */
export const RENEWAL_PERCENT = priceFromEnv('PLUGIN_RENEWAL_PERCENT', PRICING_TERMS.renewalPercent);

export const PRICES_NOTE =
  'مبالغ به تومان و بدون مالیات قانونی است. هزینهٔ میزبانی ویدئو و CDN جداست و تولید محتوا شامل نیست.';

/* ─────────────────── Feature comparison ─────────────────── */

/** true = دارد، false = ندارد، string = توضیح کوتاه */
export type Cell = boolean | string;

export interface ComparisonRow {
  label: string;
  cells: Record<PlanId, Cell>;
}

export const COMPARISON: ComparisonRow[] = [
  { label: 'دانلود پرامپت', cells: { free: true, basic: true, pro: true, custom: true } },
  { label: 'افزونهٔ قابل نصب', cells: { free: false, basic: true, pro: true, custom: true } },
  { label: 'نمایش ریلز', cells: { free: 'نسخهٔ آموزشی', basic: true, pro: true, custom: true } },
  { label: 'اتصال ریلز به محصول', cells: { free: false, basic: false, pro: true, custom: true } },
  { label: 'اتصال به ووکامرس', cells: { free: false, basic: false, pro: true, custom: true } },
  { label: 'شخصی‌سازی پیشرفته', cells: { free: false, basic: 'محدود', pro: true, custom: 'کامل' } },
  { label: 'آمار تعامل', cells: { free: false, basic: false, pro: 'به‌زودی', custom: 'طبق نیاز' } },
  { label: 'برندینگ', cells: { free: false, basic: false, pro: true, custom: true } },
  { label: 'چند چیدمان', cells: { free: false, basic: false, pro: true, custom: true } },
  { label: 'تعداد ویدئو', cells: { free: false, basic: 'تا ۱۰', pro: 'تا ۵۰', custom: 'طبق نیاز' } },
  { label: 'پشتیبانی (راهنمایی در سال)', cells: { free: false, basic: '۲ ساعت', pro: '۶ ساعت', custom: 'طبق قرارداد' } },
  { label: 'یکپارچه‌سازی اختصاصی', cells: { free: false, basic: false, pro: false, custom: true } },
];

/* ───────────────────────── Features ───────────────────────── */

export type FeatureStatus = 'available' | 'planned';

export interface Feature {
  title: string;
  body: string;
  icon: 'play' | 'tag' | 'cart' | 'layout' | 'palette' | 'chart' | 'phone' | 'zap';
  /** ⚠️ با فایل ZIP افزونه تطبیق داده شود */
  status: FeatureStatus;
}

export const FEATURES: Feature[] = [
  { icon: 'play', title: 'پلیر عمودی کامل', body: 'پخش و توقف، قطع و وصل صدا، نوار زمان قابل جابه‌جایی، ریلز قبلی و بعدی، اشتراک‌گذاری و بستن با Escape.', status: 'available' },
  { icon: 'tag', title: 'کارت محصول روی ویدئو', body: 'نام و تصویر محصول روی ریلز؛ قیمت و موجودی مستقیم از ووکامرس خوانده می‌شود، نه دستی.', status: 'available' },
  { icon: 'cart', title: 'افزودن به سبد از داخل ریلز', body: 'محصول ساده و موجود مستقیم به سبد ووکامرس اضافه می‌شود؛ محصول متغیر به صفحهٔ انتخاب گزینه می‌رود و ناموجود قابل افزودن نیست.', status: 'available' },
  { icon: 'layout', title: 'چهار چیدمان', body: 'کاروسل افقی، گرید، استوری دایره‌ای مثل اینستاگرام و حباب شناور گوشهٔ صفحه.', status: 'available' },
  { icon: 'palette', title: 'هماهنگ با برند', body: 'رنگ اصلی از تنظیمات افزونه و جزئیات ظاهری از کنترل‌های استایل ویجت المنتور تنظیم می‌شود.', status: 'available' },
  { icon: 'zap', title: 'با المنتور یا بدون آن', body: 'ویجت المنتور «ویدیوی قابل خرید» یا کد کوتاه [parsian_shoppable_video] در هر برگه.', status: 'available' },
  { icon: 'phone', title: 'سبک و موبایل‌محور', body: 'کاروسل لمسی، بارگذاری ویدئو فقط هنگام نیاز، احترام به کاهش حرکت و حالت صرفه‌جویی داده؛ بدون SDK یا اسکریپت رهگیری خارجی.', status: 'available' },
  { icon: 'chart', title: 'آمار پایهٔ تعامل', body: 'تعداد پخش، کلیک روی محصول و افزودن به سبد برای هر ریلز.', status: 'planned' },
];

/* ───────────────────────── Demo reels ───────────────────────── */

export interface DemoReel {
  id: string;
  /** مسیر ویدئو در public — خالی تا زمان دریافت فایل‌های نهایی */
  video?: string;
  poster?: string;
  thumb?: string;
  product: string;
  category: string;
  /** قیمت نمونه به تومان — دادهٔ دمو */
  priceToman: number;
  /** رنگ پس‌زمینهٔ جایگزین تا بارگذاری پوستر */
  tone: [string, string];
  options?: string[];
  /** عنوان کوتاه روی ریلز */
  caption?: string;
  /** اعتبار سازندهٔ ویدئو (مجوز Pexels) */
  credit?: { author: string; url: string };
}

/**
 * دادهٔ دمو — ویدئوها فیلم واقعی از Pexels هستند (مجوز Pexels، منابع در public/labs/shoppable-reels/SOURCES.md).
 * نام محصولات توصیف کالای دیده‌شده است و قیمت‌ها فقط نمونه‌اند؛ هیچ‌کدام کالای فروشی پارسیان آی‌تی نیستند.
 * ویدئو: MP4 (H.264) عمودی ۵۴۰×۹۶۰، بدون صدا.
 */
const MEDIA = '/labs/shoppable-reels';
function media(slug: string) {
  return { video: `${MEDIA}/${slug}.mp4`, poster: `${MEDIA}/${slug}.jpg`, thumb: `${MEDIA}/${slug}-product.jpg` };
}

export const DEMO_REELS: DemoReel[] = [
  { id: 'bag', ...media('bag'), product: 'کیف دوشی روشن', category: 'پوشاک و اکسسوری', caption: 'کیف، روی استایل واقعی', priceToman: 2_740_000, tone: ['#e9e2d8', '#b8a58e'], credit: { author: 'PNW Production', url: 'https://www.pexels.com/video/woman-using-a-bag-9218093/' } },
  { id: 'dress', ...media('dress'), product: 'پیراهن گل‌دار قرمز', category: 'پوشاک و اکسسوری', caption: 'قبل از انتخاب، خوب ببین', priceToman: 3_450_000, tone: ['#efe4e4', '#b8505a'], options: ['S', 'M', 'L'], credit: { author: 'PNW Production', url: 'https://www.pexels.com/video/woman-looking-a-dress-9218092/' } },
  { id: 'serum', ...media('serum'), product: 'روغن مراقبتی قطره‌چکانی', category: 'آرایشی و مراقبت پوست', caption: 'جزئیات، از نزدیک', priceToman: 890_000, tone: ['#f3e3e6', '#c9a0a8'], credit: { author: 'Ron Lach', url: 'https://www.pexels.com/video/person-holding-serum-in-a-bottle-8131892/' } },
  { id: 'headphones', ...media('headphones'), product: 'هدفون روگوشی نقره‌ای', category: 'دیجیتال', caption: 'طراحی را از نزدیک ببین', priceToman: 6_900_000, tone: ['#e5def0', '#8f7cb0'], credit: { author: 'Pavel Danilyuk', url: 'https://www.pexels.com/video/close-up-of-wireless-headphones-8005691/' } },
  { id: 'skincare', ...media('skincare'), product: 'سرم مراقبت پوست', category: 'آرایشی و مراقبت پوست', caption: 'بافت و روش استفاده', priceToman: 1_150_000, tone: ['#f1e6dc', '#c7a98d'], credit: { author: 'KoolShooters', url: 'https://www.pexels.com/video/close-up-footage-of-a-woman-holding-a-serum-bottle-8955653/' } },
  { id: 'keyboard', ...media('keyboard'), product: 'کیبورد نورپردازی‌شده', category: 'دیجیتال', caption: 'ریتم کار، زیر انگشت‌ها', priceToman: 2_380_000, tone: ['#dfe3ee', '#4a4f72'], credit: { author: 'Mikhail Nilov', url: 'https://www.pexels.com/video/a-person-typing-on-a-keyboard-7534237/' } },
];

/* ───────────────────────── Gallery ───────────────────────── */

export interface GalleryItem {
  id: string;
  label: string;
  /** تصویر یا ویدئو در public — خالی یعنی نمایش داده نمی‌شود */
  src?: string;
  kind: 'image' | 'video';
  alt: string;
}

/** فقط مواردی که src دارند نمایش داده می‌شوند. اسکرین‌شات پنل مدیریت را فقط در صورت وجود واقعی اضافه کنید. */
export const GALLERY: GalleryItem[] = [
  { id: 'desktop', label: 'نمایش در دسکتاپ', src: '/labs/shoppable-reels/gallery-desktop.jpg', kind: 'image', alt: 'کاروسل ریلزهای قابل خرید با فیلتر دسته‌بندی در دموی افزونه، نمای دسکتاپ' },
  { id: 'mobile', label: 'پلیر در موبایل', src: '/labs/shoppable-reels/gallery-mobile.jpg', kind: 'image', alt: 'پلیر تمام‌صفحهٔ ریلز با کارت محصول و دکمهٔ افزودن آزمایشی، نمای موبایل' },
  { id: 'admin', label: 'پنل مدیریت', kind: 'image', alt: 'تنظیمات افزونه در پیشخوان وردپرس' },
  { id: 'woocommerce', label: 'اتصال به ووکامرس', kind: 'image', alt: 'انتخاب محصول ووکامرس برای یک ریلز' },
  { id: 'video', label: 'ویدئوی معرفی', kind: 'video', alt: 'ویدئوی کوتاه معرفی Parsian Shoppable Reels' },
];

/* ───────────────────────── Free prompt ───────────────────────── */

export const FREE_PROMPT_FILE = '/downloads/parsian-shoppable-reels-starter-prompt.md';

/* ───────────────────────── FAQ ───────────────────────── */

const DELIVERY_FAQ_PLACEHOLDER = { q: '', a: '' };

const FAQ_BASE: { q: string; a: string }[] = [
  {
    q: 'فرق نسخهٔ پایه و حرفه‌ای چیست؟',
    a: 'نسخهٔ پایه ریلزها را روی سایت نمایش می‌دهد و تنظیمات ضروری دارد. نسخهٔ حرفه‌ای ریلز را به محصولات ووکامرس وصل می‌کند، کارت محصول و دکمهٔ افزودن به سبد دارد و چند چیدمان و تنظیمات برندینگ اضافه می‌کند. آمار پایهٔ تعامل (تعداد پخش، کلیک و افزودن به سبد) هنوز در افزونه نیست و برای نسخهٔ حرفه‌ای در حال ساخت است؛ وقتی منتشر شود، خریداران حرفه‌ای در دورهٔ به‌روزرسانی آن را دریافت می‌کنند.',
  },
  {
    q: 'سایتم باید چه شرایطی داشته باشد؟',
    a: 'وردپرس ۶٫۰ یا جدیدتر و PHP ۷٫۴ یا جدیدتر. المنتور اختیاری است و بدون آن با کد کوتاه کار می‌کند. برای خرید از داخل ریلز، ووکامرس فعال لازم است. افزونه روی وردپرس ۶٫۰، ووکامرس ۷٫۰ و المنتور ۳٫۵ تست شده است. اگر سایتت با React، Next.js یا پلتفرم دیگری ساخته شده، نسخهٔ اختصاصی را درخواست کن.',
  },
  DELIVERY_FAQ_PLACEHOLDER,
  {
    q: 'نصب چطور انجام می‌شود؟',
    a: 'از پیشخوان وردپرس، بخش افزونه‌ها › افزودن › بارگذاری افزونه، فایل ZIP را نصب و فعال کن. در تنظیمات › «ویدیوی پارسیان» منبع ویدئوها را انتخاب کن: محصولات دارای ویدئو در ووکامرس یا تا ۱۲ ویدئوی سفارشی. بعد ویجت المنتور یا کد کوتاه [parsian_shoppable_video] را در برگهٔ دلخواه بگذار. اگر به کمک نیاز داشتی، در دورهٔ پشتیبانی کنارت هستیم.',
  },
  {
    q: 'به‌روزرسانی و پشتیبانی تا کی است؟',
    a: 'سال اول اصلاح خطا و به‌روزرسانی سازگار در هر دو نسخه هست؛ نسخهٔ جدید را با شمارهٔ سفارش و ایمیلت از همین صفحه دانلود و جایگزین می‌کنی. راهنمایی در سال برای نسخهٔ پایه تا ۲ ساعت و برای حرفه‌ای تا ۶ ساعت است و پاسخ اولیه تا ۲ روز کاری داده می‌شود. خارج از این سهمیه، ساعتی ۶۰۰ هزار تومان یا بستهٔ ۱۰ ساعته ۵٫۴ میلیون تومان. نسخه‌ای که نصب کرده‌ای بدون محدودیت زمانی قابل استفاده است.',
  },
  {
    q: 'تمدید سالانه چطور است؟',
    a: `برای ادامهٔ به‌روزرسانی و پشتیبانی می‌توانی مجوز را سالانه تمدید کنی. تمدید اختیاری از سال دوم ${RENEWAL_PERCENT.toLocaleString('fa-IR')}٪ قیمت روز همان نسخه است.`,
  },
  {
    q: 'برای سایت با نیاز خاص چه کار کنم؟',
    a: 'فرم درخواست نسخهٔ اختصاصی را پر کن. نیازها را بررسی می‌کنیم، دامنهٔ کار را مشخص می‌کنیم و پیش‌فاکتور اختصاصی می‌فرستیم.',
  },
];

/**
 * FAQ with the delivery answer that matches reality: instant download only once online
 * payment is switched on (PLUGIN_CHECKOUT_ENABLED); until then, purchase goes through a request.
 */
export function getFaq(checkoutOpen: boolean): { q: string; a: string }[] {
  const delivery = checkoutOpen
    ? {
        q: 'بعد از خرید چه چیزی دریافت می‌کنم؟',
        a: 'فایل نصبی افزونه (ZIP)، کلید مجوز برای یک وب‌سایت و راهنمای نصب. لینک دانلود و کلید مجوز بلافاصله بعد از تأیید پرداخت نمایش داده و به ایمیلت فرستاده می‌شود. کلید مجوز شناسهٔ خرید توست و برای پشتیبانی و دریافت نسخه‌های جدید از آن استفاده می‌شود.',
      }
    : {
        q: 'چطور خرید کنم و چه چیزی دریافت می‌کنم؟',
        a: 'پرداخت آنلاین این صفحه به‌زودی فعال می‌شود. تا آن زمان دکمهٔ «درخواست خرید» را بزن و نام و شماره یا ایمیلت را بگذار؛ تیم پارسیان آی‌تی برای پرداخت و تحویل با تو تماس می‌گیرد. بعد از پرداخت، فایل نصبی افزونه (ZIP)، کلید مجوز برای یک وب‌سایت و راهنمای نصب را دریافت می‌کنی.',
      };
  return FAQ_BASE.map((f) => (f === DELIVERY_FAQ_PLACEHOLDER ? delivery : f));
}

/** @deprecated use getFaq(pluginCheckoutEnabled()) */
export const FAQ = getFaq(true);

/* ───────────────────── Campaign tracking (UTM) ───────────────────── */

/** پارامترهای پیشنهادی برای لینک‌های هر کانال جذب */
export const CAMPAIGN_LINKS = {
  instagramReels: `${PRODUCT_PATH}?utm_source=instagram&utm_medium=reels&utm_campaign=shoppable-reels`,
  instagramDm: `${PRODUCT_PATH}?utm_source=instagram&utm_medium=dm&utm_campaign=shoppable-reels`,
  telegram: `${PRODUCT_PATH}?utm_source=telegram&utm_medium=channel&utm_campaign=shoppable-reels`,
  organic: PRODUCT_PATH,
} as const;

/* ───────────────────────── Helpers ───────────────────────── */

export function formatTomanFa(price: number): string {
  return `${price.toLocaleString('fa-IR')} تومان`;
}

export function formatNumberFa(n: number): string {
  return n.toLocaleString('fa-IR');
}
