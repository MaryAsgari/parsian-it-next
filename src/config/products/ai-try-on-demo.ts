/**
 * دموی زندهٔ پرو مجازی: لباس‌ها و قیمت‌ها نمونه‌اند. تصویر مدل و نتیجه‌ها از مجموعهٔ VELL
 * (public/showcase/vell) آماده شده و از قبل ساخته شده‌اند، پس پرو روی مدل نمونه هزینه‌ای ندارد. فقط پرو روی عکس خود
 * بازدیدکننده به هوش مصنوعی وصل می‌شود (src/app/api/plugins/try-on-demo).
 */
const DIR = '/labs/ai-try-on/demo';

export const TRYON_DEMO_SCRIPT = `${DIR}/pvto-demo-1.5.0.js`;
export const TRYON_DEMO_MODEL = { image: `${DIR}/base.webp`, thumb: `${DIR}/base-thumb.webp` };

const item = (id: number, slug: string, width: number, name: string, price: string, ownPhoto?: string) => ({
  id,
  name,
  price,
  image: `${DIR}/${slug}.webp`,
  width,
  result: `${DIR}/${slug}-on.webp`,
  /** English outfit description for the AI prompt; without it the item is only shown on the sample model. */
  ownPhoto,
});

export const TRYON_DEMO_ITEMS = [
  item(1, 'night-suit', 279, 'کت‌وشلوار مشکی', '۴٬۸۹۰٬۰۰۰ تومان', 'a black blazer over an ivory top, black straight trousers and black shoes'),
  item(2, 'cable-cardigan', 271, 'ژاکت بافت و شلوار طوسی', '۲٬۹۸۰٬۰۰۰ تومان', 'a cream cable-knit cardigan over a white t-shirt, grey pleated wide trousers and brown loafers'),
  item(3, 'bomber-cargo', 336, 'بمبر چرمی و شلوار کارگو', '۵٬۴۵۰٬۰۰۰ تومان', 'a black leather bomber jacket over a full-length white t-shirt, khaki cargo trousers and black sneakers'),
  item(4, 'cloud-set', 316, 'ست راحتی کرم', '۲٬۱۹۰٬۰۰۰ تومان', 'a cream half-zip sweatshirt, matching wide sweatpants and white sneakers'),
  item(5, 'sage-slip', 281, 'پیراهن ساتن سبز', '۲٬۴۵۰٬۰۰۰ تومان'),
  item(6, 'lilac-active', 266, 'ست ورزشی یاسی', '۱٬۸۹۰٬۰۰۰ تومان'),
];
export const TRYON_DEMO_API = '/api/plugins/try-on-demo/';
