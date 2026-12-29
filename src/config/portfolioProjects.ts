import { PORTFOLIO } from '@/config/site';
import { type Locale } from '@/lib/i18n';

export type PortfolioCategory =
  | 'All'
  | 'AI'
  | 'Mobile'
  | 'Super App'
  | 'SaaS'
  | 'Web'
  | 'E-comm'
  | 'Platform'
  | 'CRM'
  | 'EdTech'
  | 'Health'
  | 'Media';

export interface PortfolioProjectCopy {
  title: string;
  logline: string;
  challenge: string;
  approach: string;
  outcome: string;
}

export interface PortfolioProject {
  id: string;
  num: string;
  year: string;
  cat: Exclude<PortfolioCategory, 'All'>;
  accent: string;
  tags: string[];
  tech: string[];
  img?: string;
  url?: string;
  video?: string;
  copy: Record<Locale, PortfolioProjectCopy>;
}

function img(id: string) {
  return PORTFOLIO.find((p) => p.id === id)?.img;
}

function url(id: string) {
  const item = PORTFOLIO.find((p) => p.id === id);
  return item && 'url' in item ? item.url : undefined;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'usedconex', num: '01', year: '2024', cat: 'AI', accent: '#8B5CF6',
    tags: ['ai-agent', 'marketplace', 'web', 'google-cloud', 'messenger-api'],
    tech: ['Python', 'Google Cloud Run', 'React', 'Messenger API', 'Node.js', 'PostgreSQL'],
    img: img('usedconex'), url: url('usedconex'),
    copy: {
      en: { title: 'UsedConex', logline: "North America's largest shipping container marketplace, powered by a custom AI sales agent.", challenge: 'Build a conversational AI that could handle thousands of concurrent container inquiries across Facebook Messenger, with full admin visibility and continuous learning from operator feedback.', approach: 'Deployed a Python AI agent on Google Cloud Run with a React admin console — Inspector, live Monitoring, Template Management, and Feedback loops.', outcome: 'The AI handles 24/7 sales conversations autonomously, with zero human handoff for standard inquiries.' },
      fa: { title: 'UsedConex.com', logline: 'بزرگ‌ترین بازار آنلاین کانتینر در آمریکا با عامل فروش هوشمند اختصاصی.', challenge: 'ساخت چت‌بات فروش که هزاران گفتگوی همزمان در Messenger را مدیریت کند.', approach: 'استقرار عامل Python روی Google Cloud Run همراه کنسول React برای بازرسی و مانیتورینگ زنده.', outcome: 'پاسخ‌گویی ۲۴/۷ به استعلام‌ها بدون نیاز به اپراتور انسانی.' },
      ar: { title: 'UsedConex', logline: 'أكبر سوق للحاويات في أمريكا الشمالية مدعوم بوكيل مبيعات ذكاء اصطناعي.', challenge: 'بناء ذكاء اصطناعي محادثي يتعامل مع آلاف الاستفسارات عبر Messenger.', approach: 'نشر وكيل Python على Google Cloud Run مع لوحة React للمراقبة.', outcome: 'يعالج الذكاء الاصطناعي محادثات المبيعات على مدار الساعة.' },
    },
  },
  {
    id: 'italfit', num: '02', year: '2024', cat: 'Mobile', accent: '#10B981',
    tags: ['ems', 'bluetooth', 'kotlin', 'fitness', 'web-app'],
    tech: ['Kotlin', 'Bluetooth LE', 'Web App', 'Android', 'iOS'],
    img: img('italfit'), url: url('italfit'),
    copy: {
      en: { title: 'ItalFit', logline: 'EMS fitness club management with Bluetooth device control and a companion web app.', challenge: 'Operators needed reliable device pairing and session tracking across iOS and Android.', approach: 'Built with Kotlin, Bluetooth LE integration, and a web dashboard for club management.', outcome: 'Stable device control and smoother EMS session workflows for trainers and members.' },
      fa: { title: 'ItalFit', logline: 'سیستم مدیریت باشگاه EMS با کنترل دستگاه بلوتوث و وب‌اپ همراه.', challenge: 'نیاز به اتصال پایدار دستگاه‌ها و ثبت جلسات در iOS و Android.', approach: 'پیاده‌سازی با Kotlin، بلوتوث LE و داشبورد وب برای مدیریت باشگاه.', outcome: 'کنترل دستگاه پایدار و جریان کاری روان‌تر برای مربیان و اعضا.' },
      ar: { title: 'ItalFit', logline: 'إدارة نوادي EMS مع تحكم بلوتوث وتطبيق ويب مرافق.', challenge: 'ربط الأجهزة وتتبع الجلسات على iOS وAndroid.', approach: 'Kotlin مع Bluetooth LE ولوحة ويب للإدارة.', outcome: 'تحكم مستقر وسير عمل أفضل للجلسات.' },
    },
  },
  {
    id: 'ai-agent', num: '03', year: '2024', cat: 'AI', accent: '#7C3AED',
    tags: ['dashboard', 'ai', 'python', 'monitoring', 'real-time'],
    tech: ['React', 'Node.js', 'WebSocket', 'Python', 'Docker', 'PostgreSQL', 'Redis'],
    img: img('ai-agent'), url: url('ai-agent'),
    copy: {
      en: { title: 'AI Agent Console', logline: 'Enterprise operations center for managing, inspecting, and improving deployed AI agents.', challenge: 'Operators needed visibility into AI conversations without breaking the agent flow.', approach: 'Modular React dashboard with WebSocket feeds: Inspector, Monitoring, Template Studio, Feedback Classifier.', outcome: 'Reduced AI error rate by 40% within the first month.' },
      fa: { title: 'AI Sales Agent', logline: 'مرکز عملیات برای مدیریت و بهبود عامل‌های هوشمند.', challenge: 'اپراتورها به دید زنده روی گفتگوها نیاز داشتند.', approach: 'داشبورد React با WebSocket: بازرس، مانیتورینگ، استودیو قالب.', outcome: 'کاهش ۴۰٪ خطای AI در ماه اول.' },
      ar: { title: 'AI Agent Console', logline: 'مركز عمليات لإدارة وكلاء الذكاء الاصطناعي.', challenge: 'احتاج المشغلون رؤية المحادثات.', approach: 'لوحة React مع WebSocket.', outcome: 'خفض معدل الأخطاء 40٪.' },
    },
  },
  {
    id: 'taskytalk', num: '04', year: '2023', cat: 'SaaS', accent: '#0891B2',
    tags: ['saas', 'productivity', 'real-time', 'web', 'mobile'],
    tech: ['Next.js', 'WebSocket', 'PostgreSQL', 'Redis', 'CRDT', 'TipTap'],
    img: img('taskytalk'), url: url('taskytalk'),
    copy: {
      en: { title: 'TaskyTalk', logline: 'Real-time task management fused with team communication in a single workspace.', challenge: 'Teams were context-switching between five tools.', approach: 'Event-driven architecture with CRDT, custom rich-text editor, thread-to-task conversion.', outcome: 'Adopted by 12 product teams within beta.' },
      fa: { title: 'TaskyTalk', logline: 'مدیریت وظایف و ارتباط تیمی real-time در یک فضای کاری.', challenge: 'تیم‌ها بین چند ابزار جابه‌جا می‌شدند.', approach: 'معماری رویدادمحور با CRDT و ویرایشگر غنی سفارشی.', outcome: 'پذیرش توسط ۱۲ تیم محصول در بتا.' },
      ar: { title: 'TaskyTalk', logline: 'إدارة مهام وتواصل فريق في مساحة واحدة.', challenge: 'التنقل بين خمسة أدوات.', approach: 'بنية موجهة بالأحداث مع CRDT.', outcome: 'اعتماده 12 فريق منتج.' },
    },
  },
  {
    id: 'pullback', num: '05', year: '2024', cat: 'Super App', accent: '#EF4444',
    tags: ['super-app', 'fintech', 'cashback', 'mobile', 'payments'],
    tech: ['React Native', 'Node.js', 'PostgreSQL', 'Payment Gateway'],
    img: img('pullback'), url: url('pullback'),
    copy: {
      en: { title: 'Pullback', logline: 'Pullback — cashback rewards on every purchase and transaction.', challenge: 'A thriving smart marketplace for affordable online shopping and everyday payments in one super app.', approach: 'Traffic fine inquiry with cashback, mobile charge, bill payment, shopping from stores and online services, referral rewards, and bank settlement.', outcome: 'Earn long-term income from your own transactions and those of invited friends.' },
      fa: { title: 'Pullback', logline: 'پول‌بک — پاداش نقدی از هر خرید و تراکنش', challenge: 'سوپراپلیکیشن پول‌بک، بازاری پررونق و هوشمند برای خرید آنلاین به‌صرفه.', approach: 'استعلام خلافی همراه پاداش نقدی، خرید شارژ، پرداخت قبوض، خرید از فروشگاه‌ها و تراکنش از سرویس‌های آنلاین در یک اپ، پاداش نقدی و درآمد از دعوت دوستان، و تسویه اعتبار به حساب بانکی.', outcome: 'از تراکنش‌های خودتان و دوستانتان درآمد بلندمدت کسب کنید.' },
      ar: { title: 'Pullback', logline: 'بولباك — مكافآت نقدية على كل شراء ومعاملة.', challenge: 'سوق ذكي مزدهر للتسوق الإلكتروني بأسعار مناسبة في تطبيق واحد.', approach: 'استعلام مخالفات، شحن، فواتير، متاجر، مكافآت نقدية ودعوة الأصدقاء وتحويل للبنك.', outcome: 'دخل طويل الأمد من معاملاتك ومعاملات أصدقائك.' },
    },
  },
  {
    id: 'jibjib', num: '06', year: '2023', cat: 'Super App', accent: '#F59E0B',
    tags: ['super-app', 'fintech', 'cashback', 'mobile', 'multi-service'],
    tech: ['React Native', 'Node.js', 'PostgreSQL', 'Payment Gateway'],
    img: img('jibjib'), url: url('jibjib'),
    copy: {
      en: { title: 'JibJib', logline: 'JibJib — cashback rewards on every purchase and transaction.', challenge: 'JibJib super app: a thriving smart marketplace for affordable online shopping.', approach: 'Traffic fine inquiry with cashback, mobile charge, bill payment, shopping from stores and online services in one app, referral rewards, and bank settlement.', outcome: 'Earn long-term income from your own transactions and those of invited friends.' },
      fa: { title: 'JibJib', logline: 'جیب‌جیب — پاداش نقدی از هر خرید و تراکنش', challenge: 'سوپراپلیکیشن جیب‌جیب، بازاری پررونق و هوشمند در جهت خریدی آنلاین و به‌صرفه.', approach: 'استعلام خلافی همراه پاداش نقدی، خرید شارژ، پرداخت قبوض، خرید از فروشگاه‌ها و انجام تراکنش از سرویس‌های آنلاین مختلف در یک اپلیکیشن، پاداش نقدی و کسب درآمد از دعوت دوستان، و تسویه حساب پاداش نقدی با انتقال اعتبار به حساب بانکی.', outcome: 'از تراکنش‌های خودتان و دوستانتان درآمد بلندمدت کسب کنید.' },
      ar: { title: 'JibJib', logline: 'جيب جيب — مكافآت نقدية على كل شراء ومعاملة.', challenge: 'تطبيق جيب جيب: سوق ذكي مزدهر للتسوق الإلكتروني بأسعار مناسبة.', approach: 'استعلام مخالفات، شحن، فواتير، متاجر، خدمات إلكترونية، مكافآت نقدية ودعوة الأصدقاء.', outcome: 'دخل طويل الأمد من معاملاتك ومعاملات أصدقائك.' },
    },
  },
  {
    id: 'taxiboard', num: '07', year: '2023', cat: 'Platform', accent: '#14B8A6',
    tags: ['digital-signage', 'advertising', 'remote-control', 'dashboard', 'qr-code'],
    tech: ['React', 'Node.js', 'MQTT', 'QR codes'],
    img: img('taxiboard'), url: url('taxiboard'),
    copy: {
      en: { title: 'TaxiBoard', logline: 'Smart in-taxi advertising screens, controlled remotely from one dashboard.', challenge: 'Screens in many taxis had to be managed remotely, and advertisers needed passengers to engage and results to measure.', approach: 'Remote screen control, campaigns with dates and target taxis, QR codes, coupons, contests and surveys for passengers, and an operator dashboard for taxis, drivers and reports.', outcome: 'An in-taxi ad network where advertisers schedule and measure campaigns and drivers join with a free installation.' },
      fa: { title: 'TaxiBoard', logline: 'نمایشگر هوشمند تبلیغاتی داخل تاکسی، با کنترل از راه دور از یک داشبورد.', challenge: 'نمایشگرهای خودروهای زیاد باید از راه دور مدیریت می‌شد و تبلیغ‌دهنده‌ها به تعامل مسافر و نتیجهٔ قابل اندازه‌گیری نیاز داشتند.', approach: 'کنترل نمایشگر از راه دور، کمپین با تاریخ و تعداد تاکسی هدف، QR کد، کوپن، مسابقه و نظرسنجی برای مسافران، و داشبورد اپراتور برای تاکسی‌ها، راننده‌ها و گزارش‌ها.', outcome: 'شبکهٔ تبلیغات داخل تاکسی که تبلیغ‌دهنده کمپینش را زمان‌بندی و اندازه‌گیری می‌کند و راننده با نصب رایگان به آن می‌پیوندد.' },
      ar: { title: 'TaxiBoard', logline: 'شاشات إعلانية ذكية داخل التاكسي يُتحكم بها عن بُعد من لوحة واحدة.', challenge: 'إدارة شاشات سيارات كثيرة عن بُعد، مع تفاعل الركاب ونتائج قابلة للقياس للمعلنين.', approach: 'تحكم عن بُعد، وحملات بتواريخ وعدد سيارات مستهدف، ورموز QR وقسائم ومسابقات واستبيانات، ولوحة تشغيل للسيارات والسائقين والتقارير.', outcome: 'شبكة إعلانات داخل التاكسي يجدول فيها المعلن حملاته ويقيسها وينضم إليها السائق بتركيب مجاني.' },
    },
  },
  {
    id: 'shiindokht', num: '08', year: '2024', cat: 'E-comm', accent: '#EC4899',
    tags: ['e-commerce', 'fashion', 'woocommerce', 'rtl', 'payments'],
    tech: ['WordPress', 'WooCommerce', 'RTL', 'ZarinPal'],
    img: img('shiindokht'), url: url('shiindokht'),
    copy: {
      en: { title: 'Shindokht', logline: 'Premium fashion e-commerce — curated, fast, and beautifully RTL.', challenge: 'Client wanted Net-A-Porter quality, not a bazaar feel.', approach: 'Custom WooCommerce store, RTL layout, advanced filters, local payments.', outcome: 'Conversion rate 3.4% — 2× Iranian fashion average.' },
      fa: { title: 'Shindokht', logline: 'فروشگاه آنلاین پوشاک زنانه پریمیوم — سریع و RTL.', challenge: 'تجربه خرید باید حس برند لوکس بدهد.', approach: 'ووکامرس اختصاصی با چیدمان RTL و درگاه‌های پرداخت محلی.', outcome: 'نرخ تبدیل ۳.۴٪ — دو برابر میانگین.' },
      ar: { title: 'Shindokht', logline: 'تجارة إلكترونية أزياء متميزة.', challenge: 'تجربة فاخرة وليست تقليدية.', approach: 'WooCommerce مخصص مع بوابات دفع محلية.', outcome: 'معدل تحويل 3.4٪.' },
    },
  },
  {
    id: 'ava', num: '09', year: '2024', cat: 'EdTech', accent: '#3B82F6',
    tags: ['lms', 'education', 'web', 'video', 'certificates'],
    tech: ['Laravel', 'React', 'Arvan CDN', 'MySQL', 'Redis', 'Docker'],
    img: img('ava'),
    copy: {
      en: { title: 'AvaEduGroup', logline: 'Full LMS powering a national chain of educational institutes.', challenge: '300+ courses, 12,000 students across 6 branches — one platform.', approach: 'Custom LMS, Arvan CDN video, automated certificates, role-based access.', outcome: 'Replaced 4 separate tools with one system.' },
      fa: { title: 'AvaEduGroup', logline: 'سامانه LMS کامل برای زنجیره مؤسسات آموزشی.', challenge: 'صدها دوره و هزاران دانشجو در شعب مختلف.', approach: 'LMS سفارشی با CDN آروان و صدور گواهی خودکار.', outcome: 'جایگزینی ۴ ابزار با یک سیستم.' },
      ar: { title: 'AvaEduGroup', logline: 'نظام إدارة تعلم لمعاهد تعليمية.', challenge: 'مئات الدورات وآلاف الطلاب.', approach: 'LMS مخصص مع CDN وشهادات.', outcome: 'استبدال 4 أدوات بنظام واحد.' },
    },
  },
  {
    id: 'mehr', num: '10', year: '2023', cat: 'CRM', accent: '#8B5CF6',
    tags: ['crm', 'enterprise', 'rtl', 'pipeline', 'analytics'],
    tech: ['Next.js', 'Django', 'PostgreSQL', 'Celery', 'Jalali Calendar'],
    img: img('mehr'),
    copy: {
      en: { title: 'Mehr App', logline: 'Custom CRM for Iranian B2B — Farsi-native, pipeline-focused.', challenge: 'Global CRMs are LTR and USD-based. Iranian teams need Jalali and RTL.', approach: 'Next.js + Django, RTL kanban, custom fields, email sequences.', outcome: 'Adopted by 3 enterprise clients in 6 months.' },
      fa: { title: 'Mehr App', logline: 'CRM اختصاصی B2B ایرانی — فارسی‌محور.', challenge: 'CRMهای جهانی LTR و دلاری هستند.', approach: 'Next.js + Django، کانبان RTL و تقویم جلالی.', outcome: '۳ مشتری سازمانی در ۶ ماه.' },
      ar: { title: 'Mehr App', logline: 'CRM مخصص لشركات B2B الإيرانية.', challenge: 'أنظمة CRM العالمية LTR.', approach: 'Next.js + Django مع كانبان RTL.', outcome: '3 عملاء مؤسسيين.' },
    },
  },
  {
    id: 'hel3y', num: '11', year: '2023', cat: 'Health', accent: '#802392',
    tags: ['healthcare', 'web', 'design', 'rtl', 'booking'],
    tech: ['React.js', 'React Native'],
    img: img('hel3y'), url: url('hel3y'),
    copy: {
      en: { title: 'Hel3y', logline: 'Digital health platform connecting patients with verified specialists.', challenge: 'Trust through professional design and clear hierarchy.', approach: 'Calming design system, verification badges, encrypted messaging.', outcome: 'Patients can find and request home medical services with confidence.' },
      fa: { title: 'Hel3y', logline: 'پلتفرم سلامت دیجیتال برای اتصال بیماران به متخصصان.', challenge: 'اعتماد با طراحی حرفه‌ای و سلسله‌مراتب روشن.', approach: 'سیستم طراحی آرام، نشان تأیید و پیام‌رسانی رمزنگاری‌شده.', outcome: 'بیماران با اطمینان خدمات پزشکی در منزل را پیدا و درخواست می‌کنند.' },
      ar: { title: 'Hel3y', logline: 'منصة صحة رقمية تربط المرضى بأخصائيين.', challenge: 'الثقة بتصميم احترافي.', approach: 'نظام تصميم هادئ ورسائل مشفرة.', outcome: 'يطلب المرضى الخدمات الطبية المنزلية بثقة.' },
    },
  },
  {
    id: 'rezvanglass', num: '12', year: '2024', cat: 'E-comm', accent: '#06B6D4',
    tags: ['e-commerce', 'wordpress', 'mirror', 'glass', 'woocommerce'],
    tech: ['WordPress', 'WooCommerce', 'PHP', 'MySQL'],
    img: img('rezvanglass'), url: url('rezvanglass'),
    copy: {
      en: { title: 'RezvanGlass', logline: 'WordPress store dedicated to mirror and glass sales.', challenge: 'A specialized business needed an online shop tailored to mirror and glass product catalogs.', approach: 'Custom WordPress and WooCommerce setup with product management and a streamlined shopping experience.', outcome: 'A complete e-commerce platform for mirror and glass products.' },
      fa: { title: 'RezvanGlass', logline: 'فروشگاه وردپرسی مخصوص فروش آینه و شیشه.', challenge: 'کسب‌وکار تخصصی آینه و شیشه به فروشگاه آنلاین اختصاصی با مدیریت محصولات متنوع نیاز داشت.', approach: 'پیاده‌سازی وردپرس و WooCommerce با طراحی اختصاصی و کاتالوگ محصولات تخصصی.', outcome: 'پلتفرم فروش آنلاین کامل برای محصولات آینه و شیشه.' },
      ar: { title: 'RezvanGlass', logline: 'متجر ووردبريس مخصص لبيع المرايا والزجاج.', challenge: 'حاجة لمتجر إلكتروني متخصص في منتجات المرايا والزجاج.', approach: 'وردبريس وWooCommerce مع كتالوج منتجات مخصص.', outcome: 'منصة تجارة إلكترونية كاملة للمرايا والزجاج.' },
    },
  },
  {
    id: 'hamihop', num: '13', year: '2023', cat: 'Web', accent: '#34D399',
    tags: ['e-commerce', 'mobile', 'woocommerce'],
    tech: ['WooCommerce', 'React Native', 'WordPress'],
    img: img('hamihop'), url: url('hamihop'),
    copy: {
      en: { title: 'HamiHop', logline: 'Pet supplies e-commerce with integrated mobile app.', challenge: 'Professional UX with mobile-first conversion.', approach: 'WooCommerce + React Native app, accessible design.', outcome: 'Strong mobile conversion across web and app.' },
      fa: { title: 'HamiHop', logline: 'فروشگاه لوازم حیوانات با اپ موبایل یکپارچه.', challenge: 'UX حرفه‌ای با تمرکز موبایل.', approach: 'WooCommerce + اپ React Native.', outcome: 'تبدیل قوی موبایل.' },
      ar: { title: 'HamiHop', logline: 'تجارة مستلزمات حيوانات مع تطبيق.', challenge: 'تجربة احترافية للجوال.', approach: 'WooCommerce + React Native.', outcome: 'تحويل قوي على الجوال.' },
    },
  },
  {
    id: 'mska', num: '14', year: '2024', cat: 'Platform', accent: '#F87171',
    tags: ['sports', 'competition', 'management', 'data'],
    tech: ['Python', 'Pandas', 'openpyxl', 'Fuzzy Matching'],
    img: img('mska'), url: url('mska'),
    copy: {
      en: { title: 'MSKA', logline: 'National karate competition system for 837+ athletes.', challenge: 'Dual payment systems and real-time results — Excel broke under load.', approach: 'Python reconciliation, fuzzy matching, bracket generation.', outcome: 'Eliminated 6 hours manual work per event day.' },
      fa: { title: 'MSKA', logline: 'سامانه مسابقات کاراته ملی با ۸۳۷+ ورزشکار.', challenge: 'پرداخت آنلاین و نقدی و نتایج لحظه‌ای.', approach: 'تطبیق داده Python و اتوماسیون اکسل.', outcome: 'حذف ۶ ساعت کار دستی در هر روز مسابقه.' },
      ar: { title: 'MSKA', logline: 'نظام مسابقات كاراتيه لـ 837+ رياضي.', challenge: 'أنظمة دفع مزدوجة ونتائج فورية.', approach: 'Python ومطابقة تقريبية.', outcome: 'إلغاء 6 ساعات عمل يدوي.' },
    },
  },
  {
    id: 'psyiran', num: '15', year: '2023', cat: 'Health', accent: '#818CF8',
    tags: ['mental-health', 'web', 'matching', 'privacy'],
    tech: ['Next.js', 'Django', 'PostgreSQL', 'E2E Encryption'],
    img: img('psyiran'), url: url('psyiran'),
    copy: {
      en: { title: 'PsyIran', logline: 'Mental health matching platform — safe and private.', challenge: 'Anonymity, privacy-first architecture, smart matching.', approach: 'Pseudonym flow, 12-criteria matching, encrypted notes.', outcome: '800+ matched sessions in year one.' },
      fa: { title: 'PsyIran', logline: 'پلتفرم تطبیق درمانگر برای سلامت روان.', challenge: 'ناشناسی، حریم خصوصی و تطبیق هوشمند.', approach: 'پروفایل ناشناس و الگوریتم تطبیق ۱۲ معیاره.', outcome: '۸۰۰+ جلسه در سال اول.' },
      ar: { title: 'PsyIran', logline: 'منصة مطابقة معالجين للصحة النفسية.', challenge: 'الخصوصية والمطابقة الذكية.', approach: 'ملفات مجهولة وخوارزمية مطابقة.', outcome: '800+ جلسة.' },
    },
  },
  {
    id: 'prum', num: '16', year: '2024', cat: 'Media', accent: '#FBBF24',
    tags: ['news', 'cms', 'persian', 'media', 'performance'],
    tech: ['Next.js', 'TypeScript', 'Prisma', 'Edge CDN', 'AMP'],
    img: img('prum'), url: url('prum'),
    copy: {
      en: { title: 'Prum', logline: 'Persian news app with media monitoring and LIVE broadcasting.', challenge: 'Editors needed fast publishing and reliable live coverage on mobile.', approach: 'Next.js media stack with real-time feeds and editorial workflows.', outcome: 'Faster news delivery and smoother live broadcast experience.' },
      fa: { title: 'Prum', logline: 'اپ خبری با پایش رسانه و پخش زنده.', challenge: 'تیم تحریریه به انتشار سریع و پوشش زنده پایدار نیاز داشت.', approach: 'استک Next.js با فید real-time و گردش کار تحریریه.', outcome: 'انتشار سریع‌تر خبر و تجربه پخش زنده روان‌تر.' },
      ar: { title: 'Prum', logline: 'تطبيق أخبار فارسي مع مراقبة إعلامية وبث مباشر.', challenge: 'احتاج المحررون نشراً سريعاً وتغطية مباشرة.', approach: 'Next.js مع تغذية فورية وسير عمل تحريري.', outcome: 'نشر أسرع وتجربة بث مباشر أفضل.' },
    },
  },
  {
    id: 'yektashimi', num: '17', year: '2024', cat: 'Web', accent: '#FB923C',
    tags: ['industrial', 'charts', 'react', 'wordpress'],
    tech: ['React.js', 'Charts', 'WordPress', 'Node.js'],
    img: img('yektashimi'), url: url('yektashimi'),
    copy: {
      en: { title: 'YektaShimi', logline: 'Petrochemical website with real-time price charts.', challenge: 'B2B industrial data must be clear and authoritative.', approach: 'React widgets in WordPress, live chart feeds.', outcome: 'Better lead quality and fewer support calls.' },
      fa: { title: 'YektaShimi', logline: 'وبسایت پتروشیمی با نمودار قیمت real-time.', challenge: 'داده B2B صنعتی باید شفاف باشد.', approach: 'ویجت‌های React در WordPress با فید زنده.', outcome: 'کیفیت لید بهتر.' },
      ar: { title: 'YektaShimi', logline: 'موقع بتروكيماويات مع رسوم بيانية فورية.', challenge: 'بيانات B2B واضحة.', approach: 'ودجات React في WordPress.', outcome: 'جودة leads أفضل.' },
    },
  },
  {
    id: 'sadattoys', num: '18', year: '2024', cat: 'Web', accent: '#F472B6',
    tags: ['e-commerce', 'wordpress', 'woocommerce', 'toys'],
    tech: ['WordPress', 'WooCommerce', 'PHP', 'Elementor'],
    img: img('sadattoys'), url: url('sadattoys'),
    copy: {
      en: { title: 'SadaTToys', logline: 'WordPress toy store with a playful, conversion-focused catalog.', challenge: 'Showcase diverse toy categories with fast browsing on mobile.', approach: 'Custom WooCommerce theme, optimized product grids, RTL-ready layout.', outcome: 'Stronger product discovery and smoother checkout flow.' },
      fa: { title: 'SadaTToys', logline: 'فروشگاه اسباب‌بازی با وردپرس و کاتالوگ جذاب.', challenge: 'نمایش دسته‌بندی‌های متنوع با سرعت بالا در موبایل.', approach: 'قالب WooCommerce سفارشی، گرید محصول بهینه و RTL.', outcome: 'کشف محصول بهتر و خرید راحت‌تر.' },
      ar: { title: 'SadaTToys', logline: 'متجر ألعاب بووردبريس.', challenge: 'عرض فئات متنوعة بسرعة على الجوال.', approach: 'قالب WooCommerce مخصص.', outcome: 'اكتشاف منتجات أفضل.' },
    },
  },
  {
    id: 'haramnama', num: '19', year: '2026', cat: 'CRM', accent: '#1F6B57',
    tags: ['crm', 'sales', 'accounting', 'customer-portal'],
    tech: ['React', 'FastAPI'],
    img: '/portfoliop/haramnama/dashboard.webp',
    copy: {
      en: { title: 'Haram-Nama', logline: 'A CRM and sales management system for tracking customers and suppliers, with a dedicated customer portal.', challenge: 'Bring invoices, pre-orders, products and prices into one panel, and make each party account status clear with a ledger, cheque tracking and payment reminders.', approach: 'A single admin panel with role-based staff access, and a separate customer panel to view account status and submit pre-orders.', outcome: 'Sales staff and customers see the same account status in one place, and access is set per role. Screens shown use sample data.' },
      fa: { title: 'حرم‌نما', logline: 'سامانه CRM و مدیریت فروش برای پیگیری مشتریان و تأمین‌کنندگان، همراه با پنل اختصاصی مشتری.', challenge: 'جمع کردن فاکتورها، پیش‌سفارش‌ها، کالاها و قیمت‌ها در یک پنل، و روشن کردن وضعیت مالی هر طرف حساب با دفتر حساب، پیگیری چک و یادآور دریافت و پرداخت.', approach: 'یک پنل مدیریتی یکپارچه با دسترسی کارکنان بر اساس نقش، و پنل جداگانه برای مشتریان جهت دیدن وضعیت حساب و ثبت پیش‌سفارش.', outcome: 'کارکنان فروش و مشتریان وضعیت حساب را در یک جا می‌بینند و دسترسی‌ها بر اساس نقش تنظیم می‌شود. داده‌های نمایش‌داده‌شده در تصاویر نمونه هستند.' },
      ar: { title: 'حرم‌نما', logline: 'نظام إدارة علاقات العملاء والمبيعات لتتبع العملاء والموردين، مع لوحة مخصصة للعملاء.', challenge: 'جمع الفواتير والطلبات المسبقة والمنتجات والأسعار في لوحة واحدة، وتوضيح الوضع المالي لكل طرف عبر دفتر الحساب وتتبع الشيكات وتذكيرات الاستلام والدفع.', approach: 'لوحة إدارية واحدة مع صلاحيات للموظفين حسب الدور، ولوحة منفصلة للعملاء لعرض وضع الحساب وتقديم الطلبات المسبقة.', outcome: 'يرى موظفو المبيعات والعملاء وضع الحساب نفسه في مكان واحد، وتُضبط الصلاحيات حسب الدور. البيانات المعروضة في الصور نموذجية.' },
    },
  },
  {
    id: 'vegawear', num: '20', year: '2026', cat: 'E-comm', accent: '#C9A66B',
    tags: ['e-commerce', 'wordpress', 'woocommerce', 'fashion', 'menswear'],
    tech: ['WordPress', 'WooCommerce', 'Elementor'],
    img: '/portfoliop/vegawear/1.jpg', video: '/portfoliop/vegawear/demo.mp4',
    copy: {
      en: { title: 'VEGA Wear', logline: 'WordPress store for a men’s casual clothing brand, with collections, deals and a simple checkout.', challenge: 'Show collections, colors and models quickly on both mobile and desktop.', approach: 'WordPress and WooCommerce built with Elementor: multi-image product pages, front and back views, clear discount badges and a straightforward checkout path.', outcome: 'A complete online store for the menswear brand, from browsing collections to paying at checkout.' },
      fa: { title: 'VEGA Wear', logline: 'فروشگاه وردپرسی برند پوشاک مردانه کژوال، با کالکشن‌ها، تخفیف‌ها و پرداخت ساده.', challenge: 'نمایش سریع کالکشن‌ها، رنگ‌ها و مدل‌ها روی موبایل و دسکتاپ.', approach: 'وردپرس و ووکامرس با المنتور؛ صفحه‌ی محصول با چند تصویر و نمای جلو و پشت، نشان تخفیف واضح و مسیر پرداخت ساده.', outcome: 'یک فروشگاه آنلاین کامل برای برند پوشاک مردانه، از مرور کالکشن‌ها تا پرداخت.' },
      ar: { title: 'VEGA Wear', logline: 'متجر ووردبريس لعلامة ملابس رجالية كاجوال، مع مجموعات وتخفيضات ودفع مبسط.', challenge: 'عرض المجموعات والألوان والموديلات بسرعة على الجوال وسطح المكتب.', approach: 'ووردبريس وووكومرس مع إليمنتور: صفحات منتج بعدة صور ونظرتي الأمام والخلف وشارات خصم واضحة ومسار دفع مباشر.', outcome: 'متجر إلكتروني متكامل لعلامة الملابس الرجالية، من تصفح المجموعات حتى الدفع.' },
    },
  },
];

export function getLocalizedProject(project: PortfolioProject, locale: Locale) {
  const { copy, ...rest } = project;
  return { ...rest, ...copy[locale] };
}

export type LocalizedPortfolioProject = ReturnType<typeof getLocalizedProject>;

export function getPortfolioProjects(locale: Locale): LocalizedPortfolioProject[] {
  const caseById = Object.fromEntries(PORTFOLIO_PROJECTS.map((p) => [p.id, p]));

  return PORTFOLIO.map((item, index) => {
    const existing = caseById[item.id];
    if (existing) return getLocalizedProject(existing, locale);

    const num = String(index + 1).padStart(2, '0');
    const fallback: PortfolioProject = {
      id: item.id,
      num,
      year: '2024',
      cat: 'Web',
      accent: item.color,
      tags: item.tags.map((t) => t.toLowerCase()),
      tech: item.tags,
      img: item.img,
      url: 'url' in item ? item.url : undefined,
      copy: {
        en: {
          title: item.title,
          logline: item.desc_en,
          challenge: item.desc_en,
          approach: `Built with ${item.tags.join(', ')} for ${item.cat}.`,
          outcome: `Delivered ${item.title} with full Parsian IT quality standards.`,
        },
        fa: {
          title: item.title,
          logline: item.desc_fa,
          challenge: item.desc_fa,
          approach: `پیاده‌سازی با ${item.tags.join('، ')} در حوزه ${item.cat}.`,
          outcome: `تحویل ${item.title} با استانداردهای کیفیت پارسیان آی‌تی.`,
        },
        ar: {
          title: item.title,
          logline: item.desc_en,
          challenge: item.desc_en,
          approach: `Built with ${item.tags.join(', ')}.`,
          outcome: `Delivered ${item.title} successfully.`,
        },
      },
    };
    return getLocalizedProject(fallback, locale);
  });
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All', 'AI', 'Mobile', 'Super App', 'SaaS', 'Web', 'E-comm', 'Platform', 'CRM', 'EdTech', 'Health', 'Media',
];
