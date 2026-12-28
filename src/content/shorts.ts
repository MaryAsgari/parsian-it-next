import type { Locale } from '@/lib/i18n';

export interface Short {
  /** YouTube video id: youtube.com/shorts/<id> */
  id: string;
  /** publish date on YouTube */
  date: string;
  /** en is the title on YouTube without its hashtags; fa and ar are translations */
  title: Record<Locale, string>;
}

/**
 * Public Shorts on Maryam Askari's channel (SITE.youtube), newest first, as listed on YouTube on 2026-12-28.
 * To add one: put its entry at the top and save its portrait thumbnail as public/videos/shorts/<id>.webp
 * (405x720). The thumbnails are hosted here because YouTube's image host is blocked for many visitors in Iran.
 */
export const SHORTS: Short[] = [
  {
    id: 'rx461_M7_yo',
    date: '2026-12-23',
    title: {
      en: 'A Launched Feature Is NOT a Working Feature',
      fa: 'قابلیتی که منتشر شده، لزوماً کار نمی‌کند',
      ar: 'إطلاق الميزة لا يعني أنها تعمل',
    },
  },
  {
    id: 'qsHxNHA3wDY',
    date: '2026-12-22',
    title: {
      en: 'Where Human Review Belongs in AI Workflows',
      fa: 'جای بازبینی انسانی در فرایندهای هوش مصنوعی کجاست؟',
      ar: 'أين تقع المراجعة البشرية في سير عمل الذكاء الاصطناعي؟',
    },
  },
  {
    id: 'vXMpctLn7go',
    date: '2026-12-21',
    title: {
      en: 'Your Dashboard Has 12 Metrics. Which One Changes Your Plan?',
      fa: 'داشبورد شما ۱۲ شاخص دارد؛ کدام‌یک برنامه‌تان را عوض می‌کند؟',
      ar: 'لوحة بياناتك فيها 12 مؤشرًا، فأيها يغيّر خطتك؟',
    },
  },
  {
    id: 'WyoPjpN_iO8',
    date: '2026-12-15',
    title: {
      en: 'Build vs Buy Is a Maintenance Question',
      fa: 'بسازیم یا بخریم؟ مسئله، نگهداری است',
      ar: 'البناء أم الشراء؟ السؤال الحقيقي هو الصيانة',
    },
  },
  {
    id: 'QfrYZdojcDg',
    date: '2026-12-11',
    title: {
      en: 'Maryam Fit Widget',
      fa: 'ویجت Maryam Fit',
      ar: 'أداة Maryam Fit',
    },
  },
  {
    id: 'xK4cGF_Wfz4',
    date: '2026-12-08',
    title: {
      en: 'Your First Enterprise Customer Is Not Your Roadmap',
      fa: 'اولین مشتری سازمانی، نقشهٔ راه محصول شما نیست',
      ar: 'أول عميل مؤسسي ليس خارطة طريق منتجك',
    },
  },
  {
    id: 'FKVIBVhlaSk',
    date: '2026-12-06',
    title: {
      en: 'I Stopped Writing Trello Tickets by Hand',
      fa: 'دیگر تیکت‌های ترلو را دستی نمی‌نویسم',
      ar: 'توقفت عن كتابة بطاقات Trello يدويًا',
    },
  },
  {
    id: 'MjE2kGCmx7U',
    date: '2026-12-01',
    title: {
      en: 'Slow Releases: Inspect the Waiting Time First',
      fa: 'انتشار کند است؟ اول زمان‌های انتظار را بررسی کنید',
      ar: 'إصدارات بطيئة؟ افحص وقت الانتظار أولًا',
    },
  },
  {
    id: 'Lg3mnZxwT8U',
    date: '2026-11-28',
    title: {
      en: 'The Estimate Is Missing a Dependency Column',
      fa: 'برآورد شما یک ستون وابستگی کم دارد',
      ar: 'تقديرك ينقصه عمود للاعتماديات',
    },
  },
  {
    id: '0q11CBFI6zM',
    date: '2026-11-27',
    title: {
      en: 'Working Software Is NOT Valuable Software',
      fa: 'نرم‌افزاری که کار می‌کند، لزوماً ارزشمند نیست',
      ar: 'البرنامج الذي يعمل ليس بالضرورة برنامجًا ذا قيمة',
    },
  },
  {
    id: 'Xw4WxjWKjgc',
    date: '2026-11-26',
    title: {
      en: 'The MVP With No Hypothesis',
      fa: 'MVP بدون فرضیه',
      ar: 'منتج أولي (MVP) بلا فرضية',
    },
  },
  {
    id: 'Nk2uLDFEWqo',
    date: '2026-11-25',
    title: {
      en: 'Use AI to Draft the Spec, Then Break It',
      fa: 'پیش‌نویس سند نیازمندی را به هوش مصنوعی بسپارید، بعد به چالش بکشید',
      ar: 'دع الذكاء الاصطناعي يكتب مسودة المواصفات، ثم اختبر ثغراتها',
    },
  },
  {
    id: '6jBYhMZ0CmA',
    date: '2026-11-23',
    title: {
      en: 'Better Prompts Are NOT Proof Your AI Agent Improved',
      fa: 'پرامپت بهتر، دلیل بهتر شدن عامل هوش مصنوعی نیست',
      ar: 'تحسين الأوامر ليس دليلًا على تحسّن وكيل الذكاء الاصطناعي',
    },
  },
  {
    id: 'N6mQ4VzDEmU',
    date: '2026-11-21',
    title: {
      en: 'Test What Does Not Transfer Before You Scale',
      fa: 'پیش از گسترش، آنچه را به بازار جدید منتقل نمی‌شود آزمایش کنید',
      ar: 'قبل التوسع، اختبر ما لا ينتقل إلى السوق الجديدة',
    },
  },
  {
    id: 'xffkjnCy_Co',
    date: '2026-11-20',
    title: {
      en: 'Customers Don\'t Know What They Want',
      fa: 'مشتری‌ها نمی‌دانند چه می‌خواهند',
      ar: 'العملاء لا يعرفون ما يريدون',
    },
  },
  {
    id: 'cOdLMNNCEP4',
    date: '2026-11-19',
    title: {
      en: 'Handoffs Fail Where Ownership Gets Vague',
      fa: 'تحویل کار جایی شکست می‌خورد که مسئول مشخص نیست',
      ar: 'يفشل تسليم العمل حين تغيب المسؤولية الواضحة',
    },
  },
  {
    id: 'zMIndryCFLg',
    date: '2026-11-18',
    title: {
      en: 'Your Bug Backlog Is a Strategy Signal',
      fa: 'فهرست باگ‌ها یک نشانهٔ راهبردی است',
      ar: 'قائمة الأخطاء المتراكمة إشارة استراتيجية',
    },
  },
  {
    id: 'AA3nU97nRBg',
    date: '2026-11-18',
    title: {
      en: 'Your Developers Are NOT Slow, Your Decisions Are',
      fa: 'توسعه‌دهندگان شما کند نیستند، تصمیم‌هایتان کند است',
      ar: 'مطوروك ليسوا بطيئين، بل قراراتك هي البطيئة',
    },
  },
  {
    id: 'NzmIBbS7yp8',
    date: '2026-11-12',
    title: {
      en: 'Disagree With Options, Not Objections',
      fa: 'با ارائهٔ گزینه مخالفت کنید، نه با ایراد گرفتن',
      ar: 'عبّر عن اختلافك بالبدائل لا بالاعتراضات',
    },
  },
  {
    id: 'eE9qUCy8m1Q',
    date: '2026-11-12',
    title: {
      en: 'Why AI Didn\'t Fix Your Deadlines',
      fa: 'چرا هوش مصنوعی مشکل ددلاین‌های شما را حل نکرد؟',
      ar: 'لماذا لم يحل الذكاء الاصطناعي مشكلة مواعيدك النهائية؟',
    },
  },
  {
    id: 'Kdxg0oTgJxw',
    date: '2026-11-08',
    title: {
      en: 'Onboarding Is a Product Problem',
      fa: 'ورود نیروی جدید، یک مسئلهٔ محصول است',
      ar: 'تهيئة الموظفين الجدد مشكلة منتج',
    },
  },
  {
    id: 'sDBFPpVjvnM',
    date: '2026-11-03',
    title: {
      en: 'Why Every Sprint Ends With Carryover',
      fa: 'چرا هر اسپرینت با کار ناتمام تمام می‌شود؟',
      ar: 'لماذا ينتهي كل سبرنت بمهام مرحّلة؟',
    },
  },
  {
    id: 'IJlQIG3a_8c',
    date: '2026-11-02',
    title: {
      en: 'AI Built the Feature. Who Owns It?',
      fa: 'هوش مصنوعی قابلیت را ساخت؛ مسئولش کیست؟',
      ar: 'الذكاء الاصطناعي بنى الميزة، فمن المسؤول عنها؟',
    },
  },
  {
    id: 'lYNAwpj3YTs',
    date: '2026-10-26',
    title: {
      en: 'Give Your AI Pilot an Exit Criterion',
      fa: 'برای پایلوت هوش مصنوعی خود معیار پایان بگذارید',
      ar: 'ضع معيار خروج لمشروعك التجريبي في الذكاء الاصطناعي',
    },
  },
  {
    id: 'GprOiPABKpI',
    date: '2026-10-25',
    title: {
      en: 'Feature Request Is Not the Requirement',
      fa: 'درخواست قابلیت، همان نیازمندی نیست',
      ar: 'طلب الميزة ليس هو المتطلب',
    },
  },
  {
    id: 'rFG-CSao8Ok',
    date: '2026-10-24',
    title: {
      en: 'Define “Done” Before You Start | Avoid Project Rework',
      fa: 'پیش از شروع، «انجام‌شده» را تعریف کنید تا دوباره‌کاری نشود',
      ar: 'عرّف معنى «منجز» قبل أن تبدأ لتتجنب إعادة العمل',
    },
  },
  {
    id: 'I1KLbtleXMs',
    date: '2026-10-20',
    title: {
      en: 'Done… or Just Coded? | Definition of Done',
      fa: 'انجام شد… یا فقط کدش نوشته شد؟',
      ar: 'هل أُنجز العمل… أم كُتب الكود فقط؟',
    },
  },
  {
    id: 'VHpRimXF3f4',
    date: '2026-10-16',
    title: {
      en: 'Your Backlog Is NOT Your Product Strategy',
      fa: 'بک‌لاگ شما، راهبرد محصول شما نیست',
      ar: 'قائمة المهام المتراكمة ليست استراتيجية منتجك',
    },
  },
  {
    id: 'W431zPInHS0',
    date: '2026-10-10',
    title: {
      en: 'AI Can Build It. But Should We?',
      fa: 'هوش مصنوعی می‌تواند بسازد؛ اما باید بسازیم؟',
      ar: 'الذكاء الاصطناعي يستطيع بناءه، لكن هل ينبغي ذلك؟',
    },
  },
  {
    id: 'uz6lgT9npbo',
    date: '2026-10-06',
    title: {
      en: '“Can We Just Add This?” — How Scope Creep Starts',
      fa: '«می‌شود فقط این را هم اضافه کنیم؟» شروع گسترش بی‌رویهٔ پروژه',
      ar: '«هل يمكننا إضافة هذا فقط؟» هكذا يبدأ تضخم نطاق المشروع',
    },
  },
  {
    id: 'u8GWIEqExmM',
    date: '2026-10-03',
    title: {
      en: 'AI Can Automate a Broken Process. That’s the Problem.',
      fa: 'هوش مصنوعی می‌تواند فرایند معیوب را خودکار کند؛ مشکل همین است',
      ar: 'يمكن للذكاء الاصطناعي أتمتة عملية معطوبة، وهذه هي المشكلة',
    },
  },
  {
    id: 'O_Ai1PE_JBU',
    date: '2026-09-09',
    title: {
      en: 'If Everything Is High Priority, Nothing Is High Priority',
      fa: 'وقتی همه‌چیز اولویت بالا دارد، هیچ‌چیز اولویت ندارد',
      ar: 'إذا كان كل شيء أولوية قصوى، فلا شيء أولوية',
    },
  },
  {
    id: '6CQWhxXhPec',
    date: '2026-09-08',
    title: {
      en: 'Perfection can kill a great product',
      fa: 'کمال‌گرایی می‌تواند یک محصول عالی را از بین ببرد',
      ar: 'السعي إلى الكمال قد يقتل منتجًا رائعًا',
    },
  },
];
