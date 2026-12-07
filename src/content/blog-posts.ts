/**
 * Blog posts, per language. A post appears only in the languages it has copy for.
 * Body strings: "## " starts a subheading, "- " a list item, anything else is a paragraph.
 * EN and AR copy are drafts for review. No client numbers or results are claimed.
 */
import type { Locale } from '@/lib/i18n';

export interface PostCopy {
  title: string;
  /** <title> override for search results; falls back to title. */
  metaTitle?: string;
  excerpt: string;
  body: string[];
  links?: { href: string; label: string }[];
}

export interface BlogPost {
  slug: string;
  cover: string;
  /** ISO date, used for EN/AR display and structured data. */
  date: string;
  /** Persian (Jalali) date shown on /fa/. */
  faDate?: string;
  copy: Partial<Record<Locale, PostCopy>>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    "slug": "crm-for-logistics-companies",
    "cover": "/blog/crm-for-logistics-companies.svg",
    "date": "2026-12-07",
    "copy": {
      "en": {
        "title": "CRM for logistics companies: what to build first",
        "metaTitle": "CRM for Logistics Companies: What to Build First",
        "excerpt": "Logistics sales teams don't need another generic CRM. They need quotes, inventory, deliveries and calls in one place. Here is what to build first.",
        "body": [
          "A logistics company sells something that keeps moving after the deal closes. The quote depends on size, distance and availability, and the sale isn't finished until the delivery is. That is why off-the-shelf CRMs, built around a simple pipeline of leads and deals, often leave logistics teams running the real work in spreadsheets and phone notes.",
          "We built the CRM and logistics modules for UsedConex, a US shipping container marketplace, and the same lessons apply to freight forwarders, moving companies and equipment dealers. Here is what we recommend building first.",
          "## 1. One customer record, fed by every channel",
          "Leads arrive by phone, web forms, chat and, more and more, AI agents. Every one of them should land on the same customer record, with the conversation history attached. If a rep has to check three tools to answer \"what did we promise this customer?\", the CRM has already failed.",
          "## 2. Quotes built from live data",
          "In logistics, price is a calculation: product or service, distance, delivery window and stock. Connect the quote screen to that data instead of asking reps to look it up. Fast, consistent quotes win deals, and they let you see later which quotes converted.",
          "## 3. Inventory and availability next to the deal",
          "A rep shouldn't sell what isn't available. Showing stock or capacity by location inside the deal view prevents the most expensive kind of mistake: a promise the operations team can't keep.",
          "## 4. Delivery as part of the pipeline",
          "Extend the pipeline past \"won\". Scheduled, dispatched, delivered and invoiced are sales stages too, because that is where customers complain, cancel or come back. A logistics view that sales and operations both see removes most \"where is my order?\" calls.",
          "## 5. Calls and SMS inside the CRM",
          "Phone is still the main sales channel in logistics. Click-to-call, automatic call logging and SMS from the customer record save reps time and give managers real data. If you use RingCentral, its APIs make this integration straightforward. Our RingCentral CRM integration guide covers the details.",
          "## 6. Roles that match how the company works",
          "Sales reps, dispatchers, managers and partners need different views and permissions. Design roles early: retrofitting them into a live system is slow and risky.",
          "## What to leave for later",
          "Advanced forecasting, complex commission rules and custom report builders are valuable, but they depend on clean data from the steps above. Ship the core flow first, put it in front of the team, and let real use decide what comes next.",
          "## Build or buy?",
          "If your process fits a standard pipeline, a configured off-the-shelf CRM is cheaper. If your quotes, inventory and deliveries are your competitive edge, a custom CRM, or a custom layer on top of an existing one, usually pays for itself. We are happy to look at your process and tell you honestly which side you are on."
        ],
        "links": [
          {
            "href": "/en/services/crm-development/",
            "label": "Custom CRM development"
          },
          {
            "href": "/en/case-studies/usedconex/",
            "label": "UsedConex case study"
          },
          {
            "href": "/en/blog/ringcentral-crm-integration/",
            "label": "RingCentral CRM integration guide"
          }
        ]
      }
    }
  },
  {
    "slug": "ringcentral-crm-integration",
    "cover": "/blog/ringcentral-crm-integration.svg",
    "date": "2026-12-07",
    "copy": {
      "en": {
        "title": "RingCentral CRM integration: a practical guide for custom CRMs",
        "metaTitle": "RingCentral CRM Integration: A Practical Guide for Custom CRMs",
        "excerpt": "How to connect RingCentral to a custom CRM: click-to-call, automatic call logs, SMS and recordings, and the pitfalls to plan for.",
        "body": [
          "RingCentral ships ready-made integrations for the big CRMs. If your company runs a custom CRM, or a heavily customized one, you connect it yourself through the RingCentral platform APIs. We have done this for a US sales team, and this guide covers what to build, in what order, and what tends to go wrong.",
          "## What the integration should do",
          "- Click-to-call from any phone number in the CRM.",
          "- Show the caller's customer record when a call comes in.",
          "- Log every call automatically on the right record: direction, duration, result and the rep who took it.",
          "- Send and receive SMS from the customer record, and keep the thread there.",
          "- Link call recordings to the record, for reps and managers with the right permission.",
          "## Two ways to build it",
          "The quickest route is RingCentral's embeddable phone widget inside your CRM. It gives reps a familiar dialer in the browser, and your code listens to its events to open records and save call logs. The second route is a server-side integration: your backend talks to the REST API, subscribes to call and message events through webhooks, and writes them to the database. Most teams end up with both, the widget for reps and the server for reliable logging and reporting.",
          "## Authentication",
          "Server-side apps usually authenticate with the JWT flow, which lets a backend service connect without a user signing in each time. Keep the credentials in a secret store, never in the front end, and give the app only the permissions it needs.",
          "## Matching calls to customers",
          "Phone numbers are messy. Store them in one format (E.164, such as +15551234567) and normalize every number you receive the same way before you search. Decide what happens when a number matches two records, or none: we create a lead for unknown numbers and ask the rep to confirm duplicates.",
          "## Pitfalls to plan for",
          "- Webhook subscriptions expire. Renew them on a schedule and alert someone when renewal fails, or logging silently stops.",
          "- Events can arrive twice or out of order. Make the handler idempotent, keyed on the call or message id.",
          "- API rate limits apply. Queue bulk jobs such as importing call history instead of firing them all at once.",
          "- Recordings are sensitive. Check consent rules for the states and countries you call, and restrict who can play them.",
          "## Where it pays off",
          "Once calls and messages live on the customer record, managers see real activity instead of self-reported numbers, and reps stop switching between tools. It also gives an AI sales agent or a scoring model the history it needs. In a logistics or sales-heavy business, this is often the integration with the fastest payback."
        ],
        "links": [
          {
            "href": "/en/services/crm-development/",
            "label": "Custom CRM development"
          },
          {
            "href": "/en/blog/crm-for-logistics-companies/",
            "label": "CRM for logistics companies"
          },
          {
            "href": "/en/case-studies/usedconex/",
            "label": "UsedConex case study"
          }
        ]
      }
    }
  },
  {
    "slug": "when-to-hire-a-product-management-consultant",
    "cover": "/blog/when-to-hire-a-product-management-consultant.svg",
    "date": "2026-12-07",
    "copy": {
      "en": {
        "title": "When to hire a product management consultant",
        "metaTitle": "When to Hire a Product Management Consultant (and What You Get)",
        "excerpt": "A product management consultant is worth it when the team is busy but the product isn't moving. Five signs, and what a good engagement delivers.",
        "body": [
          "Many companies have capable developers and a clear market, yet their product keeps stalling. Releases slip, priorities change every week and nobody can say which features actually matter to customers. Often the missing piece isn't more engineers. It is product management: someone who turns business goals into clear decisions the team can build.",
          "## Five signs you need outside product help",
          "- The roadmap is a wish list. Everything is important, so nothing is.",
          "- Developers wait for answers. Requirements arrive late, change often or contradict each other.",
          "- You are rebuilding instead of improving. A redesign or a rewrite is on the table and nobody can say why the last version failed.",
          "- Sales promises features the team never planned.",
          "- You are about to start a large project, such as a new CRM or a mobile app, and need it scoped before you commit budget.",
          "## What a consultant actually does",
          "A good product management consultant doesn't hand you a slide deck and leave. In the first weeks they talk to users and stakeholders, map how the product is used today, and agree on the problem worth solving. Then they turn it into something the team can act on: a prioritized roadmap, clear specs with goals, non-goals and acceptance criteria, and a release plan.",
          "## What to expect from the engagement",
          "- A written product goal and success measure that the leadership agrees on.",
          "- A roadmap ranked by value and effort, with what is deliberately left out.",
          "- Specs the developers can build from without daily clarification.",
          "- A working rhythm: planning, review and release that the team can keep after the consultant leaves.",
          "## Interim product manager or advisor?",
          "If you have no product manager, an interim one can run the work hands-on for a few months while you hire. If you already have one, an advisor can coach them and review key decisions a few hours a week. Both should leave the team stronger, not dependent.",
          "## How we work",
          "At Parsian IT, product management sits next to engineering. We have led products such as the UsedConex CRM redesign from discovery to release, so our advice comes with an understanding of what it costs to build. If your product is stuck, a short discovery engagement is usually the fastest way to find out why."
        ],
        "links": [
          {
            "href": "/en/services/product-management-consulting/",
            "label": "Product management consulting"
          },
          {
            "href": "/en/blog/writing-a-useful-product-spec/",
            "label": "What should a useful product spec contain?"
          },
          {
            "href": "/en/blog/why-software-projects-fail/",
            "label": "Why do software projects fail?"
          }
        ]
      }
    }
  },
  {
    "slug": "why-software-projects-fail",
    "cover": "/blog/why-software-projects-fail.svg",
    "date": "2026-12-01",
    "faDate": "۱۴۰۵/۰۹/۱۰",
    "copy": {
      "fa": {
        "title": "چرا پروژه‌های نرم‌افزاری شکست می‌خورند؟",
        "excerpt": "بیشتر شکست‌ها از کد نیستند؛ از تعریف نشدن مسئله، تغییر مداوم هدف و نبود یک تصمیم‌گیرند.",
        "body": [
          "وقتی پروژه‌ای شکست می‌خورد، معمولاً اولین توضیح این است که تیم فنی ضعیف بوده است. در تجربه‌ی من، ریشه‌ی بیشتر این شکست‌ها چیز دیگری است: مسئله‌ای که هیچ‌وقت به‌درستی تعریف نشده، هدفی که هر چند هفته عوض می‌شود و نبود فردی که بتواند درباره‌ی اولویت‌ها تصمیم بگیرد.",
          "پیشنهاد عملی این است که قبل از شروع کد، سه پرسش را روشن کنید: کاربر دقیقاً چه مشکلی را حل می‌کند، معیار موفقیت چیست و چه چیزی عمداً در این نسخه نیست. این سه جواب ساده، بیشتر بازنویسی‌ها و کارهای نیمه‌تمام را جلوگیری می‌کنند."
        ]
      },
      "en": {
        "title": "Why do software projects fail?",
        "metaTitle": "Why Software Projects Fail (and 3 Questions That Prevent It)",
        "excerpt": "Most failures don't start in the code. They start with a problem nobody defined, a goal that keeps moving, and no one who can make the call.",
        "body": [
          "When a software project fails, the first explanation is usually that the technical team was weak. In our experience the root cause is something else: a problem that was never clearly defined, a goal that changes every few weeks, and no single person who can decide on priorities.",
          "## The three real causes",
          "- The problem was never defined. The team builds features, but nobody can say in one sentence what the user is trying to get done.",
          "- The goal keeps moving. Every new idea joins the current release, so nothing ever ships finished.",
          "- Nobody owns the decision. When two stakeholders disagree, the team waits, or quietly builds both.",
          "## Three questions to answer before writing code",
          "Before the first line of code, get written answers to three questions:",
          "- What exact problem does this solve for the user?",
          "- How will we know it worked? Pick one measure of success.",
          "- What is deliberately not in this version?",
          "These three simple answers prevent most rewrites and half-finished work. They also give the team a way to say no to a new request without a long argument: if it doesn't serve the problem or the success measure, it waits.",
          "## Who should own the answers",
          "One person, usually the product manager or the founder, should own these answers and be available to make the call when they are challenged. Technical skill matters, but a strong team with a moving target will still fail. A clear target makes an average team effective."
        ],
        "links": [
          {
            "href": "/en/services/product-management-consulting/",
            "label": "Product management consulting"
          },
          {
            "href": "/en/blog/writing-a-useful-product-spec/",
            "label": "What should a useful product spec contain?"
          }
        ]
      },
      "ar": {
        "title": "لماذا تفشل مشاريع البرمجيات؟",
        "metaTitle": "لماذا تفشل مشاريع البرمجيات؟ وثلاثة أسئلة تمنع ذلك",
        "excerpt": "معظم حالات الفشل لا تبدأ في الكود، بل في مشكلة لم تُعرَّف، وهدف يتغير باستمرار، وغياب من يملك القرار.",
        "body": [
          "عندما يفشل مشروع برمجي، يكون التفسير الأول عادةً أن الفريق التقني كان ضعيفًا. لكن السبب الحقيقي في تجربتنا شيء آخر: مشكلة لم تُعرَّف بوضوح، وهدف يتغير كل بضعة أسابيع، وغياب شخص واحد يستطيع أن يقرر الأولويات.",
          "## الأسباب الثلاثة الحقيقية",
          "- المشكلة لم تُعرَّف: الفريق يبني ميزات، لكن لا أحد يستطيع أن يقول في جملة واحدة ما الذي يحاول المستخدم إنجازه.",
          "- الهدف يتحرك: كل فكرة جديدة تنضم إلى الإصدار الحالي، فلا يكتمل شيء.",
          "- لا أحد يملك القرار: عندما يختلف طرفان، ينتظر الفريق أو يبني الخيارين معًا.",
          "## ثلاثة أسئلة قبل كتابة الكود",
          "قبل السطر الأول من الكود، احصلوا على إجابات مكتوبة لثلاثة أسئلة:",
          "- ما المشكلة المحددة التي يحلها هذا المنتج للمستخدم؟",
          "- كيف سنعرف أنه نجح؟ اختاروا مقياسًا واحدًا للنجاح.",
          "- ما الذي لن يكون في هذا الإصدار عن قصد؟",
          "هذه الإجابات البسيطة تمنع معظم إعادة الكتابة والعمل غير المكتمل، وتمنح الفريق طريقة لرفض الطلبات الجديدة دون جدال طويل: ما لا يخدم المشكلة أو مقياس النجاح ينتظر.",
          "## من يملك هذه الإجابات؟",
          "يجب أن يملكها شخص واحد، غالبًا مدير المنتج أو المؤسس، وأن يكون متاحًا لاتخاذ القرار عند الاعتراض عليها. المهارة التقنية مهمة، لكن الفريق القوي مع هدف متحرك سيفشل أيضًا، بينما الهدف الواضح يجعل الفريق العادي فعّالًا."
        ],
        "links": [
          {
            "href": "/ar/services/product-management-consulting/",
            "label": "استشارات إدارة المنتجات"
          },
          {
            "href": "/ar/blog/writing-a-useful-product-spec/",
            "label": "ماذا يجب أن تتضمن وثيقة المنتج؟"
          }
        ]
      }
    }
  },
  {
    "slug": "ai-agents-in-real-products",
    "cover": "/blog/ai-agents-in-real-products.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۰۹/۲۴",
    "copy": {
      "fa": {
        "title": "عامل‌های هوش مصنوعی در محصولات واقعی",
        "excerpt": "وقتی یک عامل هوشمند را وارد محصول می‌کنید، باید مرز اختیارش، ثبت عملیات و راه بازگشت را از اول طراحی کنید.",
        "body": [
          "عامل هوش مصنوعی فقط یک مدل زبانی نیست که پاسخ می‌دهد؛ گاهی داده‌ها را تغییر می‌دهد، پیام می‌فرستد یا سفارش ثبت می‌کند. به همین دلیل، پیش از افزودن هر قابلیت باید مشخص شود که عامل چه کارهایی را بدون تأیید انسان انجام می‌دهد.",
          "در عمل، سه چیز را از ابتدا لازم می‌دانم: فهرست روشن از اقدام‌های مجاز، ثبت کامل هر تصمیم و راهی ساده برای برگرداندن تغییر. عامل خوب عامل محدودی است که اشتباهش قابل جبران باشد."
        ]
      },
      "en": {
        "title": "AI agents in real products: limits, logs and a way back",
        "metaTitle": "AI Agents in Real Products: Limits, Logs and Undo",
        "excerpt": "When you put an AI agent inside a product, design its authority, its audit trail and its undo path from day one.",
        "body": [
          "An AI agent is not just a language model that answers questions. Sometimes it changes data, sends messages or places orders. That is why, before adding any capability, you need to decide which actions the agent may take without a human's approval.",
          "## Three things to design from the start",
          "- A clear list of allowed actions. Everything not on the list needs a human, at least at first.",
          "- A full log of every decision: what the agent saw, what it decided and what it did.",
          "- A simple way to undo a change. If an action can't be reversed, it shouldn't be automatic.",
          "## Start narrow, then widen",
          "Give the agent a small job it can do well, such as answering standard sales questions, and let people review its conversations. Operator feedback shows where it goes wrong, and that feedback is the material for the next version. Widen its authority only when the logs show it is ready.",
          "## A good agent is a limited agent",
          "The most useful agents are not the ones that can do everything. They are the ones whose mistakes are easy to see and cheap to fix. Operators need a console where they can watch conversations live, inspect a single decision and correct the agent's templates without waiting for a developer. That is how we built the sales agent and admin console for UsedConex."
        ],
        "links": [
          {
            "href": "/en/services/ai-agent-development/",
            "label": "AI agent development"
          },
          {
            "href": "/en/case-studies/usedconex/",
            "label": "UsedConex case study"
          },
          {
            "href": "/en/case-studies/ai-agent-console/",
            "label": "AI Agent Console case study"
          }
        ]
      },
      "ar": {
        "title": "وكلاء الذكاء الاصطناعي في المنتجات الحقيقية",
        "metaTitle": "وكلاء الذكاء الاصطناعي في المنتجات الحقيقية: الحدود والسجل والتراجع",
        "excerpt": "عند إدخال وكيل ذكي إلى منتجك، صمّم حدود صلاحياته وسجل عملياته وطريقة التراجع عنها من اليوم الأول.",
        "body": [
          "وكيل الذكاء الاصطناعي ليس مجرد نموذج لغوي يجيب عن الأسئلة؛ فهو أحيانًا يغيّر البيانات أو يرسل الرسائل أو يسجل الطلبات. لذلك يجب أن تحدد قبل إضافة أي قدرة ما الأفعال التي يُسمح للوكيل بتنفيذها دون موافقة إنسان.",
          "## ثلاثة أمور تُصمَّم من البداية",
          "- قائمة واضحة بالأفعال المسموح بها، وكل ما عداها يحتاج إلى إنسان، على الأقل في البداية.",
          "- سجل كامل لكل قرار: ماذا رأى الوكيل، وماذا قرر، وماذا فعل.",
          "- طريقة بسيطة للتراجع عن أي تغيير. ما لا يمكن التراجع عنه لا ينبغي أن يكون تلقائيًا.",
          "## ابدأ بنطاق ضيق ثم وسّعه",
          "امنح الوكيل مهمة صغيرة يتقنها، مثل الإجابة عن أسئلة المبيعات المعتادة، ودع الفريق يراجع محادثاته. ملاحظات المشغلين تكشف أين يخطئ، وهي مادة الإصدار التالي. لا توسّع صلاحياته إلا عندما تُظهر السجلات أنه جاهز.",
          "## الوكيل الجيد وكيل محدود",
          "أنفع الوكلاء ليسوا من يستطيعون فعل كل شيء، بل من تكون أخطاؤهم سهلة الاكتشاف ورخيصة الإصلاح. يحتاج المشغلون إلى لوحة يراقبون فيها المحادثات مباشرة ويفحصون كل قرار ويعدّلون قوالب الوكيل دون انتظار مطوّر. هكذا بنينا وكيل المبيعات ولوحة الإدارة لمنصة UsedConex."
        ],
        "links": [
          {
            "href": "/ar/services/ai-agent-development/",
            "label": "تطوير وكلاء الذكاء الاصطناعي"
          },
          {
            "href": "/ar/case-studies/usedconex/",
            "label": "دراسة حالة UsedConex"
          }
        ]
      }
    }
  },
  {
    "slug": "mvp-before-the-full-system",
    "cover": "/blog/mvp-before-the-full-system.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۱۰/۰۲",
    "copy": {
      "fa": {
        "title": "نسخه‌ی اولیه‌ی محصول، قبل از سیستم کامل",
        "excerpt": "برای آزمودن یک ایده لازم نیست همه‌چیز ساخته شود؛ یک مسیر کامل و واقعی کافی است.",
        "body": [
          "بسیاری از تیم‌ها سال‌ها روی سیستمی بزرگ کار می‌کنند و هنوز نمی‌دانند کاربر آن را می‌خواهد یا نه. نسخه‌ی اولیه‌ی محصول یعنی ساخت کوچک‌ترین مسیری که یک کار واقعی را از ابتدا تا انتها انجام می‌دهد.",
          "انتخاب این مسیر مهم است. یک جریان کامل مثل ثبت سفارش یا ارسال درخواست، بهتر از ده صفحه‌ی ناقص است. بعد از استفاده‌ی واقعی، همان مسیر را گسترش دهید."
        ]
      },
      "en": {
        "title": "Build the first version before the full system",
        "metaTitle": "MVP First: Build One Complete Flow Before the Full System",
        "excerpt": "You don't need to build everything to test an idea. One complete, real path is enough.",
        "body": [
          "Many teams spend years building a large system and still don't know whether users want it. A minimum viable product means building the smallest path that does one real job from start to finish.",
          "## Pick one complete flow",
          "Choosing that path matters. One complete flow, such as placing an order or submitting a request, beats ten half-built screens. A user can't judge a product from screens that don't connect, but they can tell you whether a working flow solves their problem.",
          "## What complete means",
          "- A real user can start and finish the task without help.",
          "- The data is stored and reaches the person who acts on it.",
          "- You can measure whether people use it.",
          "## Grow from real use",
          "After real use, extend that same path: add the next step people ask for, fix the place where they drop off, and only then add a second flow. Each addition is backed by evidence instead of a guess, and the full system ends up shaped by the people who use it."
        ],
        "links": [
          {
            "href": "/en/services/product-management-consulting/",
            "label": "Product management consulting"
          },
          {
            "href": "/en/services/web-development/",
            "label": "Web development"
          }
        ]
      },
      "ar": {
        "title": "النسخة الأولى من المنتج قبل النظام الكامل",
        "metaTitle": "النسخة الأولى من المنتج (MVP) قبل النظام الكامل",
        "excerpt": "لاختبار فكرة لا تحتاج إلى بناء كل شيء؛ يكفي مسار واحد كامل وحقيقي.",
        "body": [
          "تقضي فرق كثيرة سنوات في بناء نظام كبير ثم لا تعرف بعد هل يريده المستخدمون أم لا. النسخة الأولى من المنتج تعني بناء أصغر مسار ينجز مهمة حقيقية واحدة من البداية إلى النهاية.",
          "## اختر مسارًا واحدًا كاملًا",
          "اختيار هذا المسار مهم. مسار كامل واحد، مثل تسجيل طلب أو إرسال استفسار، أفضل من عشر شاشات ناقصة. لا يستطيع المستخدم الحكم على منتج من شاشات غير مترابطة، لكنه يستطيع أن يخبرك هل يحل المسار العامل مشكلته.",
          "## ما معنى كامل؟",
          "- يستطيع مستخدم حقيقي أن يبدأ المهمة وينهيها دون مساعدة.",
          "- تُحفظ البيانات وتصل إلى الشخص المسؤول عن التنفيذ.",
          "- يمكنك قياس هل يستخدمه الناس فعلًا.",
          "## نمِّه من الاستخدام الحقيقي",
          "بعد الاستخدام الحقيقي، وسّع المسار نفسه: أضف الخطوة التالية التي يطلبها الناس، وأصلح الموضع الذي يتوقفون عنده، ثم أضف مسارًا ثانيًا. هكذا تستند كل إضافة إلى دليل لا إلى تخمين."
        ],
        "links": [
          {
            "href": "/ar/services/product-management-consulting/",
            "label": "استشارات إدارة المنتجات"
          },
          {
            "href": "/ar/services/web-development/",
            "label": "تطوير المواقع"
          }
        ]
      }
    }
  },
  {
    "slug": "headless-cms-or-classic-wordpress",
    "cover": "/blog/headless-cms-or-classic-wordpress.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۱۰/۱۲",
    "copy": {
      "fa": {
        "title": "وردپرس کلاسیک یا معماری جدا (Headless)؟",
        "excerpt": "انتخاب بین وردپرس و فرانت‌اند جدا به نیاز محتوا، سرعت و تیم بستگی دارد، نه به مد روز بودن.",
        "body": [
          "وردپرس برای سایت‌های محتوایی و فروشگاهی با افزونه‌های آماده گزینه‌ی سریعی است و بیشتر تیم‌ها آن را می‌شناسند. اگر سایت باید تجربه‌ی تعاملی سنگین و عملکرد بالا داشته باشد، معماری جدا با فرانت‌اند مستقل می‌تواند مناسب‌تر باشد.",
          "پیش از تصمیم، این پرسش‌ها را بپرسید: چه کسی محتوا را منتشر می‌کند، چه افزونه‌هایی واقعاً لازم است و تیم توسعه چه ابزارهایی را بلد است. پاسخ این‌ها بیشتر از هر ترند فنی به شما می‌گوید که کدام مسیر درست است."
        ]
      },
      "en": {
        "title": "Classic WordPress or headless architecture?",
        "metaTitle": "Classic WordPress or Headless CMS? How to Choose",
        "excerpt": "The choice between WordPress and a separate front end depends on your content, speed needs and team, not on what's in fashion.",
        "body": [
          "WordPress is a fast option for content sites and online stores that can rely on ready-made plugins, and most teams know it. If the site needs a heavy interactive experience and high performance, a headless architecture with an independent front end, such as Next.js reading content from a CMS, may be a better fit.",
          "## When classic WordPress is the right call",
          "- Marketing or editorial staff publish often and want a familiar editor.",
          "- Most features exist as well-maintained plugins: forms, SEO, WooCommerce.",
          "- Budget and timeline are tight.",
          "## When headless pays off",
          "- The site behaves like an application, with dashboards, configurators or real-time data.",
          "- Speed and Core Web Vitals are a business requirement.",
          "- The same content feeds a website, a mobile app and other channels.",
          "## Questions to ask before you decide",
          "Who publishes the content? Which plugins are truly needed? Which tools does the development team know well? The answers tell you more than any technical trend about which path is right. A headless site the team can't maintain is worse than a well-built WordPress site."
        ],
        "links": [
          {
            "href": "/en/services/web-development/",
            "label": "Web development"
          },
          {
            "href": "/en/web-design/",
            "label": "Website design"
          }
        ]
      },
      "ar": {
        "title": "ووردبريس التقليدي أم البنية المنفصلة (Headless)؟",
        "metaTitle": "ووردبريس التقليدي أم Headless CMS؟ كيف تختار",
        "excerpt": "الاختيار بين ووردبريس وواجهة أمامية منفصلة يعتمد على المحتوى والسرعة والفريق، لا على الموضة.",
        "body": [
          "ووردبريس خيار سريع لمواقع المحتوى والمتاجر التي تعتمد على إضافات جاهزة، ومعظم الفرق تعرفه. أما إذا احتاج الموقع إلى تجربة تفاعلية ثقيلة وأداء عالٍ، فقد تكون البنية المنفصلة بواجهة مستقلة، مثل Next.js التي تقرأ المحتوى من نظام إدارة محتوى، أنسب.",
          "## متى يكون ووردبريس التقليدي الخيار الصحيح؟",
          "- فريق التسويق أو التحرير ينشر كثيرًا ويريد محررًا مألوفًا.",
          "- معظم الميزات متوفرة كإضافات موثوقة: النماذج وتحسين محركات البحث وWooCommerce.",
          "- الميزانية والجدول الزمني محدودان.",
          "## متى تستحق البنية المنفصلة؟",
          "- الموقع يعمل كتطبيق، بلوحات تحكم أو أدوات تهيئة أو بيانات لحظية.",
          "- السرعة ومؤشرات Core Web Vitals متطلب تجاري.",
          "- المحتوى نفسه يغذي موقعًا وتطبيق جوال وقنوات أخرى.",
          "## أسئلة قبل القرار",
          "من ينشر المحتوى؟ ما الإضافات الضرورية فعلًا؟ ما الأدوات التي يتقنها فريق التطوير؟ هذه الإجابات تخبرك أكثر من أي توجه تقني. موقع منفصل لا يستطيع الفريق صيانته أسوأ من موقع ووردبريس مبني جيدًا."
        ],
        "links": [
          {
            "href": "/ar/services/web-development/",
            "label": "تطوير المواقع"
          },
          {
            "href": "/ar/web-design/",
            "label": "تصميم المواقع"
          }
        ]
      }
    }
  },
  {
    "slug": "writing-a-useful-product-spec",
    "cover": "/blog/writing-a-useful-product-spec.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۱۰/۲۰",
    "copy": {
      "fa": {
        "title": "یک سند محصول مفید چه باید داشته باشد؟",
        "excerpt": "سند محصول باید تصمیم‌ها را ثبت کند، نه فقط فهرست خواسته‌ها را؛ هدف، غیرهدف‌ها و معیار پذیرش کافی است.",
        "body": [
          "سندی که فقط فهرستی طولانی از امکانات است، به تیم کمک نمی‌کند تصمیم بگیرد. یک سند خوب سه بخش دارد: هدفی که قرار است به آن برسیم، آنچه عمداً انجام نمی‌دهیم و معیاری که با آن می‌فهمیم کار تمام شده است.",
          "بخش غیرهدف‌ها را جدی بگیرید. وقتی بنویسید چه چیزی در این نسخه نیست، جلوی درخواست‌های ناگهانی را می‌گیرید و تیم را در مسیر نگه می‌دارید."
        ]
      },
      "en": {
        "title": "What should a useful product spec contain?",
        "metaTitle": "How to Write a Useful Product Spec: Goals, Non-Goals, Acceptance Criteria",
        "excerpt": "A product spec should record decisions, not just a list of wishes. A goal, non-goals and acceptance criteria are enough.",
        "body": [
          "A document that is just a long list of features doesn't help the team decide anything. A good spec has three parts: the goal we are trying to reach, what we are deliberately not doing, and the criteria that tell us the work is done.",
          "## 1. The goal",
          "One or two sentences about the user's problem and the outcome we expect. If the team can't repeat the goal from memory, it is too long.",
          "## 2. Non-goals",
          "Take this section seriously. When you write down what is not in this version, you block sudden requests and keep the team on track. Non-goals are also where you record the hard trade-offs, so nobody has to rediscover them three months later.",
          "## 3. Acceptance criteria",
          "Concrete, testable statements: a user can do X, the page loads in under Y seconds, the report shows Z. Developers build to them, QA tests against them, and the business signs off on them.",
          "## Keep it alive",
          "A spec is a record of decisions. When a decision changes, update the document and note why. Then the spec stays the one place where anyone can see what we are building and what we chose not to build."
        ],
        "links": [
          {
            "href": "/en/services/product-management-consulting/",
            "label": "Product management consulting"
          },
          {
            "href": "/en/blog/why-software-projects-fail/",
            "label": "Why do software projects fail?"
          }
        ]
      },
      "ar": {
        "title": "ماذا يجب أن تتضمن وثيقة المنتج المفيدة؟",
        "metaTitle": "كيف تكتب وثيقة منتج مفيدة: الأهداف وغير الأهداف ومعايير القبول",
        "excerpt": "وثيقة المنتج يجب أن تسجل القرارات لا قائمة الأمنيات فقط؛ يكفي الهدف وغير الأهداف ومعايير القبول.",
        "body": [
          "الوثيقة التي ليست سوى قائمة طويلة من الميزات لا تساعد الفريق على اتخاذ أي قرار. الوثيقة الجيدة لها ثلاثة أجزاء: الهدف الذي نريد الوصول إليه، وما لن نفعله عن قصد، والمعايير التي نعرف بها أن العمل انتهى.",
          "## ١. الهدف",
          "جملة أو جملتان عن مشكلة المستخدم والنتيجة المتوقعة. إذا لم يستطع الفريق تكرار الهدف من الذاكرة فهو طويل جدًا.",
          "## ٢. غير الأهداف",
          "خذ هذا القسم بجدية. عندما تكتب ما ليس في هذا الإصدار، تمنع الطلبات المفاجئة وتبقي الفريق على المسار، وتسجل المفاضلات الصعبة حتى لا يعيد أحد اكتشافها بعد ثلاثة أشهر.",
          "## ٣. معايير القبول",
          "عبارات ملموسة قابلة للاختبار: يستطيع المستخدم أن يفعل كذا، وتُحمَّل الصفحة في أقل من كذا ثانية، ويعرض التقرير كذا. يبني المطورون وفقها، ويختبر فريق الجودة عليها، ويعتمدها أصحاب العمل.",
          "## أبقها حيّة",
          "الوثيقة سجل للقرارات. عندما يتغير قرار، حدّث الوثيقة واكتب السبب، فتبقى المكان الوحيد الذي يرى فيه الجميع ما نبنيه وما اخترنا ألا نبنيه."
        ],
        "links": [
          {
            "href": "/ar/services/product-management-consulting/",
            "label": "استشارات إدارة المنتجات"
          },
          {
            "href": "/ar/blog/why-software-projects-fail/",
            "label": "لماذا تفشل مشاريع البرمجيات؟"
          }
        ]
      }
    }
  }
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** Posts that have copy in this language, newest first. */
export function postsFor(locale: Locale): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.copy[locale]);
}

/** Languages a post is written in. */
export function postLocales(post: BlogPost): Locale[] {
  return (Object.keys(post.copy) as Locale[]).filter((l) => post.copy[l]);
}
