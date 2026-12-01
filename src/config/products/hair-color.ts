/**
 * Hair Colour Try-On (امتحان مجازی رنگ مو), Shade Studio v1.3.
 *
 * Live demo: /labs/hair-color/index.html (static page, every runtime and model file served by this site).
 * Every feature below exists in the demo and the plugin (WordPress/Elementor + shortcode, and a Next.js component).
 *
 * Basic / Pro: the split below is Parsian's offer. The current plugin is one build with every feature,
 * so a Basic build (without patterns, formula and base diagnosis) still has to be packaged.
 * Prices: set priceToman when they are decided; until then the cards say «قیمت را با پیام می‌گوییم»
 * and both buttons open the request form.
 */
export const PRODUCT_SLUG = 'hair-color';
export const PRODUCT_NAME = 'Parsian Hair Colour Try-On';
export const PRODUCT_NAME_FA = 'امتحان مجازی رنگ مو';
export const PRODUCT_PATH = `/fa/plugins/${PRODUCT_SLUG}/`;
export const PLUGIN_VERSION = '1.3';
export const DEMO_PATH = '/labs/hair-color/index.html';
export const DEMO_POSTER = '/labs/hair-color/demo-poster.webp';
/** Recorded from the live demo with an AI-generated sample portrait (1280×720, about 57 s, no sound). */
export const DEMO_VIDEO = {
  src: '/labs/hair-color/demo.mp4',
  poster: '/labs/hair-color/demo-video-poster.webp',
  width: 1280,
  height: 720,
};

export type HairIcon = 'strand' | 'patterns' | 'formula' | 'base' | 'natural' | 'brand';

export const FEATURES: { icon: HairIcon; title: string; body: string }[] = [
  {
    icon: 'strand',
    title: 'تشخیص تار به تار',
    body: 'ترکیب مدل تشخیص مو و جداسازی پرتره؛ فرهای بیرونی هم رنگ می‌گیرند و صورت، پوست و لباس دست نمی‌خورند.',
  },
  {
    icon: 'patterns',
    title: 'ده الگوی رنگ',
    body: 'رنگ کامل، ریشهٔ تیره، بالیاژ، امبره، مش، مانی‌پیس، قاب صورت، هاله، زیرین و پیکابو؛ متناسب با جای صورت در هر عکس.',
  },
  {
    icon: 'formula',
    title: 'فرمول آرایشگر',
    body: 'ترکیب تا چهار کد رنگ مثل 7.43 با درصد، انتخاب اکسیدان ۳ تا ۱۲ درصد و دکلره، با سطح نتیجه و توضیح.',
  },
  {
    icon: 'base',
    title: 'تشخیص زیرسازی',
    body: 'سطح پایهٔ مو از عکس تخمین زده می‌شود و ویجت می‌گوید دکلره لازم است یا نه، با اکسیدان، تعداد جلسه و تونر.',
  },
  {
    icon: 'natural',
    title: 'رنگ طبیعی',
    body: 'سایهٔ ریشه، تفاوت رنگ بین تارها و سایه‌های نرم‌تر، تا نتیجه شبیه موی رنگ‌شدهٔ واقعی باشد، نه رنگ تخت.',
  },
  {
    icon: 'brand',
    title: 'رنگ‌ها و کدهای برند شما',
    body: 'رنگ‌ها و کدهای برند خودتان، لینک خرید هر رنگ و رنگ‌بندی ظاهر، از پنل المنتور یا تنظیمات Next.js.',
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
    tagline: 'برای فروشگاه آرایشی که می‌خواهد مشتری رنگ را قبل از خرید ببیند.',
    priceToman: null,
    features: [
      'تشخیص مو تار به تار، در مرورگر خود مشتری',
      'رنگ‌های آماده با کد بین‌المللی، از رنگ‌های برند شما',
      'رنگ کامل و ریشهٔ تیره',
      'طبیعی‌سازی رنگ و ذخیرهٔ عکس نتیجه',
      'لینک خرید برای هر رنگ',
      'فارسی و انگلیسی، ابزارک المنتور و کد کوتاه',
      'بدون الگوهای بالیاژ، امبره و مش',
      'بدون فرمول آرایشگر و تشخیص زیرسازی',
    ],
  },
  {
    id: 'pro',
    name: 'حرفه‌ای',
    nameEn: 'Pro',
    tagline: 'برای سالن و برند رنگ مو که فرمول و الگو را هم نشان می‌دهد.',
    priceToman: null,
    recommended: true,
    features: [
      'همهٔ امکانات نسخهٔ پایه',
      'ده الگوی رنگ: بالیاژ، امبره، مش، مانی‌پیس، قاب صورت و …',
      'فرمول آرایشگر: تا چهار کد با درصد، اکسیدان ۳ تا ۱۲٪ و دکلره',
      'تشخیص سطح پایهٔ مو و نیاز به دکلره، با اکسیدان، جلسه و تونر',
      'کد دلخواه مشتری و «رنگ‌های من»',
      'کامپوننت Next.js در کنار افزونهٔ وردپرس',
    ],
  },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'عکس مشتری کجا می‌رود؟',
    a: 'هیچ‌جا. تشخیص مو و رنگ‌آمیزی کاملاً در مرورگر خود مشتری انجام می‌شود و عکس به هیچ سروری فرستاده نمی‌شود.',
  },
  {
    q: 'روی چه سایتی نصب می‌شود؟',
    a: 'افزونهٔ وردپرس با ابزارک المنتور و کد کوتاه، یا کامپوننت آماده برای Next.js. همهٔ فایل‌ها، از جمله مدل‌ها، روی هاست خود شما هستند.',
  },
  {
    q: 'فرق نسخهٔ پایه و حرفه‌ای چیست؟',
    a: 'نسخهٔ پایه رنگ‌های آماده را روی کل مو یا با ریشهٔ تیره نشان می‌دهد. نسخهٔ حرفه‌ای ده الگوی رنگ، فرمول آرایشگر با اکسیدان و دکلره، و تشخیص سطح پایهٔ مو را هم دارد.',
  },
  {
    q: 'نتیجه چقدر به رنگ واقعی نزدیک است؟',
    a: 'یک پیش‌نمایش است. نور و کیفیت عکس و رنگ فعلی مو روی نتیجه اثر دارند و رنگ نهایی را آرایشگر تعیین می‌کند.',
  },
  {
    q: 'برای مشتری روی موبایل سنگین نیست؟',
    a: 'فایل‌های مدل و موتور اجرا حدود ۲۸ مگابایت است و همراه صفحه‌ای که ویجت در آن است بارگذاری می‌شود. برای همین ویجت را در صفحهٔ جداگانه‌ای می‌گذاریم، نه صفحهٔ اصلی سایت.',
  },
];
