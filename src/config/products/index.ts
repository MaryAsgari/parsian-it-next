/**
 * رجیستری محصولات Parsian Interactive Labs.
 * هر محصول جدید (AI Virtual Try-On، 3D Configurator، …) با افزودن یک ورودی اینجا
 * از همان مسیرهای خرید، تحویل فایل، مجوز و فرم درخواست استفاده می‌کند.
 */
import * as shoppableReels from './shoppable-reels';
import * as aiTryOn from './ai-try-on';
import * as garmentRack from './garment-rack';
import * as outfitAdviser from './outfit-adviser';
import * as branchLocator from './branch-locator';
import * as hairColor from './hair-color';
import * as lipStudio from './lip-studio';
import { CATALOG_PLUGINS } from './plugin-catalog';
import * as pizzaBuilder from './pizza-builder';
import * as coffeeSlider from './coffee-slider';
import type { Plan } from './shoppable-reels';
import { EDITION_PRODUCTS } from './editions';
import { getLabsPricing, PRICING_TERMS } from './pricing';

export interface LabsProduct {
  slug: string;
  name: string;
  /** پیشوند کلید مجوز */
  licensePrefix: string;
  plans: Plan[];
  getPlan: (id: string) => Plan | undefined;
  /**
   * Basic/Pro sold online as a setup service (no download): key of the
   * product's row in the price sheet. Payment confirms the order and the team
   * installs the plugin for the buyer.
   */
  serviceKey?: string;
}

export const LABS_PRODUCTS: Record<string, LabsProduct> = {
  [shoppableReels.PRODUCT_SLUG]: {
    slug: shoppableReels.PRODUCT_SLUG,
    name: shoppableReels.PRODUCT_NAME,
    licensePrefix: 'PSR',
    plans: shoppableReels.PLANS,
    getPlan: shoppableReels.getPlan,
  },
  // رایگان: بدون پلن پولی، فقط برای فرم «درخواست راه‌اندازی» و آمار
  [aiTryOn.PRODUCT_SLUG]: {
    slug: aiTryOn.PRODUCT_SLUG,
    name: aiTryOn.PRODUCT_NAME,
    licensePrefix: 'PTO',
    plans: aiTryOn.PLANS,
    getPlan: () => undefined,
    serviceKey: 'ai-virtual-try-on',
  },
  // رایگان: فقط برای فرم «درخواست راه‌اندازی» و آمار
  [garmentRack.PRODUCT_SLUG]: {
    slug: garmentRack.PRODUCT_SLUG,
    name: garmentRack.PRODUCT_NAME,
    licensePrefix: 'PGR',
    plans: garmentRack.PLANS,
    getPlan: () => undefined,
    serviceKey: 'virtual-clothing-rack',
  },
  // Basic/Pro هنوز خرید آنلاین ندارند (بدون قیمت و سرور لایسنس)؛ فعلاً فقط فرم درخواست و آمار
  [outfitAdviser.PRODUCT_SLUG]: {
    slug: outfitAdviser.PRODUCT_SLUG,
    name: outfitAdviser.PRODUCT_NAME,
    licensePrefix: 'POA',
    plans: outfitAdviser.PLANS,
    getPlan: () => undefined,
    serviceKey: 'ai-outfit-advisor',
  },
  // فقط تبلیغی: همراه طراحی وبسایت؛ خرید با پیام (فرم درخواست و آمار)
  [branchLocator.PRODUCT_SLUG]: {
    slug: branchLocator.PRODUCT_SLUG,
    name: branchLocator.PRODUCT_NAME,
    licensePrefix: 'PBL',
    plans: branchLocator.PLANS,
    getPlan: () => undefined,
  },
};

// Basic/Pro بدون قیمت و خرید آنلاین؛ فعلاً فقط فرم درخواست و آمار
LABS_PRODUCTS[hairColor.PRODUCT_SLUG] = {
  slug: hairColor.PRODUCT_SLUG,
  name: hairColor.PRODUCT_NAME,
  licensePrefix: 'PHC',
  plans: [],
  getPlan: () => undefined,
};

// Basic/Pro بدون قیمت و خرید آنلاین؛ فعلاً فقط فرم درخواست و آمار
LABS_PRODUCTS[lipStudio.PRODUCT_SLUG] = {
  slug: lipStudio.PRODUCT_SLUG,
  name: lipStudio.PRODUCT_NAME,
  licensePrefix: 'PLS',
  plans: [],
  getPlan: () => undefined,
};

// فقط تبلیغی: همراه طراحی وبسایت رستوران؛ خرید با پیام
LABS_PRODUCTS[pizzaBuilder.PRODUCT_SLUG] = {
  slug: pizzaBuilder.PRODUCT_SLUG,
  name: pizzaBuilder.PRODUCT_NAME,
  licensePrefix: 'PPB',
  plans: pizzaBuilder.PLANS,
  getPlan: () => undefined,
};

// Basic/Pro: سرویس راه‌اندازی با قیمت شیت؛ نسخهٔ رایگان فقط پرامپت (اینستاگرام)
LABS_PRODUCTS[coffeeSlider.PRODUCT_SLUG] = {
  slug: coffeeSlider.PRODUCT_SLUG,
  name: coffeeSlider.PRODUCT_NAME,
  licensePrefix: 'PCS',
  plans: coffeeSlider.PLANS,
  getPlan: () => undefined,
  serviceKey: 'coffee-flavor-slider',
};

// Free (دانلود) + Basic/Pro: نصب نسخهٔ حرفه‌ای به‌عنوان سرویس، با قیمت شیت
for (const e of EDITION_PRODUCTS) {
  LABS_PRODUCTS[e.slug] = {
    slug: e.slug,
    name: e.name,
    licensePrefix: e.licensePrefix,
    plans: [],
    getPlan: () => undefined,
    serviceKey: e.pricingKey,
  };
}

// افزونه‌های تک‌نسخه‌ای که به‌صورت سرویس نصب فروخته می‌شوند (plugin-catalog.ts)
for (const c of CATALOG_PLUGINS) {
  LABS_PRODUCTS[c.slug] = {
    slug: c.slug,
    name: c.name,
    licensePrefix: c.licensePrefix,
    plans: [],
    getPlan: () => undefined,
    ...(c.pricingKey ? { serviceKey: c.pricingKey } : {}),
  };
}

/** کاتالوگ قیمت همهٔ محصولات (صفحهٔ /fa/pricing/): فقط برای فرم درخواست و آمار */
LABS_PRODUCTS['labs-catalog'] = {
  slug: 'labs-catalog',
  name: 'Parsian Interactive Labs — catalogue',
  licensePrefix: 'PIL',
  plans: [],
  getPlan: () => undefined,
};

export function getLabsProduct(slug: string): LabsProduct | undefined {
  return LABS_PRODUCTS[slug];
}

/** Basic/Pro of a setup-service product, priced from the sheet (same numbers as its page). */
function servicePlan(product: LabsProduct, planId: string): Plan | undefined {
  if (!product.serviceKey || (planId !== 'basic' && planId !== 'pro')) return undefined;
  const sheet = getLabsPricing(product.serviceKey);
  const pro = planId === 'pro';
  return {
    id: planId,
    name: pro ? 'حرفه‌ای' : 'پایه',
    nameEn: pro ? 'Pro' : 'Basic',
    priceToman: pro ? sheet.pro : sheet.basic,
    tagline: pro ? sheet.scope.pro : sheet.scope.basic,
    features: [],
    cta: '',
    updateMonths: 12,
    supportMonths: 12,
    supportHours: PRICING_TERMS.supportHours[planId],
  };
}

/** Plan of a paid order that is delivered as a setup service rather than a download. */
export function isServicePlan(plan: Plan): boolean {
  return !plan.packageFile;
}

/**
 * Plans that can be paid online: downloadable plans with a package file, and
 * Basic/Pro of setup-service products.
 */
export function getPurchasablePlan(slug: string, planId: string): { product: LabsProduct; plan: Plan } | null {
  const product = getLabsProduct(slug);
  if (!product) return null;
  const plan = product.getPlan(planId) ?? servicePlan(product, planId);
  if (!plan || plan.priceToman <= 0 || plan.priceFrom) return null;
  if (!plan.packageFile && !product.serviceKey) return null;
  return { product, plan };
}
