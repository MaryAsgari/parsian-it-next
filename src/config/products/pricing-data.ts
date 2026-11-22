/**
 * قیمت‌گذاری محصولات Parsian Interactive Labs، منبع واحد همهٔ صفحه‌ها.
 * تولیدشده از Parsian-IT-Pricing.xlsx (نسخهٔ ۱٫۰، ۲۰۲۶/۱۰/۲۴): شیت‌های «قیمت‌ها» و «دامنه محصول».
 * مبالغ به تومان. برای تغییر قیمت این فایل را ویرایش کنید؛ تمدید و تخفیف آغاز فروش از PRICING_TERMS محاسبه می‌شوند.
 * هر صفحهٔ محصول جدید باید از getLabsPricing(key) قیمت بگیرد.
 */

export interface LabsPricing {
  key: string;
  name: string;
  basic: number;
  pro: number;
  customFrom: number;
  customTo: number;
  audience: string;
  scope: { basic: string; pro: string; custom: string };
  /** فرض‌ها و موارد خارج از قیمت، عیناً از شیت */
  exceptions: string;
}

export const LABS_PRICING: LabsPricing[] = [
  {
    "key": "smart-size-finder",
    "name": "Smart Size Finder",
    "basic": 1500000,
    "pro": 4500000,
    "customFrom": 18000000,
    "customTo": 48000000,
    "audience": "فروشگاه پوشاک و کفش",
    "scope": {
      "basic": "جدول سایز تعاملی برای ۲۰ محصول",
      "pro": "پیشنهاد قاعده‌محور، ۲۰۰ محصول و ثبت رویداد",
      "custom": "منطق سایز اختصاصی و اتصال کاتالوگ"
    },
    "exceptions": "اندازه‌ها را مشتری می‌دهد؛ تشخیص بدن از تصویر شامل نیست."
  },
  {
    "key": "ai-product-finder",
    "name": "AI Product Finder",
    "basic": 3500000,
    "pro": 9500000,
    "customFrom": 35000000,
    "customTo": 100000000,
    "audience": "فروشگاه با تنوع کالا",
    "scope": {
      "basic": "پرسش‌نامه انتخاب از ۵۰ محصول؛ بدون مدل مولد",
      "pro": "جست‌وجوی معنایی و گفت‌وگو روی ۱۰۰۰ محصول",
      "custom": "اتصال موجودی و بازیابی داده اختصاصی"
    },
    "exceptions": "API جدا؛ دیتاست تمیز و یک زبان؛ آموزش مدل از صفر خارج دامنه."
  },
  {
    "key": "interactive-gift-box",
    "name": "Interactive Gift Box",
    "basic": 2900000,
    "pro": 7900000,
    "customFrom": 28000000,
    "customTo": 75000000,
    "audience": "هدیه، شکلات و فروش سازمانی",
    "scope": {
      "basic": "انتخاب جعبه و ۱۰ آیتم در نمای دوبعدی",
      "pro": "۵۰ آیتم، قیمت زنده و افزودن مجموعه به سبد",
      "custom": "قواعد بسته‌بندی و اتصال سفارش اختصاصی"
    },
    "exceptions": "تصاویر آماده مشتری؛ مدل سه‌بعدی اختصاصی جدا."
  },
  {
    "key": "beauty-shade-matcher",
    "name": "Beauty Shade Matcher",
    "basic": 4900000,
    "pro": 13900000,
    "customFrom": 60000000,
    "customTo": 160000000,
    "audience": "آرایشی و فروشگاه زیبایی",
    "scope": {
      "basic": "انتخاب رنگ با پرسش‌نامه و پالت ۳۰ رنگ",
      "pro": "پیشنهاد رنگ از عکس با سرویس آماده؛ ۱۰۰ رنگ",
      "custom": "کالیبراسیون و اتصال اختصاصی سرویس بینایی"
    },
    "exceptions": "تطابق تقریبی؛ نور و دوربین مؤثرند؛ تست زنده واقع‌گرایانه خارج دامنه."
  },
  {
    "key": "furniture-bundle-builder",
    "name": "Furniture Bundle Builder",
    "basic": 3900000,
    "pro": 10900000,
    "customFrom": 40000000,
    "customTo": 120000000,
    "audience": "مبلمان و دکوراسیون",
    "scope": {
      "basic": "چیدمان مجموعه دوبعدی تا ۲۰ کالا",
      "pro": "قواعد سازگاری، قیمت زنده و ذخیره مجموعه تا ۲۰۰ کالا",
      "custom": "اتصال موجودی و قواعد فروش اختصاصی"
    },
    "exceptions": "طراحی سه‌بعدی اتاق و مدل‌سازی کالا جدا."
  },
  {
    "key": "smart-product-comparison",
    "name": "Smart Product Comparison",
    "basic": 1500000,
    "pro": 4500000,
    "customFrom": 18000000,
    "customTo": 50000000,
    "audience": "دیجیتال و لوازم خانگی",
    "scope": {
      "basic": "مقایسه ۳ کالا و ۱۰ مشخصه",
      "pro": "فیلتر اختلاف‌ها، ۵ کالا و ۳۰ مشخصه",
      "custom": "استخراج و همسان‌سازی مشخصات اختصاصی"
    },
    "exceptions": "داده ساختاریافته مشتری؛ پاک‌سازی گسترده جدا."
  },
  {
    "key": "interactive-unboxing",
    "name": "Interactive Unboxing",
    "basic": 2500000,
    "pro": 6900000,
    "customFrom": 30000000,
    "customTo": 85000000,
    "audience": "برندهای محصول و هدیه",
    "scope": {
      "basic": "انیمیشن بازشدن قالبی برای یک کالا",
      "pro": "۳ روایت، نقاط تعاملی و گزارش کلیک",
      "custom": "حرکت و روایت اختصاصی محصول"
    },
    "exceptions": "تصویر یا مدل آماده؛ تولید فیلم و مدل جدا."
  },
  {
    "key": "3d-food-menu",
    "name": "3D Food Menu",
    "basic": 4900000,
    "pro": 13900000,
    "customFrom": 65000000,
    "customTo": 180000000,
    "audience": "رستوران و کافه",
    "scope": {
      "basic": "نمایش ۵ مدل آماده غذا و QR",
      "pro": "۲۰ مدل آماده، فیلتر و لینک سفارش",
      "custom": "تجربه سه‌بعدی اختصاصی و اتصال سفارش"
    },
    "exceptions": "اسکن و ساخت مدل غذا جدا؛ کیفیت موبایل و حجم فایل محدود."
  },
  {
    "key": "ai-outfit-advisor",
    "name": "AI Outfit Advisor",
    "basic": 5900000,
    "pro": 15900000,
    "customFrom": 70000000,
    "customTo": 200000000,
    "audience": "فروشگاه مد و استایلیست",
    "scope": {
      "basic": "پیشنهاد ست قاعده‌محور تا ۵۰ کالا",
      "pro": "پیشنهاد متنی AI، ترجیحات و ۵۰۰ کالا",
      "custom": "اتصال موجودی و منطق شخصی‌سازی"
    },
    "exceptions": "پرو مجازی شامل نیست؛ API جدا و داده مشتری لازم است."
  },
  {
    "key": "jewelry-engraving-studio",
    "name": "Jewelry Engraving Studio",
    "basic": 3900000,
    "pro": 10900000,
    "customFrom": 45000000,
    "customTo": 130000000,
    "audience": "طلا، زیورآلات و هدیه",
    "scope": {
      "basic": "پیش‌نمایش متن دوبعدی روی ۵ الگو",
      "pro": "فونت، محدودیت طول و ثبت طرح تا ۳۰ الگو",
      "custom": "پیش‌نمایش سه‌بعدی و خروجی تولید اختصاصی"
    },
    "exceptions": "خروجی ماشین حکاکی نیازمند بررسی جدا؛ مدل مشتری."
  },
  {
    "key": "interactive-fabric-gallery",
    "name": "Interactive Fabric Gallery",
    "basic": 2500000,
    "pro": 6900000,
    "customFrom": 25000000,
    "customTo": 70000000,
    "audience": "پارچه، پرده و مبلمان",
    "scope": {
      "basic": "گالری و زوم ۳۰ پارچه",
      "pro": "فیلتر، مقایسه و نمونه‌گیری تا ۳۰۰ پارچه",
      "custom": "اتصال موجودی و نمایش متریال اختصاصی"
    },
    "exceptions": "عکاسی و اسکن بافت جدا؛ شبیه‌سازی فیزیک پارچه شامل نیست."
  },
  {
    "key": "smart-bundle-discounts",
    "name": "Smart Bundle Discounts",
    "basic": 1500000,
    "pro": 4900000,
    "customFrom": 20000000,
    "customTo": 60000000,
    "audience": "فروشگاه اینترنتی",
    "scope": {
      "basic": "۳ قانون تخفیف مجموعه",
      "pro": "۲۰ قانون، اولویت‌بندی و گزارش فروش",
      "custom": "قیمت‌گذاری و اتصال حسابداری اختصاصی"
    },
    "exceptions": "یک فروشگاه؛ تعارض افزونه‌های موجود باید بررسی شود."
  },
  {
    "key": "interactive-property-selector",
    "name": "Interactive Property Selector",
    "basic": 8900000,
    "pro": 24900000,
    "customFrom": 110000000,
    "customTo": 320000000,
    "audience": "سازنده و فروش پروژه ملکی",
    "scope": {
      "basic": "نقشه دوبعدی یک ساختمان تا ۳۰ واحد",
      "pro": "طبقات، فیلتر و وضعیت تا ۲۰۰ واحد",
      "custom": "سایت‌پلن سه‌بعدی و اتصال CRM"
    },
    "exceptions": "نقشه مشتری؛ رندر معماری، مدل‌سازی و داده زنده جدا."
  },
  {
    "key": "ai-service-estimator",
    "name": "AI Service Estimator",
    "basic": 1900000,
    "pro": 5900000,
    "customFrom": 25000000,
    "customTo": 75000000,
    "audience": "شرکت خدماتی و پیمانکار",
    "scope": {
      "basic": "فرم برآورد قاعده‌محور با ۱۰ ورودی",
      "pro": "۳۰ ورودی، توضیح AI و خروجی پیشنهاد",
      "custom": "منطق قیمت و اتصال CRM اختصاصی"
    },
    "exceptions": "قیمت نهایی نیازمند تأیید کارشناس؛ API جدا."
  },
  {
    "key": "cinematic-product-story",
    "name": "Cinematic Product Story",
    "basic": 2900000,
    "pro": 7900000,
    "customFrom": 35000000,
    "customTo": 110000000,
    "audience": "برند و لندینگ محصول",
    "scope": {
      "basic": "۳ بخش اسکرول با تصاویر آماده",
      "pro": "۶ بخش، حرکت و نقاط تعاملی",
      "custom": "کارگردانی حرکت و تجربه اختصاصی"
    },
    "exceptions": "تولید ویدئو، کپی‌رایتینگ و مدل سه‌بعدی جدا."
  },
  {
    "key": "shoppable-reels",
    "name": "Shoppable Reels",
    "basic": 1900000,
    "pro": 5900000,
    "customFrom": 25000000,
    "customTo": 70000000,
    "audience": "فروشگاه اجتماعی و برند",
    "scope": {
      "basic": "۱۰ ویدئوی آماده، لینک محصول",
      "pro": "۵۰ ویدئو، سبد خرید و گزارش رویداد",
      "custom": "اتصال کاتالوگ و مسیر خرید اختصاصی"
    },
    "exceptions": "میزبانی ویدئو و CDN جدا؛ تولید محتوا شامل نیست."
  },
  {
    "key": "3d-configurator",
    "name": "3D Configurator",
    "basic": 6900000,
    "pro": 18900000,
    "customFrom": 90000000,
    "customTo": 280000000,
    "audience": "مبلمان، صنعتی و محصول سفارشی",
    "scope": {
      "basic": "یک مدل آماده و ۵ رنگ",
      "pro": "۵ مدل، ۲۰ گزینه و قیمت زنده",
      "custom": "قواعد هندسه، قطعات و اتصال تولید"
    },
    "exceptions": "مدل بهینه مشتری؛ CAD، ساخت مدل و هندسه پارامتریک پیچیده جدا."
  },
  {
    "key": "ai-room-studio",
    "name": "AI Room Studio",
    "basic": 7900000,
    "pro": 21900000,
    "customFrom": 100000000,
    "customTo": 300000000,
    "audience": "دکوراسیون و طراحی داخلی",
    "scope": {
      "basic": "آپلود عکس و ۳ سبک با API آماده",
      "pro": "۱۰ سبک، تاریخچه و درخواست خرید",
      "custom": "جریان طراحی و اتصال کاتالوگ اختصاصی"
    },
    "exceptions": "تولید تصویر تقریبی؛ اندازه‌گیری مهندسی و مدل سه‌بعدی تضمین نمی‌شود؛ API جدا."
  },
  {
    "key": "3d-exploded-view",
    "name": "3D Exploded View",
    "basic": 5900000,
    "pro": 16900000,
    "customFrom": 80000000,
    "customTo": 240000000,
    "audience": "سازنده تجهیزات و آموزش فنی",
    "scope": {
      "basic": "یک مدل آماده تا ۱۰ قطعه",
      "pro": "تا ۵۰ قطعه، برچسب و مراحل مونتاژ",
      "custom": "انیمیشن فنی و ارتباط قطعات اختصاصی"
    },
    "exceptions": "مدل قطعه‌بندی‌شده مشتری؛ تبدیل CAD و صحت مهندسی جدا."
  },
  {
    "key": "ai-virtual-try-on",
    "name": "AI Virtual Try-On",
    "basic": 8900000,
    "pro": 24900000,
    "customFrom": 130000000,
    "customTo": 400000000,
    "audience": "پوشاک، عینک و زیبایی",
    "scope": {
      "basic": "پرو تصویری یک دسته با API آماده",
      "pro": "صف درخواست، رضایت کاربر و تاریخچه در یک دسته",
      "custom": "اتصال و بهینه‌سازی برای دسته و داده اختصاصی"
    },
    "exceptions": "API و پردازش جدا؛ ویدئوی زنده و آموزش مدل اختصاصی در این بازه تضمین نمی‌شود."
  },
  {
    "key": "virtual-clothing-rack",
    "name": "Virtual Clothing Rack",
    "basic": 4900000,
    "pro": 13900000,
    "customFrom": 60000000,
    "customTo": 180000000,
    "audience": "بوتیک و فروشگاه پوشاک",
    "scope": {
      "basic": "رگال تصویری ۲۰ کالا",
      "pro": "رگال تعاملی با مدل آماده تا ۱۰۰ کالا و فیلتر",
      "custom": "فضای فروشگاهی و اتصال کاتالوگ اختصاصی"
    },
    "exceptions": "اسکن لباس و شبیه‌سازی پارچه جدا؛ دارایی آماده مشتری."
  },
  {
    "key": "coffee-flavor-slider",
    "name": "Coffee Flavour Slider",
    "basic": 2900000,
    "pro": 7900000,
    "customFrom": 35000000,
    "customTo": 110000000,
    "audience": "کافه، رستوران، قنادی و روستری",
    "scope": {
      "basic": "اسلایدر تا ۵ محصول با عکس و رنگ اختصاصی",
      "pro": "تا ۳۰ محصول، پنجرهٔ سفارش متصل به سبد ووکامرس",
      "custom": "طراحی و حرکت اختصاصی، عکس محصول و اتصال منو"
    },
    "exceptions": "عکس محصول را مشتری می‌دهد؛ ساخت یا عکاسی محصول جداگانه حساب می‌شود."
  }
];
