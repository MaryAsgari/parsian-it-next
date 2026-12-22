import type { Locale } from '@/lib/i18n';
import { WORDPRESS, CUSTOM_CODE, SUPPORT } from '@/app/[locale]/packages/FaPricing';
import { LABS_PRICING } from '@/config/products/pricing-data';
import { LABS_PRICING_USD } from '@/config/products/pricing-usd';

/**
 * "Starting from" prices shown early on the home page (conversion: visitors should see where prices start).
 * Persian amounts come from the published /fa/packages/ tables (FaPricing.tsx) and the widget price list,
 * so they can never drift from the price pages. English and Arabic use the USD packages on /en|ar/packages/.
 * Services with no published price (CRM, apps, AI in Persian) say "free estimate" instead of a number:
 * never invent a price here.
 */

export interface StartingPrice {
  title: string;
  /** e.g. «از ۱۵ میلیون تومان»; null means no published price, show `estimate` copy instead */
  from: string | null;
  note: string;
  href: string;
}

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const toLatin = (s: string) => s.replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d))).replace('٫', '.');
const toFa = (n: number) => n.toLocaleString('fa-IR', { maximumFractionDigits: 1 });
const minOf = (vals: string[]) => Math.min(...vals.map((v) => Number(toLatin(v))));
const row = (rows: typeof WORDPRESS, type: string) => rows.find((r) => r.type === type)!;

function faPrices(): StartingPrice[] {
  const wpMin = minOf(WORDPRESS.map((r) => r.ready));
  const customCorporate = minOf([row(CUSTOM_CODE, 'سایت شرکتی').ready]);
  const corporate = minOf([row(WORDPRESS, 'سایت شرکتی').ready]);
  const shop = minOf([row(WORDPRESS, 'سایت فروشگاهی').ready]);
  const care = minOf(SUPPORT.map((s) => s.wordpress));
  const widgetMin = Math.min(...LABS_PRICING.map((p) => p.basic)) / 1_000_000;
  const m = (n: number) => `از ${toFa(n)} میلیون تومان`;
  return [
    { title: 'سایت وردپرسی', from: m(wpMin), note: 'سایت شخصی تا فروشگاهی، با قالب آماده', href: '/fa/packages/#prices' },
    { title: 'سایت شرکتی', from: m(corporate), note: 'تا ۸ صفحه، فرم درخواست و مقالات', href: '/fa/services/corporate-website-design/' },
    { title: 'سایت فروشگاهی', from: m(shop), note: 'ووکامرس، درگاه پرداخت و ۲۰ محصول', href: '/fa/services/ecommerce-website-development/' },
    { title: 'وب‌سایت شرکتی اختصاصی (React و Node.js)', from: m(customCorporate), note: 'تا ۸ صفحه، با پنل مدیریت محتوا', href: '/fa/packages/#pk-custom' },
    { title: 'ویجت فروشگاه آنلاین', from: m(widgetMin), note: 'پرو مجازی، ریلز قابل خرید و…', href: '/fa/pricing/' },
    { title: 'پشتیبانی ماهانه سایت', from: `${m(care)} در ماه`, note: 'به‌روزرسانی، بکاپ و رفع اشکال', href: '/fa/packages/#pk-care' },
    { title: 'پلتفرم، CRM، اپلیکیشن و هوش مصنوعی', from: null, note: 'قیمت به دامنهٔ پروژه بستگی دارد', href: '/fa/#contact' },
  ];
}

/** Kept in step with the USD packages on src/app/[locale]/packages/page.tsx. */
const usdWidgetMin = Math.min(...Object.values(LABS_PRICING_USD).map((p) => p.basic));

const EN: StartingPrice[] = [
  { title: 'Launch Site', from: 'from $2,500', note: 'A fast marketing website in 3 weeks', href: '/en/packages/' },
  { title: 'MVP Sprint', from: 'from $9,500', note: 'Web or mobile MVP in 8 weeks', href: '/en/packages/' },
  { title: 'AI Add-on', from: 'from $3,500', note: 'An AI agent or assistant in 3 to 4 weeks', href: '/en/packages/' },
  { title: 'E-commerce widgets', from: `from $${usdWidgetMin}`, note: 'Virtual try-on, shoppable reels and more', href: '/en/pricing/' },
  { title: 'Care plans', from: 'from $490 / month', note: 'Updates, security and development hours', href: '/en/packages/' },
  { title: 'Custom CRM and software', from: null, note: 'Priced by scope after a short call', href: '/en/#contact' },
];

const AR: StartingPrice[] = [
  { title: 'موقع الإطلاق', from: 'من $2,500', note: 'موقع تسويقي سريع خلال 3 أسابيع', href: '/ar/packages/' },
  { title: 'النسخة الأولية MVP', from: 'من $9,500', note: 'نسخة أولية للويب أو الجوال خلال 8 أسابيع', href: '/ar/packages/' },
  { title: 'إضافة الذكاء الاصطناعي', from: 'من $3,500', note: 'وكيل أو مساعد ذكي خلال 3 إلى 4 أسابيع', href: '/ar/packages/' },
  { title: 'إضافات المتاجر الإلكترونية', from: `من $${usdWidgetMin}`, note: 'القياس الافتراضي والريلز القابلة للشراء', href: '/ar/pricing/' },
  { title: 'خطط الرعاية', from: 'من $490 شهريًا', note: 'تحديثات وأمان وساعات تطوير', href: '/ar/packages/' },
  { title: 'CRM وبرمجيات مخصّصة', from: null, note: 'السعر حسب النطاق بعد مكالمة قصيرة', href: '/ar/#contact' },
];

export function startingPrices(locale: Locale): StartingPrice[] {
  if (locale === 'en') return EN;
  if (locale === 'ar') return AR;
  return faPrices();
}

/** The lowest website price, for one line under the hero buttons. */
export function heroPriceLine(locale: Locale): { text: string; href: string } {
  if (locale === 'en') return { text: 'Websites from $2,500 · AI add-on from $3,500', href: '/en/#prices' };
  if (locale === 'ar') return { text: 'المواقع من $2,500 · إضافة الذكاء الاصطناعي من $3,500', href: '/ar/#prices' };
  const p = faPrices();
  return { text: `طراحی سایت ${p[0].from} · سایت فروشگاهی ${p[2].from}`, href: '/fa/#prices' };
}
