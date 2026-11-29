export type BookId = 'zan-modir' | 'pm-ai';

export interface BookProduct {
  id: BookId;
  fileName: string;
  cover: string;
  title: { fa: string; en: string; ar: string };
  subtitle: { fa: string; en: string; ar: string };
  author: { fa: string; en: string; ar: string };
  description: { fa: string; en: string; ar: string };
  /** قیمت به تومان */
  priceToman: number;
}

function priceFromEnv(key: string, fallback: number): number {
  const raw = process.env[key];
  if (!raw) return fallback;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export const BOOKS: BookProduct[] = [
  {
    id: 'zan-modir',
    fileName: 'zan-modir.pdf',
    cover: '/books/zan-modir-cover.jpeg',
    title: { fa: 'زن مدیر', en: 'Woman Manager', ar: 'المرأة المديرة' },
    subtitle: {
      fa: 'کلیدهای موفقیت در دنیای کار و زندگی',
      en: 'Keys to success in work and life',
      ar: 'مفاتيح النجاح في العمل والحياة',
    },
    author: { fa: 'مریم عسگری', en: 'Maryam Askari', ar: 'Maryam Askari' },
    description: {
      fa: 'راهنمایی عملی برای زنان حرفه‌ای در مدیریت، تصمیم‌گیری و رشد شخصی — تألیف مریم عسکری.',
      en: 'A practical guide for professional women in management, decision-making and personal growth.',
      ar: 'دليل عملي للنساء المهنيات في الإدارة واتخاذ القرار والنمو الشخصي.',
    },
    priceToman: priceFromEnv('BOOK_PRICE_ZAN_MODIR', 290_000),
  },
  {
    id: 'pm-ai',
    fileName: 'pm-ai.pdf',
    cover: '/books/pm-ai-cover.jpeg',
    title: {
      fa: 'مدیریت پروژه در عصر هوش مصنوعی',
      en: 'Project Management in the Age of AI',
      ar: 'إدارة المشاريع في عصر الذكاء الاصطناعي',
    },
    subtitle: {
      fa: 'بهترین راهبردها و تکنیک‌ها',
      en: 'Best strategies and techniques',
      ar: 'أفضل الاستراتيجيات والتقنيات',
    },
    author: { fa: 'مریم عسگری', en: 'Maryam Askari', ar: 'Maryam Askari' },
    description: {
      fa: 'ترجمه و تألیف مریم عسگری — کاربرد هوش مصنوعی در مدیریت پروژه، پیش‌بینی ریسک و بهینه‌سازی منابع.',
      en: 'Translated and authored by Maryam Askari — applying AI to project management, risk prediction and resource optimization.',
      ar: 'ترجمة وتأليف مريم عسكري — تطبيق الذكاء الاصطناعي في إدارة المشاريع.',
    },
    priceToman: priceFromEnv('BOOK_PRICE_PM_AI', 390_000),
  },
];

export function getBook(id: string): BookProduct | undefined {
  return BOOKS.find((b) => b.id === id);
}

export function formatToman(price: number, locale: string): string {
  if (locale === 'fa') return `${price.toLocaleString('fa-IR')} تومان`;
  // English and Arabic pages show dollars; the Persian checkout keeps toman for Zibal.
  return `$${Math.round(price / 25_000).toLocaleString('en-US')}`;
}
