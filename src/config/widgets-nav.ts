import type { Locale } from '@/lib/i18n';
import { CATALOG_PLUGINS } from '@/config/products/plugin-catalog';

/**
 * «ویجت‌ها» menu: one entry per Parsian Interactive Labs product page.
 * Product pages exist in Persian only, so every locale links to the /fa/ page.
 * Add a product here to put it in the menu.
 */
export interface WidgetNavItem {
  slug: string;
  href: string;
  label: Record<Locale, string>;
  note: Record<Locale, string>;
}

export const WIDGETS_LABEL: Record<Locale, string> = { fa: 'ویجت‌ها', en: 'Widgets', ar: 'الإضافات' };

export const WIDGETS_NAV: WidgetNavItem[] = [
  {
    slug: 'outfit-adviser',
    href: '/fa/plugins/outfit-adviser/',
    label: { fa: 'مشاور هوشمند استایل', en: 'AI Outfit Adviser', ar: 'مستشار الأزياء الذكي' },
    note: { fa: 'ست کامل از محصولات فروشگاه', en: 'Complete outfits from your catalogue', ar: 'إطلالات كاملة من منتجات متجرك' },
  },
  {
    slug: 'shoppable-reels',
    href: '/fa/plugins/shoppable-reels/',
    label: { fa: 'ریلز قابل خرید', en: 'Shoppable Reels', ar: 'ريلز قابلة للشراء' },
    note: { fa: 'خرید مستقیم از ویدیوی محصول', en: 'Buy straight from product videos', ar: 'الشراء مباشرة من فيديو المنتج' },
  },
  {
    slug: 'ai-try-on',
    href: '/fa/plugins/ai-try-on/',
    label: { fa: 'پرو مجازی هوشمند', en: 'AI Virtual Try-On', ar: 'القياس الافتراضي الذكي' },
    note: { fa: 'پرو روی مانکن یا عکس مشتری', en: 'Try on a mannequin or a photo', ar: 'قياس على عارضة أو صورة' },
  },
  {
    slug: 'garment-rack',
    href: '/fa/plugins/garment-rack/',
    label: { fa: 'رگال لباس سه‌بعدی', en: '3D Garment Rack', ar: 'رف ملابس ثلاثي الأبعاد' },
    note: { fa: 'ویترین سه‌بعدی محصولات', en: '3D product showcase', ar: 'عرض ثلاثي الأبعاد للمنتجات' },
  },
  {
    slug: 'hair-color',
    href: '/fa/plugins/hair-color/',
    label: { fa: 'امتحان مجازی رنگ مو', en: 'Hair Colour Try-On', ar: 'تجربة لون الشعر' },
    note: { fa: 'رنگ، الگو و فرمول روی عکس مشتری', en: 'Shades, patterns and formulas on a photo', ar: 'ألوان وأنماط وتركيبات على صورة العميل' },
  },
  {
    slug: 'lip-studio',
    href: '/fa/plugins/lip-studio/',
    label: { fa: 'امتحان مجازی رنگ رژ', en: 'Lipstick Try-On', ar: 'تجربة لون أحمر الشفاه' },
    note: { fa: 'رنگ رژ روی عکس مشتری', en: 'Lipstick shades on a photo', ar: 'ألوان أحمر الشفاه على صورة العميل' },
  },
  {
    // promotional only: offered with restaurant web-design projects
    slug: 'pizza-builder',
    href: '/fa/plugins/pizza-builder/',
    label: { fa: 'پیتزا ساز', en: 'Pizza Builder', ar: 'صانع البيتزا' },
    note: { fa: 'مشتری پیتزایش را خودش می‌سازد', en: 'Shoppers build their own pizza', ar: 'يصنع العميل البيتزا بنفسه' },
  },
  {
    slug: 'coffee-slider',
    href: '/fa/plugins/coffee-slider/',
    label: { fa: 'اسلایدر طعم قهوه', en: 'Coffee Flavour Slider', ar: 'عارض نكهات القهوة' },
    note: { fa: 'ویترین لوکس منوی کافه', en: 'A luxury showcase for café menus', ar: 'واجهة فاخرة لقائمة المقهى' },
  },
  {
    // promotional only: offered with web-design projects, not sold or downloadable
    slug: 'branch-locator',
    href: '/fa/plugins/branch-locator/',
    label: { fa: 'نقشه شعب', en: 'Branch Locator', ar: 'خريطة الفروع' },
    note: { fa: 'نزدیک‌ترین شعبه روی نقشهٔ زنده', en: 'Nearest branch on a live map', ar: 'أقرب فرع على خريطة حية' },
  },
  {
    slug: 'smart-size-finder',
    href: '/fa/plugins/smart-size-finder/',
    label: { fa: 'سایزیاب هوشمند', en: 'Smart Size Finder', ar: 'مكتشف المقاس الذكي' },
    note: { fa: 'سایز مناسب از قد و وزن', en: 'Right size from height and weight', ar: 'المقاس المناسب من الطول والوزن' },
  },
  {
    slug: 'ai-product-finder',
    href: '/fa/plugins/ai-product-finder/',
    label: { fa: 'جستجوی تصویری محصول', en: 'AI Product Finder', ar: 'البحث المرئي عن المنتجات' },
    note: { fa: 'پیدا کردن محصول با عکس', en: 'Find products from a photo', ar: 'ابحث عن المنتج بصورة' },
  },
  {
    slug: 'gift-box',
    href: '/fa/plugins/gift-box/',
    label: { fa: 'جعبه هدیه سفارشی', en: 'Gift Box Builder', ar: 'صندوق الهدايا المخصص' },
    note: { fa: 'مشتری جعبه‌اش را می‌چیند', en: 'Shoppers build their own box', ar: 'يجهّز العميل صندوقه بنفسه' },
  },
  {
    slug: 'smart-compare',
    href: '/fa/plugins/smart-compare/',
    label: { fa: 'مقایسهٔ هوشمند محصولات', en: 'Smart Compare', ar: 'المقارنة الذكية' },
    note: { fa: 'جدول مقایسهٔ محصولات', en: 'Side-by-side product table', ar: 'جدول مقارنة المنتجات' },
  },
  {
    slug: 'smart-bundle',
    href: '/fa/plugins/smart-bundle/',
    label: { fa: 'پک‌ساز هوشمند', en: 'Smart Bundle', ar: 'باني الحزم الذكي' },
    note: { fa: 'پک بساز، تخفیف بگیر', en: 'Build a bundle, get a discount', ar: 'اصنع حزمة واحصل على خصم' },
  },
  {
    slug: 'pricing',
    href: '/fa/pricing/',
    label: { fa: 'همهٔ محصولات و قیمت‌ها', en: 'All products & pricing', ar: 'كل المنتجات والأسعار' },
    note: { fa: '۲۲ محصول در سه سطح', en: '22 products, three tiers', ar: '٢٢ منتجًا بثلاثة مستويات' },
  },
];

/** «طراحی وبسایت» menu: web-design showcases. Pages exist in every locale. */
export const WEB_DESIGN_LABEL: Record<Locale, string> = { fa: 'طراحی وبسایت', en: 'Web Design', ar: 'تصميم المواقع' };

/** Demo design concepts (not client work), shown under Web Design. Pages live in /public/showcase/demos/<slug>/. */
export const DEMO_SITES = [
  { slug: 'mira', name: 'Mira', fa: 'جواهرات نفیس' },
  { slug: 'vantre', name: 'Vantre', fa: 'نمایش خودروی لوکس' },
  { slug: 'armanarch', name: 'Armanarch', fa: 'طراح ساختمان' },
  { slug: 'esfera', name: 'Esfera', fa: 'نمای ۳۶۰ درجه برای املاک' },
];

export function webDesignNav(locale: Locale): WidgetNavItem[] {
  return [
    // SEO: the web-design menu starts with the service page and its price list, then the demos.
    {
      slug: 'web-development',
      href: `/${locale}/services/web-development/`,
      label: { fa: 'خدمات طراحی سایت', en: 'Web development services', ar: 'خدمات تطوير المواقع' },
      note: { fa: 'شرکتی، فروشگاهی و اختصاصی', en: 'Corporate sites, e-commerce, web apps', ar: 'مواقع الشركات والمتاجر وتطبيقات الويب' },
    },
    {
      slug: 'corporate-website-design',
      href: `/${locale}/services/corporate-website-design/`,
      label: { fa: 'طراحی سایت شرکتی', en: 'Corporate website design', ar: 'تصميم مواقع الشركات' },
      note: { fa: 'معرفی خدمات و جذب مشتری', en: 'Services, team and lead forms', ar: 'الخدمات والفريق ونماذج الطلب' },
    },
    {
      slug: 'medical-website-design',
      href: `/${locale}/services/medical-website-design/`,
      label: { fa: 'طراحی سایت پزشکی', en: 'Medical and clinic websites', ar: 'مواقع العيادات والأطباء' },
      note: { fa: 'کلینیک، پزشک و دندانپزشک', en: 'Clinics, doctors, dentists', ar: 'العيادات والأطباء وأطباء الأسنان' },
    },
    {
      slug: 'ecommerce-website-development',
      href: `/${locale}/services/ecommerce-website-development/`,
      label: { fa: 'طراحی سایت فروشگاهی', en: 'E-commerce development', ar: 'تطوير المتاجر الإلكترونية' },
      note: { fa: 'ووکامرس یا فروشگاه اختصاصی', en: 'WooCommerce or custom store', ar: 'ووكومرس أو متجر مخصص' },
    },
    {
      slug: 'packages',
      href: `/${locale}/packages/`,
      label: { fa: 'قیمت طراحی سایت', en: 'Fixed-price packages', ar: 'باقات بأسعار ثابتة' },
      note: { fa: 'تعرفهٔ وردپرسی و اختصاصی', en: 'Launch Site, MVP, AI add-on', ar: 'موقع الإطلاق والنسخة الأولية' },
    },
    {
      slug: 'scrolling-trends',
      href: `/${locale}/web-design/#scrolling-trends`,
      label: { fa: 'Scrolling Trends', en: 'Scrolling Trends', ar: 'تريندات التمرير' },
      note: { fa: 'سایت‌های روایی با اسکرول', en: 'Story sites driven by scroll', ar: 'مواقع قصصية تتحرك بالتمرير' },
    },
    ...DEMO_SITES.map((d) => ({
      slug: `demo-${d.slug}`,
      href: `/showcase/demos/${d.slug}/index.html`,
      label: { fa: d.name, en: d.name, ar: d.name },
      note: { fa: d.fa, en: 'Demo design concept', ar: 'مفهوم تصميم تجريبي' },
    })),
    {
      slug: 'branch-locator',
      href: '/fa/plugins/branch-locator/',
      label: { fa: 'نقشه شعب', en: 'Branch Locator', ar: 'خريطة الفروع' },
      note: { fa: 'نزدیک‌ترین شعبه روی نقشهٔ زنده', en: 'Nearest branch on a live map', ar: 'أقرب فرع على خريطة حية' },
    },
    {
      slug: 'pizza-builder',
      href: '/fa/plugins/pizza-builder/',
      label: { fa: 'پیتزا ساز', en: 'Pizza Builder', ar: 'صانع البيتزا' },
      note: { fa: 'مشتری پیتزایش را خودش می‌سازد', en: 'Shoppers build their own pizza', ar: 'يصنع العميل البيتزا بنفسه' },
    },
  ];
}

/** Is this menu item the current page? Hash links (sections of a page) only match their page exactly. */
/** Nav links are written with /fa/; on other locales point them at the same locale's page. */
export function localizeNavHref(href: string, locale: string): string {
  return href.replace(/^\/fa\//, `/${locale}/`);
}

export function isCurrentNav(pathname: string, href: string): boolean {
  const base = href.replace(/#.*$/, '').replace(/\/$/, '');
  const path = pathname.replace(/\/$/, '');
  return path === base || (!href.includes('#') && path.startsWith(`${base}/`));
}

// Parsian plugins sold as a setup service (plugin-catalog.ts)
for (const c of CATALOG_PLUGINS) {
  WIDGETS_NAV.push({
    slug: c.slug,
    href: `/fa/plugins/${c.slug}/`,
    label: { fa: c.nameFa, en: c.navLabel.en, ar: c.navLabel.ar },
    note: c.navNote,
  });
}
