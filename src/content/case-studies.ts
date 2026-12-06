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
  tech: string[];
  services: string[];
  copy: Record<Locale, CaseCopy>;
}

export const CASE_STUDIES: CaseStudy[] = [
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
        metaDesc: 'An operations console to inspect, monitor and improve deployed AI sales agents. Live feeds, template studio and feedback classifier cut AI errors by 40% in month one.',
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
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
