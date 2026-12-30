/**
 * Case study pages: /{locale}/case-studies/<slug>/ (en / ar / fa).
 * Facts and numbers come only from what the portfolio already publishes (src/config/portfolioProjects.ts
 * and src/config/site.ts). Arabic copy is a draft for review.
 */
import type { Locale } from '@/lib/i18n';

export interface CaseCopy {
  name: string;
  metaTitle: string;
  metaDesc: string;
  h1: string;
  /** client type and market, one line */
  client: string;
  summary: string;
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  outcome: string;
}

export interface CaseStudy {
  slug: string;
  year: string;
  url?: string;
  images: string[];
  /** true when the screenshots are tall phone screens (shown three across instead of stacked) */
  phoneShots?: boolean;
  tech: string[];
  services: string[];
  copy: Record<Locale, CaseCopy>;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'pullback',
    year: '2024',
    images: ['/portfoliop/pullback/case-main.webp', '/portfoliop/pullback/case-bills.webp', '/portfoliop/pullback/case-bill-detail.webp', '/portfoliop/pullback/case-invite.webp'],
    phoneShots: true,
    tech: ['React Native', 'Node.js', 'PostgreSQL', 'Payment gateway'],
    services: ['mobile-app-development', 'custom-software-development'],
    copy: {
      en: {
        name: 'Pullback',
        metaTitle: 'Pullback Case Study: Bill Payment and Cashback Super App | Parsian IT',
        metaDesc: 'Pullback is a cashback super app for everyday payments: utility bills by bill ID or barcode, top-up, traffic fines and shopping, with referral rewards and a wallet.',
        h1: 'Pullback: a super app that pays cashback on everyday bills and purchases',
        client: 'Pullback, a fintech startup founded by Masoumeh Pourahmadi',
        summary: 'Pullback is a super app for everyday payments. Users pay electricity, water, gas, phone and other bills, top up their SIM, look up traffic fines and shop by category, and part of what they spend comes back as cashback in their wallet.',
        challenge: 'Paying bills is something people do every month but rarely enjoy. Pullback wanted to turn those routine payments into a reason to open the app, with cashback on each payment, rewards for inviting friends, and a bill flow simple enough to finish in a few taps.',
        approach: [
          'A bill hub for electricity, water, gas, landline, mobile and property charges, with room for other bill types.',
          'Two ways to pay a bill: type the bill ID or scan the barcode of a paper bill, then see the full breakdown before paying.',
          'Cashback shown before payment, so users see what they will get back on each bill or purchase.',
          'SIM top-up, traffic fine lookup and shopping by category (groceries, cosmetics, clothing) on the same home screen.',
          'A wallet with balance and points, and a personal invite code that rewards users on their friends\' purchases.',
        ],
        results: [
          { value: '6+', label: 'bill types in one place' },
          { value: 'ID + barcode', label: 'two ways to pay a bill' },
          { value: '1', label: 'wallet for cashback, points and referral rewards' },
        ],
        outcome: 'Routine payments became a reason to come back: every bill and purchase can earn cashback, and invited friends keep earning rewards for the user. Screens shown are from the app design and use sample data.',
      },
      ar: {
        name: 'Pullback',
        metaTitle: 'دراسة حالة Pullback: تطبيق شامل لدفع الفواتير مع استرداد نقدي | بارسيان آي تي',
        metaDesc: 'Pullback تطبيق شامل للمدفوعات اليومية مع استرداد نقدي: فواتير الخدمات برقم الفاتورة أو الباركود، وشحن الجوال والمخالفات والتسوق، مع مكافآت الدعوة ومحفظة.',
        h1: 'Pullback: تطبيق شامل يعيد جزءاً من قيمة الفواتير والمشتريات اليومية',
        client: 'Pullback، شركة ناشئة في التقنية المالية أسستها معصومة بور أحمدي',
        summary: 'Pullback تطبيق شامل للمدفوعات اليومية. يدفع المستخدم فواتير الكهرباء والماء والغاز والهاتف وغيرها، ويشحن شريحته، ويستعلم عن المخالفات المرورية، ويتسوق حسب الفئة، ويعود جزء مما ينفقه استرداداً نقدياً إلى محفظته.',
        challenge: 'دفع الفواتير أمر شهري لا يستمتع به أحد. أراد Pullback أن يحوّل هذه المدفوعات الروتينية إلى سبب لفتح التطبيق، مع استرداد نقدي على كل دفعة، ومكافآت على دعوة الأصدقاء، ومسار دفع بسيط يكتمل بلمسات قليلة.',
        approach: [
          'مركز للفواتير يشمل الكهرباء والماء والغاز والهاتف الثابت والجوال ورسوم العقار، مع إمكانية إضافة أنواع أخرى.',
          'طريقتان لدفع الفاتورة: إدخال رقم الفاتورة أو مسح باركود الفاتورة الورقية، ثم عرض تفاصيلها كاملة قبل الدفع.',
          'عرض الاسترداد النقدي قبل الدفع، ليعرف المستخدم ما سيعود إليه من كل فاتورة أو شراء.',
          'شحن الشريحة والاستعلام عن المخالفات والتسوق حسب الفئة (مواد غذائية ومستحضرات تجميل وملابس) في الشاشة الرئيسية نفسها.',
          'محفظة فيها الرصيد والنقاط، ورمز دعوة شخصي يكافئ المستخدم على مشتريات أصدقائه.',
        ],
        results: [
          { value: '6+', label: 'أنواع فواتير في مكان واحد' },
          { value: 'رقم + باركود', label: 'طريقتان لدفع الفاتورة' },
          { value: '1', label: 'محفظة للاسترداد النقدي والنقاط ومكافآت الدعوة' },
        ],
        outcome: 'أصبحت المدفوعات الروتينية سبباً للعودة: كل فاتورة وكل شراء يمكن أن يعيد استرداداً نقدياً، ويواصل الأصدقاء المدعوون كسب المكافآت للمستخدم. الشاشات المعروضة من تصميم التطبيق وببيانات نموذجية.',
      },
      fa: {
        name: 'پول‌بک',
        metaTitle: 'نمونه‌کار پول‌بک: سوپراپلیکیشن پرداخت قبض با پاداش نقدی | پارسیان آی‌تی',
        metaDesc: 'پول‌بک سوپراپلیکیشن پرداخت‌های روزمره با پاداش نقدی است: پرداخت قبض با شناسه یا بارکد، شارژ، استعلام خلافی و خرید، همراه با پاداش دعوت و کیف پول.',
        h1: 'پول‌بک: سوپراپلیکیشنی که از قبض‌ها و خریدهای روزمره پاداش نقدی برمی‌گرداند',
        client: 'پول‌بک، استارتاپ فین‌تک؛ بنیان‌گذار: معصومه پوراحمدی',
        summary: 'پول‌بک سوپراپلیکیشن پرداخت‌های روزمره است. کاربر قبض برق، آب، گاز، تلفن و قبض‌های دیگر را می‌پردازد، سیم‌کارتش را شارژ می‌کند، خلافی را استعلام می‌کند و از دسته‌های مختلف خرید می‌کند، و بخشی از مبلغ به‌صورت پاداش نقدی به کیف پولش برمی‌گردد.',
        challenge: 'پرداخت قبض کاری است که همه هر ماه انجام می‌دهند ولی کسی از آن لذت نمی‌برد. پول‌بک می‌خواست این پرداخت‌های تکراری را به دلیلی برای باز کردن اپ تبدیل کند: پاداش نقدی برای هر پرداخت، پاداش دعوت دوستان و مسیر پرداخت قبضی که با چند لمس تمام شود.',
        approach: [
          'بخش قبض‌ها برای برق، آب، گاز، تلفن ثابت، موبایل و عوارض ملک، با امکان افزودن قبض‌های دیگر.',
          'دو راه پرداخت قبض: وارد کردن شناسهٔ قبض یا اسکن بارکد قبض کاغذی، و دیدن جزئیات کامل قبض پیش از پرداخت.',
          'نمایش پاداش نقدی پیش از پرداخت، تا کاربر بداند از هر قبض یا خرید چه مبلغی برمی‌گردد.',
          'شارژ سیم‌کارت، استعلام خلافی و خرید بر اساس دسته (مواد خوراکی، لوازم آرایشی، لباس) در همان صفحهٔ اصلی.',
          'کیف پول با اعتبار و امتیاز، و کد دعوت شخصی که از خرید دوستان به کاربر پاداش می‌دهد.',
        ],
        results: [
          { value: '+۶', label: 'نوع قبض در یک جا' },
          { value: 'شناسه + بارکد', label: 'دو راه پرداخت قبض' },
          { value: '۱', label: 'کیف پول برای پاداش نقدی، امتیاز و پاداش دعوت' },
        ],
        outcome: 'پرداخت‌های تکراری به دلیلی برای برگشتن به اپ تبدیل شد: هر قبض و هر خرید می‌تواند پاداش نقدی بدهد و دوستانِ دعوت‌شده برای کاربر پاداش می‌سازند. تصاویر از طراحی رابط کاربری اپ و با دادهٔ نمونه هستند.',
      },
    },
  },
  {
    slug: 'taxiboard',
    year: '2023',
    url: 'https://taxiboard.net',
    images: ['/portfoliop/taxiboard/taxiboard1.webp', '/portfoliop/taxiboard/taiboard2.webp', '/portfoliop/taxiboard/taxiboard3.webp'],
    tech: ['React', 'Node.js', 'MQTT', 'QR codes', 'Remote device control'],
    services: ['digital-signage', 'custom-software-development'],
    copy: {
      en: {
        name: 'TaxiBoard',
        metaTitle: 'TaxiBoard Case Study: In-Taxi Digital Signage with Campaigns | Parsian IT',
        metaDesc: 'TaxiBoard puts a smart, remotely controlled screen in each taxi: ad campaigns, QR codes, discount coupons, contests and surveys for passengers, run from one dashboard.',
        h1: 'TaxiBoard: smart in-taxi screens run from one dashboard',
        client: 'TaxiBoard, an in-taxi advertising network founded by Masoud Kabourani, live at taxiboard.net',
        summary: 'TaxiBoard is a smart display installed inside taxis. Advertisers run campaigns on it, passengers interact through QR codes, discount coupons, contests and surveys, and the operator controls every screen remotely from a web dashboard.',
        challenge: 'A screen in a taxi only pays for itself if advertisers can see results and passengers have a reason to engage. TaxiBoard needed remote control of screens across many cars, campaigns with start and end dates and target counts, and passenger interaction that could be measured, plus a simple way for drivers to join.',
        approach: [
          'A smart display in each taxi that is controlled remotely, so content and settings change without visiting the car.',
          'Campaign management: each campaign has a type, start and end dates, a target number of taxis and a display count.',
          'Passenger engagement: QR codes, discount codes and coupons, contests and prize draws, surveys and SMS.',
          'An operator dashboard for taxis, drivers, campaigns, contests, coupons and reports, with display and revenue charts.',
          'A public site where drivers request a free installation and advertisers learn how the network works.',
        ],
        results: [
          { value: '1', label: 'dashboard for taxis, drivers, campaigns, contests and coupons' },
          { value: 'QR + coupons', label: 'ways for passengers to act on an ad from their seat' },
          { value: 'Remote', label: 'control of every screen, without visiting the car' },
        ],
        outcome: 'Advertisers get campaigns they can schedule and measure, passengers get offers and contests, and drivers can join the network with a free installation. Dashboard figures in the screenshots are sample data.',
      },
      ar: {
        name: 'TaxiBoard',
        metaTitle: 'دراسة حالة TaxiBoard: شاشات رقمية داخل التاكسي مع حملات إعلانية | بارسيان آي تي',
        metaDesc: 'يضع TaxiBoard شاشة ذكية يُتحكم بها عن بُعد في كل تاكسي: حملات إعلانية ورموز QR وقسائم خصم ومسابقات واستبيانات للركاب، تُدار من لوحة واحدة.',
        h1: 'TaxiBoard: شاشات ذكية داخل التاكسي تُدار من لوحة واحدة',
        client: 'TaxiBoard، شبكة إعلانات داخل سيارات الأجرة أسسها مسعود كبوراني، على taxiboard.net',
        summary: 'TaxiBoard شاشة ذكية تُركّب داخل سيارات الأجرة. يعرض عليها المعلنون حملاتهم، ويتفاعل الركاب عبر رموز QR وقسائم الخصم والمسابقات والاستبيانات، ويتحكم المشغّل بكل الشاشات عن بُعد من لوحة ويب.',
        challenge: 'لا تكون الشاشة داخل التاكسي مجدية إلا إذا رأى المعلنون النتائج ووجد الركاب سبباً للتفاعل. احتاج TaxiBoard إلى تحكم عن بُعد في الشاشات عبر سيارات كثيرة، وحملات بتاريخ بداية ونهاية وعدد مستهدف، وتفاعل قابل للقياس، وطريقة سهلة لانضمام السائقين.',
        approach: [
          'شاشة ذكية في كل تاكسي يُتحكم بها عن بُعد، فيتغير المحتوى والإعدادات دون زيارة السيارة.',
          'إدارة الحملات: لكل حملة نوع وتاريخ بداية ونهاية وعدد مستهدف من سيارات التاكسي وعدد مرات العرض.',
          'تفاعل الركاب: رموز QR وأكواد الخصم والقسائم والمسابقات والسحوبات والاستبيانات والرسائل النصية.',
          'لوحة تشغيل لسيارات التاكسي والسائقين والحملات والمسابقات والقسائم والتقارير، مع رسوم بيانية للعرض والإيرادات.',
          'موقع عام يطلب فيه السائقون تركيباً مجانياً ويتعرف فيه المعلنون على الشبكة.',
        ],
        results: [
          { value: '1', label: 'لوحة لسيارات التاكسي والسائقين والحملات والمسابقات والقسائم' },
          { value: 'QR + قسائم', label: 'طرق يتفاعل بها الراكب مع الإعلان من مقعده' },
          { value: 'عن بُعد', label: 'تحكم في كل شاشة دون زيارة السيارة' },
        ],
        outcome: 'يحصل المعلنون على حملات يمكن جدولتها وقياسها، ويحصل الركاب على عروض ومسابقات، ويستطيع السائقون الانضمام بتركيب مجاني. الأرقام الظاهرة في لقطات اللوحة بيانات نموذجية.',
      },
      fa: {
        name: 'تاکسی‌برد',
        metaTitle: 'نمونه‌کار تاکسی‌برد: نمایشگر هوشمند تبلیغاتی داخل تاکسی | پارسیان آی‌تی',
        metaDesc: 'تاکسی‌برد نمایشگر هوشمند داخل تاکسی با کنترل از راه دور است: کمپین تبلیغاتی، QR کد، کد تخفیف، مسابقه و نظرسنجی برای مسافران، همه از یک داشبورد.',
        h1: 'تاکسی‌برد: نمایشگر هوشمند داخل تاکسی که از یک داشبورد کنترل می‌شود',
        client: 'تاکسی‌برد، شبکهٔ تبلیغات داخل تاکسی؛ بنیان‌گذار: مسعود کبورانی؛ در taxiboard.net',
        summary: 'تاکسی‌برد یک نمایشگر هوشمند داخل تاکسی است. تبلیغ‌دهنده‌ها روی آن کمپین اجرا می‌کنند، مسافران با QR کد، کد تخفیف، مسابقه و نظرسنجی با تبلیغ تعامل می‌کنند و اپراتور همهٔ نمایشگرها را از یک داشبورد وب و از راه دور کنترل می‌کند.',
        challenge: 'نمایشگر داخل تاکسی فقط وقتی به‌صرفه است که تبلیغ‌دهنده نتیجه را ببیند و مسافر دلیلی برای تعامل داشته باشد. تاکسی‌برد به کنترل از راه دور نمایشگرها در خودروهای زیاد، کمپین با تاریخ شروع و پایان و تعداد هدف، تعامل قابل اندازه‌گیری و راهی ساده برای پیوستن راننده‌ها نیاز داشت.',
        approach: [
          'نمایشگر هوشمند در هر تاکسی با کنترل از راه دور، تا محتوا و تنظیمات بدون مراجعه به خودرو عوض شود.',
          'مدیریت کمپین: هر کمپین نوع، تاریخ شروع و پایان، تعداد تاکسی هدف و تعداد نمایش دارد.',
          'تعامل با مسافر: QR کد، کد تخفیف و کوپن، مسابقه و قرعه‌کشی، نظرسنجی و پیامک.',
          'داشبورد اپراتور برای تاکسی‌ها، راننده‌ها، کمپین‌ها، مسابقه‌ها، کوپن‌ها و گزارش‌ها، با نمودار نمایش و درآمد.',
          'سایت عمومی که راننده‌ها در آن درخواست نصب رایگان می‌دهند و تبلیغ‌دهنده‌ها با شبکه آشنا می‌شوند.',
        ],
        results: [
          { value: '۱', label: 'داشبورد برای تاکسی، راننده، کمپین، مسابقه و کوپن' },
          { value: 'QR + کوپن', label: 'راه تعامل مسافر با تبلیغ از روی صندلی' },
          { value: 'از راه دور', label: 'کنترل همهٔ نمایشگرها بدون مراجعه به خودرو' },
        ],
        outcome: 'تبلیغ‌دهنده‌ها کمپینی دارند که زمان‌بندی و اندازه‌گیری می‌شود، مسافران تخفیف و مسابقه می‌گیرند و راننده‌ها با نصب رایگان به شبکه می‌پیوندند. اعداد داخل تصاویر داشبورد نمونه هستند.',
      },
    },
  },
  {
    slug: 'vega-wear',
    year: '2026',
    images: ['/portfoliop/vegawear/1.jpg', '/portfoliop/vegawear/2.jpg', '/portfoliop/vegawear/3.jpg'],
    tech: ['WordPress', 'WooCommerce', 'Elementor'],
    services: ['ecommerce-website-development', 'web-development'],
    copy: {
      en: {
        name: 'VEGA Wear',
        metaTitle: 'VEGA Wear Case Study: WooCommerce Store for a Menswear Brand | Parsian IT',
        metaDesc: 'How Parsian IT built the VEGA Wear online store on WordPress and WooCommerce: collections, colours and models, front and back product views, clear deals and a simple checkout.',
        h1: 'VEGA Wear: a WooCommerce store for a men\'s casual clothing brand',
        client: 'VEGA Wear, a men\'s casual clothing brand owned by Mohammad Karimi',
        summary: 'VEGA Wear sells men\'s casual clothing online. We built the store on WordPress and WooCommerce with Elementor, so shoppers browse collections, compare colours and models, see each item from the front and back, and pay through a short checkout on mobile or desktop.',
        challenge: 'Clothing sells on how it looks. The brand needed collections, colours and models to show quickly on phones and computers, discounts that are easy to spot, and a checkout without extra steps, on a platform the team can update itself.',
        approach: [
          'WordPress and WooCommerce, laid out with Elementor so the team can change banners and collections without a developer.',
          'Product pages with several images and front and back views of each item.',
          'Collection and category pages that show colours and models at a glance, with clear discount badges.',
          'A short checkout path that works the same on mobile and desktop.',
        ],
        results: [
          { value: 'Front + back', label: 'views on product pages' },
          { value: 'Mobile + desktop', label: 'same browsing and checkout on both' },
          { value: 'WooCommerce', label: 'store the brand team edits itself' },
        ],
        outcome: 'A complete online store for the menswear brand, from browsing collections to paying at checkout.',
      },
      ar: {
        name: 'VEGA Wear',
        metaTitle: 'دراسة حالة VEGA Wear: متجر WooCommerce لعلامة ملابس رجالية | بارسيان آي تي',
        metaDesc: 'كيف بنت بارسيان آي تي متجر VEGA Wear على WordPress وWooCommerce: مجموعات وألوان وموديلات، وصور أمامية وخلفية للمنتج، وخصومات واضحة ودفع مبسط.',
        h1: 'VEGA Wear: متجر WooCommerce لعلامة ملابس رجالية كاجوال',
        client: 'VEGA Wear، علامة ملابس رجالية كاجوال يملكها محمد كريمي',
        summary: 'تبيع VEGA Wear الملابس الرجالية الكاجوال عبر الإنترنت. بنينا المتجر على WordPress وWooCommerce مع Elementor، فيتصفح المتسوق المجموعات ويقارن الألوان والموديلات ويرى كل قطعة من الأمام والخلف، ثم يدفع عبر مسار قصير على الجوال أو الحاسوب.',
        challenge: 'الملابس تُباع بمظهرها. احتاجت العلامة إلى عرض المجموعات والألوان والموديلات بسرعة على الجوال والحاسوب، وخصومات واضحة، ودفع بلا خطوات زائدة، على منصة يحدّثها فريقها بنفسه.',
        approach: [
          'WordPress وWooCommerce مع تخطيط Elementor ليغيّر الفريق اللافتات والمجموعات دون مطوّر.',
          'صفحات منتج بعدة صور ونظرتين أمامية وخلفية لكل قطعة.',
          'صفحات مجموعات وأقسام تعرض الألوان والموديلات بنظرة واحدة، مع شارات خصم واضحة.',
          'مسار دفع قصير يعمل بالطريقة نفسها على الجوال والحاسوب.',
        ],
        results: [
          { value: 'أمام + خلف', label: 'صور في صفحات المنتج' },
          { value: 'جوال + حاسوب', label: 'التصفح والدفع نفسهما على الجهازين' },
          { value: 'WooCommerce', label: 'متجر يحدّثه فريق العلامة بنفسه' },
        ],
        outcome: 'متجر إلكتروني متكامل لعلامة الملابس الرجالية، من تصفح المجموعات حتى الدفع.',
      },
      fa: {
        name: 'VEGA Wear',
        metaTitle: 'نمونه‌کار فروشگاه اینترنتی VEGA Wear؛ ووکامرس برای برند پوشاک | پارسیان آی‌تی',
        metaDesc: 'پارسیان آی‌تی فروشگاه اینترنتی VEGA Wear را با وردپرس و ووکامرس ساخت: کالکشن، رنگ و مدل، نمای جلو و پشت محصول، تخفیف واضح و پرداخت ساده.',
        h1: 'VEGA Wear: فروشگاه ووکامرس برای برند پوشاک مردانهٔ کژوال',
        client: 'VEGA Wear، برند پوشاک مردانهٔ کژوال؛ صاحب برند: محمد کریمی',
        summary: 'VEGA Wear پوشاک مردانهٔ کژوال را آنلاین می‌فروشد. فروشگاه را با وردپرس، ووکامرس و المنتور ساختیم تا خریدار کالکشن‌ها را مرور کند، رنگ‌ها و مدل‌ها را مقایسه کند، هر محصول را از جلو و پشت ببیند و در موبایل یا کامپیوتر با چند قدم کوتاه پرداخت کند.',
        challenge: 'لباس با ظاهرش فروش می‌رود. برند به نمایش سریع کالکشن‌ها، رنگ‌ها و مدل‌ها روی موبایل و دسکتاپ، تخفیف‌هایی که راحت دیده شوند و پرداختی بدون مرحلهٔ اضافه نیاز داشت، روی بستری که تیم خودش به‌روز کند.',
        approach: [
          'وردپرس و ووکامرس با چیدمان المنتور، تا تیم بدون برنامه‌نویس بنر و کالکشن را عوض کند.',
          'صفحهٔ محصول با چند تصویر و نمای جلو و پشت هر محصول.',
          'صفحهٔ کالکشن و دسته‌بندی که رنگ‌ها و مدل‌ها را یک‌جا نشان می‌دهد، با نشان تخفیف واضح.',
          'مسیر پرداخت کوتاه که در موبایل و دسکتاپ یکسان کار می‌کند.',
        ],
        results: [
          { value: 'جلو + پشت', label: 'نمای محصول در صفحهٔ هر کالا' },
          { value: 'موبایل + دسکتاپ', label: 'مرور و پرداخت یکسان در هر دو' },
          { value: 'ووکامرس', label: 'فروشگاهی که تیم برند خودش ویرایش می‌کند' },
        ],
        outcome: 'یک فروشگاه آنلاین کامل برای برند پوشاک مردانه، از مرور کالکشن‌ها تا پرداخت.',
      },
    },
  },
  {
    slug: 'jibjib',
    year: '2023',
    url: 'https://jibjib.app',
    images: ['/portfoliop/jibjib/case-main.webp', '/portfoliop/jibjib/case-compare.webp', '/portfoliop/jibjib/case-taxi.webp', '/portfoliop/jibjib/case-invite.webp'],
    phoneShots: true,
    tech: ['React Native', 'PWA', 'Node.js', 'PostgreSQL', 'Payment gateway'],
    services: ['mobile-app-development', 'custom-software-development', 'product-management-consulting'],
    copy: {
      en: {
        name: 'JibJib',
        metaTitle: 'JibJib Case Study: Cashback Super App with Price Comparison | Parsian IT',
        metaDesc: 'JibJib is a cashback super app: taxi, shopping, food and services in one app, with price comparison, cashback on every order, referral rewards and payout to a bank account.',
        h1: 'JibJib: a cashback super app that compares prices before you order',
        client: 'A startup our CEO has led as head of engineering since 2020, live at jibjib.app',
        summary: 'JibJib puts taxi rides, online shopping, food and home services in one app. Before an order it shows the offers from different providers side by side with the cashback each one earns, and the cashback collects in a wallet that the user can transfer to a bank account.',
        challenge: 'People use a different app for every service, and each one runs its own discounts. JibJib had to bring those services into one place, show which offer is cheaper once cashback is counted, and pay rewards from the user\'s own purchases and from friends they invite, with settlement to a real bank account.',
        approach: [
          'One home screen with the wallet balance, points and the main services: taxi, shopping, food and cleaning.',
          'Price comparison: for a product or a ride, offers from several providers are listed with their price and the cashback each one pays.',
          'Everyday payments in the same app: mobile top-up, bill payment and traffic fine lookup, each with cashback.',
          'Referral rewards through a personal invite code, and settlement of cashback to the user\'s bank account.',
          'A React Native app plus a web version (PWA), on a Node.js and PostgreSQL backend connected to a payment gateway.',
        ],
        results: [
          { value: '4', label: 'service areas on the home screen: taxi, shopping, food, cleaning' },
          { value: 'App + PWA', label: 'mobile app and web version from one product team' },
          { value: '1', label: 'wallet for cashback and points, with payout to a bank account' },
        ],
        outcome: 'Users compare offers, earn cashback on their own orders and their friends\' orders, and withdraw it to their bank account. Screens shown are from the app design.',
      },
      ar: {
        name: 'جيب جيب',
        metaTitle: 'دراسة حالة جيب جيب: تطبيق شامل مع استرداد نقدي ومقارنة أسعار | بارسيان آي تي',
        metaDesc: 'جيب جيب تطبيق شامل للاسترداد النقدي: تاكسي وتسوق وطعام وخدمات في تطبيق واحد، مع مقارنة الأسعار ومكافأة على كل طلب ودعوة الأصدقاء والتحويل إلى الحساب البنكي.',
        h1: 'جيب جيب: تطبيق شامل يقارن الأسعار قبل أن تطلب',
        client: 'شركة ناشئة تقود مديرتنا التنفيذية فريقها التقني منذ 2020، على jibjib.app',
        summary: 'يجمع جيب جيب رحلات التاكسي والتسوق الإلكتروني والطعام والخدمات المنزلية في تطبيق واحد. وقبل الطلب يعرض عروض مقدمي الخدمة جنباً إلى جنب مع الاسترداد النقدي لكل عرض، ويتجمع الاسترداد في محفظة يمكن تحويلها إلى الحساب البنكي.',
        challenge: 'يستخدم الناس تطبيقاً مختلفاً لكل خدمة، ولكل منها خصوماته. كان على جيب جيب أن يجمع هذه الخدمات في مكان واحد، ويُظهر أي عرض أرخص بعد احتساب الاسترداد، ويدفع مكافآت من مشتريات المستخدم ومن الأصدقاء الذين يدعوهم، مع تسوية إلى حساب بنكي حقيقي.',
        approach: [
          'شاشة رئيسية واحدة فيها رصيد المحفظة والنقاط والخدمات الأساسية: التاكسي والتسوق والطعام والتنظيف.',
          'مقارنة الأسعار: لكل منتج أو رحلة تُعرض عروض عدة مقدمين مع السعر والاسترداد النقدي لكل عرض.',
          'المدفوعات اليومية في التطبيق نفسه: شحن الجوال ودفع الفواتير والاستعلام عن المخالفات المرورية، وكلها مع استرداد نقدي.',
          'مكافآت الدعوة عبر رمز شخصي، وتسوية الاسترداد النقدي إلى الحساب البنكي للمستخدم.',
          'تطبيق React Native مع نسخة ويب (PWA)، على خادم Node.js وPostgreSQL متصل ببوابة دفع.',
        ],
        results: [
          { value: '4', label: 'مجالات خدمة في الشاشة الرئيسية: تاكسي وتسوق وطعام وتنظيف' },
          { value: 'App + PWA', label: 'تطبيق جوال ونسخة ويب من فريق منتج واحد' },
          { value: '1', label: 'محفظة للاسترداد النقدي والنقاط مع التحويل إلى الحساب البنكي' },
        ],
        outcome: 'يقارن المستخدمون العروض، ويكسبون استرداداً نقدياً من طلباتهم وطلبات أصدقائهم، ويسحبونه إلى حسابهم البنكي. الشاشات المعروضة من تصميم التطبيق.',
      },
      fa: {
        name: 'جیب‌جیب',
        metaTitle: 'نمونه‌کار جیب‌جیب: سوپراپلیکیشن پاداش نقدی و مقایسهٔ قیمت | پارسیان آی‌تی',
        metaDesc: 'جیب‌جیب سوپراپلیکیشن پاداش نقدی است: تاکسی، خرید، غذا و خدمات در یک اپ، با مقایسهٔ قیمت، پاداش نقدی از هر سفارش، درآمد از دعوت دوستان و تسویه به حساب بانکی.',
        h1: 'جیب‌جیب: سوپراپلیکیشنی که پیش از سفارش قیمت‌ها را مقایسه می‌کند',
        client: 'استارتاپی که مدیرعامل ما از ۱۳۹۹ مدیر بخش فنی آن است؛ در jibjib.app',
        summary: 'جیب‌جیب تاکسی، خرید آنلاین، غذا و خدمات منزل را در یک اپلیکیشن جمع می‌کند. پیش از سفارش، پیشنهادهای سرویس‌های مختلف را کنار هم با پاداش نقدی هر کدام نشان می‌دهد و پاداش‌ها در کیف پولی جمع می‌شود که کاربر می‌تواند به حساب بانکی‌اش منتقل کند.',
        challenge: 'مردم برای هر خدمت از یک اپ جدا استفاده می‌کنند و هر کدام تخفیف خودش را دارد. جیب‌جیب باید این خدمات را در یک جا جمع می‌کرد، نشان می‌داد با حساب پاداش نقدی کدام پیشنهاد به‌صرفه‌تر است، و از خریدهای خود کاربر و دوستانی که دعوت می‌کند پاداش می‌داد، با تسویه به حساب بانکی واقعی.',
        approach: [
          'یک صفحهٔ اصلی با موجودی کیف پول، امتیاز و خدمات اصلی: تاکسی، خرید، غذا و نظافت.',
          'مقایسهٔ قیمت: برای هر کالا یا سفر، پیشنهاد چند سرویس با قیمت و پاداش نقدی هر کدام کنار هم نمایش داده می‌شود.',
          'پرداخت‌های روزمره در همان اپ: خرید شارژ، پرداخت قبوض و استعلام خلافی، همه همراه با پاداش نقدی.',
          'پاداش دعوت دوستان با کد معرف شخصی، و تسویهٔ پاداش نقدی با انتقال اعتبار به حساب بانکی.',
          'اپلیکیشن React Native به‌همراه نسخهٔ وب (PWA)، روی بک‌اند Node.js و PostgreSQL متصل به درگاه پرداخت.',
        ],
        results: [
          { value: '۴', label: 'حوزهٔ خدمت در صفحهٔ اصلی: تاکسی، خرید، غذا و نظافت' },
          { value: 'اپ + PWA', label: 'اپلیکیشن موبایل و نسخهٔ وب از یک تیم محصول' },
          { value: '۱', label: 'کیف پول برای پاداش نقدی و امتیاز، با تسویه به حساب بانکی' },
        ],
        outcome: 'کاربران پیشنهادها را مقایسه می‌کنند، از سفارش‌های خودشان و دوستانشان پاداش نقدی می‌گیرند و آن را به حساب بانکی‌شان منتقل می‌کنند. تصاویر از طراحی رابط کاربری اپ هستند.',
      },
    },
  },
  {
    slug: 'groundline',
    year: '2026',
    url: 'https://groundline.parsianitco.com/',
    images: ['/portfoliop/groundline/groundline-chat.svg'],
    tech: ['WhatsApp Business', 'Instagram DMs', 'Website chat widget', 'Excel / Google Sheets', 'Store product feeds'],
    services: ['ai-agent-development'],
    copy: {
      en: {
        name: 'Groundline',
        metaTitle: 'Groundline: AI Sales Agent for WhatsApp & Instagram',
        metaDesc: 'Groundline is our AI sales agent for WhatsApp, Instagram and web chat. It answers in English and Arabic, quotes only from your price list and hands off hot leads.',
        h1: 'Groundline: an AI sales agent that only quotes your real prices',
        client: 'Our own product, for retailers and agencies (white-label), live at groundline.parsianitco.com',
        summary: 'Groundline answers WhatsApp, Instagram and website leads in seconds, in English and Arabic. Every price, size and stock answer comes from the seller’s own price list, so the agent cannot invent a price, and a price change takes effect as soon as the sheet is updated.',
        challenge: 'Generic chatbots reply fast but make things up: wrong prices, discounts nobody approved, stock that does not exist. Sellers in the Gulf also need Arabic and English in the same inbox, and agencies want to offer this to their clients under their own brand.',
        approach: [
          'Grounded answers: the agent reads the catalogue from Excel, Google Sheets or a store product feed, and offers the closest match when an item is missing.',
          'Knows when to hand over: discounts, complaints and unclear questions go to a salesperson with the full chat history, and hot leads are tagged.',
          'Private by design: each business gets its own workspace, and catalogues and conversations are not shared with other clients or used to train public models.',
          'White-label for agencies: own logo, colours and domain, a partner dashboard across client workspaces, and a flat fee per workspace.',
        ],
        results: [
          { value: '~2 weeks', label: 'from price list to a live agent' },
          { value: '3', label: 'channels: WhatsApp, Instagram and web chat' },
          { value: 'EN + AR', label: 'languages, with Persian on the Scale plan' },
        ],
        outcome: 'Leads get a correct answer in seconds, at any hour, and the sales team only steps in where a person adds value. Pilot places open from January, with a reduced setup fee.',
      },
      ar: {
        name: 'Groundline',
        metaTitle: 'Groundline: وكيل مبيعات ذكي لواتساب وإنستغرام',
        metaDesc: 'Groundline وكيل مبيعات بالذكاء الاصطناعي لواتساب وإنستغرام ودردشة الموقع، يرد بالعربية والإنجليزية ويعتمد على قائمة أسعارك فقط ويحوّل العملاء الجادين لفريقك.',
        h1: 'Groundline: وكيل مبيعات ذكي لا يذكر إلا أسعارك الحقيقية',
        client: 'منتجنا الخاص، للمتاجر والوكالات (بعلامتك التجارية)، متاح على groundline.parsianitco.com',
        summary: 'يرد Groundline على عملاء واتساب وإنستغرام والموقع خلال ثوانٍ، بالعربية والإنجليزية. كل إجابة عن السعر والمقاس والمخزون مأخوذة من قائمة أسعار البائع نفسه، فلا يستطيع الوكيل اختراع سعر، ويُطبَّق أي تغيير في السعر فور تحديث الجدول.',
        challenge: 'روبوتات الدردشة العامة سريعة لكنها تختلق الإجابات: أسعار خاطئة وخصومات لم يوافق عليها أحد ومخزون غير موجود. ويحتاج البائعون في الخليج إلى العربية والإنجليزية في صندوق واحد، وتريد الوكالات تقديم الخدمة لعملائها بعلامتها التجارية.',
        approach: [
          'إجابات مستندة إلى البيانات: يقرأ الوكيل الكتالوج من Excel أو Google Sheets أو ملف منتجات المتجر، ويقترح أقرب بديل عند عدم توفر المنتج.',
          'يعرف متى يحوّل المحادثة: الخصومات والشكاوى والأسئلة غير الواضحة تذهب إلى موظف المبيعات مع سجل المحادثة كاملًا، ويُوسَم العملاء الجادون.',
          'الخصوصية أولًا: لكل نشاط تجاري مساحة عمل مستقلة، ولا تُشارك الكتالوجات والمحادثات مع عملاء آخرين ولا تُستخدم لتدريب نماذج عامة.',
          'حل بعلامة الوكالة: شعارها وألوانها ونطاقها، ولوحة شركاء لكل مساحات العملاء، ورسوم ثابتة لكل مساحة عمل.',
        ],
        results: [
          { value: 'نحو أسبوعين', label: 'من قائمة الأسعار إلى وكيل يعمل' },
          { value: '3', label: 'قنوات: واتساب وإنستغرام ودردشة الموقع' },
          { value: 'AR + EN', label: 'لغات، والفارسية في باقة Scale' },
        ],
        outcome: 'يحصل العملاء على إجابة صحيحة خلال ثوانٍ وفي أي وقت، ولا يتدخل فريق المبيعات إلا حيث يضيف الإنسان قيمة. تُفتح أماكن التجربة من يناير برسوم إعداد مخفّضة.',
      },
      fa: {
        name: 'Groundline',
        metaTitle: 'Groundline: عامل فروش هوشمند برای واتساپ و اینستاگرام',
        metaDesc: 'Groundline عامل فروش هوش مصنوعی پارسیان آی‌تی برای واتساپ، اینستاگرام و چت سایت است؛ به انگلیسی و عربی جواب می‌دهد و فقط از لیست قیمت شما قیمت می‌دهد.',
        h1: 'Groundline: عامل فروش هوشمندی که فقط قیمت واقعی شما را می‌گوید',
        client: 'محصول خودمان، برای فروشگاه‌ها و آژانس‌ها (با برند خودشان)، روی groundline.parsianitco.com',
        summary: 'Groundline در چند ثانیه به سرنخ‌های واتساپ، اینستاگرام و سایت جواب می‌دهد، به انگلیسی و عربی. هر جواب درباره قیمت، سایز و موجودی از لیست قیمت خود فروشنده می‌آید؛ پس عامل نمی‌تواند قیمت از خودش بسازد و هر تغییر قیمت همان لحظه که شیت به‌روز شود اعمال می‌شود.',
        challenge: 'چت‌بات‌های عمومی سریع جواب می‌دهند اما از خودشان حرف می‌سازند: قیمت اشتباه، تخفیفی که کسی تأیید نکرده و موجودی‌ای که وجود ندارد. فروشنده‌های حاشیه خلیج فارس هم عربی و انگلیسی را در یک صندوق می‌خواهند، و آژانس‌ها می‌خواهند این سرویس را با برند خودشان به مشتری بفروشند.',
        approach: [
          'جواب مستند: عامل کاتالوگ را از Excel، Google Sheets یا فید محصولات فروشگاه می‌خواند و اگر کالایی نبود، نزدیک‌ترین گزینه را پیشنهاد می‌دهد.',
          'می‌داند کی تحویل بدهد: تخفیف، شکایت و سؤال‌های مبهم با کل تاریخچه گفتگو به فروشنده می‌رسد و مشتری‌های داغ برچسب می‌خورند.',
          'حریم خصوصی: هر کسب‌وکار فضای کاری جدا دارد و کاتالوگ و گفتگوها با مشتری دیگری به اشتراک گذاشته نمی‌شوند و برای آموزش مدل‌های عمومی استفاده نمی‌شوند.',
          'وایت‌لیبل برای آژانس‌ها: لوگو، رنگ و دامنه خود آژانس، داشبورد شریک برای همه فضاهای مشتری‌ها، و هزینه ثابت برای هر فضای کاری.',
        ],
        results: [
          { value: 'حدود ۲ هفته', label: 'از لیست قیمت تا عامل فعال' },
          { value: '۳', label: 'کانال: واتساپ، اینستاگرام و چت سایت' },
          { value: 'EN + AR', label: 'زبان، و فارسی در پلن Scale' },
        ],
        outcome: 'مشتری در چند ثانیه و در هر ساعتی جواب درست می‌گیرد و تیم فروش فقط جایی وارد می‌شود که حضور آدم ارزش دارد. ظرفیت پایلوت از ژانویه با هزینه راه‌اندازی کمتر باز می‌شود.',
      },
    },
  },
  {
    slug: 'usedconex',
    year: '2024',
    url: 'https://www.usedconex.com',
    images: ['/portfoliop/usedconex/uc0.webp', '/portfoliop/usedconex/uc1.webp', '/portfoliop/usedconex/uc2.webp'],
    tech: ['Python', 'Google Cloud Run', 'React', 'Messenger API', 'Node.js', 'PostgreSQL', 'React Native'],
    services: ['ai-agent-development', 'crm-development', 'web-development', 'product-management-consulting'],
    copy: {
      en: {
        name: 'UsedConex',
        metaTitle: 'UsedConex Case Study: AI Sales Agent & CRM | Parsian IT',
        metaDesc: 'How Parsian IT built an AI sales agent, admin console and CRM for UsedConex, a US shipping container marketplace: 24/7 sales conversations without human handoff.',
        h1: 'UsedConex: an AI sales agent and CRM for a US container marketplace',
        client: 'Shipping container marketplace, United States',
        summary: 'UsedConex sells new and used shipping containers across the United States, with instant online pricing. We built the AI sales agent that answers buyers on Messenger, the console its operators use, and the CRM and apps behind the sales team.',
        challenge: 'Buyers ask the same detailed questions about sizes, condition, delivery and price, at any hour and in large numbers. The team needed an AI that could hold thousands of concurrent conversations on Facebook Messenger, with full admin visibility and a way to keep improving from operator feedback.',
        approach: [
          'A Python AI agent deployed on Google Cloud Run, connected to the Messenger API and to live pricing.',
          'A React admin console with an Inspector, live Monitoring, Template Management and Feedback loops, so operators see and correct every conversation.',
          'A custom CRM with web and mobile access, so every lead from the agent lands on a customer record the sales team can act on.',
        ],
        results: [
          { value: '24/7', label: 'sales conversations handled by the AI agent' },
          { value: '0', label: 'human handoffs needed for standard inquiries' },
        ],
        outcome: 'The AI handles sales conversations around the clock on its own, while the team focuses on the deals that need a person.',
      },
      ar: {
        name: 'UsedConex',
        metaTitle: 'دراسة حالة UsedConex: وكيل مبيعات ذكي ونظام CRM | بارسيان آي تي',
        metaDesc: 'كيف بنت بارسيان آي تي وكيل مبيعات بالذكاء الاصطناعي ولوحة تحكم ونظام CRM لمنصة UsedConex لبيع الحاويات في أمريكا: محادثات مبيعات على مدار الساعة.',
        h1: 'UsedConex: وكيل مبيعات ذكي ونظام CRM لسوق حاويات أمريكي',
        client: 'سوق حاويات الشحن، الولايات المتحدة',
        summary: 'تبيع UsedConex حاويات الشحن الجديدة والمستعملة في أنحاء الولايات المتحدة مع تسعير فوري عبر الإنترنت. بنينا وكيل المبيعات الذكي الذي يجيب المشترين على ماسنجر، ولوحة المشغلين، ونظام CRM والتطبيقات التي يعمل بها فريق المبيعات.',
        challenge: 'يطرح المشترون أسئلة متكررة ومفصلة عن المقاسات والحالة والتوصيل والسعر في أي وقت وبأعداد كبيرة. احتاج الفريق إلى ذكاء اصطناعي يدير آلاف المحادثات المتزامنة على ماسنجر، مع رؤية كاملة للإدارة وتحسين مستمر من ملاحظات المشغلين.',
        approach: [
          'وكيل ذكاء اصطناعي بلغة Python على Google Cloud Run، مرتبط بواجهة Messenger وبالتسعير المباشر.',
          'لوحة إدارة React تضم المراجعة والمراقبة المباشرة وإدارة القوالب وحلقات الملاحظات.',
          'نظام CRM مخصص على الويب والجوال، فيصل كل عميل محتمل من الوكيل إلى سجل يتابعه فريق المبيعات.',
        ],
        results: [
          { value: '24/7', label: 'محادثات مبيعات يديرها الوكيل الذكي' },
          { value: '0', label: 'تحويل إلى موظف في الاستفسارات المعتادة' },
        ],
        outcome: 'يدير الذكاء الاصطناعي محادثات المبيعات على مدار الساعة، ويتفرغ الفريق للصفقات التي تحتاج إلى تدخل بشري.',
      },
      fa: {
        name: 'UsedConex',
        metaTitle: 'نمونه‌کار UsedConex: عامل فروش هوشمند و CRM | پارسیان آی‌تی',
        metaDesc: 'پارسیان آی‌تی برای UsedConex، بازار آنلاین کانتینر در آمریکا، عامل فروش هوش مصنوعی، کنسول مدیریت و CRM ساخت: گفتگوی فروش ۲۴ ساعته بدون نیاز به اپراتور.',
        h1: 'UsedConex: عامل فروش هوشمند و CRM برای بازار کانتینر در آمریکا',
        client: 'بازار آنلاین کانتینر، ایالات متحده',
        summary: 'UsedConex کانتینر نو و دست‌دوم را با قیمت‌گذاری آنی در سراسر آمریکا می‌فروشد. عامل فروش هوشمندی که در مسنجر به خریداران جواب می‌دهد، کنسول اپراتورها و CRM و اپ‌های تیم فروش را ساختیم.',
        challenge: 'خریداران در هر ساعتی و به تعداد زیاد سؤال‌های تکراری و دقیقی دربارهٔ اندازه، وضعیت، ارسال و قیمت می‌پرسند. تیم به هوش مصنوعی‌ای نیاز داشت که هزاران گفتگوی هم‌زمان در مسنجر را اداره کند، با دید کامل مدیریتی و یادگیری مداوم از بازخورد اپراتورها.',
        approach: [
          'عامل هوش مصنوعی با Python روی Google Cloud Run، متصل به Messenger API و قیمت‌گذاری زنده.',
          'کنسول مدیریت React با بازرس گفتگو، مانیتورینگ زنده، مدیریت قالب‌ها و چرخهٔ بازخورد.',
          'CRM اختصاصی روی وب و موبایل تا هر سرنخ عامل در پروندهٔ مشتری ثبت و پیگیری شود.',
        ],
        results: [
          { value: '۲۴/۷', label: 'گفتگوی فروش توسط عامل هوشمند' },
          { value: '۰', label: 'نیاز به اپراتور برای استعلام‌های معمول' },
        ],
        outcome: 'هوش مصنوعی گفتگوهای فروش را شبانه‌روز خودش اداره می‌کند و تیم روی معامله‌هایی تمرکز می‌کند که به آدم نیاز دارند.',
      },
    },
  },
  {
    slug: 'ai-agent-console',
    year: '2024',
    url: 'https://smartsales.parsianitco.com',
    images: ['/portfoliop/ai-agent/ai-agent.webp', '/portfoliop/ai-agent/ai-agent2.webp', '/portfoliop/ai-agent/ai-agent3.webp'],
    tech: ['Python', 'Vertex AI', 'React', 'WebSocket', 'Google Cloud'],
    services: ['ai-agent-development', 'product-management-consulting', 'web-development'],
    copy: {
      en: {
        name: 'AI Agent Console',
        metaTitle: 'AI Agent Console Case Study: 40% Fewer AI Errors | Parsian IT',
        metaDesc: 'An operations console to inspect, monitor and improve AI sales agents. Live feeds, a template studio and a feedback classifier cut AI errors by 40% in month one.',
        h1: 'AI Agent Console: 40% fewer AI errors in the first month',
        client: 'AI sales agent platform (our own product, live at smartsales.parsianitco.com)',
        summary: 'Deploying an AI agent is the easy part; keeping it right is the work. AI Agent Console is the operations center we built to manage, inspect and improve AI sales agents in production.',
        challenge: 'Operators needed to see what the AI was saying in real time and correct it, without breaking the agent flow or waiting for developers.',
        approach: [
          'A modular React dashboard fed by WebSockets, so conversations appear live.',
          'Four modules: an Inspector for single conversations, live Monitoring, a Template Studio for approved answers, and a Feedback Classifier.',
          'Operator feedback flows back into the agent, so recurring mistakes are fixed once, not every time.',
        ],
        results: [
          { value: '40%', label: 'lower AI error rate within the first month' },
          { value: '4', label: 'operator modules in one console' },
        ],
        outcome: 'Operators can trust what the agent says, and the agent gets better every week from their corrections.',
      },
      ar: {
        name: 'AI Agent Console',
        metaTitle: 'دراسة حالة AI Agent Console: أخطاء أقل بنسبة 40% | بارسيان آي تي',
        metaDesc: 'مركز عمليات لمراجعة ومراقبة وتحسين وكلاء المبيعات بالذكاء الاصطناعي. خفّضت المراقبة المباشرة وحلقة الملاحظات الأخطاء بنسبة 40% في الشهر الأول.',
        h1: 'AI Agent Console: أخطاء ذكاء اصطناعي أقل بنسبة 40% في الشهر الأول',
        client: 'منصة وكيل مبيعات ذكي (منتجنا، متاح على smartsales.parsianitco.com)',
        summary: 'إطلاق وكيل ذكاء اصطناعي هو الجزء السهل، أما إبقاؤه دقيقًا فهو العمل الحقيقي. AI Agent Console هو مركز العمليات الذي بنيناه لإدارة وكلاء المبيعات ومراجعتهم وتحسينهم أثناء التشغيل.',
        challenge: 'احتاج المشغلون إلى رؤية ما يقوله الذكاء الاصطناعي لحظة بلحظة وتصحيحه، دون إيقاف الوكيل أو انتظار المطورين.',
        approach: [
          'لوحة React معيارية تعمل بـ WebSocket لعرض المحادثات مباشرة.',
          'أربع وحدات: مراجعة المحادثة، والمراقبة المباشرة، واستوديو القوالب، ومصنّف الملاحظات.',
          'تعود ملاحظات المشغلين إلى الوكيل، فيُصلح الخطأ المتكرر مرة واحدة.',
        ],
        results: [
          { value: '40%', label: 'انخفاض في معدل أخطاء الذكاء الاصطناعي خلال الشهر الأول' },
          { value: '4', label: 'وحدات للمشغلين في لوحة واحدة' },
        ],
        outcome: 'يثق المشغلون بما يقوله الوكيل، ويتحسن الوكيل كل أسبوع من تصحيحاتهم.',
      },
      fa: {
        name: 'AI Agent Console',
        metaTitle: 'نمونه‌کار AI Agent Console: کاهش ۴۰٪ خطای هوش مصنوعی | پارسیان آی‌تی',
        metaDesc: 'مرکز عملیات برای بازبینی، پایش و بهبود عامل‌های فروش هوشمند. پایش زنده، استودیو قالب و طبقه‌بند بازخورد خطای هوش مصنوعی را در ماه اول ۴۰٪ کم کرد.',
        h1: 'AI Agent Console: کاهش ۴۰ درصدی خطای هوش مصنوعی در ماه اول',
        client: 'پلتفرم عامل فروش هوشمند (محصول خودمان، روی smartsales.parsianitco.com)',
        summary: 'راه‌اندازی عامل هوشمند بخش ساده است؛ درست نگه داشتنش کار اصلی است. AI Agent Console مرکز عملیاتی است که برای مدیریت، بازبینی و بهبود عامل‌های فروش در محیط واقعی ساختیم.',
        challenge: 'اپراتورها باید لحظه‌به‌لحظه می‌دیدند هوش مصنوعی چه می‌گوید و اصلاحش می‌کردند، بدون اینکه جریان عامل قطع شود یا منتظر برنامه‌نویس بمانند.',
        approach: [
          'داشبورد ماژولار React با WebSocket تا گفتگوها زنده دیده شوند.',
          'چهار ماژول: بازرس گفتگو، مانیتورینگ زنده، استودیو قالب و طبقه‌بند بازخورد.',
          'بازخورد اپراتورها به عامل برمی‌گردد تا خطای تکراری یک بار برای همیشه اصلاح شود.',
        ],
        results: [
          { value: '۴۰٪', label: 'کاهش خطای هوش مصنوعی در ماه اول' },
          { value: '۴', label: 'ماژول اپراتور در یک کنسول' },
        ],
        outcome: 'اپراتورها به حرف عامل اعتماد دارند و عامل هر هفته با اصلاح‌های آن‌ها بهتر می‌شود.',
      },
    },
  },
  {
    slug: 'italfit',
    year: '2024',
    url: 'https://italfitems.com',
    images: ['/portfoliop/italfit/italfit1.webp', '/portfoliop/italfit/italfit2.webp', '/portfoliop/italfit/home.webp'],
    tech: ['Kotlin', 'Swift', 'Bluetooth LE', 'Web dashboard'],
    services: ['mobile-app-development', 'web-development'],
    copy: {
      en: {
        name: 'ItalFit',
        metaTitle: 'ItalFit Case Study: EMS Fitness App with Bluetooth | Parsian IT',
        metaDesc: 'How Parsian IT built ItalFit, an EMS fitness club management system: iOS and Android apps that control EMS devices over Bluetooth LE, plus a web dashboard.',
        h1: 'ItalFit: an EMS fitness app that controls devices over Bluetooth',
        client: 'EMS fitness clubs and trainers',
        summary: 'ItalFit runs EMS (electrical muscle stimulation) training in fitness clubs. We built the mobile apps that pair with and control the EMS devices, and the web dashboard clubs use to manage members and sessions.',
        challenge: 'Trainers needed reliable device pairing and session tracking on both iOS and Android. A dropped Bluetooth connection in the middle of a session is not acceptable.',
        approach: [
          'Native apps built with Kotlin, with Bluetooth LE integration for stable pairing and device control.',
          'Session tracking for trainers and members, from the first pairing to the end of each workout.',
          'A web dashboard for club management: members, sessions and devices in one place.',
        ],
        results: [
          { value: 'iOS + Android', label: 'apps with Bluetooth LE device control' },
          { value: '1', label: 'web dashboard for running the club' },
        ],
        outcome: 'Stable device control and smoother EMS session workflows for trainers and members.',
      },
      ar: {
        name: 'ItalFit',
        metaTitle: 'دراسة حالة ItalFit: تطبيق لياقة EMS مع البلوتوث | بارسيان آي تي',
        metaDesc: 'كيف بنت بارسيان آي تي نظام ItalFit لإدارة نوادي EMS: تطبيقات iOS وAndroid تتحكم بأجهزة EMS عبر البلوتوث، ولوحة ويب لإدارة النادي.',
        h1: 'ItalFit: تطبيق لياقة EMS يتحكم بالأجهزة عبر البلوتوث',
        client: 'نوادي ومدربو تدريب EMS',
        summary: 'يدير ItalFit تدريبات EMS (التحفيز الكهربائي للعضلات) في النوادي. بنينا تطبيقات الجوال التي تتصل بأجهزة EMS وتتحكم بها، ولوحة الويب التي تدير بها النوادي الأعضاء والجلسات.',
        challenge: 'احتاج المدربون إلى اقتران مستقر بالأجهزة وتتبع للجلسات على iOS وAndroid، فانقطاع البلوتوث أثناء الجلسة غير مقبول.',
        approach: [
          'تطبيقات أصلية بـ Kotlin مع ربط Bluetooth LE لاقتران وتحكم مستقر.',
          'تتبع الجلسات للمدربين والأعضاء من أول اقتران حتى نهاية التمرين.',
          'لوحة ويب لإدارة النادي: الأعضاء والجلسات والأجهزة في مكان واحد.',
        ],
        results: [
          { value: 'iOS + Android', label: 'تطبيقات تتحكم بالأجهزة عبر Bluetooth LE' },
          { value: '1', label: 'لوحة ويب لإدارة النادي' },
        ],
        outcome: 'تحكم مستقر بالأجهزة وسير عمل أسهل لجلسات EMS للمدربين والأعضاء.',
      },
      fa: {
        name: 'ItalFit',
        metaTitle: 'نمونه‌کار ItalFit: اپ باشگاه EMS با کنترل بلوتوث | پارسیان آی‌تی',
        metaDesc: 'پارسیان آی‌تی سیستم مدیریت باشگاه EMS ایتال‌فیت را ساخت: اپ iOS و اندروید که دستگاه EMS را با بلوتوث کنترل می‌کند، به‌همراه داشبورد وب.',
        h1: 'ItalFit: اپ باشگاه EMS که دستگاه را با بلوتوث کنترل می‌کند',
        client: 'باشگاه‌ها و مربیان تمرین EMS',
        summary: 'ItalFit تمرین EMS (تحریک الکتریکی عضلات) را در باشگاه‌ها اداره می‌کند. اپ‌های موبایلی که به دستگاه‌های EMS وصل می‌شوند و کنترلشان می‌کنند و داشبورد وب مدیریت اعضا و جلسات را ساختیم.',
        challenge: 'مربیان به اتصال پایدار دستگاه و ثبت جلسه در iOS و اندروید نیاز داشتند؛ قطع شدن بلوتوث وسط جلسه پذیرفتنی نیست.',
        approach: [
          'اپ نیتیو با Kotlin و اتصال Bluetooth LE برای جفت‌شدن و کنترل پایدار دستگاه.',
          'ثبت جلسه برای مربی و عضو، از اولین اتصال تا پایان تمرین.',
          'داشبورد وب برای مدیریت باشگاه: اعضا، جلسات و دستگاه‌ها در یک جا.',
        ],
        results: [
          { value: 'iOS + Android', label: 'اپ با کنترل دستگاه از طریق Bluetooth LE' },
          { value: '۱', label: 'داشبورد وب برای مدیریت باشگاه' },
        ],
        outcome: 'کنترل پایدار دستگاه و جریان کاری روان‌تر جلسات EMS برای مربیان و اعضا.',
      },
    },
  },
  {
    slug: 'taskytalk',
    year: '2023',
    url: 'https://www.taskytalk.com',
    images: ['/portfoliop/taskytalk/taskytalk.webp', '/portfoliop/taskytalk/taskytalk2.webp', '/portfoliop/taskytalk/taskytalk3.webp'],
    tech: ['React Native', 'CRDT', 'Event-driven architecture', 'Rich-text editor'],
    services: ['mobile-app-development', 'crm-development', 'web-development'],
    copy: {
      en: {
        name: 'TaskyTalk',
        metaTitle: 'TaskyTalk Case Study: Tasks and Team Chat in One App | Parsian IT',
        metaDesc: 'How Parsian IT built TaskyTalk, real-time task management fused with team chat: CRDT sync, a custom editor and thread-to-task. Adopted by 12 product teams in beta.',
        h1: 'TaskyTalk: tasks and team chat in one real-time workspace',
        client: 'Team collaboration SaaS and mobile CRM',
        summary: 'TaskyTalk brings task management and team communication into a single workspace, on web and mobile, so a conversation can become a task without leaving the thread.',
        challenge: 'Teams were switching between five tools to discuss work, assign it and track it. Context got lost at every switch.',
        approach: [
          'An event-driven architecture with CRDT-based sync, so edits from many people merge in real time.',
          'A custom rich-text editor shared by chat and tasks.',
          'Thread-to-task conversion: turn any message into an assigned, tracked task.',
        ],
        results: [
          { value: '12', label: 'product teams adopted it during beta' },
          { value: '5 → 1', label: 'tools replaced by one workspace' },
        ],
        outcome: 'Teams discuss, assign and track work in one place, without losing context between tools.',
      },
      ar: {
        name: 'TaskyTalk',
        metaTitle: 'دراسة حالة TaskyTalk: المهام ومحادثة الفريق في تطبيق واحد | بارسيان آي تي',
        metaDesc: 'كيف بنت بارسيان آي تي TaskyTalk لإدارة المهام مع محادثة الفريق لحظيًا: مزامنة CRDT ومحرر مخصص وتحويل الرسالة إلى مهمة. اعتمده 12 فريق منتج في النسخة التجريبية.',
        h1: 'TaskyTalk: المهام ومحادثة الفريق في مساحة عمل لحظية واحدة',
        client: 'منصة تعاون للفرق وتطبيق CRM للجوال',
        summary: 'يجمع TaskyTalk إدارة المهام وتواصل الفريق في مساحة عمل واحدة على الويب والجوال، فتتحول المحادثة إلى مهمة دون مغادرة السلسلة.',
        challenge: 'كانت الفرق تتنقل بين خمس أدوات لمناقشة العمل وتوزيعه ومتابعته، ويضيع السياق مع كل انتقال.',
        approach: [
          'بنية موجهة بالأحداث مع مزامنة CRDT لدمج تعديلات الجميع لحظيًا.',
          'محرر نصوص غني مخصص مشترك بين المحادثة والمهام.',
          'تحويل أي رسالة إلى مهمة مسندة ومتابَعة.',
        ],
        results: [
          { value: '12', label: 'فريق منتج اعتمده في النسخة التجريبية' },
          { value: '5 → 1', label: 'أدوات استُبدلت بمساحة عمل واحدة' },
        ],
        outcome: 'تناقش الفرق العمل وتوزعه وتتابعه في مكان واحد دون فقدان السياق.',
      },
      fa: {
        name: 'TaskyTalk',
        metaTitle: 'نمونه‌کار TaskyTalk: مدیریت وظایف و چت تیمی در یک اپ | پارسیان آی‌تی',
        metaDesc: 'پارسیان آی‌تی TaskyTalk را ساخت: مدیریت وظایف و گفتگوی تیمی بلادرنگ با همگام‌سازی CRDT، ویرایشگر اختصاصی و تبدیل پیام به وظیفه. پذیرش ۱۲ تیم محصول در بتا.',
        h1: 'TaskyTalk: وظایف و گفتگوی تیمی در یک فضای کاری بلادرنگ',
        client: 'پلتفرم همکاری تیمی و CRM موبایل',
        summary: 'TaskyTalk مدیریت وظایف و ارتباط تیمی را روی وب و موبایل در یک فضای کاری جمع می‌کند تا هر گفتگو بدون ترک رشته به وظیفه تبدیل شود.',
        challenge: 'تیم‌ها برای گفتگو، تقسیم و پیگیری کار بین پنج ابزار جابه‌جا می‌شدند و در هر جابه‌جایی بخشی از زمینهٔ کار گم می‌شد.',
        approach: [
          'معماری رویدادمحور با همگام‌سازی CRDT تا ویرایش هم‌زمان چند نفر بلادرنگ ادغام شود.',
          'ویرایشگر متن غنی اختصاصی، مشترک بین گفتگو و وظایف.',
          'تبدیل هر پیام به وظیفهٔ واگذارشده و قابل‌پیگیری.',
        ],
        results: [
          { value: '۱۲', label: 'تیم محصول در دورهٔ بتا از آن استفاده کردند' },
          { value: '۵ → ۱', label: 'ابزار جایگزین‌شده با یک فضای کاری' },
        ],
        outcome: 'تیم‌ها کار را در یک جا گفتگو، تقسیم و پیگیری می‌کنند، بدون گم شدن زمینه بین ابزارها.',
      },
    },
  },
  {
    slug: 'haram-nama',
    year: '2026',
    images: ['/portfoliop/haramnama/dashboard.webp', '/portfoliop/haramnama/customer-panel.webp', '/portfoliop/haramnama/menu.webp'],
    phoneShots: true,
    tech: ['React', 'FastAPI'],
    services: ['crm-development', 'web-development', 'product-management-consulting'],
    copy: {
      en: {
        name: 'Haram-Nama',
        metaTitle: 'Haram-Nama Case Study: CRM with Customer Portal and Ledger | Parsian IT',
        metaDesc: 'How Parsian IT built Haram-Nama, a CRM and sales system with invoices, pre-orders, a customer ledger, cheque tracking, role-based access and a portal.',
        h1: 'Haram-Nama: a CRM and sales system with its own customer portal',
        client: 'Sales teams that work with many customers and suppliers',
        summary: 'Haram-Nama is a CRM and sales management system for tracking customers and suppliers. Staff manage invoices, pre-orders, products and prices in one admin panel, and customers get their own portal to check their account and place pre-orders.',
        challenge: 'Invoices, pre-orders, product lists and prices lived in different places, and nobody could see at a glance where each account stood. The business needed one panel for all of it, with a clear ledger for every customer and supplier, cheque tracking and reminders for incoming and outgoing payments.',
        approach: [
          'One admin panel for invoices, pre-orders, products and prices, built with React on a FastAPI backend.',
          'A ledger for every account, with cheque tracking and reminders for payments due in and out.',
          'Role-based access, so each staff member sees and edits only what their role allows.',
          'A separate customer portal where customers see their own account status and submit pre-orders.',
        ],
        results: [
          { value: '2', label: 'panels: one for staff, one for customers' },
          { value: '1', label: 'ledger per customer and supplier, with cheque tracking' },
        ],
        outcome: 'Sales staff and customers see the same account status in one place, and access is set per role. Screens shown use sample data.',
      },
      ar: {
        name: 'حرم‌نما',
        metaTitle: 'دراسة حالة حرم‌نما: نظام CRM مع بوابة عملاء ودفتر حسابات | بارسيان آي تي',
        metaDesc: 'كيف بنت بارسيان آي تي نظام حرم‌نما لإدارة علاقات العملاء والمبيعات: فواتير وطلبات مسبقة ودفتر حساب وتتبع الشيكات وصلاحيات حسب الدور وبوابة للعملاء.',
        h1: 'حرم‌نما: نظام CRM ومبيعات مع بوابة خاصة للعملاء',
        client: 'فرق المبيعات التي تتعامل مع عملاء وموردين كثيرين',
        summary: 'حرم‌نما نظام لإدارة علاقات العملاء والمبيعات يتتبع العملاء والموردين. يدير الموظفون الفواتير والطلبات المسبقة والمنتجات والأسعار من لوحة إدارة واحدة، ولدى العملاء بوابة خاصة لمتابعة حساباتهم وتقديم الطلبات المسبقة.',
        challenge: 'كانت الفواتير والطلبات المسبقة وقوائم المنتجات والأسعار موزعة في أماكن مختلفة، ولم يكن أحد يرى وضع كل حساب بسرعة. احتاج العمل إلى لوحة واحدة لكل ذلك، مع دفتر حساب واضح لكل عميل ومورد، وتتبع للشيكات وتذكيرات للمقبوضات والمدفوعات.',
        approach: [
          'لوحة إدارة واحدة للفواتير والطلبات المسبقة والمنتجات والأسعار، مبنية بـ React على خادم FastAPI.',
          'دفتر حساب لكل طرف، مع تتبع الشيكات وتذكيرات بالمبالغ المستحقة قبضًا ودفعًا.',
          'صلاحيات حسب الدور، فيرى كل موظف ويعدّل ما يسمح به دوره فقط.',
          'بوابة منفصلة يرى فيها العملاء وضع حساباتهم ويقدمون طلباتهم المسبقة.',
        ],
        results: [
          { value: '2', label: 'لوحتان: واحدة للموظفين وأخرى للعملاء' },
          { value: '1', label: 'دفتر حساب لكل عميل ومورد مع تتبع الشيكات' },
        ],
        outcome: 'يرى موظفو المبيعات والعملاء وضع الحساب نفسه في مكان واحد، وتُضبط الصلاحيات حسب الدور. البيانات المعروضة في الصور نموذجية.',
      },
      fa: {
        name: 'حرم‌نما',
        metaTitle: 'نمونه‌کار حرم‌نما: CRM با پنل مشتری و دفتر حساب | پارسیان آی‌تی',
        metaDesc: 'پارسیان آی‌تی سامانه CRM و مدیریت فروش حرم‌نما را ساخت: فاکتور، پیش‌سفارش، دفتر حساب، پیگیری چک، دسترسی بر اساس نقش و پنل اختصاصی مشتری.',
        h1: 'حرم‌نما: سامانه CRM و فروش با پنل اختصاصی مشتری',
        client: 'تیم‌های فروشی که با مشتریان و تأمین‌کنندگان زیادی کار می‌کنند',
        summary: 'حرم‌نما سامانه CRM و مدیریت فروش برای پیگیری مشتریان و تأمین‌کنندگان است. کارکنان فاکتورها، پیش‌سفارش‌ها، کالاها و قیمت‌ها را در یک پنل مدیریتی اداره می‌کنند و مشتریان پنل خودشان را برای دیدن وضعیت حساب و ثبت پیش‌سفارش دارند.',
        challenge: 'فاکتورها، پیش‌سفارش‌ها، فهرست کالاها و قیمت‌ها در جاهای مختلف بود و کسی نمی‌توانست وضعیت هر طرف حساب را سریع ببیند. کسب‌وکار به یک پنل برای همه‌ی این‌ها نیاز داشت، با دفتر حساب روشن برای هر مشتری و تأمین‌کننده، پیگیری چک و یادآور دریافت و پرداخت.',
        approach: [
          'یک پنل مدیریتی برای فاکتور، پیش‌سفارش، کالا و قیمت، ساخته‌شده با React روی بک‌اند FastAPI.',
          'دفتر حساب برای هر طرف حساب، با پیگیری چک و یادآور مبالغ دریافتنی و پرداختنی.',
          'دسترسی بر اساس نقش، تا هر کارمند فقط آنچه نقشش اجازه می‌دهد را ببیند و ویرایش کند.',
          'پنل جداگانه‌ی مشتری برای دیدن وضعیت حساب و ثبت پیش‌سفارش.',
        ],
        results: [
          { value: '۲', label: 'پنل: یکی برای کارکنان، یکی برای مشتریان' },
          { value: '۱', label: 'دفتر حساب برای هر مشتری و تأمین‌کننده، با پیگیری چک' },
        ],
        outcome: 'کارکنان فروش و مشتریان وضعیت حساب را در یک جا می‌بینند و دسترسی‌ها بر اساس نقش تنظیم می‌شود. داده‌های نمایش‌داده‌شده در تصاویر نمونه هستند.',
      },
    },
  },
    {
      "slug": "mehr-app",
      "year": "2023",
      "images": [
        "/portfoliop/mehr/meh1.webp",
        "/portfoliop/mehr/meh2.webp",
        "/portfoliop/mehr/meh3.webp"
      ],
      "phoneShots": true,
      "tech": [
        "React Native",
        "Next.js"
      ],
      "services": [
        "crm-development",
        "mobile-app-development"
      ],
      "copy": {
        "en": {
          "name": "Mehr App",
          "metaTitle": "Mehr App Case Study: B2B CRM and Subscription App | Parsian IT",
          "metaDesc": "How Parsian IT built Mehr App: a custom B2B CRM admin panel and a React Native subscription app with gold, silver and bronze plans, adopted by 3 enterprise clients.",
          "h1": "Mehr App: a B2B CRM with a subscription app for customers",
          "client": "B2B companies selling subscription plans",
          "summary": "Mehr App combines a custom CRM for B2B sales teams with a mobile app where customers subscribe to gold, silver and bronze plans. Staff manage customers and plans in a web panel, and customers manage their subscription in the app.",
          "challenge": "Global CRMs are built for left-to-right languages and US dollars. The teams needed a right-to-left, Persian-first CRM that followed their own sales pipeline and connected directly to the subscription plans their customers buy.",
          "approach": [
            "A web admin panel built with Next.js: customers, pipeline and subscription plans in one place.",
            "A React Native app for customers to choose a gold, silver or bronze plan and manage their subscription.",
            "A right-to-left interface with the Jalali calendar, built for the way the teams actually sell."
          ],
          "results": [
            {
              "value": "3",
              "label": "enterprise clients adopted the CRM"
            },
            {
              "value": "2",
              "label": "products: a web panel for staff and an app for customers"
            }
          ],
          "outcome": "Sales teams run their pipeline and subscription customers from one system, and customers manage their plans from their phones."
        },
        "ar": {
          "name": "Mehr App",
          "metaTitle": "دراسة حالة Mehr App: نظام CRM للشركات وتطبيق اشتراكات | بارسيان آي تي",
          "metaDesc": "كيف بنت بارسيان آي تي Mehr App: لوحة CRM مخصصة لشركات B2B وتطبيق React Native للاشتراكات بباقات ذهبية وفضية وبرونزية، اعتمدها 3 عملاء مؤسسيين.",
          "h1": "Mehr App: نظام CRM للشركات مع تطبيق اشتراكات للعملاء",
          "client": "شركات B2B تبيع باقات اشتراك",
          "summary": "يجمع Mehr App بين نظام CRM مخصص لفرق مبيعات الشركات وتطبيق جوال يشترك فيه العملاء بباقات ذهبية وفضية وبرونزية. يدير الموظفون العملاء والباقات من لوحة ويب، ويدير العملاء اشتراكاتهم من التطبيق.",
          "challenge": "أنظمة CRM العالمية مصممة للغات من اليسار إلى اليمين وللدولار الأمريكي. احتاجت الفرق إلى نظام يدعم الكتابة من اليمين إلى اليسار ويتبع مسار مبيعاتها، ويرتبط مباشرة بباقات الاشتراك التي يشتريها العملاء.",
          "approach": [
            "لوحة إدارة ويب مبنية بـ Next.js: العملاء ومسار المبيعات وباقات الاشتراك في مكان واحد.",
            "تطبيق React Native يختار فيه العميل الباقة الذهبية أو الفضية أو البرونزية ويدير اشتراكه.",
            "واجهة من اليمين إلى اليسار مع التقويم الهجري الشمسي، مبنية على طريقة عمل الفرق في البيع."
          ],
          "results": [
            {
              "value": "3",
              "label": "عملاء مؤسسيين اعتمدوا النظام"
            },
            {
              "value": "2",
              "label": "منتجان: لوحة ويب للموظفين وتطبيق للعملاء"
            }
          ],
          "outcome": "تدير فرق المبيعات مسارها وعملاء الاشتراكات من نظام واحد، ويدير العملاء باقاتهم من هواتفهم."
        },
        "fa": {
          "name": "Mehr App",
          "metaTitle": "نمونه‌کار Mehr App: CRM سازمانی و اپ اشتراک | پارسیان آی‌تی",
          "metaDesc": "پارسیان آی‌تی Mehr App را ساخت: پنل CRM اختصاصی B2B و اپ React Native اشتراک با پلن‌های طلایی، نقره‌ای و برنزی که ۳ مشتری سازمانی از آن استفاده می‌کنند.",
          "h1": "Mehr App: CRM سازمانی همراه اپ اشتراک برای مشتریان",
          "client": "شرکت‌های B2B که پلن اشتراکی می‌فروشند",
          "summary": "Mehr App یک CRM اختصاصی برای تیم‌های فروش B2B را با اپ موبایلی ترکیب می‌کند که مشتریان در آن پلن طلایی، نقره‌ای یا برنزی می‌خرند. کارکنان مشتریان و پلن‌ها را در پنل وب مدیریت می‌کنند و مشتریان اشتراکشان را در اپ.",
          "challenge": "CRMهای جهانی چپ‌به‌راست و دلاری هستند. تیم‌ها به CRM فارسی‌محور و راست‌به‌چپ نیاز داشتند که مسیر فروش خودشان را دنبال کند و مستقیم به پلن‌های اشتراکی مشتریان وصل باشد.",
          "approach": [
            "پنل مدیریتی وب با Next.js: مشتریان، مسیر فروش و پلن‌های اشتراک در یک جا.",
            "اپ React Native برای انتخاب پلن طلایی، نقره‌ای یا برنزی و مدیریت اشتراک.",
            "رابط راست‌به‌چپ با تقویم جلالی، مطابق روش واقعی فروش تیم‌ها."
          ],
          "results": [
            {
              "value": "۳",
              "label": "مشتری سازمانی از CRM استفاده می‌کنند"
            },
            {
              "value": "۲",
              "label": "محصول: پنل وب برای کارکنان و اپ برای مشتریان"
            }
          ],
          "outcome": "تیم‌های فروش مسیر فروش و مشتریان اشتراکی را از یک سیستم اداره می‌کنند و مشتریان پلنشان را از گوشی مدیریت می‌کنند."
        }
      }
    },
    {
      "slug": "avaedugroup",
      "year": "2024",
      "images": [
        "/portfoliop/ava/ava1.webp",
        "/portfoliop/ava/ava2.webp",
        "/portfoliop/ava/ava3.webp"
      ],
      "phoneShots": true,
      "tech": [
        "React.js",
        "React Native"
      ],
      "services": [
        "web-development",
        "mobile-app-development"
      ],
      "copy": {
        "en": {
          "name": "AvaEduGroup",
          "metaTitle": "AvaEduGroup Case Study: LMS and Learning App for 12,000 Students | Parsian IT",
          "metaDesc": "How Parsian IT built AvaEduGroup: an LMS for a chain of educational institutes with 12,000 students, plus online courses and podcasts on web and mobile.",
          "h1": "AvaEduGroup: one learning platform for a chain of institutes",
          "client": "A chain of educational institutes",
          "summary": "AvaEduGroup runs a chain of educational institutes and offers online learning, including psychology courses and podcasts. We built the learning platform that serves its students on the web and in a mobile app.",
          "challenge": "The institutes needed one platform for about 12,000 students across their branches, where students could take courses, listen to podcasts and follow their progress, instead of a mix of separate tools.",
          "approach": [
            "A learning management system for courses, students and branches, built with React.js.",
            "A React Native app so students can take courses and listen to podcasts on their phones.",
            "Online courses, including psychology courses, and a podcast library in the same account."
          ],
          "results": [
            {
              "value": "12,000",
              "label": "students on one platform"
            },
            {
              "value": "Web + app",
              "label": "learning on desktop and mobile"
            }
          ],
          "outcome": "Students across the chain learn on one platform, on the web or in the app, and the institutes manage courses in one place."
        },
        "ar": {
          "name": "AvaEduGroup",
          "metaTitle": "دراسة حالة AvaEduGroup: منصة تعلم لـ 12,000 طالب | بارسيان آي تي",
          "metaDesc": "كيف بنت بارسيان آي تي منصة AvaEduGroup: نظام إدارة تعلم لسلسلة معاهد تعليمية تضم 12,000 طالب، مع دورات وبودكاست على الويب والجوال.",
          "h1": "AvaEduGroup: منصة تعلم واحدة لسلسلة معاهد",
          "client": "سلسلة معاهد تعليمية",
          "summary": "تدير AvaEduGroup سلسلة معاهد تعليمية وتقدم تعلمًا عبر الإنترنت يشمل دورات في علم النفس وبودكاست. بنينا منصة التعلم التي تخدم طلابها على الويب وفي تطبيق الجوال.",
          "challenge": "احتاجت المعاهد إلى منصة واحدة لنحو 12,000 طالب في فروعها، يتابع فيها الطلاب الدورات ويستمعون إلى البودكاست ويتابعون تقدمهم، بدلًا من أدوات متفرقة.",
          "approach": [
            "نظام إدارة تعلم للدورات والطلاب والفروع، مبني بـ React.js.",
            "تطبيق React Native ليتابع الطلاب الدورات ويستمعوا إلى البودكاست من هواتفهم.",
            "دورات عبر الإنترنت منها دورات علم النفس، ومكتبة بودكاست في الحساب نفسه."
          ],
          "results": [
            {
              "value": "12,000",
              "label": "طالب على منصة واحدة"
            },
            {
              "value": "ويب + تطبيق",
              "label": "تعلم على الحاسوب والجوال"
            }
          ],
          "outcome": "يتعلم الطلاب في كل فروع السلسلة على منصة واحدة، على الويب أو في التطبيق، وتدير المعاهد الدورات من مكان واحد."
        },
        "fa": {
          "name": "AvaEduGroup",
          "metaTitle": "نمونه‌کار AvaEduGroup: سامانه آموزشی برای ۱۲ هزار دانشجو | پارسیان آی‌تی",
          "metaDesc": "پارسیان آی‌تی پلتفرم آموزشی AvaEduGroup را ساخت: LMS برای زنجیره مؤسسات آموزشی با ۱۲ هزار دانشجو، همراه دوره‌های آنلاین و پادکست در وب و موبایل.",
          "h1": "AvaEduGroup: یک پلتفرم آموزشی برای زنجیره مؤسسات",
          "client": "زنجیره مؤسسات آموزشی",
          "summary": "AvaEduGroup زنجیره‌ای از مؤسسات آموزشی را اداره می‌کند و آموزش آنلاین، از جمله دوره‌های روانشناسی و پادکست، ارائه می‌دهد. پلتفرم آموزشی را ساختیم که در وب و اپ موبایل به دانشجویانش خدمت می‌دهد.",
          "challenge": "مؤسسه‌ها برای حدود ۱۲ هزار دانشجو در شعب مختلف به یک پلتفرم نیاز داشتند تا دانشجو دوره ببیند، پادکست گوش کند و پیشرفتش را دنبال کند، نه مجموعه‌ای از ابزارهای جدا.",
          "approach": [
            "سامانه مدیریت یادگیری برای دوره‌ها، دانشجویان و شعب، با React.js.",
            "اپ React Native برای دیدن دوره‌ها و گوش دادن به پادکست روی گوشی.",
            "دوره‌های آنلاین، از جمله روانشناسی، و کتابخانه پادکست در همان حساب کاربری."
          ],
          "results": [
            {
              "value": "۱۲٬۰۰۰",
              "label": "دانشجو روی یک پلتفرم"
            },
            {
              "value": "وب + اپ",
              "label": "یادگیری روی دسکتاپ و موبایل"
            }
          ],
          "outcome": "دانشجویان همه شعب روی یک پلتفرم، در وب یا اپ، یاد می‌گیرند و مؤسسه‌ها دوره‌ها را از یک جا مدیریت می‌کنند."
        }
      }
    },
    {
      "slug": "hel3y",
      "year": "2023",
      "url": "https://www.hel3y.com",
      "images": [
        "/portfoliop/hel3y/hel3y1.webp",
        "/portfoliop/hel3y/hel3y2.webp",
        "/portfoliop/hel3y/hel3y3.webp"
      ],
      "phoneShots": true,
      "tech": [
        "React.js",
        "React Native"
      ],
      "services": [
        "mobile-app-development",
        "web-development"
      ],
      "copy": {
        "en": {
          "name": "Hel3y",
          "metaTitle": "Hel3y Case Study: Home Medical Services App and Website | Parsian IT",
          "metaDesc": "How Parsian IT built Hel3y, a home medical services platform: a website and a React Native app where patients request care from medical professionals at home.",
          "h1": "Hel3y: home medical services, booked from an app",
          "client": "Home healthcare services",
          "summary": "Hel3y connects patients with medical professionals who provide care at home. We built the website and the mobile app where patients find and request services.",
          "challenge": "Patients need to trust a service before they let it into their home. The product had to look professional and calm, make each service easy to understand, and make requesting care simple on a phone.",
          "approach": [
            "A website built with React.js that explains each home medical service clearly.",
            "A React Native app where patients browse services and request care.",
            "A calm, professional design system with a clear hierarchy, built for trust."
          ],
          "results": [
            {
              "value": "Web + app",
              "label": "for patients to find and request care"
            },
            {
              "value": "Home",
              "label": "medical services delivered where the patient is"
            }
          ],
          "outcome": "Patients can understand and request home medical services from their phone, on a product designed to earn their trust."
        },
        "ar": {
          "name": "Hel3y",
          "metaTitle": "دراسة حالة Hel3y: تطبيق وموقع للخدمات الطبية المنزلية | بارسيان آي تي",
          "metaDesc": "كيف بنت بارسيان آي تي منصة Hel3y للخدمات الطبية المنزلية: موقع وتطبيق React Native يطلب منه المرضى الرعاية في المنزل.",
          "h1": "Hel3y: خدمات طبية منزلية تُطلب من التطبيق",
          "client": "خدمات الرعاية الصحية المنزلية",
          "summary": "تربط Hel3y المرضى بمختصين طبيين يقدمون الرعاية في المنزل. بنينا الموقع وتطبيق الجوال اللذين يجد فيهما المرضى الخدمات ويطلبونها.",
          "challenge": "يحتاج المريض إلى الثقة بالخدمة قبل أن يسمح لها بدخول منزله. كان على المنتج أن يبدو احترافيًا وهادئًا، وأن يشرح كل خدمة بوضوح، وأن يجعل طلب الرعاية سهلًا من الهاتف.",
          "approach": [
            "موقع مبني بـ React.js يشرح كل خدمة طبية منزلية بوضوح.",
            "تطبيق React Native يتصفح فيه المرضى الخدمات ويطلبون الرعاية.",
            "نظام تصميم هادئ واحترافي بتسلسل واضح يبني الثقة."
          ],
          "results": [
            {
              "value": "ويب + تطبيق",
              "label": "ليجد المرضى الرعاية ويطلبوها"
            },
            {
              "value": "المنزل",
              "label": "خدمات طبية تصل إلى مكان المريض"
            }
          ],
          "outcome": "يفهم المرضى الخدمات الطبية المنزلية ويطلبونها من هواتفهم، في منتج مصمم لكسب ثقتهم."
        },
        "fa": {
          "name": "Hel3y",
          "metaTitle": "نمونه‌کار Hel3y: اپ و سایت خدمات پزشکی در منزل | پارسیان آی‌تی",
          "metaDesc": "پارسیان آی‌تی پلتفرم خدمات پزشکی در منزل Hel3y را ساخت: وب‌سایت و اپ React Native که بیمار از آن خدمات درمانی در منزل درخواست می‌کند.",
          "h1": "Hel3y: خدمات پزشکی در منزل، با درخواست از اپ",
          "client": "خدمات درمانی در منزل",
          "summary": "Hel3y بیماران را به کادر درمانی‌ای وصل می‌کند که در منزل خدمات می‌دهند. وب‌سایت و اپ موبایلی را ساختیم که بیماران در آن خدمات را پیدا و درخواست می‌کنند.",
          "challenge": "بیمار باید پیش از اینکه خدمتی را به خانه‌اش راه بدهد به آن اعتماد کند. محصول باید حرفه‌ای و آرام به نظر می‌رسید، هر خدمت را روشن توضیح می‌داد و درخواست خدمت را روی گوشی ساده می‌کرد.",
          "approach": [
            "وب‌سایت با React.js که هر خدمت پزشکی در منزل را روشن توضیح می‌دهد.",
            "اپ React Native برای مرور خدمات و ثبت درخواست.",
            "سیستم طراحی آرام و حرفه‌ای با سلسله‌مراتب روشن، برای جلب اعتماد."
          ],
          "results": [
            {
              "value": "وب + اپ",
              "label": "برای پیدا کردن و درخواست خدمت"
            },
            {
              "value": "منزل",
              "label": "خدمات پزشکی در محل بیمار"
            }
          ],
          "outcome": "بیماران خدمات پزشکی در منزل را از گوشی‌شان می‌فهمند و درخواست می‌کنند، در محصولی که برای جلب اعتماد طراحی شده است."
        }
      }
    },
    {
      "slug": "shindokht",
      "year": "2024",
      "url": "https://www.shiindokht.com",
      "images": [
        "/portfoliop/shiindokht/shindokht1.webp",
        "/portfoliop/shiindokht/shindokht2.webp",
        "/portfoliop/shiindokht/shindokht3.webp"
      ],
      "tech": [
        "WordPress",
        "WooCommerce",
        "RTL"
      ],
      "services": [
        "web-development",
        "seo-services"
      ],
      "copy": {
        "en": {
          "name": "Shindokht",
          "metaTitle": "Shindokht Case Study: Premium Women's Fashion WooCommerce Store | Parsian IT",
          "metaDesc": "How Parsian IT built Shindokht, a premium women's fashion store on WordPress and WooCommerce: a curated, fast, right-to-left shopping experience with local payments.",
          "h1": "Shindokht: a premium women's fashion store on WooCommerce",
          "client": "Women's fashion brand",
          "summary": "Shindokht sells women's clothing online. We built its store on WordPress and WooCommerce, designed to feel like a premium fashion brand rather than a crowded marketplace.",
          "challenge": "The brand wanted shoppers to feel the quality of the clothes online: clean product pages, easy filtering and a smooth checkout, all in a right-to-left layout and with local payment gateways.",
          "approach": [
            "A custom WooCommerce store with a clean, curated design that puts the products first.",
            "Product filters and collection pages that make browsing fast on mobile and desktop.",
            "A right-to-left layout and local payment gateways for a smooth checkout."
          ],
          "results": [
            {
              "value": "Mobile + desktop",
              "label": "fast browsing and checkout on every screen"
            },
            {
              "value": "RTL",
              "label": "shopping experience built for Persian-speaking customers"
            }
          ],
          "outcome": "A premium online store that reflects the brand, from browsing collections to checkout."
        },
        "ar": {
          "name": "Shindokht",
          "metaTitle": "دراسة حالة Shindokht: متجر أزياء نسائية فاخر على WooCommerce | بارسيان آي تي",
          "metaDesc": "كيف بنت بارسيان آي تي متجر Shindokht للأزياء النسائية على ووردبريس وWooCommerce: تجربة تسوق منسقة وسريعة من اليمين إلى اليسار مع بوابات دفع محلية.",
          "h1": "Shindokht: متجر أزياء نسائية فاخر على WooCommerce",
          "client": "علامة أزياء نسائية",
          "summary": "تبيع Shindokht الملابس النسائية عبر الإنترنت. بنينا متجرها على ووردبريس وWooCommerce بتصميم يعطي إحساس علامة أزياء فاخرة لا سوق مزدحم.",
          "challenge": "أرادت العلامة أن يشعر المتسوق بجودة الملابس عبر الإنترنت: صفحات منتجات نظيفة وتصفية سهلة ودفع سلس، في تصميم من اليمين إلى اليسار مع بوابات دفع محلية.",
          "approach": [
            "متجر WooCommerce مخصص بتصميم نظيف ومنسق يضع المنتجات في المقدمة.",
            "مرشحات المنتجات وصفحات المجموعات لتصفح سريع على الجوال والحاسوب.",
            "تصميم من اليمين إلى اليسار وبوابات دفع محلية لدفع سلس."
          ],
          "results": [
            {
              "value": "الجوال + الحاسوب",
              "label": "تصفح ودفع سريعان على كل شاشة"
            },
            {
              "value": "RTL",
              "label": "تجربة تسوق لعملاء يتحدثون الفارسية"
            }
          ],
          "outcome": "متجر إلكتروني فاخر يعكس العلامة، من تصفح المجموعات حتى الدفع."
        },
        "fa": {
          "name": "Shindokht",
          "metaTitle": "نمونه‌کار شین‌دخت: فروشگاه پوشاک زنانه پریمیوم با ووکامرس | پارسیان آی‌تی",
          "metaDesc": "پارسیان آی‌تی فروشگاه پوشاک زنانه شین‌دخت را روی وردپرس و ووکامرس ساخت: تجربه خرید شیک، سریع و راست‌به‌چپ با درگاه پرداخت داخلی.",
          "h1": "شین‌دخت: فروشگاه پوشاک زنانه پریمیوم روی ووکامرس",
          "client": "برند پوشاک زنانه",
          "summary": "شین‌دخت پوشاک زنانه را آنلاین می‌فروشد. فروشگاهش را روی وردپرس و ووکامرس ساختیم، با طراحی‌ای که حس برند لوکس پوشاک بدهد، نه بازار شلوغ.",
          "challenge": "برند می‌خواست خریدار کیفیت لباس‌ها را آنلاین حس کند: صفحه محصول تمیز، فیلتر ساده و پرداخت روان، با چیدمان راست‌به‌چپ و درگاه‌های پرداخت داخلی.",
          "approach": [
            "فروشگاه ووکامرس اختصاصی با طراحی تمیز و گزیده که محصول را در مرکز توجه می‌گذارد.",
            "فیلتر محصولات و صفحه کالکشن‌ها برای مرور سریع در موبایل و دسکتاپ.",
            "چیدمان راست‌به‌چپ و درگاه پرداخت داخلی برای پرداخت روان."
          ],
          "results": [
            {
              "value": "موبایل + دسکتاپ",
              "label": "مرور و پرداخت سریع روی هر صفحه‌نمایش"
            },
            {
              "value": "RTL",
              "label": "تجربه خرید برای مشتریان فارسی‌زبان"
            }
          ],
          "outcome": "یک فروشگاه آنلاین پریمیوم که هویت برند را نشان می‌دهد، از مرور کالکشن‌ها تا پرداخت."
        }
      }
    },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
