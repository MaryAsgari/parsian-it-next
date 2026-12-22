import type { Locale } from '@/lib/i18n';

interface NotFoundText {
  metaTitle: string;
  code: string;
  title: string;
  lead: string;
  home: string;
  report: string;
  hint: string;
  maybe: string;
  /** [path under /{locale}/, label] */
  quick: [string, string][];
  oxygen: string;
  scene: string;
}

export const NOT_FOUND_TEXT: Record<Locale, NotFoundText> = {
  fa: {
    metaTitle: '۴۰۴ | پارسیان آی‌تی',
    code: '۴۰۴',
    title: 'اوه! این صفحه از مدار خارج شد.',
    lead: 'صفحه‌ای که دنبالش هستید وجود ندارد، حذف شده یا آدرسش تغییر کرده. نگران نباشید، راه برگشت را بلدیم.',
    home: 'بازگشت به صفحه اصلی',
    report: 'گزارش به پشتیبانی',
    hint: 'ربات را بچرخانید یا رویش کلیک کنید',
    maybe: 'شاید دنبال این‌ها بودید:',
    quick: [['services', 'خدمات'], ['portfolio', 'نمونه‌کارها'], ['pricing', 'تعرفه‌ها'], ['blog', 'بلاگ']],
    oxygen: 'اکسیژن تمام شد!',
    scene: 'ربات فضانورد پارسیان که اکسیژنش تمام شده و در فضا شناور است',
  },
  en: {
    metaTitle: '404 | Parsian IT',
    code: '404',
    title: 'Oops! This page drifted out of orbit.',
    lead: 'The page you’re looking for doesn’t exist, has been removed, or its address has changed. Don’t worry, we know the way back.',
    home: 'Back to homepage',
    report: 'Report a problem',
    hint: 'Drag the robot or click it',
    maybe: 'Maybe you were looking for:',
    quick: [['services', 'Services'], ['portfolio', 'Portfolio'], ['pricing', 'Pricing'], ['blog', 'Blog']],
    oxygen: 'OUT OF OXYGEN!',
    scene: 'Parsian IT astronaut robot floating in space, out of oxygen',
  },
  ar: {
    metaTitle: '٤٠٤ | بارسيان آي تي',
    code: '٤٠٤',
    title: 'عذراً! هذه الصفحة خرجت عن المدار.',
    lead: 'الصفحة التي تبحث عنها غير موجودة أو تم حذفها أو تغيّر عنوانها. لا تقلق، نحن نعرف طريق العودة.',
    home: 'العودة إلى الصفحة الرئيسية',
    report: 'الإبلاغ عن مشكلة',
    hint: 'اسحب الروبوت أو انقر عليه',
    maybe: 'ربما كنت تبحث عن:',
    quick: [['services', 'الخدمات'], ['portfolio', 'أعمالنا'], ['pricing', 'الأسعار'], ['blog', 'المدونة']],
    oxygen: 'نفد الأكسجين!',
    scene: 'روبوت رائد الفضاء من بارسيان يطفو في الفضاء وقد نفد منه الأكسجين',
  },
};
