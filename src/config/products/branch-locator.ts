/**
 * Branch Locator (نقشه شعب): promotional page only.
 *
 * Not sold or downloadable on its own: it is offered as a widget that comes with
 * a Parsian website-design project, and buyers send a message. No price is shown.
 * Every claim below was checked against the plugin code, v1.1.0
 * (parsian-branch-locator-v1.1.0.zip). The video uses the plugin's sample branches.
 */
import type { Plan } from './shoppable-reels';

export const PRODUCT_SLUG = 'branch-locator';
export const PRODUCT_NAME = 'Parsian Branch Locator';
export const PRODUCT_NAME_FA = 'نقشه شعب';
export const PRODUCT_PATH = `/fa/plugins/${PRODUCT_SLUG}/`;
export const PLUGIN_VERSION = '1.1.0';

/** No paid plans: purchase is by message only. */
export const PLANS: Plan[] = [];

export const DEMO_VIDEO = {
  src: '/labs/branch-locator/demo.mp4',
  poster: '/labs/branch-locator/demo-poster.webp',
  width: 1220,
  height: 700,
};

export type BranchIcon = 'list' | 'near' | 'clock' | 'filter' | 'route' | 'map' | 'type' | 'elementor';

export const FEATURES: { icon: BranchIcon; title: string; body: string }[] = [
  {
    icon: 'list',
    title: 'لیست شعب کنار نقشه، هماهنگ با هم',
    body: 'با انتخاب هر شعبه در لیست، نقشه با انیمیشن روی آن می‌رود و جزئیاتش باز می‌شود؛ با کلیک روی پین نقشه هم همان شعبه در لیست انتخاب می‌شود.',
  },
  {
    icon: 'near',
    title: 'دکمهٔ «نزدیک من»',
    body: 'با اجازهٔ مشتری، موقعیتش گرفته می‌شود، شعبه‌ها بر اساس فاصله مرتب می‌شوند و نزدیک‌ترین شعبه با فاصله و زمان تقریبی پیاده یا با خودرو نشان داده می‌شود.',
  },
  {
    icon: 'clock',
    title: 'وضعیت زندهٔ باز و بسته',
    body: 'هر شعبه ساعات کاری خودش را دارد، با چند بازه در روز یا شبانه‌روزی. وضعیت «باز است تا …» یا «به‌زودی بسته می‌شود» با ساعت تهران حساب می‌شود.',
  },
  {
    icon: 'filter',
    title: 'فیلتر «فقط شعب باز»',
    body: 'مشتری با یک کلید فقط شعبه‌هایی را می‌بیند که همین حالا باز هستند.',
  },
  {
    icon: 'route',
    title: 'تماس و مسیریابی با یک لمس',
    body: 'دکمهٔ تماس مستقیم و دکمه‌های مسیریابی با نشان، بلد و گوگل‌مپ برای هر شعبه.',
  },
  {
    icon: 'map',
    title: 'سه گزینهٔ نقشه',
    body: 'نقشهٔ رایگان و بدون کلید بر پایهٔ OpenStreetMap، نقشهٔ نشان، یا گوگل‌مپ. نقشه فقط وقتی به آن اسکرول شود بارگذاری می‌شود تا صفحه سنگین نشود.',
  },
  {
    icon: 'type',
    title: 'فارسی و راست‌چین، هماهنگ با برند',
    body: 'اعداد فارسی، فونت و رنگ‌بندی قابل تنظیم، حالت تیره و روشن، و هماهنگ با تم تیره و روشن خود سایت.',
  },
  {
    icon: 'elementor',
    title: 'ابزارک المنتور',
    body: 'شعبه‌ها، ساعات و ظاهر از داخل المنتور تنظیم می‌شوند و برای تغییر اطلاعات شعب به برنامه‌نویس نیازی نیست.',
  },
];

export const FIT = [
  'صفحهٔ «شعبه‌ها» یا «تماس با ما»',
  'رستوران، کافه و فروشگاه زنجیره‌ای',
  'کلینیک، آموزشگاه و دفاتر خدماتی',
  'از ۲ شعبه تا هر چند شعبه که داشته باشید',
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'چطور می‌توانم این ویجت را بخرم؟',
    a: 'نقشه شعب به‌صورت فایل دانلودی فروخته نمی‌شود. همراه پروژهٔ طراحی وبسایت، نصب و تنظیم‌شده روی سایت شما تحویل می‌شود. برای خرید پیام بدهید تا شرایط و هزینه را بگوییم.',
  },
  {
    q: 'سایت من باید با چه چیزی ساخته شده باشد؟',
    a: 'نسخهٔ فعلی ابزارک المنتور برای وردپرس است (وردپرس ۵٫۸ یا بالاتر، PHP ۷٫۴ یا بالاتر). اگر سایت شما با فناوری دیگری ساخته می‌شود، در پیامتان بنویسید.',
  },
  {
    q: 'برای نقشه هزینهٔ جدا لازم است؟',
    a: 'گزینهٔ پیش‌فرض بر پایهٔ OpenStreetMap است و کلید API نمی‌خواهد. نقشهٔ نشان یا گوگل‌مپ پیشرفته کلید خودشان را لازم دارند و شرایط و هزینه‌شان را خود آن سرویس‌ها تعیین می‌کنند.',
  },
  {
    q: '«نزدیک من» بدون اجازهٔ مشتری کار می‌کند؟',
    a: 'نه. موقعیت فقط با اجازهٔ خود مشتری از مرورگر گرفته می‌شود؛ اگر اجازه ندهد، لیست و نقشه مثل قبل کار می‌کنند.',
  },
  {
    q: 'زمان رسیدن چطور حساب می‌شود؟',
    a: 'برآورد تقریبی از روی فاصلهٔ مستقیم است و به سرویس مسیریابی وصل نیست. مسیر دقیق را دکمه‌های نشان، بلد یا گوگل‌مپ نشان می‌دهند.',
  },
];
