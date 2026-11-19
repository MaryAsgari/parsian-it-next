import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import {
  PRICING_TERMS as T,
  fa,
  launchOfferOn,
  launchOfferUntilFa,
  launchPriceOf,
  millionFa,
  payablePrice,
  renewalOf,
  tomanFa,
  type LabsPricing,
} from '@/config/products/pricing';
import InlineBuy, { PaymentResult } from './InlineBuy';
import Link from 'next/link';

export interface FreeTier {
  /** set when the free tier is the complete plugin itself (Try-On, Rack): shows a free-vs-paid table */
  fullPluginVersion?: string;
  name?: string;
  tagline: string;
  highlights: string[];
  /** دکمهٔ دانلود یا دریافت (client component) */
  action: ReactNode;
}

interface Props {
  /** slug محصول برای آمار و فرم درخواست */
  product: string;
  productName: string;
  pricing: LabsPricing;
  free: FreeTier;
  basic: string[];
  pro: string[];
  recommended?: 'basic' | 'pro';
  /** وقتی محصول واقعی با دامنهٔ شیت فرق دارد: زیرعنوان کارت‌ها و موارد خارج از قیمت */
  taglines?: Partial<Record<'basic' | 'pro' | 'custom', string>>;
  exceptions?: string;
}

const COMMON = (tier: 'basic' | 'pro') => [
  'مجوز یک دامنه و یک فروشگاه',
  'یک نصب و تنظیم اولیه',
  'سال اول: اصلاح خطا و به‌روزرسانی سازگار',
  `تا ${fa(T.supportHours[tier])} ساعت راهنمایی در سال`,
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="lb-plan__list">
      {items.map((f) => (
        <li key={f}>
          <Check size={16} aria-hidden />
          <span>{f}</span>
        </li>
      ))}
    </ul>
  );
}

export function PaidPrice({ price }: { price: number }) {
  const offer = launchOfferOn();
  return (
    <div className="lb-plan__price lb-plan__price--paid">
      <span className="lb-plan__amount lb-num">{fa(price)}</span>
      <span className="lb-plan__unit">تومان</span>
      {offer && (
        <span className="lb-plan__launch">
          آغاز فروش (تا {launchOfferUntilFa()}): <strong className="lb-num">{tomanFa(launchPriceOf(price))}</strong>
        </span>
      )}
      <span className="lb-plan__renew">تمدید اختیاری از سال دوم: {tomanFa(renewalOf(price))} در سال</span>
    </div>
  );
}

/** کارت‌های قیمت Free / Basic / Pro / Custom برای هر صفحهٔ Labs، با قیمت‌های شیت پارسیان */
export default function LabsPricingSection({ product, pricing: p, free, basic, pro, recommended = 'pro', taglines = {}, exceptions }: Props) {
  const tiers = [
    { id: 'basic' as const, name: 'Basic', fa: 'پایه', price: p.basic, scope: taglines.basic ?? p.scope.basic, items: [...basic, ...COMMON('basic')] },
    { id: 'pro' as const, name: 'Pro', fa: 'حرفه‌ای', price: p.pro, scope: taglines.pro ?? p.scope.pro, items: [...pro, ...COMMON('pro')] },
  ];

  return (
    <>
      <PaymentResult />
      <div className="lb-plans">
        <article className="lb-plan" aria-labelledby={`${product}-plan-free`}>
          <h3 className="lb-plan__name" id={`${product}-plan-free`}>
            {free.name ?? 'رایگان'}
            <small className="lb-latin">Free</small>
          </h3>
          <p className="lb-plan__tagline">{free.tagline}</p>
          <div className="lb-plan__price">
            <span className="lb-plan__amount">رایگان</span>
          </div>
          <List items={free.highlights} />
          {free.action}
        </article>

        {tiers.map((t) => {
          const rec = recommended === t.id;
          return (
            <article key={t.id} className={`lb-plan${rec ? ' lb-plan--rec' : ''}`} aria-labelledby={`${product}-plan-${t.id}`}>
              {rec && <span className="lb-tag lb-tag--plum lb-plan__rec">پیشنهاد پارسیان</span>}
              <h3 className="lb-plan__name" id={`${product}-plan-${t.id}`}>
                {t.fa}
                <small className="lb-latin">{t.name}</small>
              </h3>
              <p className="lb-plan__tagline">{t.scope}</p>
              <PaidPrice price={t.price} />
              <List items={t.items} />
              <InlineBuy
                product={product}
                plan={t.id}
                planName={t.fa}
                payableToman={payablePrice(t.price)}
                variant={rec ? 'primary' : 'ink'}
              />
            </article>
          );
        })}

        <article className="lb-plan" aria-labelledby={`${product}-plan-custom`}>
          <h3 className="lb-plan__name" id={`${product}-plan-custom`}>
            اختصاصی
            <small className="lb-latin">Custom</small>
          </h3>
          <p className="lb-plan__tagline">{taglines.custom ?? p.scope.custom}</p>
          <div className="lb-plan__price lb-plan__price--paid">
            <span className="lb-plan__from">شروع از</span>
            <span className="lb-plan__amount lb-num">{fa(p.customFrom)}</span>
            <span className="lb-plan__unit">تومان</span>
            <span className="lb-plan__renew">
              بازهٔ معمول {millionFa(p.customFrom)} تا {millionFa(p.customTo)} تومان؛ قیمت نهایی پس از برآورد
            </span>
          </div>
          <List
            items={[
              'بررسی نیاز و برآورد واقعی پیش از قرارداد',
              'شرح خدمات مکتوب و معیار پذیرش',
              `پرداخت ${T.customPayments.map((x) => `${fa(x)}٪`).join(' / ')}: شروع، نسخهٔ آزمایشی، تحویل`,
              `${fa(T.customWarrantyDays)} روز رفع نقص در دامنهٔ قرارداد`,
            ]}
          />
          <Link href="/fa/#contact" className="lb-btn lb-btn--block lb-btn--ink">
            گفت‌وگو دربارهٔ نسخهٔ اختصاصی
          </Link>
        </article>
      </div>

      {free.fullPluginVersion ? <FreeVsPaid version={free.fullPluginVersion} pricing={p} /> : null}

      <PricingTerms exceptions={exceptions ?? p.exceptions} />
    </>
  );
}

/** شرایط مشترک قیمت‌ها (شیت «مفروضات») */
export function PricingTerms({ exceptions }: { exceptions: string }) {
  return (
  <details className="lb-terms">
    <summary>شرایط قیمت‌ها، تمدید و پشتیبانی</summary>
    <ul>
      <li>مبالغ به تومان است و مالیات قانونی، در صورت شمول، جدا اضافه می‌شود.</li>
      <li>
        Basic و Pro برای یک دامنه و یک فروشگاه، فارسی و واکنش‌گرا تحویل می‌شوند و یک نصب و تنظیم اولیه دارند. استفاده از نسخهٔ تحویل‌شده
        محدودیت زمانی ندارد؛ انتقال مالکیت کد و فروش مجدد شامل نیست.
      </li>
      <li>
        تمدید اختیاری از سال دوم {fa(T.renewalPercent)}٪ قیمت روز همان نسخه است و به‌روزرسانی و پشتیبانی استاندارد را ادامه می‌دهد.
      </li>
      <li>
        پشتیبانی: Basic تا {fa(T.supportHours.basic)} و Pro تا {fa(T.supportHours.pro)} ساعت راهنمایی در سال، پاسخ اولیه تا ۲ روز کاری.
        خارج از سهمیه ساعتی {tomanFa(T.extraSupportHour)}، یا بستهٔ {fa(T.extraSupportPack.hours)} ساعته {tomanFa(T.extraSupportPack.price)} با
        اعتبار {fa(T.extraSupportPack.months)} ماه.
      </li>
      {launchOfferOn() && (
        <li>
          تخفیف آغاز فروش {fa(T.launchDiscountPercent)}٪ فقط برای Basic و Pro، تا {launchOfferUntilFa()} یا ۱۰ لایسنس نخست هر محصول،
          هرکدام زودتر. همین مبلغ در صفحهٔ پرداخت هم حساب می‌شود و با تخفیف همکار یا حجمی جمع نمی‌شود.
        </li>
      )}
      <li>
        هزینهٔ API، سرویس‌های ابری و میزبانی جداست و ترجیحاً مستقیم به ارائه‌دهنده پرداخت می‌شود؛ اگر پارسیان پرداخت کند، مصرف واقعی مستند به
        اضافهٔ {fa(T.apiManagementFeePercent)}٪ کارمزد مدیریت با تأیید قبلی.
      </li>
      <li>
        نسخهٔ اختصاصی: نگهداری سالانه از {fa(T.customMaintenancePercent)}٪ مبلغ روز پروژه؛ API و قابلیت جدید جدا.
      </li>
      <li>خارج از قیمت این محصول: {exceptions}</li>
    </ul>
  </details>
  );
}

/**
 * When the free tier is the full plugin, say plainly what the paid tiers add: the code is the same,
 * the difference is setup, scope, updates and support (from the price sheet), not hidden features.
 */
function FreeVsPaid({ version, pricing: p }: { version: string; pricing: LabsPricing }) {
  const rows: [string, string, string, string, string][] = [
    ['افزونه', `کامل، نسخهٔ ${version}`, 'همان افزونه', 'همان افزونه', 'نسخهٔ توسعه‌یافتهٔ اختصاصی'],
    ['نصب و تنظیم', 'با خودت', 'یک نصب و تنظیم اولیه توسط ما', 'یک نصب و تنظیم اولیه توسط ما', 'طبق شرح خدمات'],
    ['دامنهٔ راه‌اندازی', '—', p.scope.basic, p.scope.pro, p.scope.custom],
    ['اصلاح خطا و به‌روزرسانی', 'نسخهٔ فعلی، بدون تعهد', 'سال اول', 'سال اول', `${fa(T.customWarrantyDays)} روز رفع نقص، سپس نگهداری`],
    ['راهنمایی و پشتیبانی', '—', `تا ${fa(T.supportHours.basic)} ساعت در سال`, `تا ${fa(T.supportHours.pro)} ساعت در سال`, 'طبق قرارداد'],
  ];
  return (
    <div className="lb-fvp">
      <h3 className="lb-fvp__title">رایگان یا پولی؟</h3>
      <p className="lb-fvp__lead">
        افزونهٔ رایگان کامل است و چیزی از آن کم نشده. نسخه‌های پولی همان افزونه را با راه‌اندازی، تنظیم برای فروشگاه تو، به‌روزرسانی و
        پشتیبانی تحویل می‌دهند.
      </p>
      <div className="lb-table-wrap" data-lenis-prevent role="region" aria-label="مقایسهٔ نسخهٔ رایگان و پولی" tabIndex={0}>
        <table className="lb-table">
          <thead>
            <tr>
              <th scope="col">موضوع</th>
              <th scope="col">رایگان</th>
              <th scope="col">پایه</th>
              <th scope="col" className="lb-col-rec">حرفه‌ای</th>
              <th scope="col">اختصاصی</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, ...cells]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {cells.map((c, i) => (
                  <td key={i} className={i === 2 ? 'lb-col-rec' : undefined}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
