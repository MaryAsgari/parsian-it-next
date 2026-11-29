/**
 * Lipstick Try-On (امتحان مجازی رنگ رژ), Parsian Lip Studio 1.0.0.
 *
 * Live demo: /labs/lip-studio/index.html (static page; the engine, MediaPipe runtime and face model are served by this site).
 * Basic and Pro are two real builds of the WordPress/WooCommerce plugin (parsian-lip-studio-{basic,pro}-1.0.0.zip);
 * every feature below exists in that build. The live demo runs the Pro build.
 * Prices: set priceToman once they are in Parsian-IT-Pricing.xlsx; until then the cards say «قیمت را با پیام می‌گوییم».
 */
export const PRODUCT_SLUG = 'lip-studio';
export const PRODUCT_NAME = 'Parsian Lip Studio';
export const PRODUCT_NAME_FA = 'امتحان مجازی رنگ رژ';
export const PRODUCT_PATH = `/fa/plugins/${PRODUCT_SLUG}/`;
export const PLUGIN_VERSION = '1.0.0';
export const DEMO_PATH = '/labs/lip-studio/index.html';
export const DEMO_POSTER = '/labs/lip-studio/demo-poster.jpg';
export const DEMO_VIDEO = '/labs/lip-studio/demo.mp4';

export type LipIcon = 'photo' | 'lipstick' | 'shades' | 'finish' | 'suggest' | 'cart';

export const FEATURES: { icon: LipIcon; title: string; body: string; pro?: boolean }[] = [
  {
    icon: 'photo',
    title: 'روی لب خود مشتری',
    body: 'مشتری عکسش را می‌گذارد یا سلفی می‌گیرد؛ لب‌ها خودکار پیدا می‌شوند و رنگ با حفظ بافت و نور لب روی آن می‌نشیند.',
  },
  {
    icon: 'shades',
    title: 'رنگ‌های فروشگاه، دسته‌بندی‌شده',
    body: 'نود، صورتی، قرمز، مرجانی، بری، قهوه‌ای و آلویی؛ مشتری بین دسته‌ها می‌گردد تا ببیند چه رنگی بهش میاد.',
  },
  {
    icon: 'finish',
    title: 'مات، ساتن یا براق',
    body: 'پوشش و شدت رنگ را خود مشتری تنظیم می‌کند، قبل و بعد را می‌بیند و عکس نتیجه را ذخیره می‌کند.',
  },
  {
    icon: 'lipstick',
    title: 'عکس از خود رژ',
    body: 'مشتری از رژی که دارد عکس می‌گیرد؛ رنگش خودکار پیدا می‌شود و نزدیک‌ترین رنگ فروشگاه پیشنهاد می‌شود.',
    pro: true,
  },
  {
    icon: 'suggest',
    title: 'چه رنگی بهت میاد؟ و مقایسه',
    body: 'پیشنهاد دسته‌های رنگ از روی رنگ پوست عکس، و مقایسهٔ چهار رنگ آخر کنار هم.',
    pro: true,
  },
  {
    icon: 'cart',
    title: 'وصل به محصولات ووکامرس',
    body: 'هر محصول یا تنوع رنگ کد رنگ خودش را می‌گیرد و دکمهٔ افزودن به سبد همان رنگ را به سبد اضافه می‌کند.',
    pro: true,
  },
];

export interface Edition {
  id: 'basic' | 'pro';
  name: string;
  nameEn: string;
  tagline: string;
  /** null: price not decided yet, the card says «قیمت را با پیام می‌گوییم» */
  priceToman: number | null;
  features: string[];
  recommended?: boolean;
}

export const EDITIONS: Edition[] = [
  {
    id: 'basic',
    name: 'پایه',
    nameEn: 'Basic',
    tagline: 'برای فروشگاه آرایشی که می‌خواهد مشتری رنگ رژ را قبل از خرید روی لب خودش ببیند.',
    priceToman: null,
    features: [
      'عکس یا سلفی مشتری و تشخیص خودکار لب، در مرورگر خود مشتری',
      'تا ۳۰ رنگ با دسته‌بندی نود، صورتی، قرمز و …',
      'پوشش مات، ساتن و براق و تنظیم شدت رنگ',
      'قبل و بعد و ذخیرهٔ عکس نتیجه',
      'دکمهٔ خرید هر رنگ به صفحهٔ محصول',
      'کد کوتاه [parsian_lip_studio] و تنظیمات در ووکامرس',
      'بدون عکس از رژ، پیشنهاد رنگ و مقایسه',
    ],
  },
  {
    id: 'pro',
    name: 'حرفه‌ای',
    nameEn: 'Pro',
    tagline: 'برای برند و فروشگاهی که رنگ‌ها را از خود محصولات ووکامرس می‌خواند.',
    priceToman: null,
    recommended: true,
    features: [
      'همهٔ امکانات نسخهٔ پایه',
      'عکس از رژ: رنگ خودکار یا با لمس عکس، و نزدیک‌ترین رنگ فروشگاه',
      'انتخاب رنگ دلخواه',
      '«چه رنگی بهت میاد؟» از روی رنگ پوست',
      'مقایسهٔ چهار رنگ کنار هم',
      'کد رنگ روی محصول و تنوع ووکامرس و افزودن مستقیم به سبد',
      'تا ۵۰۰ رنگ',
    ],
  },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'عکس مشتری کجا می‌رود؟',
    a: 'هیچ‌جا. تشخیص لب و رنگ‌آمیزی کاملاً در مرورگر خود مشتری انجام می‌شود و عکس به هیچ سروری فرستاده نمی‌شود.',
  },
  {
    q: 'روی چه سایتی نصب می‌شود؟',
    a: 'افزونهٔ وردپرس برای ووکامرس، با کد کوتاه. فایل‌های مدل و موتور اجرا روی هاست خود شما هستند.',
  },
  {
    q: 'فرق نسخهٔ پایه و حرفه‌ای چیست؟',
    a: 'نسخهٔ پایه رنگ‌هایی را که در تنظیمات وارد می‌کنید روی لب مشتری نشان می‌دهد. نسخهٔ حرفه‌ای عکس از رژ، پیشنهاد رنگ از روی پوست، مقایسه، و اتصال مستقیم رنگ به محصول و سبد خرید ووکامرس را هم دارد.',
  },
  {
    q: 'رنگ روی عکس دقیقاً همان رنگ واقعی رژ است؟',
    a: 'یک پیش‌نمایش است. نور عکس، رنگ صفحهٔ نمایش و رنگ طبیعی لب روی نتیجه اثر دارند؛ برای همین شدت رنگ قابل تنظیم است.',
  },
  {
    q: 'برای مشتری روی موبایل سنگین نیست؟',
    a: 'مدل و موتور اجرا حدود ۱۳ مگابایت است و وقتی ویجت در صفحه دیده شود بارگذاری می‌شود، نه با باز شدن صفحه؛ برای همین بهتر است ویجت در صفحهٔ جداگانه یا صفحهٔ محصول باشد، نه صفحهٔ اصلی سایت.',
  },
];
