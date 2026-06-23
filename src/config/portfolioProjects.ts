import { PORTFOLIO } from '@/config/site';
import { type Locale } from '@/lib/i18n';

export type PortfolioCategory =
  | 'All'
  | 'AI'
  | 'Mobile'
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
    tags: ['ios', 'android', 'fitness', 'react-native', 'ux-design'],
    tech: ['React Native', 'iOS', 'Android', 'Expo', 'Apple Health', 'Google Fit'],
    img: img('italfit'), url: url('italfit'),
    copy: {
      en: { title: 'ItalFit', logline: 'A premium fitness tracking app for the Italian market with social accountability features.', challenge: 'Design a mobile experience that motivates habit formation — not just workout logging.', approach: 'Built cross-platform with React Native, custom animation engine, Apple Health and Google Fit integration.', outcome: '4.8-star App Store rating. 3× longer average session time vs. competitor benchmarks.' },
      fa: { title: 'ItalFit', logline: 'اپ فیتنس پریمیوم برای بازار ایتالیا با قابلیت‌های اجتماعی.', challenge: 'طراحی تجربه‌ای که عادت ورزشی بسازد، نه فقط ثبت تمرین.', approach: 'توسعه کراس‌پلتفرم با React Native و اتصال به Apple Health و Google Fit.', outcome: 'امتیاز ۴.۸ در App Store و زمان نشست ۳ برابر میانگین رقبا.' },
      ar: { title: 'ItalFit', logline: 'تطبيق لياقة متميز للسوق الإيطالي.', challenge: 'تصميم تجربة تحفز بناء العادات.', approach: 'بناء متعدد المنصات بـ React Native.', outcome: 'تقييم 4.8 في App Store.' },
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
      en: { title: 'TaskyTalky', logline: 'Real-time task management fused with team communication in a single workspace.', challenge: 'Teams were context-switching between five tools.', approach: 'Event-driven architecture with CRDT, custom rich-text editor, thread-to-task conversion.', outcome: 'Adopted by 12 product teams within beta.' },
      fa: { title: 'TaskyTalky', logline: 'مدیریت وظایف و ارتباط تیمی real-time در یک فضای کاری.', challenge: 'تیم‌ها بین چند ابزار جابه‌جا می‌شدند.', approach: 'معماری رویدادمحور با CRDT و ویرایشگر غنی سفارشی.', outcome: 'پذیرش توسط ۱۲ تیم محصول در بتا.' },
      ar: { title: 'TaskyTalky', logline: 'إدارة مهام وتواصل فريق في مساحة واحدة.', challenge: 'التنقل بين خمسة أدوات.', approach: 'بنية موجهة بالأحداث مع CRDT.', outcome: 'اعتماده 12 فريق منتج.' },
    },
  },
  {
    id: 'pullback', num: '05', year: '2024', cat: 'Web', accent: '#EF4444',
    tags: ['web', 'design', 'animation', 'gsap', 'brand'],
    tech: ['Next.js', 'GSAP', 'Three.js', 'Framer Motion', 'Lenis'],
    img: img('pullback'), url: url('pullback'),
    copy: {
      en: { title: 'Pullback', logline: 'A cinematic brand website with advanced scroll-driven storytelling.', challenge: 'Every interaction needed to feel considered and intentional.', approach: 'GSAP ScrollTrigger, WebGL hero shader, SVG morphing, custom cursor.', outcome: 'Bounce rate dropped 60% vs. the previous version.' },
      fa: { title: 'Pullback', logline: 'وبسایت برند سینمایی با روایت اسکرول‌محور.', challenge: 'هر تعامل باید حساب‌شده باشد.', approach: 'GSAP ScrollTrigger، شیدر WebGL و کرسر سفارشی.', outcome: 'کاهش ۶۰٪ نرخ پرش.' },
      ar: { title: 'Pullback', logline: 'موقع علامة تجارية سينمائي.', challenge: 'كل تفاعل يجب أن يكون مدروساً.', approach: 'GSAP ScrollTrigger وWebGL.', outcome: 'انخفاض الارتداد 60٪.' },
    },
  },
  {
    id: 'jibjib', num: '06', year: '2023', cat: 'Mobile', accent: '#F59E0B',
    tags: ['ios', 'android', 'video', 'social', 'entertainment'],
    tech: ['React Native', 'Python', 'TensorFlow', 'ffmpeg', 'PostgreSQL'],
    img: img('jibjib'), url: url('jibjib'),
    copy: {
      en: { title: 'JibJib', logline: 'Short-form video entertainment with discovery-first algorithm.', challenge: 'Surface genuinely interesting niche content, not just viral hits.', approach: 'Custom recommendation engine, infinite scroll, native video editor.', outcome: 'Day-14 retention 2× industry average.' },
      fa: { title: 'JibJib', logline: 'سرگرمی ویدیویی کوتاه با الگوریتم کشف محتوا.', challenge: 'نمایش محتوای نیچ واقعی به‌جای محبوبیت صرف.', approach: 'موتور توصیه‌گر سفارشی و ویرایشگر ویدیو.', outcome: 'نگهداری روز ۱۴ دو برابر میانگین صنعت.' },
      ar: { title: 'JibJib', logline: 'ترفيه فيديو قصير مع خوارزمية اكتشاف.', challenge: 'إبراز محتوى متخصص حقيقي.', approach: 'محرك توصيات مخصص.', outcome: 'احتفاظ يوم 14 ضعف المتوسط.' },
    },
  },
  {
    id: 'taxiboard', num: '07', year: '2023', cat: 'Platform', accent: '#14B8A6',
    tags: ['dashboard', 'fleet', 'real-time', 'web', 'maps'],
    tech: ['React', 'Socket.io', 'Node.js', 'Neshan Maps', 'PostgreSQL', 'PWA'],
    img: img('taxiboard'), url: url('taxiboard'),
    copy: {
      en: { title: 'TaxiBoard', logline: 'Live fleet dispatch and analytics for taxi operators.', challenge: 'Needed Farsi RTL, local maps, and Iranian fare structures.', approach: 'Real-time map with Socket.io, RTL tables, Neshan API integration.', outcome: '400+ vehicles managed. Dispatch time: 47 seconds average.' },
      fa: { title: 'TaxiBoard', logline: 'دیسپچ و آنالیتیکس ناوگان تاکسی — هر خودرو، هر ثانیه.', challenge: 'نیاز به RTL فارسی و نقشه محلی.', approach: 'نقشه real-time با Socket.io و یکپارچه با نشان.', outcome: '۴۰۰+ خودرو؛ زمان دیسپچ ۴۷ ثانیه.' },
      ar: { title: 'TaxiBoard', logline: 'إرسال وتحليلات أسطول تاكسي.', challenge: 'RTL فارسي وخرائط محلية.', approach: 'Socket.io وخرائط نشان.', outcome: '400+ مركبة.' },
    },
  },
  {
    id: 'shindokht', num: '08', year: '2024', cat: 'E-comm', accent: '#EC4899',
    tags: ['e-commerce', 'fashion', 'nextjs', 'rtl', 'payments'],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'ZarinPal'],
    img: img('shindokht'), url: url('shindokht'),
    copy: {
      en: { title: 'Shindokht', logline: 'Premium fashion e-commerce — curated, fast, and beautifully RTL.', challenge: 'Client wanted Net-A-Porter quality, not a bazaar feel.', approach: 'Next.js ISR, RTL Tailwind, advanced filters, local payments.', outcome: 'Conversion rate 3.4% — 2× Iranian fashion average.' },
      fa: { title: 'Shindokht', logline: 'فروشگاه آنلاین پوشاک زنانه پریمیوم — سریع و RTL.', challenge: 'تجربه خرید باید حس برند لوکس بدهد.', approach: 'Next.js با ISR و درگاه‌های پرداخت محلی.', outcome: 'نرخ تبدیل ۳.۴٪ — دو برابر میانگین.' },
      ar: { title: 'Shindokht', logline: 'تجارة إلكترونية أزياء متميزة.', challenge: 'تجربة فاخرة وليست تقليدية.', approach: 'Next.js مع ISR وبوابات دفع.', outcome: 'معدل تحويل 3.4٪.' },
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
    id: 'hel3y', num: '11', year: '2023', cat: 'Health', accent: '#A78BFA',
    tags: ['healthcare', 'web', 'design', 'rtl', 'booking'],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Twilio', 'E2E encryption'],
    img: img('hel3y'), url: url('hel3y'),
    copy: {
      en: { title: 'Hel3y', logline: 'Digital health platform connecting patients with verified specialists.', challenge: 'Trust through professional design and clear hierarchy.', approach: 'Calming design system, verification badges, encrypted messaging.', outcome: '1,400 verified doctors. Patient satisfaction: 4.7/5.' },
      fa: { title: 'Hel3y', logline: 'پلتفرم سلامت دیجیتال برای اتصال بیماران به متخصصان.', challenge: 'اعتماد با طراحی حرفه‌ای و سلسله‌مراتب روشن.', approach: 'سیستم طراحی آرام، نشان تأیید و پیام‌رسانی رمزنگاری‌شده.', outcome: '۱۴۰۰ پزشک تأییدشده؛ رضایت ۴.۷ از ۵.' },
      ar: { title: 'Hel3y', logline: 'منصة صحة رقمية تربط المرضى بأخصائيين.', challenge: 'الثقة بتصميم احترافي.', approach: 'نظام تصميم هادئ ورسائل مشفرة.', outcome: '1400 طبيب موثق.' },
    },
  },
  {
    id: 'rezvanglass', num: '12', year: '2024', cat: 'E-comm', accent: '#06B6D4',
    tags: ['e-commerce', 'eyewear', '3d', 'woocommerce'],
    tech: ['WordPress', 'WooCommerce', 'Three.js', 'TensorFlow.js'],
    img: img('rezvanglass'), url: url('rezvanglass'),
    copy: {
      en: { title: 'RezvanGlass', logline: 'Premium eyewear with virtual try-on and 3D product preview.', challenge: 'Customers need to see frames on a face before buying online.', approach: 'Three.js 360° viewer, TensorFlow.js virtual try-on via webcam.', outcome: 'Cart abandonment dropped 28%.' },
      fa: { title: 'RezvanGlass', logline: 'فروشگاه عینک با پیش‌نمایش ۳D و امتحان مجازی.', challenge: 'خرید عینک ۹۰٪ بصری است.', approach: 'نمایشگر Three.js و تشخیص چهره برای try-on.', outcome: 'کاهش ۲۸٪ رها کردن سبد.' },
      ar: { title: 'RezvanGlass', logline: 'متجر نظارات مع معاينة 3D.', challenge: 'القرار بصري بنسبة 90٪.', approach: 'Three.js وTensorFlow.js.', outcome: 'انخفاض التخلي 28٪.' },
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
      en: { title: 'Prum', logline: 'High-performance Persian news portal with editorial workflow.', challenge: 'Slow Persian news sites. Editors needed a fast CMS.', approach: 'Next.js ISR, Edge caching, role-based editorial CMS.', outcome: 'Lighthouse 97. Load time 1.1s on 3G.' },
      fa: { title: 'Prum', logline: 'پورتال خبری فارسی پرسرعت با گردش کار تحریریه.', challenge: 'سایت‌های خبری فارسی اغلب کند هستند.', approach: 'Next.js با ISR و CMS تحریریه.', outcome: 'Lighthouse ۹۷؛ بارگذاری ۱.۱ ثانیه روی 3G.' },
      ar: { title: 'Prum', logline: 'بوابة أخبار فارسية عالية الأداء.', challenge: 'مواقع الأخبار بطيئة.', approach: 'Next.js مع ISR وCMS.', outcome: 'Lighthouse 97.' },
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
      en: { title: 'SadaT Toys', logline: 'WordPress toy store with a playful, conversion-focused catalog.', challenge: 'Showcase diverse toy categories with fast browsing on mobile.', approach: 'Custom WooCommerce theme, optimized product grids, RTL-ready layout.', outcome: 'Stronger product discovery and smoother checkout flow.' },
      fa: { title: 'SadaT Toys', logline: 'فروشگاه اسباب‌بازی با وردپرس و کاتالوگ جذاب.', challenge: 'نمایش دسته‌بندی‌های متنوع با سرعت بالا در موبایل.', approach: 'قالب WooCommerce سفارشی، گرید محصول بهینه و RTL.', outcome: 'کشف محصول بهتر و خرید راحت‌تر.' },
      ar: { title: 'SadaT Toys', logline: 'متجر ألعاب بووردبريس.', challenge: 'عرض فئات متنوعة بسرعة على الجوال.', approach: 'قالب WooCommerce مخصص.', outcome: 'اكتشاف منتجات أفضل.' },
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
  'All', 'AI', 'Mobile', 'SaaS', 'Web', 'E-comm', 'Platform', 'CRM', 'EdTech', 'Health', 'Media',
];
