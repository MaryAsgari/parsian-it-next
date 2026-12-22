import type { Locale } from '@/lib/i18n';
import { CATALOG_PLUGINS } from '@/config/products/plugin-catalog';
import { WIDGETS_NAV } from '@/config/widgets-nav';

/**
 * Portfolio groups.
 * - projects: client websites and apps (src/config/portfolioProjects.ts)
 * - storytelling: scroll-driven story sites served from /public/showcase/<slug>/
 * - stores: interactive storefront design demos served from /public/showcase/<slug>/
 * - widgets: Parsian Interactive Labs pages (src/config/widgets-nav.ts)
 * To show a new story site or widget on /portfolio, add it below.
 */
export type PortfolioGroup = 'projects' | 'storytelling' | 'stores' | 'widgets';

export const PORTFOLIO_GROUPS: PortfolioGroup[] = ['projects', 'storytelling', 'stores', 'widgets'];

export const GROUP_LABELS: Record<Locale, Record<PortfolioGroup, string>> = {
  fa: { projects: 'وب‌سایت و اپلیکیشن', storytelling: 'Scrolling Storytelling', stores: 'ویترین فروشگاهی', widgets: 'ویجت‌ها' },
  en: { projects: 'Websites & apps', storytelling: 'Scrolling Storytelling', stores: 'Storefront demos', widgets: 'Widgets' },
  ar: { projects: 'مواقع وتطبيقات', storytelling: 'Scrolling Storytelling', stores: 'واجهات متاجر', widgets: 'الإضافات' },
};

/** URL hash for each group, e.g. /fa/portfolio/#storytelling */
export const GROUP_HASH: Record<PortfolioGroup, string> = {
  projects: 'projects',
  storytelling: 'storytelling',
  stores: 'stores',
  widgets: 'widgets',
};

export interface ShowcaseFact {
  label: string;
  text: string;
}

export interface ShowcaseItem {
  id: string;
  group: Exclude<PortfolioGroup, 'projects'>;
  title: string;
  logline: string;
  facts: ShowcaseFact[];
  tech: string[];
  url: string;
  external: boolean;
  visit: string;
  images: string[];
  /** Plugin version or year shown in the meta line */
  meta: string;
}

/* ───────────── Scrolling Storytelling ───────────── */

type Story = { slug: string; chapters: number; seconds?: number; images: string[]; film: boolean; method?: 'frames' | 'video' | 'slides'; tech?: string[] };

/** Same sites, chapter counts and film lengths as the Web Design page (ScrollingTrends.tsx). */
const STORIES: Story[] = [
  { slug: 'roma', chapters: 6, seconds: 10, film: false, images: ['/showcase/roma/media/poster-0.jpg', '/showcase/roma/media/poster-2.jpg', '/showcase/roma/media/poster-4.jpg'] },
  { slug: 'pizza', chapters: 8, seconds: 38.5, film: true, images: [] },
  { slug: 'chelowkabab', chapters: 8, seconds: 39.5, film: true, images: [] },
  { slug: 'lipstick', chapters: 7, seconds: 38, film: true, images: [] },
  { slug: 'haircare', chapters: 7, seconds: 36, film: true, images: [] },
  { slug: 'jewelry', chapters: 11, seconds: 46, film: true, images: [] },
  // Dâneh coffee: nine clips scrubbed as video (not frames), served from /public/showcase/coffee/
  {
    slug: 'coffee', chapters: 9, seconds: 90, film: false, method: 'video', tech: ['HTML', 'JavaScript', 'Video'],
    images: ['/showcase/coffee/v/coffee-beans-roasting-in-drum.jpg', '/showcase/coffee/v/coffee-beans-cooling-on-tray.jpg', '/showcase/coffee/v/espresso-pouring-into-shot-glass.jpg'],
  },
  // Coffee Flavours: five full-screen slides, one per scroll or swipe, served from /public/showcase/flavours/
  {
    slug: 'flavours', chapters: 5, film: false, method: 'slides', tech: ['HTML', 'CSS', 'JavaScript'],
    images: ['/showcase/flavours/img/latte.webp', '/showcase/flavours/img/macchiato.webp', '/showcase/flavours/img/mocha.webp'],
  },
];

function storyImages(s: Story): string[] {
  if (s.images.length) return s.images;
  return [`/showcase/${s.slug}/media/poster.webp`, `/showcase/${s.slug}/media/chapter-03.webp`, `/showcase/${s.slug}/media/chapter-06.webp`];
}

const FA = '۰۱۲۳۴۵۶۷۸۹';
const AR = '٠١٢٣٤٥٦٧٨٩';
function digits(n: number, locale: Locale) {
  const s = String(n);
  if (locale === 'fa') return s.replace(/\d/g, (d) => FA[+d]).replace('.', '٫');
  if (locale === 'ar') return s.replace(/\d/g, (d) => AR[+d]).replace('.', '٫');
  return s;
}

const STORY_UI: Record<Locale, { structure: string; method: string; methodText: string; methodVideo: string; methodSlides: string; chapters: string; slides: string; seconds: string; visit: string }> = {
  fa: {
    structure: 'ساختار',
    method: 'روش',
    methodText: 'اسکراب فریم‌به‌فریم روی Canvas؛ با اسکرول به جلو و عقب، فیلم هم جلو و عقب می‌رود.',
    methodVideo: 'هر فصل یک ویدیو است که با اسکرول جلو و عقب می‌رود؛ ویدیوها کامل در حافظه بارگذاری می‌شوند تا هر لحظه‌شان در دسترس باشد.',
    methodSlides: 'هر اسکرول یا کشیدن انگشت یک اسلاید تمام‌صفحه را می‌آورد؛ تصویر، رنگ پس‌زمینه و متن با هم جابه‌جا می‌شوند و با اسکرول به بالا برعکس برمی‌گردند.',
    chapters: 'فصل',
    slides: 'اسلاید',
    seconds: 'ثانیه فیلم',
    visit: 'مشاهدهٔ نمونه',
  },
  en: {
    structure: 'Structure',
    method: 'Method',
    methodText: 'Frame-by-frame scrubbing on Canvas: the film plays forward and backward with the scroll.',
    methodVideo: 'Each chapter is a video scrubbed forward and backward by the scroll, fully buffered in memory so every moment is reachable.',
    methodSlides: 'Each scroll or swipe brings a full-screen slide: the photo, background colour and text change together, and reverse when you scroll back up.',
    chapters: 'chapters',
    slides: 'slides',
    seconds: 's of film',
    visit: 'Open the site',
  },
  ar: {
    structure: 'البنية',
    method: 'الطريقة',
    methodText: 'تمرير إطار بإطار على Canvas: يتقدم الفيلم ويرجع مع التمرير.',
    methodVideo: 'كل فصل فيديو يتقدم ويرجع مع التمرير، ويُحمَّل كاملًا في الذاكرة ليكون كل لحظة منه متاحة.',
    methodSlides: 'كل تمرير أو سحب يأتي بشريحة بملء الشاشة: تتغير الصورة ولون الخلفية والنص معًا، وتعود عكسيًا عند التمرير للأعلى.',
    chapters: 'فصول',
    slides: 'شرائح',
    seconds: 'ثانية فيلم',
    visit: 'عرض الموقع',
  },
};

function storyItems(locale: Locale, m: Record<string, string>): ShowcaseItem[] {
  const ui = STORY_UI[locale];
  return STORIES.map((s) => ({
    id: `story-${s.slug}`,
    group: 'storytelling',
    title: m[`webDesign.p_${s.slug}`] ?? s.slug,
    logline: m[`webDesign.d_${s.slug}`] ?? '',
    facts: [
      {
        label: ui.structure,
        text: s.seconds == null
          ? `${digits(s.chapters, locale)} ${ui.slides}`
          : `${digits(s.chapters, locale)} ${ui.chapters} · ${digits(s.seconds, locale)} ${ui.seconds}`,
      },
      { label: ui.method, text: s.method === 'video' ? ui.methodVideo : s.method === 'slides' ? ui.methodSlides : ui.methodText },
    ],
    tech: s.tech ?? (s.film ? ['React', 'Vite', 'Canvas', 'ffmpeg'] : ['React', 'Vite', 'Canvas']),
    url: `/showcase/${s.slug}/index.html`,
    external: true,
    visit: ui.visit,
    images: storyImages(s),
    meta: '2026',
  }));
}

/* ───────────── Storefront demos ───────────── */

type Store = {
  slug: string;
  tech: string[];
  title: Record<Locale, string>;
  desc: Record<Locale, string>;
  experience: Record<Locale, string>;
};

/** Design demos, not client shops: the buy buttons are not connected to a real store. */
const STORES: Store[] = [
  {
    slug: 'aero-drift',
    tech: ['HTML', 'CSS', 'JavaScript'],
    title: { fa: 'کتانی Aero Drift', en: 'Aero Drift sneakers', ar: 'أحذية Aero Drift' },
    desc: {
      fa: 'ویترین یک فروشگاه کفش: با انتخاب هر کتانی، نام، رنگ پس‌زمینه و همهٔ اجزای صفحه با آن عوض می‌شود.',
      en: 'A sneaker storefront: pick a shoe and the name, background and every colour on the page change with it.',
      ar: 'واجهة متجر أحذية: عند اختيار أي حذاء يتغير الاسم والخلفية وكل ألوان الصفحة معه.',
    },
    experience: {
      fa: 'دوازده مدل با دوازده پالت رنگ، حرکت با اسکرول، کلید یا لمس، و پرواز کفش به سبد خرید.',
      en: 'Twelve models with twelve colour palettes, scroll, keyboard or swipe navigation, and a shoe that flies into the bag.',
      ar: 'اثنا عشر موديلًا باثنتي عشرة لوحة ألوان، تنقّل بالتمرير أو لوحة المفاتيح أو اللمس، وحذاء يطير إلى السلة.',
    },
  },
  {
    slug: 'hina',
    tech: ['HTML', 'CSS', 'JavaScript'],
    title: { fa: 'هینا، کمد کوچک', en: 'Hina, a small wardrobe', ar: 'هينا، الخزانة الصغيرة' },
    desc: {
      fa: 'فروشگاه لباس کودک روی یک رگال تعاملی: لباس‌ها پشت سر هم آویزان‌اند و با هر حرکت، مدل بعدی جلو می‌آید.',
      en: 'A children’s clothing store on an interactive rack: the pieces hang one behind another and each move brings the next one forward.',
      ar: 'متجر ملابس أطفال على حامل تفاعلي: القطع معلّقة خلف بعضها، ومع كل حركة تتقدم القطعة التالية.',
    },
    experience: {
      fa: 'دوازده لباس با جنس، رنگ و سایز؛ با کلیک، نمای کامل، بافت پارچه و جزئیات دوخت باز می‌شود.',
      en: 'Twelve pieces with fabric, colour and size; a click opens the full view, the fabric texture and the stitching details.',
      ar: 'اثنتا عشرة قطعة مع الخامة واللون والمقاس؛ وبنقرة تظهر الصورة الكاملة ونسيج القماش وتفاصيل الخياطة.',
    },
  },
  {
    slug: 'vell',
    tech: ['HTML', 'CSS', 'JavaScript'],
    title: { fa: 'اتاق استایل VELL', en: 'VELL style room', ar: 'غرفة الأناقة VELL' },
    desc: {
      fa: 'مشتری استایل‌ها را روی یک مدل می‌بیند، قطعه‌های هر ست را جدا بررسی می‌کند و انتخابش را ذخیره می‌کند.',
      en: 'Shoppers see complete looks on a model, inspect each piece of the outfit and save their favourites.',
      ar: 'يرى العميل الإطلالات على عارضة، ويتفحص كل قطعة على حدة، ويحفظ اختياراته.',
    },
    experience: {
      fa: 'هشت استایل در شش دسته، فیلتر نور، تغییر کادر، برگشت و جلو، و کتابخانهٔ استایل‌های ذخیره‌شده.',
      en: 'Eight looks in six categories, light filters, framing, undo and redo, and a library of saved looks.',
      ar: 'ثماني إطلالات في ست فئات، فلاتر إضاءة، تغيير الكادر، تراجع وإعادة، ومكتبة للإطلالات المحفوظة.',
    },
  },
  {
    slug: 'melli-honey',
    tech: ['HTML', 'CSS', 'WebGL', 'Video'],
    title: { fa: 'عسل خام ملی', en: 'Meli raw honey', ar: 'عسل Meli الخام' },
    desc: {
      fa: 'صفحهٔ اول یک برند عسل: فیلم ریختن عسل روی شیشه، و سه طعم که رنگ عسل را همان‌جا داخل فیلم عوض می‌کنند.',
      en: 'A honey brand’s home page: a film of honey pouring onto the jar, and three varieties that recolour the honey inside the film.',
      ar: 'الصفحة الأولى لعلامة عسل: فيلم لانسكاب العسل على البرطمان، وثلاثة أنواع تغيّر لون العسل داخل الفيلم نفسه.',
    },
    experience: {
      fa: 'رنگ عسل با شیدر WebGL روی ویدیو تغییر می‌کند؛ برای هر سه طعم فقط یک ویدیو بارگذاری می‌شود.',
      en: 'A WebGL shader recolours the honey on top of the video, so all three varieties load a single film.',
      ar: 'يغيّر مظلّل WebGL لون العسل فوق الفيديو، فتكتفي الأنواع الثلاثة بتحميل فيلم واحد.',
    },
  },
];

const STORE_UI: Record<Locale, { kind: string; kindText: string; experience: string }> = {
  fa: { kind: 'نوع کار', kindText: 'دموی طراحی؛ دکمه‌های خرید به فروشگاه واقعی وصل نیستند.', experience: 'تجربهٔ کاربر' },
  en: { kind: 'Type', kindText: 'Design demo; the buy buttons are not connected to a real store.', experience: 'Experience' },
  ar: { kind: 'نوع العمل', kindText: 'عرض تصميمي؛ أزرار الشراء غير متصلة بمتجر حقيقي.', experience: 'تجربة المستخدم' },
};

function storeItems(locale: Locale): ShowcaseItem[] {
  const ui = STORE_UI[locale];
  return STORES.map((s) => ({
    id: `store-${s.slug}`,
    group: 'stores',
    title: s.title[locale],
    logline: s.desc[locale],
    facts: [
      { label: ui.experience, text: s.experience[locale] },
      { label: ui.kind, text: ui.kindText },
    ],
    tech: s.tech,
    url: `/showcase/${s.slug}/index.html`,
    external: true,
    visit: STORY_UI[locale].visit,
    images: [1, 2, 3].map((n) => `/showcase/${s.slug}/shot-${n}.webp`),
    meta: '2026',
  }));
}

/* ───────────── Widgets ───────────── */

type Widget = {
  slug: string;
  version?: string;
  images: string[];
  tech: string[];
  /** Descriptions from each product page's meta description (Persian); en/ar are translations. */
  desc: Record<Locale, string>;
  platform: Record<Locale, string>;
  offer: Record<Locale, string>;
};

const WIDGETS: Widget[] = [
  {
    slug: 'outfit-adviser',
    version: 'v2.0.0',
    images: ['/labs/outfit-adviser/demo-poster.webp'],
    tech: ['WordPress', 'WooCommerce', 'Elementor', 'AI'],
    desc: {
      fa: 'افزونه وردپرس برای پیشنهاد ست از محصولات واقعی فروشگاه، افزودن به سبد با یک کلیک، پرو مجازی و داشبورد آمار.',
      en: 'A WordPress plugin that suggests outfits from the store’s real products, with one-click add to cart, virtual try-on and an analytics dashboard.',
      ar: 'إضافة ووردبريس تقترح إطلالات من منتجات المتجر الحقيقية، مع إضافة للسلة بنقرة وقياس افتراضي ولوحة إحصاءات.',
    },
    platform: { fa: 'وردپرس · ووکامرس · المنتور', en: 'WordPress · WooCommerce · Elementor', ar: 'ووردبريس · ووكومرس · إليمنتور' },
    offer: { fa: 'رایگان · Basic · Pro', en: 'Free · Basic · Pro', ar: 'مجاني · Basic · Pro' },
  },
  {
    slug: 'shoppable-reels',
    version: 'v1.1.0',
    images: ['/labs/shoppable-reels/gallery-mobile.jpg', '/labs/shoppable-reels/dress.jpg', '/labs/shoppable-reels/bag.jpg'],
    tech: ['WordPress', 'WooCommerce', 'Elementor', 'Shortcode'],
    desc: {
      fa: 'ویدئوهای محصول را روی سایت به تجربهٔ خرید تبدیل می‌کند: ریلز عمودی، کارت محصول و افزودن به سبد ووکامرس.',
      en: 'Turns product videos into a shopping experience on the site: vertical reels, product cards and add to the WooCommerce cart.',
      ar: 'يحوّل فيديوهات المنتجات إلى تجربة شراء على الموقع: ريلز عمودية وبطاقات منتجات وإضافة إلى سلة ووكومرس.',
    },
    platform: { fa: 'وردپرس · ووکامرس · المنتور یا کد کوتاه', en: 'WordPress · WooCommerce · Elementor or shortcode', ar: 'ووردبريس · ووكومرس · إليمنتور أو رمز قصير' },
    offer: { fa: 'پرامپت رایگان · Basic · Pro', en: 'Free prompt · Basic · Pro', ar: 'موجّه مجاني · Basic · Pro' },
  },
  {
    slug: 'ai-try-on',
    version: 'v1.5.0',
    images: ['/labs/ai-try-on/demo-poster.webp', '/labs/ai-try-on/preview.webp'],
    tech: ['WordPress', 'WooCommerce', 'AI'],
    desc: {
      fa: 'پرو مجازی لباس با هوش مصنوعی: مشتری لباس را روی مانکن یا عکس خودش می‌بیند و ست کامل را یک‌جا به سبد ووکامرس اضافه می‌کند.',
      en: 'AI virtual try-on: shoppers see clothes on a mannequin or their own photo and add the whole outfit to the WooCommerce cart at once.',
      ar: 'قياس افتراضي بالذكاء الاصطناعي: يرى العميل الملابس على عارضة أو صورته ويضيف الإطلالة كاملة إلى سلة ووكومرس.',
    },
    platform: { fa: 'وردپرس · ووکامرس', en: 'WordPress · WooCommerce', ar: 'ووردبريس · ووكومرس' },
    offer: { fa: 'افزونهٔ رایگان · نصب و پشتیبانی پولی', en: 'Free plugin · paid setup and support', ar: 'إضافة مجانية · تركيب ودعم مدفوع' },
  },
  {
    slug: 'garment-rack',
    version: 'v1.1.2',
    images: ['/labs/garment-rack/demo-poster.webp', '/og/garment-rack.png'],
    tech: ['WordPress', 'WooCommerce', '3D'],
    desc: {
      fa: 'محصولات فروشگاه لباس را روی یک رگال سه‌بعدی آویزان می‌کند: با هاور می‌چرخند و با کلیک نمای روبه‌رو، پشت، جزئیات و قیمت باز می‌شود.',
      en: 'Hangs a clothing store’s products on a 3D rack: they turn on hover, and a click opens front, back, detail views and the price.',
      ar: 'يعلّق منتجات متجر الملابس على رف ثلاثي الأبعاد: تدور عند التمرير، والنقر يفتح الواجهة والخلف والتفاصيل والسعر.',
    },
    platform: { fa: 'وردپرس · ووکامرس', en: 'WordPress · WooCommerce', ar: 'ووردبريس · ووكومرس' },
    offer: { fa: 'افزونهٔ رایگان · نصب و پشتیبانی پولی', en: 'Free plugin · paid setup and support', ar: 'إضافة مجانية · تركيب ودعم مدفوع' },
  },
  {
    slug: 'hair-color',
    version: 'v1.3',
    images: ['/labs/hair-color/demo-poster.webp'],
    tech: ['WordPress', 'Elementor', 'Next.js', 'MediaPipe', 'ONNX'],
    desc: {
      fa: 'امتحان مجازی رنگ مو روی عکس مشتری: تشخیص مو تار به تار، ده الگوی رنگ، فرمول با اکسیدان و دکلره و تشخیص زیرسازی. عکس از گوشی مشتری خارج نمی‌شود.',
      en: 'Virtual hair-colour try-on on the shopper’s photo: strand-level hair detection, ten colour patterns, formulas with developer and bleach, and a base-level check. The photo never leaves the phone.',
      ar: 'تجربة لون الشعر افتراضيًا على صورة العميل: تحديد الشعر خصلة بخصلة، عشرة أنماط لونية، تركيبة مع الأوكسجين والبليتش، وتقدير مستوى الأساس. الصورة لا تغادر الهاتف.',
    },
    platform: { fa: 'وردپرس · المنتور · Next.js', en: 'WordPress · Elementor · Next.js', ar: 'ووردبريس · إليمنتور · Next.js' },
    offer: { fa: 'Basic · Pro', en: 'Basic · Pro', ar: 'Basic · Pro' },
  },
  {
    slug: 'lip-studio',
    version: 'v1.0.0',
    images: ['/labs/lip-studio/demo-poster.webp'],
    tech: ['WordPress', 'WooCommerce', 'MediaPipe'],
    desc: {
      fa: 'امتحان مجازی رنگ رژ روی عکس مشتری: تشخیص خودکار لب، پوشش مات، ساتن و براق، عکس از خود رژ برای پیدا کردن نزدیک‌ترین رنگ فروشگاه. عکس از گوشی مشتری خارج نمی‌شود.',
      en: 'Virtual lipstick try-on on the shopper’s photo: automatic lip detection, matte, satin and gloss finishes, and a photo of a lipstick to find the store’s closest shade. The photo never leaves the phone.',
      ar: 'تجربة أحمر الشفاه افتراضيًا على صورة العميل: تحديد الشفاه تلقائيًا، لمسة مطفأة وساتان ولامعة، وتصوير أحمر الشفاه لإيجاد أقرب لون في المتجر. الصورة لا تغادر الهاتف.',
    },
    platform: { fa: 'وردپرس · ووکامرس', en: 'WordPress · WooCommerce', ar: 'ووردبريس · ووكومرس' },
    offer: { fa: 'Basic · Pro', en: 'Basic · Pro', ar: 'Basic · Pro' },
  },
  {
    slug: 'pizza-builder',
    images: ['/labs/pizza-builder/demo-poster.webp'],
    tech: ['React', 'Drag & drop'],
    desc: {
      fa: 'مشتری مواد را روی پیتزا می‌کشد، اندازه و خمیر را انتخاب می‌کند و فاکتور همان لحظه به‌روز می‌شود؛ با ارسال پیک یا تحویل حضوری.',
      en: 'Shoppers drag toppings onto the pizza, pick size and crust, and the receipt updates instantly, with courier or pickup.',
      ar: 'يسحب العميل المكونات إلى البيتزا، ويختار الحجم والعجينة، وتتحدّث الفاتورة فورًا، مع التوصيل أو الاستلام.',
    },
    platform: { fa: 'جاسازی در سایت رستوران', en: 'Embedded in the restaurant site', ar: 'مدمج في موقع المطعم' },
    offer: { fa: 'فقط همراه پروژهٔ طراحی وبسایت', en: 'Only with a web-design project', ar: 'فقط مع مشروع تصميم موقع' },
  },
  {
    slug: 'coffee-slider',
    images: ['/labs/coffee-slider/demo-poster.jpg'],
    tech: ['HTML', 'CSS', 'JavaScript', 'WooCommerce'],
    desc: {
      fa: 'هر نوشیدنی با عکس، رنگ و توضیح خودش در یک صحنهٔ تمام‌صفحه؛ با جابه‌جایی سینمایی و پنجرهٔ انتخاب اندازه و تعداد.',
      en: 'Each drink gets its own full-screen scene with photo, colour and story, cinematic transitions and a size and quantity picker.',
      ar: 'لكل مشروب مشهد بملء الشاشة بصورته ولونه وقصته، مع انتقالات سينمائية ونافذة لاختيار الحجم والكمية.',
    },
    platform: { fa: 'سایت کافه و رستوران · ووکامرس', en: 'Café & restaurant sites · WooCommerce', ar: 'مواقع المقاهي والمطاعم · ووكومرس' },
    offer: { fa: 'پرامپت رایگان · Basic · Pro', en: 'Free prompt · Basic · Pro', ar: 'موجّه مجاني · Basic · Pro' },
  },
  {
    slug: 'smart-size-finder',
    images: ['/labs/smart-size-finder/demo-poster.jpg'],
    tech: ['WordPress', 'WooCommerce', 'Elementor'],
    desc: {
      fa: 'پیشنهاد سایز لباس از قد و وزن مشتری، با انتخاب خودکار همان سایز در فرم خرید.',
      en: 'Suggests a clothing size from height and weight and selects it in the add-to-cart form.',
      ar: 'يقترح مقاس الملابس من الطول والوزن ويختاره في نموذج الشراء.',
    },
    platform: { fa: 'وردپرس · ووکامرس', en: 'WordPress · WooCommerce', ar: 'ووردبريس · ووكومرس' },
    offer: { fa: 'نسخهٔ رایگان · Basic · Pro', en: 'Free edition · Basic · Pro', ar: 'نسخة مجانية · Basic · Pro' },
  },
  {
    slug: 'ai-product-finder',
    images: ['/labs/ai-product-finder/demo-poster.jpg'],
    tech: ['WordPress', 'WooCommerce', 'AI'],
    desc: {
      fa: 'مشتری عکس محصول را می‌دهد و محصولات مشابه فروشگاه را می‌بیند؛ رایگان با رنگ، حرفه‌ای با مدل تصویری.',
      en: 'Shoppers upload a photo and see similar store products: by colour in Free, with image AI in Pro.',
      ar: 'يرفع العميل صورة ويرى منتجات مشابهة: بالألوان في المجانية وبالذكاء الاصطناعي في الاحترافية.',
    },
    platform: { fa: 'وردپرس · ووکامرس', en: 'WordPress · WooCommerce', ar: 'ووردبريس · ووكومرس' },
    offer: { fa: 'نسخهٔ رایگان · Basic · Pro', en: 'Free edition · Basic · Pro', ar: 'نسخة مجانية · Basic · Pro' },
  },
  {
    slug: 'gift-box',
    images: ['/labs/gift-box/demo-poster.jpg'],
    tech: ['WordPress', 'WooCommerce', 'Elementor'],
    desc: {
      fa: 'مشتری برای هر خانهٔ جعبه یک محصول انتخاب می‌کند و کل جعبه را یکجا به سبد می‌برد.',
      en: 'Shoppers fill each slot of a gift box and add the whole box to the cart at once.',
      ar: 'يختار العميل منتجًا لكل خانة ويضيف الصندوق كله إلى السلة.',
    },
    platform: { fa: 'وردپرس · ووکامرس', en: 'WordPress · WooCommerce', ar: 'ووردبريس · ووكومرس' },
    offer: { fa: 'نسخهٔ رایگان · Basic · Pro', en: 'Free edition · Basic · Pro', ar: 'نسخة مجانية · Basic · Pro' },
  },
  {
    slug: 'smart-compare',
    images: ['/labs/smart-compare/demo-poster.jpg'],
    tech: ['WordPress', 'WooCommerce', 'AI'],
    desc: {
      fa: 'جدول مقایسهٔ محصولات با «فقط تفاوت‌ها»؛ در نسخهٔ حرفه‌ای مقایسه با هوش مصنوعی و منبع.',
      en: 'A product comparison table with “differences only”; AI comparison with sources in Pro.',
      ar: 'جدول مقارنة مع «الاختلافات فقط»؛ مقارنة بالذكاء الاصطناعي مع المصادر في الاحترافية.',
    },
    platform: { fa: 'وردپرس · ووکامرس', en: 'WordPress · WooCommerce', ar: 'ووردبريس · ووكومرس' },
    offer: { fa: 'نسخهٔ رایگان · Basic · Pro', en: 'Free edition · Basic · Pro', ar: 'نسخة مجانية · Basic · Pro' },
  },
  {
    slug: 'smart-bundle',
    images: ['/labs/smart-bundle/demo-poster.jpg'],
    tech: ['WordPress', 'WooCommerce', 'Elementor'],
    desc: {
      fa: 'مشتری از محصولات پک می‌سازد و با کامل شدن پک تخفیف می‌گیرد.',
      en: 'Shoppers build a bundle and get a discount when it is complete.',
      ar: 'يصنع العميل حزمة ويحصل على خصم عند اكتمالها.',
    },
    platform: { fa: 'وردپرس · ووکامرس', en: 'WordPress · WooCommerce', ar: 'ووردبريس · ووكومرس' },
    offer: { fa: 'نسخهٔ رایگان · Basic · Pro', en: 'Free edition · Basic · Pro', ar: 'نسخة مجانية · Basic · Pro' },
  },
  {
    slug: 'branch-locator',
    images: ['/labs/branch-locator/demo-poster.webp'],
    tech: ['WordPress', 'Elementor', 'Maps'],
    desc: {
      fa: 'برای کسب‌وکارهای چندشعبه‌ای: مشتری با یک نگاه نزدیک‌ترین شعبه، باز یا بسته بودن آن و راه رسیدن را می‌بیند.',
      en: 'For multi-branch businesses: shoppers see the nearest branch, whether it is open and how to get there at a glance.',
      ar: 'للأعمال متعددة الفروع: يرى العميل أقرب فرع وهل هو مفتوح وكيف يصل إليه بنظرة واحدة.',
    },
    platform: { fa: 'وردپرس · المنتور', en: 'WordPress · Elementor', ar: 'ووردبريس · إليمنتور' },
    offer: { fa: 'فقط همراه پروژهٔ طراحی وبسایت', en: 'Only with a web-design project', ar: 'فقط مع مشروع تصميم موقع' },
  },
];

// Parsian plugins sold as a setup service (plugin-catalog.ts)
for (const c of CATALOG_PLUGINS) {
  WIDGETS.push({
    slug: c.slug,
    version: `v${c.version}`,
    images: [`/labs/${c.slug}/og.png`],
    tech: c.tech,
    desc: c.portfolio,
    platform: c.platform,
    offer: c.pricingKey
      ? { fa: 'Basic · Pro', en: 'Basic · Pro', ar: 'Basic · Pro' }
      : { fa: 'نصب و راه‌اندازی', en: 'Installed and set up for you', ar: 'تركيب وإعداد' },
  });
}

const WIDGET_UI: Record<Locale, { platform: string; offer: string; visit: string }> = {
  fa: { platform: 'پلتفرم', offer: 'عرضه', visit: 'صفحهٔ ویجت و دمو' },
  en: { platform: 'Platform', offer: 'Editions', visit: 'Widget page & demo (Persian)' },
  ar: { platform: 'المنصة', offer: 'الإصدارات', visit: 'صفحة الإضافة والعرض (بالفارسية)' },
};

function widgetItems(locale: Locale): ShowcaseItem[] {
  const ui = WIDGET_UI[locale];
  return WIDGETS.flatMap((w) => {
    const nav = WIDGETS_NAV.find((n) => n.slug === w.slug);
    if (!nav) return [];
    return [{
      id: `widget-${w.slug}`,
      group: 'widgets' as const,
      title: nav.label[locale],
      logline: w.desc[locale],
      facts: [
        { label: ui.platform, text: w.platform[locale] },
        { label: ui.offer, text: w.offer[locale] },
      ],
      tech: w.tech,
      url: nav.href,
      external: false,
      visit: ui.visit,
      images: w.images,
      meta: w.version ?? '2026',
    }];
  });
}

export function getShowcaseItems(locale: Locale, messages: Record<string, string>): ShowcaseItem[] {
  return [...storyItems(locale, messages), ...storeItems(locale), ...widgetItems(locale)];
}
