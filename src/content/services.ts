/**
 * One page per service: /{locale}/services/<slug>/ (en / ar / fa).
 * SEO copy written 2026-12. Arabic copy is a draft for review (Gulf readers: UAE, Oman, Qatar).
 * Keep claims to what the portfolio shows; case study slugs live in ./case-studies.ts.
 */
import type { Locale } from '@/lib/i18n';

export interface ServiceCopy {
  /** short name, used in menus, chips and breadcrumbs */
  name: string;
  /** <title>, about 60 characters */
  metaTitle: string;
  /** meta description, about 155 characters */
  metaDesc: string;
  h1: string;
  lede: string;
  deliverables: { title: string; desc: string }[];
  /** who it is for, one short paragraph */
  fit: string;
  faqs: { q: string; a: string }[];
  /** "At a glance" facts shown under the lede in plain HTML (AEO): price, time, scope. Must match the FAQs. */
  quick?: { k: string; v: string }[];
  /** Optional worked example with synthetic data (crawlable HTML, shown after the deliverables). */
  example?: {
    title: string;
    intro: string;
    steps: { title: string; desc: string }[];
    caption: string;
    /** shown as-is under the example, e.g. "Synthetic data. Last updated 20 December 2026." */
    note: string;
  };
  /** Optional service-specific discovery request: replaces the generic CTA with an inline intake form. */
  discovery?: { cta: string; helper: string };
}

export interface Service {
  slug: string;
  /** key in SERVICE_ICON_BY_KEY */
  icon: string;
  /** index of this service in messages.services.items (-1 when it is not on the old list) */
  legacyIndex: number;
  stack: string[];
  cases: string[];
  /** related pages shown as links under the deliverables; hrefs are written with /fa/ and localized.
   *  A link shows only in the locales that have a label (e.g. fa-only blog posts). */
  related?: { href: string; label: Partial<Record<Locale, string>> }[];
  copy: Record<Locale, ServiceCopy>;
}

export const SERVICES: Service[] = [
  {
    slug: 'web-development',
    icon: '🌐',
    legacyIndex: 0,
    stack: ['Next.js', 'React', 'Node.js', 'WordPress', 'WooCommerce', 'PostgreSQL'],
    cases: ['usedconex', 'shindokht', 'taskytalk'],
    related: [
      { href: '/fa/services/corporate-website-design/', label: { fa: 'طراحی سایت شرکتی', en: 'Corporate website design', ar: 'تصميم مواقع الشركات' } },
      { href: '/fa/services/ecommerce-website-development/', label: { fa: 'طراحی سایت فروشگاهی', en: 'E-commerce development', ar: 'تطوير المتاجر الإلكترونية' } },
      { href: '/fa/services/multilingual-website-design/', label: { fa: 'طراحی سایت چندزبانه', en: 'Multilingual website design', ar: 'تصميم المواقع متعددة اللغات' } },
      { href: '/fa/packages/', label: { fa: 'قیمت طراحی سایت', en: 'Packages and prices', ar: 'الباقات والأسعار' } },
      { href: '/fa/services/medical-website-design/', label: { fa: 'طراحی سایت پزشکی', en: 'Medical and clinic websites', ar: 'مواقع العيادات والأطباء' } },
      { href: '/fa/blog/website-design-process/', label: { fa: 'مراحل طراحی سایت', en: 'Website design process', ar: 'مراحل تصميم الموقع' } },
      { href: '/fa/blog/website-design-cost/', label: { fa: 'هزینهٔ طراحی سایت', en: 'What a website costs', ar: 'تكلفة بناء الموقع' } },
      { href: '/fa/blog/wordpress-or-custom-website/', label: { fa: 'وردپرس یا سایت اختصاصی', en: 'WordPress or custom?', ar: 'WordPress أم موقع مخصص؟' } },
    ],
    copy: {
      en: {
        name: 'Web development',
        metaTitle: 'Custom Web Development Company | Next.js & React | Parsian IT',
        metaDesc: 'Custom websites and web apps built with Next.js, React and WordPress: fast, multilingual (English, Arabic RTL, Persian) and ready to scale. Free first consultation.',
        h1: 'Custom web development for products that need to scale',
        lede: 'We design and build fast websites, web apps and online stores with Next.js, React and WordPress. One team covers discovery, UX, engineering and support, in English, Arabic (RTL) and Persian.',
        deliverables: [
          { title: 'Web apps and SaaS products', desc: 'Dashboards, portals and customer-facing apps with clean APIs, role-based access and a codebase your team can take over.' },
          { title: 'Company and marketing websites', desc: 'Fast, SEO-ready sites with a CMS your team can edit, built for Core Web Vitals from day one.' },
          { title: 'E-commerce', desc: 'WooCommerce or custom stores with local and international payment options, product filters and analytics.' },
          { title: 'Multilingual and RTL', desc: 'English, Arabic and Persian versions with proper right-to-left layouts, hreflang and translated metadata.' },
        ],
        fit: 'For startups launching a first version, and companies replacing a slow or hard-to-change website or internal tool.',
        quick: [
          { k: 'Stack', v: 'Next.js and React, Node.js or Python, WordPress or WooCommerce when you edit content yourself' },
          { k: 'First version of a web app', v: 'Usually 6 to 12 weeks, with a reviewable version at the end of every short cycle' },
          { k: 'Languages', v: 'English, Arabic and Persian, with right-to-left layout and a URL per language' },
        ],
        faqs: [
          { q: 'Which technologies do you use for web development?', a: 'Mostly Next.js and React on the front end, Node.js or Python on the back end, and WordPress or WooCommerce when the client needs to edit content and products themselves. We choose per project, not by habit.' },
          { q: 'Can you build a website in English and Arabic?', a: 'Yes. We build multilingual sites with a proper right-to-left Arabic layout, separate URLs per language and hreflang, so each version can rank in its own market.' },
          { q: 'How long does a custom web app take?', a: 'A focused first version usually takes 6 to 12 weeks. We scope the work stage by stage, so you see a working, reviewable version at the end of every short cycle.' },
        ],
      },
      ar: {
        name: 'تطوير المواقع',
        metaTitle: 'شركة تطوير مواقع وتطبيقات ويب مخصصة | بارسيان آي تي',
        metaDesc: 'نطوّر مواقع وتطبيقات ويب مخصصة باستخدام Next.js وReact وووردبريس: سريعة ومتعددة اللغات (عربي RTL وإنجليزي) وجاهزة للتوسع. الاستشارة الأولى مجانية.',
        h1: 'تطوير مواقع وتطبيقات ويب مخصصة لمنتجات تنمو',
        lede: 'نصمم ونطوّر مواقع وتطبيقات ويب ومتاجر إلكترونية سريعة باستخدام Next.js وReact وووردبريس. فريق واحد يتولى التحليل وتجربة المستخدم والتطوير والدعم، بالعربية والإنجليزية.',
        deliverables: [
          { title: 'تطبيقات الويب ومنتجات SaaS', desc: 'لوحات تحكم وبوابات وتطبيقات للعملاء بواجهات برمجية واضحة وصلاحيات حسب الدور وشيفرة يستطيع فريقك استلامها.' },
          { title: 'مواقع الشركات والمواقع التسويقية', desc: 'مواقع سريعة جاهزة لمحركات البحث مع نظام إدارة محتوى يحرّره فريقك بسهولة.' },
          { title: 'التجارة الإلكترونية', desc: 'متاجر WooCommerce أو متاجر مخصصة مع خيارات دفع محلية ودولية وفلاتر للمنتجات وتحليلات.' },
          { title: 'تعدد اللغات ودعم RTL', desc: 'نسخ عربية وإنجليزية بتخطيط صحيح من اليمين إلى اليسار وروابط مستقلة لكل لغة.' },
        ],
        fit: 'للشركات الناشئة التي تطلق نسختها الأولى، وللشركات التي تريد استبدال موقع أو أداة داخلية بطيئة أو صعبة التعديل.',
        quick: [
          { k: 'التقنيات', v: 'Next.js وReact، وNode.js أو Python، وووردبريس أو ووكومرس عندما تدير المحتوى بنفسك' },
          { k: 'النسخة الأولى من تطبيق الويب', v: 'عادة من 6 إلى 12 أسبوعاً، مع نسخة قابلة للمراجعة في نهاية كل دورة قصيرة' },
          { k: 'اللغات', v: 'العربية والإنجليزية والفارسية، بتخطيط من اليمين لليسار ورابط مستقل لكل لغة' },
        ],
        faqs: [
          { q: 'ما التقنيات التي تستخدمونها في تطوير المواقع؟', a: 'غالبًا Next.js وReact للواجهة، وNode.js أو Python للخادم، وووردبريس أو WooCommerce عندما يحتاج العميل إلى تعديل المحتوى والمنتجات بنفسه. نختار التقنية حسب المشروع.' },
          { q: 'هل يمكنكم بناء موقع باللغتين العربية والإنجليزية؟', a: 'نعم. نبني مواقع متعددة اللغات بتخطيط عربي صحيح من اليمين إلى اليسار، وروابط مستقلة لكل لغة، حتى تظهر كل نسخة في سوقها.' },
          { q: 'كم يستغرق تطوير تطبيق ويب مخصص؟', a: 'النسخة الأولى المركّزة تستغرق عادة من 6 إلى 12 أسبوعًا. نقسم العمل إلى مراحل، وتحصل على نسخة قابلة للمراجعة في نهاية كل دورة قصيرة.' },
        ],
      },
      fa: {
        name: 'طراحی سایت و وب‌اپ',
        metaTitle: 'طراحی سایت حرفه‌ای و اختصاصی؛ شرکتی و فروشگاهی | پارسیان آی‌تی',
        metaDesc: 'طراحی سایت شرکتی، فروشگاهی و اختصاصی با وردپرس یا React و Next.js؛ سریع، چندزبانه و آمادهٔ سئو، با قیمت پایهٔ شفاف از ۱۵ میلیون تومان. مشاورهٔ اول رایگان است.',
        h1: 'طراحی سایت اختصاصی و وب‌اپلیکیشن برای محصولی که قرار است رشد کند',
        lede: 'وب‌سایت، وب‌اپلیکیشن و فروشگاه اینترنتی سریع را با Next.js، React و وردپرس طراحی و پیاده‌سازی می‌کنیم. یک تیم، از تحلیل نیاز و طراحی تجربهٔ کاربری تا توسعه و پشتیبانی، کنار شماست.',
        deliverables: [
          { title: 'وب‌اپلیکیشن و محصول SaaS', desc: 'داشبورد، پنل و اپلیکیشن مشتری با API تمیز، سطح دسترسی بر اساس نقش و کدی که تیم شما بتواند تحویل بگیرد.' },
          { title: 'سایت شرکتی و معرفی', desc: 'سایت سریع و آماده برای سئو با پنل مدیریت محتوا که تیم خودتان ویرایشش می‌کند.' },
          { title: 'فروشگاه اینترنتی', desc: 'فروشگاه ووکامرس یا اختصاصی با درگاه پرداخت، فیلتر محصولات و گزارش فروش.' },
          { title: 'چندزبانه و راست‌به‌چپ', desc: 'نسخه‌های فارسی، انگلیسی و عربی با چیدمان درست راست‌به‌چپ و آدرس جدا برای هر زبان.' },
          { title: 'سایت پزشکی و کلینیک', desc: 'معرفی پزشکان و خدمات، مقالات و فرم درخواست نوبت؛ با امکان نوبت‌دهی آنلاین و پرداخت.' },
          { title: 'سایت شخصی و رزومه', desc: 'معرفی، رزومه و نمونه‌کار با پنل مدیریت، برای متخصصان و مشاوران؛ با امکان رزرو جلسه.' },
        ],
        fit: 'برای استارتاپ‌هایی که نسخهٔ اول را می‌سازند و شرکت‌هایی که می‌خواهند سایت یا ابزار داخلی کند و سخت‌تغییر را جایگزین کنند.',
        quick: [
          { k: 'قیمت پایهٔ وب‌سایت شرکتی', v: 'وردپرسی از ۲۵ میلیون تومان؛ اختصاصی با React و Node.js از ۵۵ تا ۹۰ میلیون تومان. پلتفرم، وب‌اپلیکیشن و سیستم چندپنلی جداگانه برآورد می‌شود' },
          { k: 'زمان سایت شرکتی', v: 'وردپرسی ۱۰ تا ۱۵ روز کاری؛ اختصاصی ۲۰ تا ۵۰ روز کاری' },
          { k: 'همراه با', v: 'نمایش درست در موبایل، سئوی فنی اولیه، آموزش پنل و ۳۰ روز رفع اشکال' },
        ],
        faqs: [
          { q: 'برای طراحی سایت از چه فناوری‌هایی استفاده می‌کنید؟', a: 'بیشتر Next.js و React برای رابط کاربری، Node.js یا Python برای سمت سرور، و وردپرس یا ووکامرس وقتی مشتری می‌خواهد محتوا و محصولات را خودش مدیریت کند. فناوری را بر اساس پروژه انتخاب می‌کنیم.' },
          { q: 'سایت را چندزبانه هم می‌سازید؟', a: 'بله. سایت فارسی، انگلیسی و عربی را با چیدمان درست راست‌به‌چپ و آدرس جدا برای هر زبان می‌سازیم تا هر نسخه در بازار خودش دیده شود.' },
          { q: 'هزینهٔ طراحی سایت چقدر است؟', a: 'قیمت پایه به نوع سایت و روش ساخت بستگی دارد. سایت وردپرسی با قالب آماده از ۱۵ میلیون تومان (سایت شخصی) تا ۴۰ میلیون تومان (فروشگاهی) شروع می‌شود، و وب‌سایت شرکتی اختصاصی با React و Node.js از ۵۵ تا ۹۰ میلیون تومان. پلتفرم، وب‌اپلیکیشن و سیستم چندپنلی جداگانه و بر اساس تحلیل پروژه برآورد می‌شود. جدول کامل قیمت‌ها، امکانات اضافه و پشتیبانی در صفحهٔ «قیمت طراحی سایت» آمده است.' },
          { q: 'طراحی سایت شرکتی چقدر طول می‌کشد؟', a: 'سایت شرکتی وردپرسی با قالب آماده ۱۰ تا ۱۵ روز کاری و با طراحی اختصاصی ۳۰ تا ۴۰ روز کاری زمان می‌برد. سایت شرکتی اختصاصی با React و Node.js بین ۲۰ تا ۵۰ روز کاری است. زمان از دریافت پیش‌پرداخت، محتوا و دسترسی‌ها حساب می‌شود.' },
          { q: 'مراحل طراحی سایت چیست؟', a: 'هشت مرحله: جلسهٔ اول و تعیین هدف، نقشهٔ صفحه‌ها و محتوا، انتخاب وردپرس یا ساخت اختصاصی، طراحی ظاهر و تأیید آن، پیاده‌سازی، سئوی فنی و آماده‌سازی انتشار، تست و آموزش پنل، و انتشار با ۳۰ روز رفع اشکال. شرح هر مرحله در مقالهٔ «مراحل طراحی سایت» آمده است.' },
          { q: 'وردپرس بهتر است یا سایت اختصاصی؟', a: 'برای سایت محتوایی و فروشگاه استاندارد، وردپرس سریع‌تر و ارزان‌تر است و تیم خودتان راحت ویرایشش می‌کند. اگر سرعت بالا، پنل اختصاصی، امکانات خاص یا اتصال به CRM و سیستم‌های دیگر لازم دارید، سایت اختصاصی با React و Next.js انتخاب بهتری است.' },
          { q: 'سئوی سایت هم انجام می‌شود؟', a: 'سئوی فنی اولیه در همهٔ بسته‌ها هست: سرعت، ساختار عنوان‌ها، آدرس‌ها، نقشهٔ سایت و نسخهٔ موبایل. تولید محتوا و سئوی مداوم خدمتی جداست که در صفحهٔ خدمات سئو توضیح داده‌ایم.' },
          { q: 'بعد از تحویل سایت پشتیبانی دارید؟', a: 'بله. همهٔ بسته‌ها ۳۰ روز پشتیبانی رفع اشکال و یک جلسه آموزش دارند. بعد از آن می‌توانید یکی از پکیج‌های پشتیبانی ماهانه را برای به‌روزرسانی، بکاپ و تغییرات انتخاب کنید.' },
          { q: 'ساخت یک وب‌اپلیکیشن اختصاصی چقدر زمان می‌برد؟', a: 'نسخهٔ اول متمرکز معمولاً ۶ تا ۱۲ هفته زمان می‌برد. کار مرحله‌به‌مرحله تعریف می‌شود و در پایان هر چرخهٔ کوتاه نسخهٔ قابل‌بازبینی می‌بینید.' },
        ],
      },
    },
  },
  {
    slug: 'corporate-website-design',
    icon: '🏢',
    legacyIndex: -1,
    stack: ['WordPress', 'Next.js', 'React', 'Node.js', 'Technical SEO', 'CMS'],
    cases: [],
    related: [
      { href: '/fa/packages/', label: { fa: 'قیمت طراحی سایت', en: 'Packages and prices', ar: 'الباقات والأسعار' } },
      { href: '/fa/services/multilingual-website-design/', label: { fa: 'طراحی سایت چندزبانه', en: 'Multilingual website design', ar: 'تصميم المواقع متعددة اللغات' } },
      { href: '/fa/services/seo-services/', label: { fa: 'خدمات سئو', en: 'SEO services', ar: 'خدمات تحسين محركات البحث' } },
      { href: '/fa/blog/website-design-cost/', label: { fa: 'هزینهٔ طراحی سایت', en: 'How much does a website cost?', ar: 'كم تكلفة الموقع؟' } },
      { href: '/fa/blog/wordpress-or-custom-website/', label: { fa: 'وردپرس یا سایت اختصاصی؟', en: 'WordPress or custom?', ar: 'ووردبريس أم موقع مخصص؟' } },
      { href: '/fa/blog/corporate-website-checklist/', label: { fa: 'چک‌لیست سایت شرکتی', en: 'Corporate website checklist', ar: 'قائمة موقع الشركة' } },
      { href: '/fa/blog/website-design-process/', label: { fa: 'مراحل طراحی سایت', en: 'Website design process', ar: 'مراحل تصميم الموقع' } },
    ],
    copy: {
      en: {
        name: 'Corporate website design',
        metaTitle: 'Corporate Website Design | WordPress & Next.js | Parsian IT',
        metaDesc: 'Corporate and company websites on WordPress or custom Next.js: services, team, projects, articles and lead forms, with a CMS your team edits and SEO built in.',
        h1: 'Corporate website design that explains what you do and brings in leads',
        lede: 'We design company websites that make your services, team and projects clear in a few seconds and turn visitors into enquiries. Built on WordPress or custom Next.js and Node.js, with a CMS your team edits and technical SEO from day one.',
        deliverables: [
          { title: 'Company profile and services', desc: 'About, services, projects, team and contact pages, each written around what your customers search for.' },
          { title: 'Lead forms and quote requests', desc: 'Contact and quote forms that reach the right person, with optional CRM integration.' },
          { title: 'Articles and news', desc: 'A blog or news section your team publishes to, with categories and SEO fields on every post.' },
          { title: 'Fast and SEO-ready', desc: 'Mobile-first layout, Core Web Vitals, structured data, sitemaps and clean URLs.' },
          { title: 'Multilingual versions', desc: 'English, Arabic and Persian versions with a correct right-to-left layout and a URL per language.' },
        ],
        fit: 'For service companies, manufacturers, consultancies and clinics whose current site is outdated, slow or does not bring in enquiries.',
        quick: [
          { k: 'Timeline', v: '2 to 3 weeks on WordPress with a ready theme; 5 to 10 weeks with a custom design or custom build' },
          { k: 'Included', v: 'About, services, projects, team and contact pages, lead forms, articles and a CMS' },
          { k: 'Content', v: 'You provide text and images; page copywriting is an add-on' },
        ],
        faqs: [
          { q: 'WordPress or a custom corporate site?', a: 'WordPress is faster and cheaper and your team can edit it easily. A custom Next.js site suits companies that need custom features, very high speed or integrations with internal systems.' },
          { q: 'How long does a corporate website take?', a: 'Usually 2 to 3 weeks on WordPress with a ready theme, and 5 to 10 weeks with a custom design or a custom-built site, from the day content and access are ready.' },
          { q: 'Do you write the content?', a: 'The base price assumes you provide text and images. We can write page copy as an add-on, priced per page.' },
        ],
      },
      ar: {
        name: 'تصميم مواقع الشركات',
        metaTitle: 'تصميم موقع شركة | ووردبريس وNext.js | بارسيان آي تي',
        metaDesc: 'مواقع شركات على ووردبريس أو مبنية خصيصاً بـ Next.js: الخدمات والفريق والمشاريع والمقالات ونماذج الطلب، مع لوحة إدارة يحرّرها فريقك وتهيئة لمحركات البحث.',
        h1: 'تصميم موقع شركة يشرح ما تقدمه ويجلب طلبات العملاء',
        lede: 'نصمم مواقع شركات توضح خدماتك وفريقك ومشاريعك في ثوانٍ وتحوّل الزائر إلى طلب. على ووردبريس أو مبنية خصيصاً بـ Next.js وNode.js، مع لوحة إدارة يحرّرها فريقك وتهيئة تقنية لمحركات البحث من اليوم الأول.',
        deliverables: [
          { title: 'تعريف الشركة والخدمات', desc: 'صفحات من نحن والخدمات والمشاريع والفريق والتواصل، مكتوبة حول ما يبحث عنه عملاؤك.' },
          { title: 'نماذج الطلب وعروض الأسعار', desc: 'نماذج تواصل وطلب عرض سعر تصل إلى الشخص المناسب، مع إمكانية الربط بنظام CRM.' },
          { title: 'المقالات والأخبار', desc: 'قسم مدونة أو أخبار ينشر فيه فريقك، مع تصنيفات وحقول SEO لكل مقال.' },
          { title: 'سريع وجاهز لمحركات البحث', desc: 'تصميم للجوال أولاً، وأداء Core Web Vitals، وبيانات منظمة وخريطة موقع وروابط واضحة.' },
          { title: 'نسخ متعددة اللغات', desc: 'نسخ عربية وإنجليزية وفارسية بتخطيط صحيح من اليمين لليسار ورابط مستقل لكل لغة.' },
        ],
        fit: 'لشركات الخدمات والمصانع والاستشارات والعيادات التي أصبح موقعها قديماً أو بطيئاً أو لا يجلب طلبات.',
        quick: [
          { k: 'المدة', v: 'من أسبوعين إلى ثلاثة على ووردبريس بقالب جاهز؛ من 5 إلى 10 أسابيع بتصميم مخصص أو موقع مبني خصيصاً' },
          { k: 'يشمل', v: 'صفحات من نحن والخدمات والمشاريع والفريق والتواصل، ونماذج الطلب، والمقالات، ولوحة إدارة' },
          { k: 'المحتوى', v: 'تقدّم النصوص والصور؛ كتابة المحتوى خدمة إضافية' },
        ],
        faqs: [
          { q: 'ووردبريس أم موقع مخصص؟', a: 'ووردبريس أسرع وأقل تكلفة ويسهل على فريقك تعديله. الموقع المخصص بـ Next.js يناسب الشركات التي تحتاج ميزات خاصة أو سرعة عالية جداً أو ربطاً مع أنظمة داخلية.' },
          { q: 'كم يستغرق تصميم موقع الشركة؟', a: 'عادة من أسبوعين إلى ثلاثة على ووردبريس بقالب جاهز، ومن 5 إلى 10 أسابيع بتصميم مخصص أو موقع مبني خصيصاً، من يوم جاهزية المحتوى والصلاحيات.' },
          { q: 'هل تكتبون المحتوى؟', a: 'السعر الأساسي يفترض أن تقدّم النصوص والصور. يمكننا كتابة محتوى الصفحات كخدمة إضافية بسعر لكل صفحة.' },
        ],
      },
      fa: {
        name: 'طراحی سایت شرکتی',
        metaTitle: 'طراحی سایت شرکتی؛ وردپرسی و اختصاصی | پارسیان آی‌تی',
        metaDesc: 'طراحی سایت شرکتی با وردپرس یا اختصاصی با Next.js؛ معرفی خدمات، نمونه‌کار، تیم، مقالات و فرم درخواست، با پنل مدیریت و سئوی فنی. قیمت پایه از ۲۵ میلیون تومان.',
        h1: 'طراحی سایت شرکتی که کار شما را روشن می‌گوید و مشتری می‌آورد',
        lede: 'سایت شرکتی را طوری طراحی می‌کنیم که بازدیدکننده در چند ثانیه بفهمد شما چه کاری انجام می‌دهید، به چه کسانی خدمت می‌دهید و چطور باید با شما تماس بگیرد. سایت را با وردپرس یا به‌صورت اختصاصی با Next.js و Node.js می‌سازیم، با پنل مدیریتی که تیم خودتان ویرایشش می‌کند و سئوی فنی از روز اول.',
        deliverables: [
          { title: 'معرفی شرکت و خدمات', desc: 'صفحه‌های درباره ما، خدمات، نمونه‌کار، تیم و تماس؛ هر صفحه بر اساس چیزی که مشتریان شما در گوگل جستجو می‌کنند.' },
          { title: 'فرم درخواست و استعلام قیمت', desc: 'فرم تماس و درخواست پیش‌فاکتور که به دست فرد درست می‌رسد، با امکان اتصال به CRM.' },
          { title: 'مقالات و اخبار', desc: 'بخش مقاله یا خبر که تیم شما در آن منتشر می‌کند، با دسته‌بندی و فیلدهای سئو برای هر مطلب.' },
          { title: 'سریع و آماده برای سئو', desc: 'نمایش درست در موبایل، سرعت مناسب، دادهٔ ساختاریافته، نقشهٔ سایت و آدرس‌های تمیز.' },
          { title: 'نسخهٔ انگلیسی و عربی', desc: 'برای شرکت‌هایی که مشتری خارجی دارند: نسخهٔ دوم و سوم با چیدمان درست و آدرس جدا برای هر زبان.' },
        ],
        fit: 'برای شرکت‌های خدماتی، تولیدی، مشاوره‌ای، کلینیک‌ها و دفاتری که سایت فعلی‌شان قدیمی یا کند است یا مشتری نمی‌آورد، و کسب‌وکارهایی که هنوز سایت ندارند.',
        quick: [
          { k: 'قیمت پایه', v: 'وردپرسی از ۲۵ میلیون تومان؛ اختصاصی با React و Node.js از ۵۵ میلیون تومان' },
          { k: 'زمان اجرا', v: 'وردپرسی ۱۰ تا ۴۰ روز کاری؛ اختصاصی ۲۰ تا ۵۰ روز کاری' },
          { k: 'بستهٔ پایه', v: 'تا ۸ صفحه، فرم درخواست، بخش مقالات و پنل مدیریت' },
        ],
        faqs: [
          { q: 'قیمت طراحی سایت شرکتی چقدر است؟', a: 'سایت شرکتی وردپرسی با قالب آماده از ۲۵ میلیون تومان و با قالب اختصاصی از ۵۵ میلیون تومان شروع می‌شود. سایت شرکتی اختصاصی با React و Node.js از ۵۵ میلیون تومان (رابط آماده) و ۹۰ میلیون تومان (طراحی اختصاصی) است. بستهٔ پایه تا ۸ صفحه، فرم درخواست، بخش مقالات و ورود ۶ خدمت یا پروژه را دارد. جدول کامل در صفحهٔ «قیمت طراحی سایت» هست.' },
          { q: 'طراحی سایت شرکتی چقدر طول می‌کشد؟', a: 'سایت وردپرسی با قالب آماده ۱۰ تا ۱۵ روز کاری و با قالب اختصاصی ۳۰ تا ۴۰ روز کاری زمان می‌برد. سایت اختصاصی بین ۲۰ تا ۵۰ روز کاری است. زمان از روزی شروع می‌شود که پیش‌پرداخت، متن‌ها، تصاویر و دسترسی‌ها آماده باشد.' },
          { q: 'وردپرس بگیرم یا سایت اختصاصی؟', a: 'برای بیشتر شرکت‌ها وردپرس کافی است: سریع‌تر آماده می‌شود، ارزان‌تر است و تیم خودتان راحت ویرایشش می‌کند. سایت اختصاصی وقتی می‌ارزد که امکانات خاص، سرعت خیلی بالا یا اتصال به سیستم‌های داخلی شرکت لازم دارید.' },
          { q: 'متن‌های سایت را هم می‌نویسید؟', a: 'در قیمت پایه، متن و تصاویر را خود شما می‌دهید. اگر بخواهید، نگارش محتوای هر صفحه (تا ۸۰۰ کلمه) از ۱٫۵ میلیون تومان به قیمت اضافه می‌شود.' },
          { q: 'سایت شرکتی در گوگل دیده می‌شود؟', a: 'سئوی فنی اولیه، یعنی عنوان و توضیح هر صفحه، نقشهٔ سایت، دادهٔ ساختاریافته و سرعت، در قیمت پایه هست. رتبه گرفتن برای کلمات رقابتی به محتوا و زمان نیاز دارد و در خدمات سئو جدا انجام می‌شود.' },
          { q: 'بعد از تحویل، سایت را خودمان می‌توانیم تغییر بدهیم؟', a: 'بله. یک جلسه آموزش پنل مدیریت در قیمت هست و ۳۰ روز پشتیبانی رفع اشکال بعد از تحویل دارید. برای بعد از آن، پلن‌های پشتیبانی ماهانه از ۲ میلیون تومان هست.' },
        ],
      },
    },
  },
  {
    slug: 'medical-website-design',
    icon: '🩺',
    legacyIndex: -1,
    stack: ['WordPress', 'Next.js', 'React', 'Node.js', 'Technical SEO', 'Appointment forms'],
    cases: [],
    related: [
      { href: '/fa/packages/', label: { fa: 'قیمت طراحی سایت', en: 'Packages and prices', ar: 'الباقات والأسعار' } },
      { href: '/fa/services/corporate-website-design/', label: { fa: 'طراحی سایت شرکتی', en: 'Corporate website design', ar: 'تصميم مواقع الشركات' } },
      { href: '/fa/services/seo-services/', label: { fa: 'خدمات سئو', en: 'SEO services', ar: 'خدمات تحسين محركات البحث' } },
      { href: '/fa/blog/medical-website-checklist/', label: { fa: 'چک‌لیست سایت پزشکی', en: 'Medical website checklist', ar: 'قائمة الموقع الطبي' } },
      { href: '/fa/blog/website-design-cost/', label: { fa: 'هزینهٔ طراحی سایت', en: 'How much does a website cost?', ar: 'كم تكلفة الموقع؟' } },
    ],
    copy: {
      en: {
        name: 'Medical and clinic website design',
        metaTitle: 'Medical & Clinic Website Design | Doctors, Dentists | Parsian IT',
        metaDesc: 'Websites for clinics, doctors and dentists on WordPress or custom Next.js: doctor profiles, services, articles and appointment request forms, fast and SEO-ready.',
        h1: 'Medical and clinic websites that help patients find you and book',
        lede: 'We build websites for clinics, doctors, dentists and beauty centres that present your doctors and services clearly, answer patients\u2019 questions and turn visits into appointment requests. Built on WordPress or custom Next.js and Node.js, with technical SEO from day one.',
        deliverables: [
          { title: 'Doctor and service pages', desc: 'A page for each doctor and service, with qualifications, working hours and the questions patients ask.' },
          { title: 'Appointment request form', desc: 'A short request form that reaches your front desk; on custom builds, a panel to manage requests.' },
          { title: 'Health articles', desc: 'An articles section your team publishes to, so patients find you when they search their questions.' },
          { title: 'Fast, mobile-first and SEO-ready', desc: 'Most patients search on their phone: mobile layout, speed, structured data and a sitemap are included.' },
        ],
        fit: 'For clinics, specialist doctors, dental practices and beauty centres whose site is outdated or does not bring in appointment requests.',
        quick: [
          { k: 'Included', v: 'Doctor and service pages, health articles and an appointment request form' },
          { k: 'Online booking', v: 'Online booking with your rules and patient panels are scoped separately' },
          { k: 'Built for mobile', v: 'Mobile layout, speed, structured data and a sitemap' },
        ],
        faqs: [
          { q: 'WordPress or a custom site for a clinic?', a: 'WordPress suits most clinics: it is faster to launch and easy to edit. A custom site suits clinics that need a request-management panel, patient accounts or integrations.' },
          { q: 'Can patients book online?', a: 'The base package includes an appointment request form. Online booking with your own rules, patient records and patient panels are scoped separately after a technical review.' },
        ],
      },
      ar: {
        name: 'تصميم مواقع العيادات والأطباء',
        metaTitle: 'تصميم موقع عيادة وطبيب | ووردبريس وNext.js | بارسيان آي تي',
        metaDesc: 'مواقع للعيادات والأطباء وأطباء الأسنان على ووردبريس أو مبنية خصيصاً بـ Next.js: صفحات الأطباء والخدمات والمقالات ونموذج طلب موعد، سريعة وجاهزة لمحركات البحث.',
        h1: 'مواقع عيادات وأطباء تساعد المرضى على إيجادك وحجز موعد',
        lede: 'نبني مواقع للعيادات والأطباء وأطباء الأسنان ومراكز التجميل تعرض الأطباء والخدمات بوضوح، وتجيب عن أسئلة المرضى، وتحوّل الزيارة إلى طلب موعد. على ووردبريس أو مبنية خصيصاً بـ Next.js وNode.js، مع تهيئة تقنية لمحركات البحث من اليوم الأول.',
        deliverables: [
          { title: 'صفحات الأطباء والخدمات', desc: 'صفحة لكل طبيب وخدمة، مع المؤهلات وساعات العمل والأسئلة التي يطرحها المرضى.' },
          { title: 'نموذج طلب موعد', desc: 'نموذج قصير يصل إلى الاستقبال؛ وفي المواقع المخصصة لوحة لإدارة الطلبات.' },
          { title: 'مقالات صحية', desc: 'قسم مقالات ينشر فيه فريقك، ليجدك المرضى عندما يبحثون عن أسئلتهم.' },
          { title: 'سريع ومناسب للجوال', desc: 'معظم المرضى يبحثون من الهاتف: تصميم للجوال وسرعة وبيانات منظمة وخريطة موقع.' },
        ],
        fit: 'للعيادات والأطباء المتخصصين وعيادات الأسنان ومراكز التجميل التي أصبح موقعها قديماً أو لا يجلب طلبات مواعيد.',
        quick: [
          { k: 'يشمل', v: 'صفحات الأطباء والخدمات ومقالات صحية ونموذج طلب موعد' },
          { k: 'الحجز الإلكتروني', v: 'الحجز بقواعدك الخاصة ولوحات المرضى تُقدَّر بشكل منفصل' },
          { k: 'للجوال أولاً', v: 'تصميم للجوال وسرعة وبيانات منظمة وخريطة موقع' },
        ],
        faqs: [
          { q: 'ووردبريس أم موقع مخصص للعيادة؟', a: 'ووردبريس يناسب معظم العيادات: أسرع في الإطلاق وسهل التعديل. الموقع المخصص يناسب العيادات التي تحتاج لوحة لإدارة الطلبات أو حسابات للمرضى أو ربطاً مع أنظمة أخرى.' },
          { q: 'هل يمكن للمرضى الحجز عبر الإنترنت؟', a: 'الباقة الأساسية تتضمن نموذج طلب موعد. الحجز الإلكتروني بقواعدك الخاصة وملفات المرضى ولوحات المرضى تُقدَّر بشكل منفصل بعد مراجعة تقنية.' },
        ],
      },
      fa: {
        name: 'طراحی سایت پزشکی و کلینیک',
        metaTitle: 'طراحی سایت پزشکی و کلینیک؛ پزشک، دندانپزشک | پارسیان آی‌تی',
        metaDesc: 'طراحی سایت پزشکی برای کلینیک، پزشک و دندانپزشک با وردپرس یا اختصاصی؛ معرفی پزشکان و خدمات، مقالات و فرم درخواست نوبت. قیمت پایه از ۳۰ میلیون تومان.',
        h1: 'طراحی سایت پزشکی و کلینیک که بیمار را به نوبت می‌رساند',
        lede: 'برای کلینیک‌ها، پزشکان متخصص، دندانپزشکان و مراکز زیبایی سایتی می‌سازیم که پزشکان و خدمات را روشن معرفی کند، به سؤال‌های بیماران جواب بدهد و بازدید را به درخواست نوبت تبدیل کند. سایت را با وردپرس یا به‌صورت اختصاصی با Next.js و Node.js می‌سازیم، با سئوی فنی از روز اول.',
        deliverables: [
          { title: 'معرفی پزشکان و خدمات', desc: 'صفحهٔ جدا برای هر پزشک و هر خدمت، با تخصص، ساعت حضور و سؤال‌های رایج بیماران. بستهٔ پایه تا ۳ پزشک را دارد.' },
          { title: 'فرم درخواست نوبت', desc: 'فرم کوتاهی که درخواست بیمار را به پذیرش می‌رساند؛ در سایت اختصاصی همراه پنل مدیریت درخواست‌ها.' },
          { title: 'مقالات سلامت', desc: 'بخش مقالات برای اینکه بیماران وقتی سؤالشان را در گوگل جستجو می‌کنند، به سایت شما برسند.' },
          { title: 'سریع، موبایلی و آماده برای سئو', desc: 'بیشتر بیماران با گوشی جستجو می‌کنند: نمایش درست در موبایل، سرعت، دادهٔ ساختاریافته و نقشهٔ سایت در بسته هست.' },
          { title: 'نوبت‌دهی آنلاین و امکانات بیشتر', desc: 'نوبت‌دهی با قواعد خاص، پرونده و پنل بیمار یا اتصال به سیستم‌های دیگر، بعد از بررسی فنی جدا برآورد می‌شود.' },
        ],
        fit: 'برای کلینیک‌ها، مطب پزشکان متخصص، دندانپزشکی‌ها و مراکز زیبایی که سایت ندارند، یا سایت فعلی‌شان قدیمی است و درخواست نوبت نمی‌آورد.',
        quick: [
          { k: 'قیمت پایه', v: 'وردپرسی از ۳۰ میلیون تومان؛ اختصاصی با React و Node.js از ۶۵ میلیون تومان' },
          { k: 'زمان اجرا', v: 'وردپرسی ۱۲ تا ۴۵ روز کاری؛ اختصاصی ۲۵ تا ۵۵ روز کاری' },
          { k: 'بستهٔ پایه', v: 'تا ۸ صفحه، معرفی تا ۳ پزشک، مقالات و فرم درخواست نوبت' },
        ],
        faqs: [
          { q: 'قیمت طراحی سایت پزشکی چقدر است؟', a: 'سایت پزشکی و کلینیک وردپرسی با قالب آماده از ۳۰ میلیون تومان و با قالب اختصاصی از ۶۵ میلیون تومان شروع می‌شود. سایت اختصاصی با React و Node.js از ۶۵ میلیون تومان (رابط آماده) و ۱۰۵ میلیون تومان (طراحی اختصاصی) است. جدول کامل در صفحهٔ «قیمت طراحی سایت» هست.' },
          { q: 'طراحی سایت پزشکی چقدر طول می‌کشد؟', a: 'سایت وردپرسی با قالب آماده ۱۲ تا ۲۰ روز کاری و با قالب اختصاصی ۳۰ تا ۴۵ روز کاری زمان می‌برد. سایت اختصاصی ۲۵ تا ۵۵ روز کاری است. زمان از روزی شروع می‌شود که پیش‌پرداخت، متن‌ها، تصاویر و دسترسی‌ها آماده باشد.' },
          { q: 'در بستهٔ پایه چه چیزهایی هست؟', a: 'تا ۸ صفحه، معرفی تا ۳ پزشک، بخش مقالات و فرم درخواست نوبت. در سایت اختصاصی پنل مدیریت درخواست‌ها هم هست. نمایش درست در موبایل، سئوی فنی اولیه، یک جلسه آموزش و ۳۰ روز رفع اشکال در همهٔ بسته‌ها هست.' },
          { q: 'نوبت‌دهی آنلاین و پنل بیمار هم دارد؟', a: 'بستهٔ پایه فرم درخواست نوبت دارد. نوبت‌دهی آنلاین با قواعد خاص، پرونده و پنل بیمار بعد از بررسی فنی جدا برآورد می‌شوند.' },
          { q: 'متن‌ها و عکس‌های سایت با کیست؟', a: 'در قیمت پایه، متن و تصاویر را خود شما می‌دهید. نگارش محتوای هر صفحه (تا ۸۰۰ کلمه) از ۱٫۵ میلیون تومان به قیمت اضافه می‌شود.' },
        ],
      },
    },
  },
  {
    slug: 'ecommerce-website-development',
    icon: '🛒',
    legacyIndex: -1,
    stack: ['WooCommerce', 'Next.js', 'React', 'Node.js', 'Payment gateways', '3D & AR product views'],
    cases: ['vega-wear', 'shindokht', 'usedconex'],
    related: [
      { href: '/fa/blog/online-store-cost/', label: { fa: 'هزینهٔ طراحی سایت فروشگاهی', en: 'What an online store costs', ar: 'تكلفة المتجر الإلكتروني' } },
      { href: '/fa/packages/', label: { fa: 'قیمت طراحی سایت', en: 'Packages and prices', ar: 'الباقات والأسعار' } },
      { href: '/fa/services/multilingual-website-design/', label: { fa: 'طراحی سایت چندزبانه', en: 'Multilingual website design', ar: 'تصميم المواقع متعددة اللغات' } },
      { href: '/fa/blog/online-store-launch-checklist/', label: { fa: 'چک‌لیست راه‌اندازی فروشگاه اینترنتی', en: 'Store launch checklist', ar: 'قائمة إطلاق المتجر' } },
    ],
    copy: {
      en: {
        name: 'E-commerce development',
        metaTitle: 'E-commerce Website Development | WooCommerce & Custom | Parsian IT',
        metaDesc: 'Online stores built on WooCommerce or custom Next.js and Node.js: payments, shipping, variable products, multilingual RTL, plus virtual try-on and 3D product views.',
        h1: 'E-commerce website development that sells, not just lists products',
        lede: 'We build online stores on WooCommerce or as custom Next.js and Node.js shops, with payments, shipping and stock in place, and add interactive product experiences such as virtual try-on and 3D configurators when they help customers decide.',
        deliverables: [
          { title: 'WooCommerce store', desc: 'Store pages, customer accounts, one payment gateway, standard shipping and your first 20 products imported, with a CMS your team runs.' },
          { title: 'Custom online store', desc: 'Product, stock and order management, cart and guest checkout, search, filters and discount codes, built with React and Node.js for speed and custom flows.' },
          { title: 'Variable products and filters', desc: 'Sizes and colours with their own price and stock, attribute filters, wishlist and product comparison.' },
          { title: 'Interactive product experiences', desc: 'Virtual try-on, a virtual clothing rack, 3D product configurators and shoppable video, from our own widget range.' },
          { title: 'Multilingual and RTL', desc: 'English, Arabic and Persian storefronts with correct right-to-left layout and a separate URL for each language.' },
        ],
        fit: 'For brands moving from Instagram or a marketplace to their own store, and for shops whose current site is slow or cannot handle their products.',
        quick: [
          { k: 'Timeline', v: 'WooCommerce: 3 to 5 weeks with a ready theme, 2 to 3 months with a custom design; custom store: 2 to 4 months' },
          { k: 'Included', v: 'Store pages, customer accounts, one payment gateway, standard shipping and your first 20 products' },
          { k: 'Add-ons', v: 'Virtual try-on, 3D configurators and shoppable video from our own widgets' },
        ],
        faqs: [
          { q: 'WooCommerce or a custom store?', a: 'WooCommerce is faster to launch and easy for your team to run. A custom Next.js and Node.js store suits complex catalogues, custom checkout flows, high traffic or integrations with accounting and stock systems.' },
          { q: 'Can you add virtual try-on or a 3D configurator?', a: 'Yes. They are our own products, so they can be added to a new store or to the one you already have. Each has its own price list on our widget pricing page.' },
          { q: 'How long does an online store take?', a: 'A WooCommerce store usually takes 3 to 5 weeks with a ready theme and 2 to 3 months with a custom design. A custom-built store takes 2 to 4 months, depending on scope.' },
        ],
      },
      ar: {
        name: 'تطوير المتاجر الإلكترونية',
        metaTitle: 'تصميم متجر إلكتروني | ووكومرس ومتاجر مخصصة | بارسيان آي تي',
        metaDesc: 'متاجر إلكترونية على ووكومرس أو مبنية خصيصاً بـ Next.js وNode.js: دفع وشحن ومنتجات متعددة الخيارات ودعم العربية، مع تجربة القياس الافتراضي وعرض المنتجات ثلاثي الأبعاد.',
        h1: 'تصميم متجر إلكتروني يبيع، لا يكتفي بعرض المنتجات',
        lede: 'نبني متاجر إلكترونية على ووكومرس أو مخصصة بـ Next.js وNode.js، مع الدفع والشحن والمخزون، ونضيف تجارب تفاعلية مثل القياس الافتراضي ومُكوِّن المنتجات ثلاثي الأبعاد عندما تساعد العميل على القرار.',
        deliverables: [
          { title: 'متجر ووكومرس', desc: 'صفحات المتجر وحسابات العملاء وبوابة دفع واحدة وطرق شحن قياسية وإدخال أول 20 منتجاً، مع لوحة إدارة يديرها فريقك.' },
          { title: 'متجر مخصص', desc: 'إدارة المنتجات والمخزون والطلبات، وسلة وشراء كضيف، وبحث وفلاتر وأكواد خصم، مبني بـ React وNode.js.' },
          { title: 'منتجات متعددة الخيارات', desc: 'مقاسات وألوان بسعر ومخزون مستقلين، وفلاتر حسب الخصائص، وقائمة مفضلة ومقارنة منتجات.' },
          { title: 'تجارب منتج تفاعلية', desc: 'القياس الافتراضي ورف الملابس الافتراضي ومُكوِّن المنتجات ثلاثي الأبعاد والفيديو القابل للتسوق، من منتجاتنا.' },
          { title: 'متعدد اللغات ومن اليمين لليسار', desc: 'واجهات بالعربية والإنجليزية والفارسية بتخطيط صحيح ورابط مستقل لكل لغة.' },
        ],
        fit: 'للعلامات التي تنتقل من إنستغرام أو من منصات البيع إلى متجرها الخاص، وللمتاجر التي أصبح موقعها بطيئاً أو لا يناسب منتجاتها.',
        quick: [
          { k: 'المدة', v: 'ووكومرس: من 3 إلى 5 أسابيع بقالب جاهز، ومن شهرين إلى ثلاثة بتصميم مخصص؛ المتجر المخصص: من شهرين إلى أربعة' },
          { k: 'يشمل', v: 'صفحات المتجر وحسابات العملاء وبوابة دفع واحدة وشحن قياسي وأول 20 منتجاً' },
          { k: 'إضافات', v: 'القياس الافتراضي والعرض ثلاثي الأبعاد والفيديو القابل للتسوق من منتجاتنا' },
        ],
        faqs: [
          { q: 'ووكومرس أم متجر مخصص؟', a: 'ووكومرس أسرع في الإطلاق وسهل الإدارة. المتجر المخصص بـ Next.js وNode.js يناسب الكتالوجات المعقدة ومسارات الشراء الخاصة والزيارات العالية والربط مع أنظمة المحاسبة والمخزون.' },
          { q: 'هل يمكن إضافة القياس الافتراضي أو العرض ثلاثي الأبعاد؟', a: 'نعم، فهي من منتجاتنا ويمكن إضافتها إلى متجر جديد أو إلى متجرك الحالي، ولكل منها قائمة أسعار في صفحة أسعار الودجات.' },
          { q: 'كم يستغرق بناء المتجر؟', a: 'متجر ووكومرس يستغرق عادة من 3 إلى 5 أسابيع بقالب جاهز ومن شهرين إلى ثلاثة بتصميم مخصص. المتجر المبني خصيصاً يستغرق من شهرين إلى أربعة أشهر حسب النطاق.' },
        ],
      },
      fa: {
        name: 'طراحی سایت فروشگاهی',
        metaTitle: 'طراحی سایت فروشگاهی و فروشگاه اینترنتی | پارسیان آی‌تی',
        metaDesc: 'طراحی سایت فروشگاهی با ووکامرس یا اختصاصی با Next.js و Node.js؛ درگاه پرداخت، ارسال، محصولات متغیر، پرو مجازی و نمایش سه‌بعدی محصول. قیمت پایه از ۴۰ میلیون تومان.',
        h1: 'طراحی سایت فروشگاهی که می‌فروشد، نه فقط محصول نشان می‌دهد',
        lede: 'فروشگاه اینترنتی را با ووکامرس یا به‌صورت اختصاصی با Next.js و Node.js می‌سازیم؛ با درگاه پرداخت، روش‌های ارسال و مدیریت موجودی. هر جا به تصمیم خریدار کمک کند، تجربه‌های تعاملی مثل پرو مجازی، رگال مجازی لباس و پیکربندی سه‌بعدی محصول را هم اضافه می‌کنیم.',
        deliverables: [
          { title: 'فروشگاه ووکامرس', desc: 'صفحات استاندارد فروشگاه و حساب کاربری، یک درگاه پرداخت، روش‌های ارسال استاندارد و ورود ۲۰ محصول اول، با پنلی که تیم خودتان مدیریتش می‌کند.' },
          { title: 'فروشگاه اختصاصی', desc: 'مدیریت محصول، موجودی و سفارش، سبد خرید و خرید مهمان، جست‌وجو، فیلتر و کد تخفیف؛ ساخته‌شده با React و Node.js برای سرعت و امکانات خاص.' },
          { title: 'محصولات متغیر و فیلتر پیشرفته', desc: 'سایز و رنگ با قیمت و موجودی جدا، فیلتر بر اساس ویژگی‌ها، علاقه‌مندی و مقایسهٔ محصول.' },
          { title: 'پرداخت، ارسال و پیامک', desc: 'اتصال درگاه پرداخت، شرکت حمل‌ونقل، خرید اقساطی، ورود با رمز یک‌بارمصرف و پیامک وضعیت سفارش.' },
          { title: 'تجربهٔ تعاملی محصول', desc: 'پرو مجازی، رگال مجازی لباس، پیکربندی سه‌بعدی محصول و ریلز قابل خرید؛ از ویجت‌های خود پارسیان.' },
          { title: 'فروشگاه چندزبانه', desc: 'نسخهٔ فارسی، انگلیسی و عربی با چیدمان درست راست‌به‌چپ و آدرس جدا برای هر زبان، برای فروش به خارج از ایران.' },
        ],
        fit: 'برای برندهایی که از اینستاگرام یا مارکت‌پلیس به فروشگاه اختصاصی خودشان می‌آیند، و فروشگاه‌هایی که سایت فعلی‌شان کند است یا از پس محصولاتشان برنمی‌آید.',
        quick: [
          { k: 'قیمت پایه', v: 'ووکامرس از ۴۰ میلیون تومان؛ فروشگاه اختصاصی از ۱۱۰ میلیون تومان' },
          { k: 'زمان اجرا', v: 'ووکامرس ۱۵ تا ۶۰ روز کاری؛ اختصاصی ۴۰ تا ۸۰ روز کاری' },
          { k: 'همراه با', v: 'درگاه پرداخت، روش‌های ارسال، ورود ۲۰ محصول اول و پنل مدیریت' },
        ],
        faqs: [
          { q: 'قیمت طراحی سایت فروشگاهی چقدر است؟', a: 'فروشگاه وردپرسی (ووکامرس) با قالب آماده از ۴۰ میلیون تومان و با قالب اختصاصی از ۶۵ میلیون تومان شروع می‌شود. فروشگاه اختصاصی با React و Node.js از ۱۱۰ میلیون تومان (رابط آماده) و ۱۷۰ میلیون تومان (طراحی اختصاصی) است. امکانات اضافه مثل محصولات متغیر یا خرید اقساطی جدا حساب می‌شوند و جدول کامل در صفحهٔ «قیمت طراحی سایت» هست.' },
          { q: 'ساخت فروشگاه اینترنتی چقدر طول می‌کشد؟', a: 'فروشگاه ووکامرس با قالب آماده ۱۵ تا ۲۵ روز کاری و با قالب اختصاصی ۴۰ تا ۶۰ روز کاری زمان می‌برد. فروشگاه اختصاصی با React و Node.js بین ۴۰ تا ۸۰ روز کاری است. زمان از دریافت پیش‌پرداخت، محتوا و دسترسی‌ها شروع می‌شود.' },
          { q: 'ووکامرس بگیرم یا فروشگاه اختصاصی؟', a: 'ووکامرس سریع‌تر راه می‌افتد، ارزان‌تر است و تیم خودتان راحت مدیریتش می‌کند. فروشگاه اختصاصی برای کاتالوگ پیچیده، مسیر خرید خاص، ترافیک بالا یا اتصال به حسابداری و انبار مناسب‌تر است.' },
          { q: 'ورود محصولات هم با شماست؟', a: 'ورود ۲۰ محصول ساده در بستهٔ پایه هست. هر ۲۰ محصول ساده بیشتر ۲ میلیون تومان و هر ۲۰ محصول متغیر (تا ۵ تنوع) ۴ میلیون تومان است. اگر خودتان محصولات را وارد کنید، از قیمت کم می‌شود.' },
          { q: 'پرو مجازی یا رگال لباس را می‌شود به فروشگاه اضافه کرد؟', a: 'بله. این ویجت‌ها محصول خود پارسیان آی‌تی هستند و روی فروشگاه جدید یا فروشگاه فعلی شما نصب می‌شوند. مثلاً رگال مجازی همراه آماده‌سازی تصاویر تا ۱۰ محصول، به فروشگاه وردپرسی ۲۰ میلیون تومان اضافه می‌کند.' },
          { q: 'اتصال به حسابداری و انبار انجام می‌دهید؟', a: 'بله، ولی قیمتش ثابت نیست. بعد از بررسی فنی نرم‌افزار حسابداری یا انبار شما برآورد می‌دهیم. چندفروشندگی و قیمت‌گذاری پیچیده هم همین‌طور است.' },
        ],
      },
    },
  },
  {
    slug: 'multilingual-website-design',
    icon: '🌍',
    legacyIndex: -1,
    stack: ['Next.js', 'React', 'WordPress', 'hreflang', 'RTL layout', 'i18n'],
    cases: ['groundline', 'usedconex'],
    related: [
      { href: '/fa/services/web-development/', label: { fa: 'طراحی سایت اختصاصی', en: 'Custom web development', ar: 'تطوير المواقع المخصصة' } },
      { href: '/fa/services/seo-services/', label: { fa: 'سئو سایت چندزبانه', en: 'Multilingual SEO', ar: 'تحسين محركات البحث متعدد اللغات' } },
      { href: '/fa/packages/', label: { fa: 'قیمت طراحی سایت', en: 'Packages and prices', ar: 'الباقات والأسعار' } },
      { href: '/fa/blog/multilingual-website-seo/', label: { fa: 'سئوی سایت چندزبانه', en: 'Multilingual website SEO', ar: 'SEO للمواقع متعددة اللغات' } },
    ],
    copy: {
      en: {
        name: 'Multilingual website design',
        metaTitle: 'Multilingual Website Design | English, Arabic & Persian | Parsian IT',
        metaDesc: 'Multilingual websites in English, Arabic and Persian with correct right-to-left layout, a URL per language, hreflang and SEO for each market. Built with Next.js or WordPress.',
        h1: 'Multilingual website design for English, Arabic and Persian markets',
        lede: 'We build websites that work in several languages from day one: correct right-to-left layout for Arabic and Persian, a separate URL for each language, and SEO set up so each version can rank in its own market.',
        deliverables: [
          { title: 'A real version per language', desc: 'Each language has its own URL, menu, titles and descriptions, not an automatic translation widget on top of one page.' },
          { title: 'Right-to-left done properly', desc: 'Arabic and Persian layouts mirror correctly: navigation, icons, forms, tables, numbers and fonts.' },
          { title: 'SEO for each market', desc: 'hreflang between versions, a sitemap per language, structured data and metadata written for how people search in that language.' },
          { title: 'Same-page language switcher', desc: 'Visitors switch language and stay on the same page, and your team edits every language from one admin panel.' },
        ],
        fit: 'For companies selling in the Gulf, Iraq or Iran as well as internationally, and for brands whose current site has one good language and weak translations.',
        quick: [
          { k: 'Languages', v: 'English, Arabic and Persian with correct right-to-left layout' },
          { k: 'SEO setup', v: 'A URL per language, hreflang and a sitemap per language' },
          { k: 'Existing sites', v: 'We can add a language after reviewing how the site is built' },
        ],
        faqs: [
          { q: 'Do you translate the content?', a: 'We can write or edit the content in Persian, and work with your translated English and Arabic text. Translation services can be added and are quoted separately.' },
          { q: 'Will each language rank separately in Google?', a: 'That is the goal of the setup: separate URLs, hreflang links between versions and metadata per language let Google show the right version to each market. Rankings still depend on content and competition.' },
          { q: 'Can you add a language to my existing site?', a: 'Yes, after we review how the site is built. On WordPress this is usually straightforward; on custom sites it depends on how text is stored.' },
        ],
      },
      ar: {
        name: 'تصميم المواقع متعددة اللغات',
        metaTitle: 'تصميم مواقع متعددة اللغات | عربي وإنجليزي وفارسي | بارسيان آي تي',
        metaDesc: 'مواقع بالعربية والإنجليزية والفارسية بتخطيط صحيح من اليمين لليسار، ورابط مستقل لكل لغة، وhreflang، وتحسين لمحركات البحث في كل سوق.',
        h1: 'تصميم مواقع متعددة اللغات للأسواق العربية والإنجليزية والفارسية',
        lede: 'نبني مواقع تعمل بعدة لغات من اليوم الأول: تخطيط صحيح من اليمين لليسار للعربية والفارسية، ورابط مستقل لكل لغة، وإعداد لمحركات البحث حتى تظهر كل نسخة في سوقها.',
        deliverables: [
          { title: 'نسخة حقيقية لكل لغة', desc: 'لكل لغة رابطها وقائمتها وعناوينها وأوصافها، وليس أداة ترجمة آلية فوق صفحة واحدة.' },
          { title: 'اتجاه من اليمين لليسار بشكل صحيح', desc: 'تخطيط العربية والفارسية ينعكس بشكل صحيح: التنقل والأيقونات والنماذج والجداول والأرقام والخطوط.' },
          { title: 'تحسين محركات البحث لكل سوق', desc: 'روابط hreflang بين النسخ، وخريطة موقع لكل لغة، وبيانات منظمة، وعناوين مكتوبة حسب طريقة البحث في كل لغة.' },
          { title: 'تبديل اللغة في الصفحة نفسها', desc: 'يبدّل الزائر اللغة ويبقى في الصفحة نفسها، ويحرر فريقك كل اللغات من لوحة إدارة واحدة.' },
        ],
        fit: 'للشركات التي تبيع في الخليج والعراق وإيران وعلى المستوى الدولي، وللعلامات التي لديها لغة واحدة جيدة وترجمات ضعيفة.',
        quick: [
          { k: 'اللغات', v: 'العربية والإنجليزية والفارسية بتخطيط صحيح من اليمين لليسار' },
          { k: 'تهيئة محركات البحث', v: 'رابط مستقل لكل لغة وhreflang وخريطة موقع لكل لغة' },
          { k: 'المواقع الحالية', v: 'يمكن إضافة لغة بعد مراجعة طريقة بناء الموقع' },
        ],
        faqs: [
          { q: 'هل تترجمون المحتوى؟', a: 'نكتب المحتوى الفارسي أو نحرره، ونعمل على النصوص الإنجليزية والعربية المترجمة التي تقدمها. يمكن إضافة خدمة الترجمة بعرض سعر منفصل.' },
          { q: 'هل ستظهر كل لغة في جوجل بشكل مستقل؟', a: 'هذا هدف الإعداد: روابط مستقلة وhreflang بين النسخ وبيانات وصفية لكل لغة تساعد جوجل على عرض النسخة المناسبة لكل سوق. الترتيب يعتمد أيضاً على المحتوى والمنافسة.' },
          { q: 'هل يمكن إضافة لغة إلى موقعي الحالي؟', a: 'نعم، بعد مراجعة طريقة بناء الموقع. في ووردبريس يكون ذلك عادة سهلاً، وفي المواقع المخصصة يعتمد على طريقة تخزين النصوص.' },
        ],
      },
      fa: {
        name: 'طراحی سایت چندزبانه',
        metaTitle: 'طراحی سایت چندزبانه؛ فارسی، انگلیسی و عربی | پارسیان آی‌تی',
        metaDesc: 'طراحی سایت دوزبانه و چندزبانه فارسی، انگلیسی و عربی با چیدمان درست راست‌به‌چپ، آدرس جدا برای هر زبان، hreflang و سئوی هر بازار؛ با Next.js یا وردپرس.',
        h1: 'طراحی سایت چندزبانه برای بازار فارسی، انگلیسی و عربی',
        lede: 'سایتی می‌سازیم که از روز اول چند زبان دارد: چیدمان درست راست‌به‌چپ برای فارسی و عربی، آدرس جدا برای هر زبان، و سئویی که هر نسخه را در بازار خودش دیده‌شدنی می‌کند. سایت خود پارسیان آی‌تی هم به همین سه زبان ساخته شده است.',
        deliverables: [
          { title: 'نسخهٔ واقعی برای هر زبان', desc: 'هر زبان آدرس، منو، عنوان و توضیح خودش را دارد؛ نه یک ابزار ترجمهٔ خودکار روی یک صفحه.' },
          { title: 'راست‌به‌چپ درست', desc: 'چیدمان فارسی و عربی درست قرینه می‌شود: منو، آیکون‌ها، فرم‌ها، جدول‌ها، اعداد و فونت‌ها.' },
          { title: 'سئو برای هر بازار', desc: 'hreflang بین نسخه‌ها، نقشهٔ سایت برای هر زبان، دادهٔ ساختاریافته و عنوان‌هایی که با جستجوی مردم همان زبان نوشته شده‌اند.' },
          { title: 'تغییر زبان در همان صفحه', desc: 'بازدیدکننده زبان را عوض می‌کند و در همان صفحه می‌ماند؛ تیم شما همهٔ زبان‌ها را از یک پنل مدیریت می‌کند.' },
        ],
        fit: 'برای شرکت‌هایی که به امارات، عراق، عمان و کشورهای عربی یا بازار بین‌المللی می‌فروشند، و برندهایی که سایتشان یک زبان خوب و ترجمه‌های ضعیف دارد.',
        quick: [
          { k: 'هزینهٔ زبان دوم', v: 'وردپرس: ۳۰٪ هزینهٔ طراحی و پیاده‌سازی؛ اختصاصی: از ۱۵ میلیون تومان' },
          { k: 'زبان‌ها', v: 'فارسی، انگلیسی و عربی با چیدمان راست‌به‌چپ' },
          { k: 'سئو', v: 'آدرس جدا برای هر زبان، hreflang و نقشهٔ سایت هر زبان' },
        ],
        faqs: [
          { q: 'هزینهٔ طراحی سایت چندزبانه چقدر است؟', a: 'در سایت وردپرسی، افزودن زبان دوم با محتوای ترجمه‌شدهٔ مشتری ۳۰٪ هزینهٔ بخش طراحی و پیاده‌سازی است. در سایت اختصاصی با React و Node.js از ۱۵ میلیون تومان شروع می‌شود و بر اساس تعداد صفحه‌ها و محتوا برآورد می‌شود. قیمت پایهٔ خود سایت در صفحهٔ «قیمت طراحی سایت» آمده است.' },
          { q: 'ترجمهٔ متن‌ها هم با شماست؟', a: 'نگارش و ویرایش محتوای فارسی را انجام می‌دهیم و با متن ترجمه‌شدهٔ انگلیسی و عربی شما کار می‌کنیم. ترجمه را هم می‌توان اضافه کرد که جدا قیمت‌گذاری می‌شود.' },
          { q: 'هر زبان جدا در گوگل دیده می‌شود؟', a: 'هدف همین ساختار است: آدرس جدا، hreflang بین نسخه‌ها و متادیتای هر زبان کمک می‌کند گوگل نسخهٔ درست را به هر بازار نشان دهد. رتبه همچنان به محتوا و رقابت بستگی دارد.' },
          { q: 'به سایت فعلی من زبان اضافه می‌کنید؟', a: 'بله، بعد از بررسی ساختار سایت. در وردپرس معمولاً ساده است؛ در سایت اختصاصی به نحوهٔ ذخیرهٔ متن‌ها بستگی دارد.' },
        ],
      },
    },
  },
  {
    slug: 'custom-software-development',
    icon: '🧩',
    legacyIndex: -1,
    stack: ['React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'React Native'],
    cases: ['usedconex', 'haram-nama', 'mehr-app', 'taskytalk'],
    related: [
      { href: '/fa/services/crm-development/', label: { fa: 'طراحی CRM اختصاصی', en: 'Custom CRM development', ar: 'تطوير CRM مخصص' } },
      { href: '/fa/services/mobile-app-development/', label: { fa: 'طراحی اپلیکیشن موبایل', en: 'Mobile app development', ar: 'تطوير تطبيقات الجوال' } },
      { href: '/fa/services/product-management-consulting/', label: { fa: 'مشاورهٔ مدیریت محصول', en: 'Product management consulting', ar: 'استشارات إدارة المنتجات' } },
      { href: '/fa/blog/why-software-projects-fail/', label: { fa: 'چرا پروژه‌های نرم‌افزاری شکست می‌خورند؟', en: 'Why software projects fail', ar: 'لماذا تفشل مشاريع البرمجيات؟' } },
      { href: '/fa/blog/mvp-before-the-full-system/', label: { fa: 'نسخهٔ اولیه قبل از سیستم کامل', en: 'First version before the full system', ar: 'النسخة الأولى قبل النظام الكامل' } },
      { href: '/fa/blog/writing-a-useful-product-spec/', label: { fa: 'سند محصول مفید', en: 'Writing a useful product spec', ar: 'وثيقة منتج مفيدة' } },
    ],
    copy: {
      en: {
        name: 'Custom software development',
        metaTitle: 'Custom Software Development Company | Web, Mobile & AI | Parsian IT',
        metaDesc: 'Custom software built around how your business works: web apps, internal tools, customer portals, CRMs and mobile apps, with product management from idea to launch.',
        h1: 'Custom software development, built around how your business works',
        lede: 'When spreadsheets and off-the-shelf tools no longer fit, we build the software your team actually needs: web apps, internal tools, customer portals and mobile apps, with a product manager who keeps scope, time and budget under control.',
        deliverables: [
          { title: 'Web applications and SaaS', desc: 'Dashboards, admin panels and customer apps with role-based access and a clean API.' },
          { title: 'Internal tools and automation', desc: 'Replace spreadsheets and manual steps with software that follows your process and connects your systems.' },
          { title: 'Customer portals', desc: 'Accounts, orders, requests and documents in one place for your customers, on web and mobile.' },
          { title: 'Integrations', desc: 'Connect payment, telephony, accounting, CRM and AI services through documented APIs.' },
          { title: 'Product management', desc: 'Scope, specs, milestones and weekly demos, so you see working software before each payment.' },
        ],
        fit: 'For companies whose processes no longer fit ready-made software, and for founders building a first product that has to work with real users.',
        quick: [
          { k: 'Price', v: 'A fixed price for a defined first version, after a short discovery; paid by milestones' },
          { k: 'First version', v: 'Usually 6 to 12 weeks, in short cycles you can review' },
          { k: 'Source code', v: 'Handed over to you once the project is paid in full' },
        ],
        faqs: [
          { q: 'How much does custom software cost?', a: 'It depends on scope. We start with a short discovery, then give a fixed price for a clearly defined first version, paid by milestones.' },
          { q: 'How long does the first version take?', a: 'A focused first version usually takes 6 to 12 weeks. Work is split into short cycles, each ending with a version you can review.' },
          { q: 'Who owns the source code?', a: 'The source code of the parts built for you is handed over when the project is paid in full. Ownership and licences of reused components are written into the contract.' },
        ],
      },
      ar: {
        name: 'تطوير البرمجيات المخصصة',
        metaTitle: 'شركة تطوير برمجيات مخصصة | ويب وجوال وذكاء اصطناعي | بارسيان آي تي',
        metaDesc: 'برمجيات مخصصة مبنية حول طريقة عمل شركتك: تطبيقات ويب وأدوات داخلية وبوابات عملاء وأنظمة CRM وتطبيقات جوال، مع إدارة المنتج من الفكرة إلى الإطلاق.',
        h1: 'تطوير برمجيات مخصصة مبنية حول طريقة عمل شركتك',
        lede: 'عندما لا تعود الجداول والأدوات الجاهزة مناسبة، نبني البرمجيات التي يحتاجها فريقك: تطبيقات ويب وأدوات داخلية وبوابات عملاء وتطبيقات جوال، مع مدير منتج يضبط النطاق والوقت والميزانية.',
        deliverables: [
          { title: 'تطبيقات الويب وSaaS', desc: 'لوحات تحكم ولوحات إدارة وتطبيقات عملاء مع صلاحيات حسب الدور وواجهة API واضحة.' },
          { title: 'أدوات داخلية وأتمتة', desc: 'استبدال الجداول والخطوات اليدوية ببرمجيات تتبع إجراءاتك وتربط أنظمتك.' },
          { title: 'بوابات العملاء', desc: 'الحسابات والطلبات والمستندات في مكان واحد لعملائك، على الويب والجوال.' },
          { title: 'التكامل مع الأنظمة', desc: 'ربط الدفع والاتصالات والمحاسبة وCRM وخدمات الذكاء الاصطناعي عبر واجهات API موثقة.' },
          { title: 'إدارة المنتج', desc: 'نطاق ومواصفات ومراحل وعروض أسبوعية، لترى برمجيات تعمل قبل كل دفعة.' },
        ],
        fit: 'للشركات التي لم تعد إجراءاتها تناسب البرمجيات الجاهزة، وللمؤسسين الذين يبنون منتجاً أولاً يجب أن يعمل مع مستخدمين حقيقيين.',
        quick: [
          { k: 'السعر', v: 'سعر ثابت لنسخة أولى محددة بعد مرحلة استكشاف قصيرة؛ الدفع على مراحل' },
          { k: 'النسخة الأولى', v: 'عادة من 6 إلى 12 أسبوعاً، في دورات قصيرة قابلة للمراجعة' },
          { k: 'الشيفرة المصدرية', v: 'تُسلَّم لك بعد سداد قيمة المشروع كاملة' },
        ],
        faqs: [
          { q: 'كم تكلفة البرمجيات المخصصة؟', a: 'تعتمد على النطاق. نبدأ بمرحلة استكشاف قصيرة، ثم نقدم سعراً ثابتاً لنسخة أولى محددة بوضوح، تُدفع على مراحل.' },
          { q: 'كم تستغرق النسخة الأولى؟', a: 'النسخة الأولى المركزة تستغرق عادة من 6 إلى 12 أسبوعاً، مقسمة إلى دورات قصيرة تنتهي كل منها بنسخة يمكنك مراجعتها.' },
          { q: 'لمن تعود ملكية الشيفرة المصدرية؟', a: 'تُسلَّم شيفرة الأجزاء المطوَّرة لك بعد سداد كامل قيمة المشروع، وتُكتب ملكية المكونات الجاهزة وتراخيصها في العقد.' },
        ],
      },
      fa: {
        name: 'طراحی نرم‌افزار اختصاصی',
        metaTitle: 'طراحی نرم‌افزار اختصاصی و برنامه‌نویسی سفارشی | پارسیان آی‌تی',
        metaDesc: 'طراحی نرم‌افزار اختصاصی بر اساس روند کار شما: وب‌اپلیکیشن، ابزار داخلی، پنل مشتری، CRM و اپ موبایل؛ با مدیریت محصول از ایده تا راه‌اندازی و پرداخت مرحله‌ای.',
        h1: 'طراحی نرم‌افزار اختصاصی، بر اساس روند کار کسب‌وکار شما',
        lede: 'وقتی اکسل و نرم‌افزارهای آماده دیگر جواب نمی‌دهند، نرم‌افزاری می‌سازیم که تیم شما واقعاً لازم دارد: وب‌اپلیکیشن، ابزار داخلی، پنل مشتری و اپ موبایل؛ با مدیر محصولی که محدوده، زمان و بودجه را کنترل می‌کند.',
        deliverables: [
          { title: 'وب‌اپلیکیشن و SaaS', desc: 'داشبورد، پنل مدیریت و اپلیکیشن مشتری با سطح دسترسی بر اساس نقش و API تمیز.' },
          { title: 'ابزار داخلی و اتوماسیون', desc: 'جایگزینی اکسل و کارهای دستی با نرم‌افزاری که روند کار شما را دنبال می‌کند و سیستم‌هایتان را به هم وصل می‌کند.' },
          { title: 'پنل مشتری', desc: 'حساب کاربری، سفارش‌ها، درخواست‌ها و اسناد مشتری در یک جا، روی وب و موبایل.' },
          { title: 'اتصال به سیستم‌های دیگر', desc: 'اتصال درگاه پرداخت، تلفن، حسابداری، CRM و سرویس‌های هوش مصنوعی از طریق API.' },
          { title: 'مدیریت محصول', desc: 'تعریف محدوده، سند نیازمندی، مرحله‌بندی و دموی هفتگی؛ قبل از هر پرداخت نرم‌افزار کارکننده را می‌بینید.' },
        ],
        fit: 'برای شرکت‌هایی که روند کارشان در نرم‌افزارهای آماده نمی‌گنجد، و بنیان‌گذارانی که نسخهٔ اول محصولشان باید با کاربر واقعی کار کند.',
        quick: [
          { k: 'قیمت', v: 'قیمت ثابت برای نسخهٔ اول، بعد از بررسی کوتاه نیازها؛ پرداخت مرحله‌به‌مرحله' },
          { k: 'زمان نسخهٔ اول', v: 'معمولاً ۶ تا ۱۲ هفته' },
          { k: 'روش کار', v: 'چرخه‌های کوتاه با نسخهٔ قابل‌بازبینی در پایان هر چرخه' },
        ],
        faqs: [
          { q: 'هزینهٔ طراحی نرم‌افزار اختصاصی چقدر است؟', a: 'به محدودهٔ کار بستگی دارد. با یک بررسی کوتاه نیازها شروع می‌کنیم و بعد برای نسخهٔ اولِ مشخص، قیمت ثابت می‌دهیم که مرحله‌به‌مرحله پرداخت می‌شود.' },
          { q: 'ساخت نسخهٔ اول چقدر طول می‌کشد؟', a: 'نسخهٔ اول متمرکز معمولاً ۶ تا ۱۲ هفته زمان می‌برد. کار به چرخه‌های کوتاه تقسیم می‌شود و پایان هر چرخه نسخهٔ قابل‌بازبینی می‌بینید.' },
          { q: 'سورس‌کد مال چه کسی است؟', a: 'سورس بخش‌هایی که برای شما توسعه داده شده، بعد از تسویهٔ کامل تحویل می‌شود. مالکیت و مجوز استفاده از اجزای آمادهٔ پارسیان آی‌تی در قرارداد نوشته می‌شود.' },
          { q: 'نرم‌افزار آماده بخرم یا اختصاصی بسازم؟', a: 'اگر نرم‌افزار آماده بیش از ۸۰٪ نیازتان را پوشش می‌دهد، معمولاً همان بهتر است. وقتی تیم شما برای دور زدن محدودیت‌های نرم‌افزار وقت زیادی می‌گذارد یا اتصال به سیستم‌های دیگر ممکن نیست، ساخت اختصاصی به‌صرفه‌تر می‌شود.' },
        ],
      },
    },
  },
  {
    slug: 'ai-solutions',
    icon: '✨',
    legacyIndex: -1,
    stack: ['LLM APIs', 'RAG', 'MCP', 'Python', 'Node.js', 'Computer vision'],
    cases: ['groundline', 'ai-agent-console', 'usedconex'],
    related: [
      { href: '/fa/services/ai-agent-development/', label: { fa: 'عامل هوش مصنوعی و چت‌بات', en: 'AI agent development', ar: 'تطوير وكلاء الذكاء الاصطناعي' } },
      { href: '/fa/plugins/ai-try-on/', label: { fa: 'پرو مجازی هوشمند', en: 'AI virtual try-on', ar: 'القياس الافتراضي بالذكاء الاصطناعي' } },
      { href: '/fa/plugins/sofa-studio/', label: { fa: 'چیدمان مبل با هوش مصنوعی', en: 'AI room and sofa studio', ar: 'استوديو الأثاث بالذكاء الاصطناعي' } },
      { href: '/fa/plugins/product-finder/', label: { fa: 'راهنمای هوشمند انتخاب محصول', en: 'AI product finder', ar: 'مساعد اختيار المنتج الذكي' } },
      { href: '/fa/plugins/ai-product-finder/', label: { fa: 'جستجوی تصویری محصول', en: 'Visual product search', ar: 'البحث المرئي عن المنتجات' } },
      { href: '/fa/services/product-management-consulting/', label: { fa: 'مشاورهٔ محصول هوش مصنوعی', en: 'AI product consulting', ar: 'استشارات منتجات الذكاء الاصطناعي' } },
      { href: '/fa/blog/ai-agents-in-real-products/', label: { fa: 'عامل هوش مصنوعی در محصول واقعی', en: 'AI agents in real products', ar: 'وكلاء الذكاء الاصطناعي في المنتجات' } },
    ],
    copy: {
      en: {
        name: 'AI solutions for business',
        metaTitle: 'AI Development Company | AI Solutions for Business | Parsian IT',
        metaDesc: 'AI solutions that do real work: sales and support agents, knowledge assistants, process automation and AI for e-commerce such as virtual try-on and visual search.',
        h1: 'AI solutions for business, built into real products',
        lede: 'We add AI where it saves time or sells more: agents that answer customers, assistants that search your documents, automations that remove manual steps, and AI shopping tools for online stores. Every system is grounded in your data and has a console for your team to review it.',
        deliverables: [
          { title: 'Sales and support agents', desc: 'Agents for WhatsApp, Instagram and web chat that answer from your price list and hand hot leads to your team.' },
          { title: 'Knowledge assistants (RAG)', desc: 'Assistants that search your documents, products or tickets and answer with sources.' },
          { title: 'Process automation', desc: 'AI steps inside your workflows: reading documents, classifying requests, drafting replies and updating your CRM.' },
          { title: 'AI for e-commerce', desc: 'Virtual try-on, AI room and sofa visualisation, product finders and visual search, from our own product range.' },
          { title: 'AI product strategy', desc: 'Deciding where AI pays off, choosing models and costs, and setting limits and review loops before building.' },
        ],
        fit: 'For companies with many repetitive conversations or documents, online stores that want to help shoppers decide, and product teams adding reliable AI features.',
        faqs: [
          { q: 'Where should a business start with AI?', a: 'With one repetitive, measurable task, such as answering common sales questions or sorting incoming requests. We build that first, measure it, then expand.' },
          { q: 'How do you keep AI answers accurate?', a: 'Answers are grounded in your own data, every conversation is logged, and your team gets a console to review and correct the system. In the AI Agent Console project this loop cut AI errors by 40% in the first month.' },
          { q: 'Is the cost of AI usage included?', a: 'No. Usage fees of the AI provider and infrastructure are separate from development and depend on volume. We estimate them before you commit.' },
        ],
      },
      ar: {
        name: 'حلول الذكاء الاصطناعي للأعمال',
        metaTitle: 'شركة ذكاء اصطناعي | حلول الذكاء الاصطناعي للأعمال | بارسيان آي تي',
        metaDesc: 'حلول ذكاء اصطناعي تنجز عملاً حقيقياً: وكلاء مبيعات ودعم، ومساعدو معرفة، وأتمتة الإجراءات، وذكاء اصطناعي للمتاجر مثل القياس الافتراضي والبحث المرئي.',
        h1: 'حلول الذكاء الاصطناعي للأعمال، مدمجة في منتجات حقيقية',
        lede: 'نضيف الذكاء الاصطناعي حيث يوفر الوقت أو يزيد المبيعات: وكلاء يجيبون العملاء، ومساعدون يبحثون في مستنداتك، وأتمتة تزيل الخطوات اليدوية، وأدوات تسوق ذكية للمتاجر. كل نظام يعتمد على بياناتك ومعه لوحة يراجع فيها فريقك.',
        deliverables: [
          { title: 'وكلاء المبيعات والدعم', desc: 'وكلاء لواتساب وإنستغرام ودردشة الموقع يجيبون من قائمة أسعارك ويحوّلون العملاء الجادين إلى فريقك.' },
          { title: 'مساعدو المعرفة (RAG)', desc: 'مساعدون يبحثون في مستنداتك أو منتجاتك أو تذاكر الدعم ويجيبون مع ذكر المصدر.' },
          { title: 'أتمتة الإجراءات', desc: 'خطوات ذكاء اصطناعي داخل سير العمل: قراءة المستندات وتصنيف الطلبات وصياغة الردود وتحديث CRM.' },
          { title: 'الذكاء الاصطناعي للمتاجر', desc: 'القياس الافتراضي وتصور الغرف والأثاث ومساعدو اختيار المنتج والبحث المرئي، من منتجاتنا.' },
          { title: 'استراتيجية منتجات الذكاء الاصطناعي', desc: 'تحديد أين يفيد الذكاء الاصطناعي، واختيار النماذج والتكاليف، ووضع الحدود وحلقات المراجعة قبل البناء.' },
        ],
        fit: 'للشركات التي لديها محادثات أو مستندات متكررة كثيرة، وللمتاجر التي تريد مساعدة المشتري على القرار، ولفرق المنتجات التي تضيف ميزات ذكاء اصطناعي موثوقة.',
        faqs: [
          { q: 'من أين تبدأ الشركة مع الذكاء الاصطناعي؟', a: 'بمهمة واحدة متكررة وقابلة للقياس، مثل الإجابة عن أسئلة البيع الشائعة أو فرز الطلبات الواردة. نبنيها أولاً ونقيسها ثم نتوسع.' },
          { q: 'كيف تحافظون على دقة الإجابات؟', a: 'تعتمد الإجابات على بياناتك، وتُسجَّل كل المحادثات، ويحصل فريقك على لوحة لمراجعة النظام وتصحيحه. في مشروع AI Agent Console خفّضت هذه الحلقة أخطاء الذكاء الاصطناعي بنسبة 40% في الشهر الأول.' },
          { q: 'هل تكلفة استخدام الذكاء الاصطناعي مشمولة؟', a: 'لا. رسوم مزود الذكاء الاصطناعي والبنية التحتية منفصلة عن التطوير وتعتمد على حجم الاستخدام، ونقدّرها قبل أن تلتزم.' },
        ],
      },
      fa: {
        name: 'خدمات هوش مصنوعی',
        metaTitle: 'خدمات هوش مصنوعی برای کسب‌وکار؛ عامل هوشمند و اتوماسیون | پارسیان آی‌تی',
        metaDesc: 'خدمات هوش مصنوعی که کار واقعی انجام می‌دهد: عامل فروش و پشتیبانی، دستیار دانش، اتوماسیون فرایندها و هوش مصنوعی برای فروشگاه مثل پرو مجازی و جستجوی تصویری.',
        h1: 'خدمات هوش مصنوعی برای کسب‌وکار، داخل محصول واقعی',
        lede: 'هوش مصنوعی را جایی اضافه می‌کنیم که وقت صرفه‌جویی کند یا فروش بیاورد: عاملی که به مشتری جواب می‌دهد، دستیاری که در اسناد شما جستجو می‌کند، اتوماسیونی که کارهای دستی را حذف می‌کند و ابزارهای خرید هوشمند برای فروشگاه اینترنتی. هر سیستم به دادهٔ خود شما متکی است و تیمتان کنسولی برای بازبینی آن دارد.',
        deliverables: [
          { title: 'عامل فروش و پشتیبانی', desc: 'عامل هوشمند برای واتساپ، اینستاگرام و چت سایت که از لیست قیمت شما جواب می‌دهد و مشتری جدی را به تیم فروش می‌سپارد.' },
          { title: 'دستیار دانش (RAG)', desc: 'دستیاری که در اسناد، محصولات یا تیکت‌های شما جستجو می‌کند و با ذکر منبع جواب می‌دهد.' },
          { title: 'اتوماسیون کسب‌وکار با هوش مصنوعی', desc: 'مرحله‌های هوشمند در روند کار: خواندن اسناد، دسته‌بندی درخواست‌ها، پیش‌نویس پاسخ و به‌روزرسانی CRM.' },
          { title: 'هوش مصنوعی برای فروشگاه اینترنتی', desc: 'پرو مجازی، چیدمان مبل و اتاق، راهنمای انتخاب محصول و جستجوی تصویری؛ از محصولات خود پارسیان.' },
          { title: 'استراتژی محصول هوش مصنوعی', desc: 'اینکه هوش مصنوعی کجا واقعاً می‌ارزد، انتخاب مدل و برآورد هزینه، و تعیین مرز اختیار و چرخهٔ بازبینی قبل از ساخت.' },
        ],
        fit: 'برای شرکت‌هایی که گفتگو یا سند تکراری زیادی دارند، فروشگاه‌هایی که می‌خواهند به تصمیم خریدار کمک کنند، و تیم‌های محصولی که امکانات هوش مصنوعی قابل‌اعتماد اضافه می‌کنند.',
        faqs: [
          { q: 'کسب‌وکار از کجا باید با هوش مصنوعی شروع کند؟', a: 'از یک کار تکراری و قابل‌اندازه‌گیری، مثل جواب دادن به سؤال‌های رایج فروش یا دسته‌بندی درخواست‌های ورودی. اول همان را می‌سازیم و می‌سنجیم، بعد گسترش می‌دهیم.' },
          { q: 'دقت جواب‌های هوش مصنوعی را چطور حفظ می‌کنید؟', a: 'جواب‌ها به دادهٔ خود شما متکی است، همهٔ گفتگوها ثبت می‌شود و تیمتان کنسولی برای بازبینی و اصلاح دارد. در پروژهٔ AI Agent Console این چرخه خطای هوش مصنوعی را در ماه اول ۴۰٪ کم کرد.' },
          { q: 'هزینهٔ مصرف هوش مصنوعی در قیمت هست؟', a: 'خیر. هزینهٔ مصرف سرویس هوش مصنوعی و زیرساخت جدا از هزینهٔ پیاده‌سازی است و به حجم استفاده بستگی دارد. قبل از شروع برآوردش را می‌دهیم.' },
          { q: 'فرق این صفحه با «توسعهٔ عامل هوش مصنوعی» چیست؟', a: 'این صفحه همهٔ خدمات هوش مصنوعی ما را نشان می‌دهد. اگر دنبال عامل فروش یا چت‌بات هستید، جزئیات فنی‌اش در صفحهٔ توسعهٔ عامل هوش مصنوعی آمده است.' },
        ],
      },
    },
  },
  {
    slug: 'mobile-app-development',
    icon: '📱',
    legacyIndex: 1,
    stack: ['React Native', 'Kotlin', 'Swift', 'Flutter', 'Bluetooth LE', 'Firebase'],
    cases: ['jibjib', 'pullback', 'italfit', 'hel3y', 'avaedugroup'],
    related: [
      { href: '/fa/blog/app-development-cost/', label: { fa: 'هزینهٔ طراحی اپلیکیشن', en: 'What an app costs', ar: 'تكلفة تطوير التطبيق' } },
      { href: '/fa/services/custom-software-development/', label: { fa: 'طراحی نرم‌افزار اختصاصی', en: 'Custom software development', ar: 'تطوير البرمجيات المخصصة' } },
      { href: '/fa/services/product-management-consulting/', label: { fa: 'مشاورهٔ مدیریت محصول', en: 'Product management consulting', ar: 'استشارات إدارة المنتجات' } },
      { href: '/fa/blog/mvp-before-the-full-system/', label: { fa: 'نسخهٔ اولیه قبل از سیستم کامل', en: 'First version before the full system', ar: 'النسخة الأولى قبل النظام الكامل' } },
    ],
    copy: {
      en: {
        name: 'Mobile app development',
        metaTitle: 'Mobile App Development Company | iOS & Android | Parsian IT',
        metaDesc: 'iOS and Android app development with React Native, Kotlin and Swift, from MVP to store launch: device integrations, real-time features and ongoing support.',
        h1: 'iOS and Android app development, from MVP to the app stores',
        lede: 'We build mobile apps that people keep using: cross-platform with React Native, or native with Kotlin and Swift when the app talks to hardware. Design, development, store release and support come from one team.',
        deliverables: [
          { title: 'Cross-platform apps', desc: 'One React Native codebase for iOS and Android, so features ship to both platforms at the same time.' },
          { title: 'Native and hardware-connected apps', desc: 'Kotlin and Swift apps for Bluetooth devices, sensors and background tasks, as in our ItalFit EMS work.' },
          { title: 'Real-time and collaboration features', desc: 'Chat, live updates, offline sync and push notifications that hold up with many users.' },
          { title: 'Store release and maintenance', desc: 'App Store and Google Play submission, crash monitoring, OS updates and new versions.' },
        ],
        fit: 'For founders validating an app idea, and businesses that need a companion app for their service, devices or team.',
        faqs: [
          { q: 'Do you build native or cross-platform apps?', a: 'Both. React Native is our default because one codebase serves iOS and Android. We go native (Kotlin, Swift) when an app depends on hardware such as Bluetooth devices, or needs platform features React Native handles poorly.' },
          { q: 'Can you publish the app to the App Store and Google Play?', a: 'Yes. We prepare store listings, handle the review process and set up crash reporting and analytics before launch.' },
          { q: 'Do you support the app after launch?', a: 'Yes. We offer maintenance for OS updates, bug fixes and new features, agreed in advance as a monthly plan or per release.' },
        ],
      },
      ar: {
        name: 'تطوير تطبيقات الجوال',
        metaTitle: 'شركة تطوير تطبيقات الجوال iOS وAndroid | بارسيان آي تي',
        metaDesc: 'تطوير تطبيقات iOS وAndroid باستخدام React Native وKotlin وSwift، من النسخة الأولى حتى النشر في المتاجر، مع ربط الأجهزة والميزات الفورية والدعم المستمر.',
        h1: 'شركة تطوير وبرمجة تطبيقات الجوال iOS وAndroid، من الفكرة حتى المتاجر',
        lede: 'نبني تطبيقات جوال يستمر الناس في استخدامها: متعددة المنصات بـ React Native، أو أصلية بـ Kotlin وSwift عندما يتصل التطبيق بأجهزة. التصميم والتطوير والنشر والدعم من فريق واحد.',
        deliverables: [
          { title: 'تطبيقات متعددة المنصات', desc: 'شيفرة React Native واحدة لـ iOS وAndroid، فتصل الميزات إلى المنصتين في الوقت نفسه.' },
          { title: 'تطبيقات أصلية مرتبطة بالأجهزة', desc: 'تطبيقات Kotlin وSwift لأجهزة البلوتوث والمستشعرات، كما في مشروع ItalFit.' },
          { title: 'ميزات فورية وتعاونية', desc: 'محادثة وتحديثات مباشرة ومزامنة دون اتصال وإشعارات تعمل بكفاءة مع عدد كبير من المستخدمين.' },
          { title: 'النشر في المتاجر والصيانة', desc: 'النشر على App Store وGoogle Play ومراقبة الأعطال وتحديثات أنظمة التشغيل.' },
        ],
        fit: 'لروّاد الأعمال الذين يختبرون فكرة تطبيق، وللشركات التي تحتاج تطبيقًا مرافقًا لخدماتها أو أجهزتها أو فريقها.',
        faqs: [
          { q: 'هل تطوّرون تطبيقات أصلية أم متعددة المنصات؟', a: 'كلاهما. نعتمد React Native غالبًا لأن شيفرة واحدة تخدم iOS وAndroid، ونلجأ إلى Kotlin وSwift عندما يعتمد التطبيق على أجهزة مثل البلوتوث.' },
          { q: 'هل تنشرون التطبيق على App Store وGoogle Play؟', a: 'نعم. نجهّز صفحات المتجر ونتابع المراجعة ونضبط تقارير الأعطال والتحليلات قبل الإطلاق.' },
          { q: 'كيف تختار شركة برمجة تطبيقات جوال؟', a: 'اطلب أمثلة لتطبيقات منشورة في المتاجر، واسأل من يملك الشيفرة بعد التسليم، وكيف تُدار الصيانة بعد الإطلاق، وهل يُسلَّم نطاق العمل والسعر مكتوبين قبل البدء. نحن نكتب نطاق العمل ونعطي سعرًا ثابتًا بعد مكالمة مجانية.' },
          { q: 'هل تقدمون الدعم بعد الإطلاق؟', a: 'نعم. نقدم الصيانة لتحديثات الأنظمة وإصلاح الأخطاء والميزات الجديدة بخطة شهرية أو حسب كل إصدار.' },
        ],
      },
      fa: {
        name: 'طراحی اپلیکیشن موبایل',
        metaTitle: 'طراحی اپلیکیشن آیفون (iOS) و اندروید | پارسیان آی‌تی',
        metaDesc: 'طراحی اپلیکیشن آیفون (iOS) و اندروید با React Native، Kotlin و Swift؛ از نسخهٔ اول تا انتشار در App Store و Google Play. اپ چندسکویی از ۱۲۰ میلیون تومان.',
        h1: 'طراحی اپلیکیشن آیفون (iOS) و اندروید، از نسخهٔ اول تا استور',
        lede: 'اپلیکیشنی می‌سازیم که کاربر نگهش می‌دارد: چندسکویی با React Native یا نیتیو با Kotlin و Swift وقتی اپ با سخت‌افزار کار می‌کند. طراحی، توسعه، انتشار و پشتیبانی با یک تیم.',
        deliverables: [
          { title: 'اپلیکیشن چندسکویی', desc: 'یک کد React Native برای iOS و اندروید تا امکانات جدید هم‌زمان به هر دو برسد.' },
          { title: 'اپ نیتیو و متصل به دستگاه', desc: 'اپ Kotlin و Swift برای دستگاه‌های بلوتوثی و حسگرها، مثل پروژهٔ ItalFit.' },
          { title: 'امکانات بلادرنگ و تیمی', desc: 'چت، به‌روزرسانی زنده، همگام‌سازی آفلاین و نوتیفیکیشن که با کاربران زیاد هم پایدار می‌ماند.' },
          { title: 'انتشار و نگهداری', desc: 'انتشار در App Store و Google Play، پایش خطا و به‌روزرسانی برای نسخه‌های جدید سیستم‌عامل.' },
        ],
        fit: 'برای بنیان‌گذارانی که ایدهٔ اپ را می‌سنجند و کسب‌وکارهایی که برای خدمت، دستگاه یا تیمشان اپ همراه لازم دارند.',
        quick: [
          { k: 'قیمت پایه', v: 'اپ چندسکویی (iOS و اندروید) از ۱۲۰ میلیون تومان؛ اپ نیتیو یا متصل به دستگاه از ۱۸۰ میلیون تومان' },
          { k: 'زمان اجرا', v: 'اپ چندسکویی ۴۰ تا ۷۰ روز کاری؛ اپ نیتیو بعد از بررسی فنی' },
          { k: 'پلتفرم', v: 'iOS و اندروید با یک کد React Native؛ Kotlin و Swift وقتی اپ با سخت‌افزار کار می‌کند' },
          { k: 'همراه با', v: 'طراحی رابط، پنل مدیریت و API، انتشار در App Store و Google Play' },
          { k: 'نمونه‌ها', v: 'جیب‌جیب (سوپراپلیکیشن پاداش نقدی)، ItalFit (کنترل دستگاه با بلوتوث)، Hel3y (خدمات پزشکی در منزل)، AvaEduGroup (آموزش آنلاین)' },
        ],
        faqs: [
          { q: 'اپ را نیتیو می‌سازید یا چندسکویی؟', a: 'هر دو. پیش‌فرض ما React Native است چون یک کد برای iOS و اندروید کافی است. وقتی اپ به سخت‌افزاری مثل دستگاه بلوتوثی وابسته است، نیتیو با Kotlin و Swift می‌سازیم.' },
          { q: 'انتشار در App Store و Google Play را هم انجام می‌دهید؟', a: 'بله. صفحهٔ استور، روند بررسی و گزارش خطا و آنالیتیکس را پیش از انتشار آماده می‌کنیم.' },
          { q: 'طراحی اپلیکیشن آیفون (iOS) را هم انجام می‌دهید؟', a: 'بله. با React Native اپ آیفون و اندروید از یک کد ساخته می‌شود، و اپ نیتیو آیفون را با Swift می‌سازیم. برای انتشار در App Store حساب توسعه‌دهندهٔ اپل لازم است و اپ باید از بررسی اپل بگذرد؛ صفحهٔ استور و این روند را ما آماده می‌کنیم.' },
          { q: 'بعد از انتشار پشتیبانی دارید؟', a: 'بله. نگهداری برای به‌روزرسانی سیستم‌عامل، رفع اشکال و امکانات جدید را به‌صورت ماهانه یا برای هر نسخه توافق می‌کنیم.' },
          { q: 'قیمت طراحی اپلیکیشن چقدر است؟', a: 'در تعرفهٔ دی ۱۴۰۵ پارسیان آی‌تی، اپ چندسکویی با React Native برای iOS و اندروید از ۱۲۰ میلیون تومان شروع می‌شود و ۴۰ تا ۷۰ روز کاری زمان می‌برد. این قیمت پایه تا ۱۰ صفحه، یک نوع کاربر، پنل مدیریت، API و انتشار در App Store و Google Play را دارد. اپ نیتیو با Kotlin و Swift یا اپی که به دستگاه بلوتوثی وصل می‌شود از ۱۸۰ میلیون تومان است.' },
          { q: 'هزینهٔ طراحی اپلیکیشن به چه چیزهایی بستگی دارد؟', a: 'بیشتر به تعداد صفحه‌ها و نقش‌های کاربری، پنل مدیریت، اتصال به سرویس‌های دیگر مثل درگاه پرداخت، نقشه یا دستگاه بلوتوثی، و چندسکویی یا نیتیو بودن اپ. بعد از یک جلسهٔ رایگان، دامنهٔ کار را می‌نویسیم و قیمت ثابت می‌دهیم.' },
          { q: 'بهتر است اول نسخهٔ اولیه (MVP) بسازیم؟', a: 'معمولاً بله. یک مسیر اصلی کامل که کاربر واقعی از آن استفاده کند، زودتر نشان می‌دهد ایده کار می‌کند یا نه، و بقیهٔ امکانات بر اساس استفادهٔ واقعی اضافه می‌شوند.' },
          { q: 'اپ برای فروش در ایران و خارج از ایران فرق دارد؟', a: 'بله، در درگاه پرداخت، روش ورود با پیامک، زبان و چیدمان راست‌به‌چپ و قوانین استورها. اپ را می‌شود از اول فارسی، انگلیسی و عربی ساخت.' },
        ],
      },
    },
  },
  {
    slug: 'ai-agent-development',
    icon: '🤖',
    legacyIndex: 2,
    stack: ['Python', 'LLM', 'RAG', 'Vertex AI', 'Google Cloud Run', 'React'],
    cases: ['groundline', 'ai-agent-console', 'usedconex'],
    related: [
      { href: '/fa/services/ai-solutions/', label: { fa: 'همهٔ خدمات هوش مصنوعی', en: 'All AI solutions', ar: 'كل حلول الذكاء الاصطناعي' } },
      { href: '/fa/blog/ai-agents-in-real-products/', label: { fa: 'عامل هوش مصنوعی در محصول واقعی', en: 'AI agents in real products', ar: 'وكلاء الذكاء الاصطناعي في المنتجات' } },
      { href: '/fa/blog/ai-sales-agent-facebook-messenger/', label: { fa: 'عامل فروش هوش مصنوعی در مسنجر', en: 'AI sales agent for Messenger', ar: 'وكيل مبيعات ذكي لماسنجر' } },
    ],
    copy: {
      en: {
        name: 'AI agents and solutions',
        metaTitle: 'AI Agent Development Company | AI Sales Agents | Parsian IT',
        metaDesc: 'Custom AI agents, chatbots and RAG systems that run in real products: AI sales agents, operator consoles and feedback loops. See the AI Agent Console case study.',
        h1: 'AI agent development for real products, not demos',
        lede: 'We build AI agents that answer customers, qualify leads and support your team, with the controls a business needs: an operator console, monitoring, clear limits and a way to learn from feedback.',
        deliverables: [
          { title: 'AI sales and support agents', desc: 'Agents that hold conversations on your website or Messenger, answer from your data and hand over to a person when needed.' },
          { title: 'RAG and knowledge assistants', desc: 'Assistants that search your documents, products or tickets and answer with sources.' },
          { title: 'Operator console', desc: 'Inspect conversations, edit templates, monitor live traffic and correct the agent, as in our AI Agent Console.' },
          { title: 'Integration with your systems', desc: 'Connect the agent to your CRM, inventory or booking system so it can act, not only chat.' },
        ],
        fit: 'For companies with many repeated customer conversations, and product teams adding AI features that must be reliable.',
        faqs: [
          { q: 'What is an AI agent, compared with a chatbot?', a: 'A chatbot answers questions. An AI agent can also take steps: look up stock, create a lead in your CRM or book a call, within limits you define. We design those limits, the logging and the way back from the start.' },
          { q: 'How do you keep an AI agent accurate?', a: 'We ground answers in your own data, log every conversation, and give operators a console to review and correct the agent. In our AI Agent Console project this feedback loop cut the AI error rate by 40% in the first month.' },
          { q: 'Which AI models do you use?', a: 'We pick the model per task and budget, from hosted LLMs to Google Vertex AI, and keep the agent independent of one provider where we can.' },
        ],
      },
      ar: {
        name: 'وكلاء وحلول الذكاء الاصطناعي',
        metaTitle: 'تطوير وكيل ذكاء اصطناعي للمبيعات وخدمة العملاء | بارسيان آي تي',
        metaDesc: 'نطوّر وكلاء ذكاء اصطناعي وروبوتات محادثة وأنظمة RAG تعمل في منتجات حقيقية: وكلاء مبيعات، ولوحة تحكم للمشغلين، وحلقة تعلّم من الملاحظات.',
        h1: 'تطوير وكيل ذكاء اصطناعي لخدمة العملاء والمبيعات في منتجات حقيقية',
        lede: 'نبني وكلاء ذكاء اصطناعي يجيبون العملاء ويؤهلون العملاء المحتملين ويدعمون فريقك، مع أدوات التحكم التي تحتاجها الشركات: لوحة للمشغلين ومراقبة وحدود واضحة وتعلّم من الملاحظات.',
        deliverables: [
          { title: 'وكلاء مبيعات ودعم بالذكاء الاصطناعي', desc: 'وكلاء يحاورون العملاء على موقعك أو ماسنجر ويجيبون من بياناتك ويحوّلون المحادثة إلى موظف عند الحاجة.' },
          { title: 'أنظمة RAG ومساعدو المعرفة', desc: 'مساعدون يبحثون في مستنداتك أو منتجاتك ويجيبون مع ذكر المصدر.' },
          { title: 'لوحة تحكم للمشغلين', desc: 'مراجعة المحادثات وتعديل القوالب ومراقبة الحركة المباشرة وتصحيح الوكيل.' },
          { title: 'الربط بأنظمتك', desc: 'ربط الوكيل بنظام CRM أو المخزون أو الحجوزات ليتخذ إجراءات فعلية.' },
        ],
        fit: 'للشركات التي تتكرر فيها محادثات العملاء، ولفرق المنتجات التي تضيف ميزات ذكاء اصطناعي يجب أن تكون موثوقة.',
        faqs: [
          { q: 'ما الفرق بين وكيل الذكاء الاصطناعي وروبوت المحادثة؟', a: 'روبوت المحادثة يجيب عن الأسئلة، أما الوكيل فيستطيع أيضًا تنفيذ خطوات مثل التحقق من المخزون أو تسجيل عميل في CRM، ضمن حدود تحددها أنت.' },
          { q: 'هل يستطيع وكيل الذكاء الاصطناعي خدمة العملاء على مدار الساعة؟', a: 'نعم. يجيب الوكيل على أسئلة العملاء في أي وقت بالعربية والإنجليزية اعتمادًا على بياناتك، ويحوّل الشكاوى والطلبات غير الواضحة إلى موظف مع سجل المحادثة كاملًا.' },
          { q: 'كيف تحافظون على دقة الوكيل؟', a: 'نبني الإجابات على بياناتك، ونسجّل كل محادثة، ونعطي المشغلين لوحة لمراجعة الوكيل وتصحيحه. في مشروع AI Agent Console خفّضت هذه الحلقة معدل أخطاء الذكاء الاصطناعي بنسبة 40% في الشهر الأول.' },
          { q: 'ما النماذج التي تستخدمونها؟', a: 'نختار النموذج حسب المهمة والميزانية، من نماذج LLM المستضافة إلى Google Vertex AI، ونحرص على ألا يعتمد الوكيل على مزوّد واحد.' },
        ],
      },
      fa: {
        name: 'هوش مصنوعی و عامل هوشمند',
        metaTitle: 'توسعه عامل هوش مصنوعی و چت‌بات فروش | پارسیان آی‌تی',
        metaDesc: 'ساخت عامل هوش مصنوعی، چت‌بات و سیستم RAG برای محصول واقعی: عامل فروش هوشمند، کنسول اپراتور و چرخهٔ یادگیری از بازخورد.',
        h1: 'توسعهٔ عامل هوش مصنوعی برای محصول واقعی، نه دموی نمایشی',
        lede: 'عامل هوشمندی می‌سازیم که به مشتری جواب می‌دهد، سرنخ فروش را می‌سنجد و به تیم شما کمک می‌کند؛ همراه با ابزارهایی که کسب‌وکار لازم دارد: کنسول اپراتور، پایش، مرز اختیار روشن و یادگیری از بازخورد.',
        deliverables: [
          { title: 'عامل فروش و پشتیبانی', desc: 'عاملی که در سایت یا مسنجر گفتگو می‌کند، از داده‌های شما جواب می‌دهد و در صورت نیاز گفتگو را به اپراتور می‌سپارد.' },
          { title: 'دستیار دانش و RAG', desc: 'دستیاری که در اسناد، محصولات یا تیکت‌ها جستجو می‌کند و با ذکر منبع جواب می‌دهد.' },
          { title: 'کنسول اپراتور', desc: 'بازبینی گفتگوها، ویرایش قالب‌ها، پایش زنده و اصلاح عامل، مثل پروژهٔ AI Agent Console.' },
          { title: 'اتصال به سیستم‌های شما', desc: 'اتصال عامل به CRM، انبار یا سیستم رزرو تا فقط حرف نزند و کار انجام دهد.' },
        ],
        fit: 'برای شرکت‌هایی که گفتگوهای تکراری زیادی با مشتری دارند و تیم‌های محصولی که امکانات هوش مصنوعی قابل‌اعتماد اضافه می‌کنند.',
        faqs: [
          { q: 'فرق عامل هوش مصنوعی با چت‌بات چیست؟', a: 'چت‌بات به سؤال جواب می‌دهد. عامل هوشمند می‌تواند کار هم انجام دهد، مثلاً موجودی را بررسی کند یا سرنخ را در CRM ثبت کند، در محدوده‌ای که شما تعیین می‌کنید.' },
          { q: 'دقت عامل را چطور حفظ می‌کنید؟', a: 'جواب‌ها را به داده‌های خود شما متکی می‌کنیم، همهٔ گفتگوها را ثبت می‌کنیم و کنسولی برای بازبینی و اصلاح به اپراتور می‌دهیم. در پروژهٔ AI Agent Console این چرخه خطای هوش مصنوعی را در ماه اول ۴۰٪ کم کرد.' },
          { q: 'از چه مدل‌هایی استفاده می‌کنید؟', a: 'مدل را بر اساس کار و بودجه انتخاب می‌کنیم، از LLMهای میزبانی‌شده تا Google Vertex AI، و تا جای ممکن عامل را به یک ارائه‌دهنده وابسته نمی‌کنیم.' },
        ],
      },
    },
  },
  {
    slug: 'crm-development',
    icon: '📊',
    legacyIndex: 3,
    stack: ['React', 'Node.js', 'PostgreSQL', 'REST APIs', 'Telephony integration', 'React Native'],
    cases: ['usedconex', 'haram-nama', 'mehr-app'],
    related: [
      { href: '/fa/services/custom-software-development/', label: { fa: 'طراحی نرم‌افزار اختصاصی', en: 'Custom software development', ar: 'تطوير البرمجيات المخصصة' } },
      { href: '/fa/blog/crm-for-logistics-companies/', label: { fa: 'CRM برای شرکت‌های لجستیک', en: 'CRM for logistics: what to build first', ar: 'CRM لشركات اللوجستيات' } },
      { href: '/fa/blog/ringcentral-crm-integration/', label: { fa: 'اتصال RingCentral به CRM', en: 'RingCentral CRM integration guide', ar: 'تكامل RingCentral مع CRM' } },
      { href: '/fa/blog/custom-crm-vs-salesforce-hubspot/', label: { fa: 'CRM اختصاصی یا Salesforce؟', en: 'Custom CRM vs Salesforce or HubSpot', ar: 'CRM مخصص أم Salesforce؟' } },
      { href: '/fa/blog/custom-crm-arabic-gulf-companies/', label: { fa: 'CRM برای شرکت‌های خلیج فارس', en: 'Custom CRM for Gulf companies', ar: 'CRM مخصص لشركات الخليج' } },
    ],
    copy: {
      en: {
        name: 'Custom CRM development',
        metaTitle: 'Custom CRM Development for B2B Distributors | Parsian IT',
        metaDesc: 'Connect customer-specific pricing, quotes, inventory and sales follow-ups in a custom CRM built for your distribution workflow.',
        h1: 'Custom CRM development for B2B distributors',
        lede: 'If your sales team checks stock in one system, looks up customer pricing in a spreadsheet and follows up by phone, we can bring that work into one CRM. Give each rep a clear view of what was quoted, what’s available and who owns the next step.',
        deliverables: [
          { title: 'Pipelines and roles', desc: 'Sales stages, lead routing and permissions that match your real process and team structure.' },
          { title: 'Operations modules', desc: 'Inventory, logistics, quotes and order tracking connected to the same customer record.' },
          { title: 'Calls, messages and automation', desc: 'Telephony and messaging integrations, reminders and automated follow-ups.' },
          { title: 'Reports and mobile access', desc: 'Dashboards for managers and a mobile app for the team in the field.' },
        ],
        fit: 'For distributors and other sales-led B2B companies whose quotes depend on account pricing and stock, and whose team works around spreadsheets or a generic CRM.',
        example: {
          title: 'Example: from quote request to follow-up',
          intro: 'This is how one quote moves through a distributor’s CRM. The account, products and numbers are made up to show the workflow; they are not from a client.',
          steps: [
            { title: 'A buyer asks for a quote', desc: 'An existing account asks for 30 units at their negotiated rate. The request lands on the account record, whether it came by email, phone or web form.' },
            { title: 'The rep checks terms and stock', desc: 'The CRM shows the account’s price list and payment terms and the current stock, read from the systems that own them, such as the ERP or warehouse system.' },
            { title: 'A discount outside policy goes to a manager', desc: 'The rep offers a deeper discount than the policy allows, so the draft quote stays unapproved and the manager gets an approval request.' },
            { title: 'The approved quote is saved on the account', desc: 'Once the manager approves it, the quote, the price used and the owning rep are saved against the account, so nobody has to rebuild it later.' },
            { title: 'A follow-up task is created', desc: 'The CRM creates the next follow-up for the owner. Anyone who picks up the account next sees the request, the quote, the approval and the open task.' },
          ],
          caption: 'Quote-to-follow-up workflow in a custom distribution CRM: request, pricing and stock check, discount approval, saved quote and follow-up task.',
          note: 'Synthetic example data. Last updated 20 December 2026.',
        },
        discovery: {
          cta: 'Request a CRM discovery call',
          helper: 'Tell us how you quote, what tools you use today and where the process breaks. We’ll review your workflow before arranging a call.',
        },
        faqs: [
          { q: 'Do we need to replace HubSpot or Salesforce?', a: 'Not necessarily. If your existing CRM handles the sales pipeline well, a custom integration can connect it to your pricing, inventory and quote workflow. A rebuild is worth evaluating when the workarounds are spread across several systems and affect most deals.' },
          { q: 'Can you connect our ERP and customer-specific price lists?', a: 'We first check which system owns the prices and stock, and what its API or export allows. The CRM can then show the right price and stock to a rep while keeping changes and approvals in the designated system.' },
          { q: 'What determines the cost of a custom CRM?', a: 'The main drivers are the first workflows you need, how many systems must connect, the quality of the data to migrate, and permissions and reporting requirements. We define one usable first release before estimating the work.' },
          { q: 'What should we build first?', a: 'Start with one complete sales workflow: capture an inquiry, create a quote using the right pricing, and assign the next follow-up. Add inventory, ordering and reporting in the first release only where that workflow depends on them.' },
          { q: 'Can you migrate our data from our current CRM?', a: 'Yes. We map and import customers, deals and history from your current CRM or spreadsheets, and run both systems side by side until your team is confident.' },
          { q: 'Can the CRM connect to our phone system and website?', a: 'Yes. We connect telephony, messaging, website forms and AI agents, so every call and lead lands on the right customer record.' },
        ],
      },
      ar: {
        name: 'تطوير نظام CRM مخصص',
        metaTitle: 'تطوير نظام CRM مخصص لفريق المبيعات | بارسيان آي تي',
        metaDesc: 'نطوّر نظام CRM مخصصًا حسب طريقة بيع فريقك: مراحل البيع والصلاحيات والمخزون والمكالمات والتقارير، على الويب والجوال.',
        h1: 'تطوير نظام CRM مخصص حسب طريقة بيع فريقك',
        lede: 'عندما يجبر نظام CRM الجاهز فريقك على حلول التفافية، نبني نظامًا يناسبك: مراحل البيع والأدوار والمنتجات ونظام الهاتف، على الويب والجوال.',
        deliverables: [
          { title: 'مراحل البيع والصلاحيات', desc: 'مراحل وتوزيع للعملاء المحتملين وصلاحيات تطابق عملياتك الفعلية وهيكل فريقك.' },
          { title: 'وحدات العمليات', desc: 'المخزون والشحن وعروض الأسعار وتتبع الطلبات مرتبطة بسجل العميل نفسه.' },
          { title: 'المكالمات والرسائل والأتمتة', desc: 'ربط الهاتف والرسائل والتذكيرات والمتابعة الآلية.' },
          { title: 'التقارير والوصول عبر الجوال', desc: 'لوحات للمديرين وتطبيق جوال لفريق العمل الميداني.' },
        ],
        fit: 'لشركات المبيعات التي تجاوزت جداول البيانات، أو تدفع لنظام CRM عام لا يناسب فريقها.',
        faqs: [
          { q: 'لماذا نبني CRM مخصصًا بدل استخدام نظام جاهز؟', a: 'عندما لا تناسب عملياتك أو منتجاتك نظامًا عامًا، يلجأ الفريق إلى جداول جانبية. النظام المخصص يكلّف أكثر في البداية لكنه يزيل هذه الحلول الالتفافية ورسوم المستخدمين.' },
          { q: 'هل يمكنكم نقل بياناتنا من النظام الحالي؟', a: 'نعم. ننقل العملاء والصفقات والسجل من نظامك الحالي أو جداولك، ونشغّل النظامين معًا حتى يطمئن فريقك.' },
          { q: 'هل يرتبط النظام بالهاتف والموقع؟', a: 'نعم. نربط الهاتف والرسائل ونماذج الموقع ووكلاء الذكاء الاصطناعي، فيصل كل اتصال وكل عميل محتمل إلى السجل الصحيح.' },
        ],
      },
      fa: {
        name: 'طراحی CRM اختصاصی',
        metaTitle: 'طراحی و توسعه CRM اختصاصی | پارسیان آی‌تی',
        metaDesc: 'نرم‌افزار CRM اختصاصی بر اساس روش فروش تیم شما: قیف فروش، نقش‌ها، انبار، تماس و گزارش، روی وب و موبایل.',
        h1: 'طراحی CRM اختصاصی، بر اساس روشی که تیم شما می‌فروشد',
        lede: 'وقتی CRM آماده تیم شما را به راه‌حل‌های دورزننده مجبور می‌کند، CRMی می‌سازیم که به کارتان بیاید: قیف فروش، نقش‌ها، محصولات و سیستم تلفن خودتان، روی وب و موبایل.',
        deliverables: [
          { title: 'قیف فروش و نقش‌ها', desc: 'مراحل فروش، تقسیم سرنخ‌ها و سطح دسترسی مطابق فرایند واقعی و ساختار تیم شما.' },
          { title: 'ماژول‌های عملیات', desc: 'انبار، لجستیک، پیش‌فاکتور و پیگیری سفارش، متصل به همان پروندهٔ مشتری.' },
          { title: 'تماس، پیام و اتوماسیون', desc: 'اتصال تلفن و پیام‌رسان، یادآوری و پیگیری خودکار.' },
          { title: 'گزارش و دسترسی موبایل', desc: 'داشبورد برای مدیران و اپ موبایل برای تیم فروش در محل.' },
        ],
        fit: 'برای شرکت‌های فروش‌محوری که از اکسل جلوترند یا برای CRM عمومی پول می‌دهند که تیمشان دورش می‌زند.',
        faqs: [
          { q: 'چرا CRM اختصاصی به‌جای CRM آماده؟', a: 'وقتی فرایند، محصول یا اتصال‌های شما در CRM عمومی جا نمی‌شود، تیم کنارش اکسل نگه می‌دارد. CRM اختصاصی در شروع گران‌تر است ولی این دورزدن‌ها و هزینهٔ هر کاربر را حذف می‌کند.' },
          { q: 'داده‌های CRM فعلی را منتقل می‌کنید؟', a: 'بله. مشتریان، معاملات و سوابق را از CRM یا اکسل فعلی منتقل می‌کنیم و تا اطمینان تیم، دو سیستم را کنار هم اجرا می‌کنیم.' },
          { q: 'CRM به تلفن و سایت وصل می‌شود؟', a: 'بله. تلفن، پیام‌رسان، فرم‌های سایت و عامل هوشمند را وصل می‌کنیم تا هر تماس و سرنخ در پروندهٔ درست ثبت شود.' },
        ],
      },
    },
  },
  {
    slug: 'seo-services',
    icon: '🔍',
    legacyIndex: 4,
    stack: ['Technical SEO', 'hreflang', 'Schema.org', 'Core Web Vitals', 'Search Console', 'Content'],
    cases: [],
    related: [
      { href: '/fa/blog/what-seo-service-includes/', label: { fa: 'خدمات سئو شامل چیست؟', en: 'What SEO includes', ar: 'ماذا تشمل خدمات SEO؟' } },
      { href: '/fa/blog/multilingual-website-seo/', label: { fa: 'سئوی سایت چندزبانه', en: 'Multilingual SEO guide', ar: 'دليل SEO متعدد اللغات' } },
      { href: '/fa/services/multilingual-website-design/', label: { fa: 'طراحی سایت چندزبانه', en: 'Multilingual website design', ar: 'تصميم المواقع متعددة اللغات' } },
    ],
    copy: {
      en: {
        name: 'SEO services',
        metaTitle: 'Technical & Multilingual SEO Services | Parsian IT',
        metaDesc: 'Technical and multilingual SEO for English, Arabic and Persian websites: site audits, hreflang, schema, Core Web Vitals and content built on real search data.',
        h1: 'Technical and multilingual SEO for English, Arabic and Persian sites',
        lede: 'Because we build websites, we fix SEO where it starts: in the code. We audit, fix and grow sites in English, Arabic and Persian, with content planned from real search data.',
        deliverables: [
          { title: 'Technical SEO audit and fixes', desc: 'Indexing, canonicals, redirects, sitemaps, speed and Core Web Vitals, fixed in the code, not only reported.' },
          { title: 'Multilingual and hreflang setup', desc: 'Language folders, hreflang and right-to-left pages so each language ranks in its own market.' },
          { title: 'Structured data', desc: 'Organization, Service, FAQ, Product and Breadcrumb schema for richer search results.' },
          { title: 'Keyword research and content plan', desc: 'Keyword maps per language and market, and pages written for what buyers actually search.' },
        ],
        fit: 'For companies whose site gets little organic traffic, and businesses entering Arabic or English-speaking markets.',
        quick: [
          { k: 'Timeline', v: 'Technical fixes often picked up within weeks; competitive rankings usually take 3 to 6 months' },
          { k: 'Languages', v: 'Arabic, English and Persian keyword research, hreflang and schema' },
          { k: 'Start', v: 'An audit and a prioritized list before any code changes' },
        ],
        faqs: [
          { q: 'Do you offer SEO for Arabic websites?', a: 'Yes. We handle Arabic keyword research, right-to-left page structure, hreflang between Arabic and English versions, and Arabic metadata and schema.' },
          { q: 'How long does SEO take to show results?', a: 'Technical fixes are often picked up within weeks. Rankings for competitive terms usually take three to six months of steady work on content and links.' },
          { q: 'Can you fix SEO on a site you did not build?', a: 'Yes, on most stacks, including Next.js, React and WordPress. We start with an audit and a prioritized list before touching any code.' },
        ],
      },
      ar: {
        name: 'خدمات تحسين محركات البحث SEO',
        metaTitle: 'خدمات SEO تقنية ومتعددة اللغات للمواقع العربية | بارسيان آي تي',
        metaDesc: 'خدمات SEO تقنية ومتعددة اللغات للمواقع العربية والإنجليزية: تدقيق الموقع وhreflang والبيانات المنظمة وسرعة الصفحات ومحتوى مبني على بيانات بحث حقيقية.',
        h1: 'خدمات SEO تقنية ومتعددة اللغات للمواقع العربية والإنجليزية',
        lede: 'لأننا نبني المواقع، نصلح SEO من أساسه: في الشيفرة. ندقق المواقع ونصلحها ونطوّرها بالعربية والإنجليزية، مع خطة محتوى مبنية على بيانات بحث حقيقية.',
        deliverables: [
          { title: 'تدقيق SEO التقني والإصلاح', desc: 'الفهرسة والروابط الأساسية وإعادة التوجيه وخرائط الموقع والسرعة، تُصلح في الشيفرة لا في التقارير فقط.' },
          { title: 'إعداد تعدد اللغات وhreflang', desc: 'مجلدات اللغات وhreflang وصفحات RTL لتظهر كل لغة في سوقها.' },
          { title: 'البيانات المنظمة', desc: 'مخططات Organization وService وFAQ وBreadcrumb لنتائج بحث أغنى.' },
          { title: 'بحث الكلمات المفتاحية وخطة المحتوى', desc: 'خرائط كلمات لكل لغة وسوق، وصفحات تُكتب لما يبحث عنه المشترون فعلًا.' },
        ],
        fit: 'للشركات التي يزورها عدد قليل من محركات البحث، وللشركات التي تدخل الأسواق العربية أو الناطقة بالإنجليزية.',
        quick: [
          { k: 'المدة', v: 'الإصلاحات التقنية تظهر غالباً خلال أسابيع؛ الترتيب للكلمات التنافسية يحتاج عادة من 3 إلى 6 أشهر' },
          { k: 'اللغات', v: 'بحث كلمات مفتاحية بالعربية والإنجليزية والفارسية، وhreflang وبيانات منظمة' },
          { k: 'البداية', v: 'تدقيق وقائمة أولويات قبل أي تعديل في الكود' },
        ],
        faqs: [
          { q: 'هل تقدمون SEO للمواقع العربية؟', a: 'نعم. نتولى بحث الكلمات المفتاحية بالعربية، وبنية الصفحات من اليمين إلى اليسار، وhreflang بين النسختين العربية والإنجليزية، والبيانات الوصفية العربية.' },
          { q: 'متى تظهر نتائج SEO؟', a: 'الإصلاحات التقنية تظهر غالبًا خلال أسابيع، أما الترتيب في الكلمات التنافسية فيحتاج عادة من ثلاثة إلى ستة أشهر من العمل المستمر.' },
          { q: 'هل تصلحون SEO لموقع لم تبنوه؟', a: 'نعم، على معظم التقنيات مثل Next.js وReact وووردبريس. نبدأ بتدقيق وقائمة أولويات قبل تعديل أي شيفرة.' },
        ],
      },
      fa: {
        name: 'خدمات سئو',
        metaTitle: 'خدمات سئو تکنیکال و سئو سایت چندزبانه | پارسیان آی‌تی',
        metaDesc: 'سئو تکنیکال و چندزبانه برای سایت‌های فارسی، انگلیسی و عربی: بررسی فنی سایت، hreflang، اسکیما، سرعت صفحه و محتوا بر اساس دادهٔ واقعی جستجو.',
        h1: 'خدمات سئو تکنیکال و سئو سایت چندزبانه',
        lede: 'چون سایت می‌سازیم، سئو را از ریشه درست می‌کنیم: در کد. سایت‌های فارسی، انگلیسی و عربی را بررسی، اصلاح و رشد می‌دهیم و محتوا را بر اساس دادهٔ واقعی جستجو برنامه‌ریزی می‌کنیم.',
        deliverables: [
          { title: 'بررسی و اصلاح سئو تکنیکال', desc: 'ایندکس، canonical، ریدایرکت، نقشهٔ سایت و سرعت؛ اصلاح در کد، نه فقط گزارش.' },
          { title: 'سئو چندزبانه و hreflang', desc: 'پوشهٔ جدا برای هر زبان، hreflang و صفحات راست‌به‌چپ تا هر زبان در بازار خودش رتبه بگیرد.' },
          { title: 'دادهٔ ساختاریافته', desc: 'اسکیمای Organization، Service، FAQ و Breadcrumb برای نتایج جستجوی غنی‌تر.' },
          { title: 'تحقیق کلمات کلیدی و برنامهٔ محتوا', desc: 'نقشهٔ کلمات برای هر زبان و بازار و صفحه‌هایی که برای جستجوی واقعی خریدار نوشته می‌شوند.' },
        ],
        fit: 'برای شرکت‌هایی که ورودی گوگل کمی دارند و کسب‌وکارهایی که وارد بازار عربی یا انگلیسی‌زبان می‌شوند.',
        faqs: [
          { q: 'سئو سایت عربی و انگلیسی هم انجام می‌دهید؟', a: 'بله. تحقیق کلمات کلیدی عربی و انگلیسی، ساختار راست‌به‌چپ، hreflang بین نسخه‌ها و متادیتای هر زبان را انجام می‌دهیم.' },
          { q: 'نتیجهٔ سئو کی دیده می‌شود؟', a: 'اصلاحات فنی معمولاً در چند هفته دیده می‌شوند. رتبه در کلمات رقابتی معمولاً سه تا شش ماه کار پیوسته روی محتوا و لینک لازم دارد.' },
          { q: 'سئو سایتی را که شما نساخته‌اید هم اصلاح می‌کنید؟', a: 'بله، روی بیشتر فناوری‌ها مثل Next.js، React و وردپرس. اول بررسی و فهرست اولویت‌ها را آماده می‌کنیم و بعد سراغ کد می‌رویم.' },
        ],
      },
    },
  },
  {
    slug: 'digital-signage',
    icon: '📺',
    legacyIndex: 5,
    stack: ['Cloud CMS', 'IoT', 'MQTT', 'React', 'Android players', 'Remote control'],
    cases: ['taxiboard'],
    related: [
      { href: '/fa/services/custom-software-development/', label: { fa: 'طراحی نرم‌افزار اختصاصی', en: 'Custom software development', ar: 'تطوير البرمجيات المخصصة' } },
    ],
    copy: {
      en: {
        name: 'Digital signage software',
        metaTitle: 'Digital Signage Software Development | Cloud CMS | Parsian IT',
        metaDesc: 'Custom digital signage software: a cloud CMS to schedule content on screens in stores, vehicles and offices, with remote control and live device monitoring.',
        h1: 'Digital signage software with a cloud CMS and remote control',
        lede: 'We build digital signage systems that run hundreds of screens from one dashboard: schedule content, control players remotely and see which screens are online, in stores, vehicles and offices.',
        deliverables: [
          { title: 'Cloud content management', desc: 'Upload, schedule and target content per screen, location or group from a web dashboard.' },
          { title: 'Players and remote control', desc: 'Android or web players that update over the air and can be restarted or reconfigured remotely.' },
          { title: 'Live monitoring', desc: 'See which screens are online, what they are playing and when they last checked in.' },
          { title: 'Ads and data integration', desc: 'Show live data, campaigns and paid ad slots, with play reports for advertisers.' },
        ],
        fit: 'For retail chains, transport and fleet operators, and companies selling screen advertising.',
        faqs: [
          { q: 'Can digital signage screens be controlled remotely?', a: 'Yes. Players connect to the cloud dashboard over MQTT, so you can change content, restart a device or update settings without visiting the screen.' },
          { q: 'Does it work in vehicles with unstable internet?', a: 'Yes. Players cache their content and schedule, keep playing offline and sync when the connection returns.' },
          { q: 'Can we sell ad slots on our screens?', a: 'Yes. We can add campaign scheduling and proof-of-play reports, so advertisers see where and how often their ad ran.' },
        ],
      },
      ar: {
        name: 'برمجيات اللافتات الرقمية',
        metaTitle: 'تطوير برمجيات اللافتات والشاشات الرقمية | بارسيان آي تي',
        metaDesc: 'برمجيات لافتات رقمية مخصصة: نظام إدارة محتوى سحابي لجدولة المحتوى على الشاشات في المتاجر والمركبات والمكاتب مع تحكم عن بعد ومراقبة مباشرة.',
        h1: 'برمجيات اللافتات الرقمية مع إدارة سحابية وتحكم عن بعد',
        lede: 'نبني أنظمة لافتات رقمية تدير مئات الشاشات من لوحة واحدة: جدولة المحتوى والتحكم بالمشغلات عن بعد ومعرفة الشاشات المتصلة، في المتاجر والمركبات والمكاتب.',
        deliverables: [
          { title: 'إدارة محتوى سحابية', desc: 'رفع المحتوى وجدولته وتوجيهه لكل شاشة أو موقع أو مجموعة من لوحة ويب.' },
          { title: 'مشغلات وتحكم عن بعد', desc: 'مشغلات Android أو ويب تتحدث تلقائيًا ويمكن إعادة تشغيلها وضبطها عن بعد.' },
          { title: 'مراقبة مباشرة', desc: 'معرفة الشاشات المتصلة وما تعرضه وآخر اتصال لها.' },
          { title: 'الإعلانات وربط البيانات', desc: 'عرض بيانات مباشرة وحملات ومساحات إعلانية مع تقارير عرض للمعلنين.' },
        ],
        fit: 'لسلاسل المتاجر وشركات النقل والأساطيل، والشركات التي تبيع الإعلان على الشاشات.',
        faqs: [
          { q: 'هل يمكن التحكم بالشاشات عن بعد؟', a: 'نعم. تتصل المشغلات باللوحة السحابية عبر MQTT، فتغيّر المحتوى أو تعيد تشغيل الجهاز دون زيارة الشاشة.' },
          { q: 'هل يعمل النظام في المركبات مع إنترنت غير مستقر؟', a: 'نعم. تحتفظ المشغلات بالمحتوى والجدول وتواصل العرض دون اتصال ثم تتزامن عند عودة الاتصال.' },
          { q: 'هل يمكننا بيع مساحات إعلانية على شاشاتنا؟', a: 'نعم. نضيف جدولة الحملات وتقارير إثبات العرض ليعرف المعلن أين ومتى عُرض إعلانه.' },
        ],
      },
      fa: {
        name: 'دیجیتال ساینیج',
        metaTitle: 'نرم‌افزار دیجیتال ساینیج و تابلو دیجیتال | پارسیان آی‌تی',
        metaDesc: 'نرم‌افزار دیجیتال ساینیج اختصاصی: مدیریت ابری محتوا برای نمایشگرهای فروشگاه، خودرو و دفتر، با کنترل از راه دور و پایش زندهٔ دستگاه‌ها.',
        h1: 'نرم‌افزار دیجیتال ساینیج با مدیریت ابری و کنترل از راه دور',
        lede: 'سامانهٔ دیجیتال ساینیجی می‌سازیم که صدها نمایشگر را از یک داشبورد اداره می‌کند: زمان‌بندی محتوا، کنترل پخش‌کننده از راه دور و دیدن نمایشگرهای آنلاین، در فروشگاه، خودرو و دفتر.',
        deliverables: [
          { title: 'مدیریت ابری محتوا', desc: 'بارگذاری، زمان‌بندی و هدف‌گیری محتوا برای هر نمایشگر، مکان یا گروه از داشبورد وب.' },
          { title: 'پخش‌کننده و کنترل از راه دور', desc: 'پخش‌کنندهٔ اندرویدی یا وب که خودکار به‌روز می‌شود و از راه دور قابل تنظیم است.' },
          { title: 'پایش زنده', desc: 'دیدن نمایشگرهای آنلاین، محتوای در حال پخش و آخرین اتصال.' },
          { title: 'تبلیغات و اتصال داده', desc: 'نمایش دادهٔ زنده، کمپین و جایگاه تبلیغاتی با گزارش پخش برای تبلیغ‌دهنده.' },
        ],
        fit: 'برای فروشگاه‌های زنجیره‌ای، ناوگان حمل‌ونقل و شرکت‌هایی که روی نمایشگر تبلیغ می‌فروشند.',
        faqs: [
          { q: 'نمایشگرها از راه دور کنترل می‌شوند؟', a: 'بله. پخش‌کننده‌ها از طریق MQTT به داشبورد ابری وصل‌اند و بدون رفتن سر دستگاه می‌توانید محتوا را عوض یا دستگاه را ری‌استارت کنید.' },
          { q: 'در خودرو با اینترنت ناپایدار کار می‌کند؟', a: 'بله. پخش‌کننده محتوا و برنامه را ذخیره می‌کند، آفلاین ادامه می‌دهد و با برگشت اینترنت همگام می‌شود.' },
          { q: 'می‌توانیم روی نمایشگرها تبلیغ بفروشیم؟', a: 'بله. زمان‌بندی کمپین و گزارش پخش اضافه می‌کنیم تا تبلیغ‌دهنده ببیند آگهی‌اش کجا و چند بار پخش شده.' },
        ],
      },
    },
  },
  {
    slug: 'product-management-consulting',
    icon: '🧭',
    legacyIndex: -1,
    stack: ['Product discovery', 'Roadmapping', 'MVP scoping', 'Product specs', 'Delivery management', 'AI product strategy'],
    cases: ['usedconex', 'ai-agent-console'],
    related: [
      { href: '/fa/blog/when-to-hire-a-product-management-consultant/', label: { fa: 'کی مشاور مدیریت محصول بگیریم؟', en: 'When to hire a PM consultant', ar: 'متى تحتاج مستشار إدارة منتجات؟' } },
      { href: '/fa/blog/writing-a-useful-product-spec/', label: { fa: 'سند محصول مفید', en: 'Writing a useful product spec', ar: 'وثيقة منتج مفيدة' } },
      { href: '/fa/blog/why-software-projects-fail/', label: { fa: 'چرا پروژه‌های نرم‌افزاری شکست می‌خورند؟', en: 'Why software projects fail', ar: 'لماذا تفشل مشاريع البرمجيات؟' } },
      { href: '/fa/services/custom-software-development/', label: { fa: 'طراحی نرم‌افزار اختصاصی', en: 'Custom software development', ar: 'تطوير البرمجيات المخصصة' } },
    ],
    copy: {
      en: {
        name: 'Product management consulting',
        metaTitle: 'Product Management Consulting for Software Products | Parsian IT',
        metaDesc: 'Product management consulting for software and AI products: discovery, MVP scope, roadmap, specs and rescue of stalled projects, from a team that also builds.',
        h1: 'Product management consulting: find the way to build your product',
        lede: 'Most software projects fail before the first line of code: an unclear problem, a moving goal, no one deciding. We help you define the product, cut the first version to what matters and keep delivery on track.',
        deliverables: [
          { title: 'Product discovery', desc: 'Interviews, problem definition and success metrics, so the team builds the right thing first.' },
          { title: 'MVP scope and roadmap', desc: 'A first version that tests the idea with one complete, real flow, and a roadmap for what comes next.' },
          { title: 'Specs your developers can use', desc: 'Clear product specs and acceptance criteria, written stage by stage.' },
          { title: 'Project rescue', desc: 'For stalled or over-budget projects: an honest review, a re-plan and hands-on delivery management.' },
        ],
        fit: 'For founders and companies starting a software or AI product, and teams whose project has stalled or lost direction.',
        faqs: [
          { q: 'What does a product management consultant do?', a: 'We work with founders and teams to decide what to build and in what order: define the problem, set success metrics, scope the MVP, write specs and keep delivery aligned with the goal.' },
          { q: 'Can you work with our own developers?', a: 'Yes. We can act as your product manager alongside an in-house or outsourced team, or bring our own engineers when you need the whole team.' },
          { q: 'Can you rescue a software project that is late or over budget?', a: 'Yes. We start with a short review of goals, scope, code and team, then propose a re-plan with clear decisions, and can manage delivery until it is back on track.' },
        ],
      },
      ar: {
        name: 'استشارات إدارة المنتجات',
        metaTitle: 'استشارات إدارة المنتجات الرقمية والبرمجية | بارسيان آي تي',
        metaDesc: 'استشارات إدارة المنتجات البرمجية ومنتجات الذكاء الاصطناعي: اكتشاف المنتج وتحديد النسخة الأولى وخارطة الطريق والمواصفات وإنقاذ المشاريع المتعثرة.',
        h1: 'استشارات إدارة المنتجات: نجد معك طريق بناء منتجك',
        lede: 'تفشل معظم المشاريع البرمجية قبل كتابة أول سطر: مشكلة غير واضحة وهدف متغير وغياب صاحب القرار. نساعدك على تعريف المنتج وتحديد نسخته الأولى بما يهم، ونحافظ على سير التنفيذ.',
        deliverables: [
          { title: 'اكتشاف المنتج', desc: 'مقابلات وتعريف المشكلة ومؤشرات النجاح، حتى يبني الفريق الشيء الصحيح أولًا.' },
          { title: 'النسخة الأولى وخارطة الطريق', desc: 'نسخة أولى تختبر الفكرة بمسار حقيقي كامل، وخارطة لما بعدها.' },
          { title: 'مواصفات يستخدمها المطورون', desc: 'مواصفات منتج ومعايير قبول واضحة، مرحلة بمرحلة.' },
          { title: 'إنقاذ المشاريع', desc: 'للمشاريع المتعثرة أو التي تجاوزت الميزانية: مراجعة صريحة وخطة جديدة وإدارة للتنفيذ.' },
        ],
        fit: 'لروّاد الأعمال والشركات التي تبدأ منتجًا برمجيًا أو منتج ذكاء اصطناعي، وللفرق التي تعثر مشروعها.',
        faqs: [
          { q: 'ماذا يفعل مستشار إدارة المنتجات؟', a: 'نعمل مع المؤسسين والفرق لتحديد ما يُبنى وبأي ترتيب: تعريف المشكلة ومؤشرات النجاح وتحديد النسخة الأولى وكتابة المواصفات ومتابعة التنفيذ.' },
          { q: 'هل يمكنكم العمل مع مطورينا؟', a: 'نعم. نعمل مدير منتج إلى جانب فريقك الداخلي أو الخارجي، أو نوفر مهندسينا عند الحاجة إلى فريق كامل.' },
          { q: 'هل تنقذون مشروعًا متأخرًا أو تجاوز الميزانية؟', a: 'نعم. نبدأ بمراجعة قصيرة للأهداف والنطاق والشيفرة والفريق، ثم نقترح خطة جديدة بقرارات واضحة، ويمكننا إدارة التنفيذ حتى يستقر المشروع.' },
        ],
      },
      fa: {
        name: 'مشاوره مدیریت محصول',
        metaTitle: 'مشاوره مدیریت محصول نرم‌افزاری و هوش مصنوعی | پارسیان آی‌تی',
        metaDesc: 'مشاورهٔ مدیریت محصول برای محصولات نرم‌افزاری و هوش مصنوعی: کشف محصول، تعریف MVP، نقشهٔ راه، سند نیازمندی و نجات پروژه‌های متوقف.',
        h1: 'مشاورهٔ مدیریت محصول: راه ساختن محصولتان را پیدا می‌کنیم',
        lede: 'بیشتر پروژه‌های نرم‌افزاری قبل از اولین خط کد شکست می‌خورند: مسئلهٔ تعریف‌نشده، هدف متغیر و نبود تصمیم‌گیرنده. کمک می‌کنیم محصول را تعریف کنید، نسخهٔ اول را به چیزهای مهم محدود کنید و اجرا را در مسیر نگه دارید.',
        deliverables: [
          { title: 'کشف محصول', desc: 'مصاحبه، تعریف مسئله و شاخص موفقیت تا تیم اول چیز درست را بسازد.' },
          { title: 'MVP و نقشهٔ راه', desc: 'نسخهٔ اولی که ایده را با یک مسیر کامل و واقعی می‌آزماید، و نقشهٔ مراحل بعد.' },
          { title: 'سند نیازمندی قابل‌استفاده', desc: 'سند محصول و معیار پذیرش روشن، مرحله‌به‌مرحله.' },
          { title: 'نجات پروژه', desc: 'برای پروژه‌های متوقف یا فراتر از بودجه: بررسی صادقانه، برنامهٔ تازه و مدیریت اجرا.' },
        ],
        fit: 'برای بنیان‌گذاران و شرکت‌هایی که محصول نرم‌افزاری یا هوش مصنوعی را شروع می‌کنند و تیم‌هایی که پروژه‌شان مسیرش را گم کرده.',
        faqs: [
          { q: 'مشاور مدیریت محصول چه کار می‌کند؟', a: 'با بنیان‌گذار و تیم تصمیم می‌گیریم چه چیزی و به چه ترتیبی ساخته شود: تعریف مسئله، شاخص موفقیت، تعریف MVP، نوشتن سند نیازمندی و هم‌راستا نگه داشتن اجرا با هدف.' },
          { q: 'با برنامه‌نویسان خودمان هم کار می‌کنید؟', a: 'بله. می‌توانیم مدیر محصول کنار تیم داخلی یا برون‌سپاری شما باشیم یا اگر لازم است تیم فنی خودمان را هم بیاوریم.' },
          { q: 'پروژهٔ عقب‌افتاده یا فراتر از بودجه را نجات می‌دهید؟', a: 'بله. با بررسی کوتاه هدف، محدوده، کد و تیم شروع می‌کنیم، برنامهٔ تازه با تصمیم‌های روشن پیشنهاد می‌دهیم و می‌توانیم اجرا را تا پایداری پروژه مدیریت کنیم.' },
        ],
      },
    },
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

/** slug of the detail page for an item of messages.services.items, by its index */
export function serviceSlugByLegacyIndex(i: number): string | undefined {
  return SERVICES.find((s) => s.legacyIndex === i)?.slug;
}
