import { ct } from '@/lib/content-i18n/server';
import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import {
  PRICING_TERMS as T,
  fa as faFa,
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
import CustomInquiryForm from './shoppable-reels/CustomInquiryForm';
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

/** Persian digits on fa, Western digits on en/ar */
const fa = (n: number) => (ct.isFa ? faFa(n) : n.toLocaleString(ct.num));

const COMMON = (tier: 'basic' | 'pro') => [
  ct('مجوز یک دامنه و یک فروشگاه'),
  ct('یک نصب و تنظیم اولیه'),
  ct('سال اول: اصلاح خطا و به‌روزرسانی سازگار'),
  ct.t("تا ${fa(T.supportHours[tier])} ساعت راهنمایی در سال", [fa(T.supportHours[tier])]),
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
  if (!ct.isFa) {
    return (
      <div className="lb-plan__price">
        <span className="lb-plan__ask">{ct('قیمت را با پیام می‌گوییم')}</span>
      </div>
    );
  }
  const offer = launchOfferOn();
  return (
    <div className="lb-plan__price lb-plan__price--paid">
      <span className="lb-plan__amount lb-num">{fa(price)}</span>
      <span className="lb-plan__unit">{ct("تومان")}</span>
      {offer && (
        <span className="lb-plan__launch">
          {ct("آغاز فروش (تا ")}{launchOfferUntilFa()}): <strong className="lb-num">{ct.l(tomanFa(launchPriceOf(price)))}</strong>
        </span>
      )}
      <span className="lb-plan__renew">{ct("تمدید اختیاری از سال دوم: ")}{ct.l(tomanFa(renewalOf(price)))}{ct(" در سال")}</span>
    </div>
  );
}

/** کارت‌های قیمت Free / Basic / Pro / Custom برای هر صفحهٔ Labs، با قیمت‌های شیت پارسیان */
export default function LabsPricingSection({ product, pricing: p, free, basic, pro, recommended = 'pro', taglines = {}, exceptions }: Props) {
  p = ct.l(p);
  taglines = ct.l(taglines);
  if (exceptions) exceptions = ct.l(exceptions);
  const tiers = [
    { id: 'basic' as const, name: 'Basic', fa: ct('پایه'), price: p.basic, scope: taglines.basic ?? p.scope.basic, items: [...basic, ...ct.l(COMMON)('basic')] },
    { id: 'pro' as const, name: 'Pro', fa: ct('حرفه‌ای'), price: p.pro, scope: taglines.pro ?? p.scope.pro, items: [...pro, ...ct.l(COMMON)('pro')] },
  ];

  return (
    <>
      <PaymentResult />
      <div className="lb-plans">
        <article className="lb-plan" aria-labelledby={`${product}-plan-free`}>
          <h3 className="lb-plan__name" id={`${product}-plan-free`}>
            {free.name ?? ct('رایگان')}
            <small className="lb-latin">Free</small>
          </h3>
          <p className="lb-plan__tagline">{free.tagline}</p>
          <div className="lb-plan__price">
            <span className="lb-plan__amount">{ct("رایگان")}</span>
          </div>
          <List items={free.highlights} />
          {free.action}
        </article>

        {tiers.map((t) => {
          const rec = recommended === t.id;
          return (
            <article key={t.id} className={`lb-plan${rec ? ' lb-plan--rec' : ''}`} aria-labelledby={`${product}-plan-${t.id}`}>
              {rec && <span className="lb-tag lb-tag--plum lb-plan__rec">{ct("پیشنهاد پارسیان")}</span>}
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
            {ct("اختصاصی")}
            <small className="lb-latin">Custom</small>
          </h3>
          <p className="lb-plan__tagline">{taglines.custom ?? p.scope.custom}</p>
          {ct.isFa ? (
          <div className="lb-plan__price lb-plan__price--paid">
            <span className="lb-plan__from">{ct("شروع از")}</span>
            <span className="lb-plan__amount lb-num">{fa(p.customFrom)}</span>
            <span className="lb-plan__unit">{ct("تومان")}</span>
            <span className="lb-plan__renew">
              {ct("بازهٔ معمول ")}{ct.l(millionFa(p.customFrom))}{ct(" تا ")}{ct.l(millionFa(p.customTo))}{ct(" تومان؛ قیمت نهایی پس از برآورد")}
            </span>
          </div>
          ) : (
            <div className="lb-plan__price">
              <span className="lb-plan__ask">{ct('قیمت را با پیام می‌گوییم')}</span>
            </div>
          )}
          <List
            items={[
              ct('بررسی نیاز و برآورد واقعی پیش از قرارداد'),
              ct('شرح خدمات مکتوب و معیار پذیرش'),
              ...(ct.isFa ? [`پرداخت ${T.customPayments.map((x) => `${fa(x)}٪`).join(' / ')}: شروع، نسخهٔ آزمایشی، تحویل`] : []),
              ct.t("${fa(T.customWarrantyDays)} روز رفع نقص در دامنهٔ قرارداد", [fa(T.customWarrantyDays)]),
            ]}
          />
          <Link href={ct("/fa/#contact")} className="lb-btn lb-btn--block lb-btn--ink">
            {ct("گفت‌وگو دربارهٔ نسخهٔ اختصاصی")}
          </Link>
        </article>
      </div>

      {!ct.isFa ? (
        <>
          <p className="lb-terms__intl">{ct('قیمت و خرید برای مشتریان بین‌المللی با پیام اعلام می‌شود.')}</p>
          <CustomInquiryForm slug={product} />
        </>
      ) : null}

      {free.fullPluginVersion ? <FreeVsPaid version={free.fullPluginVersion} pricing={p} /> : null}

      <PricingTerms exceptions={exceptions ?? p.exceptions} />
    </>
  );
}

/** شرایط مشترک قیمت‌ها (شیت «مفروضات») */
export function PricingTerms({ exceptions }: { exceptions: string }) {
  exceptions = ct.l(exceptions);
  if (!ct.isFa) {
    return (
      <details className="lb-terms">
        <summary>{ct("شرایط قیمت‌ها، تمدید و پشتیبانی")}</summary>
        <ul>
          <li>{ct('قیمت و خرید برای مشتریان بین‌المللی با پیام اعلام می‌شود.')}</li>
          <li>{ct("هزینهٔ API، سرویس‌های ابری و میزبانی جداست و ترجیحاً مستقیم به ارائه‌دهنده پرداخت می‌شود؛ اگر پارسیان پرداخت کند، مصرف واقعی مستند به اضافهٔ ")}{fa(T.apiManagementFeePercent)}{ct("٪ کارمزد مدیریت با تأیید قبلی.")}</li>
          <li>{ct("خارج از قیمت این محصول: ")}{exceptions}</li>
        </ul>
      </details>
    );
  }
  return (
  <details className="lb-terms">
    <summary>{ct("شرایط قیمت‌ها، تمدید و پشتیبانی")}</summary>
    <ul>
      <li>{ct("مبالغ به تومان است و مالیات قانونی، در صورت شمول، جدا اضافه می‌شود.")}</li>
      <li>
        {ct("Basic و Pro برای یک دامنه و یک فروشگاه، فارسی و واکنش‌گرا تحویل می‌شوند و یک نصب و تنظیم اولیه دارند. استفاده از نسخهٔ تحویل‌شده محدودیت زمانی ندارد؛ انتقال مالکیت کد و فروش مجدد شامل نیست.")}
      </li>
      <li>
        {ct("تمدید اختیاری از سال دوم ")}{fa(ct.l(T).renewalPercent)}{ct("٪ قیمت روز همان نسخه است و به‌روزرسانی و پشتیبانی استاندارد را ادامه می‌دهد.")}
      </li>
      <li>
        {ct("پشتیبانی: Basic تا ")}{fa(ct.l(T).supportHours.basic)}{ct(" و Pro تا ")}{fa(ct.l(T).supportHours.pro)}{ct(" ساعت راهنمایی در سال، پاسخ اولیه تا ۲ روز کاری. خارج از سهمیه ساعتی ")}{ct.l(tomanFa(ct.l(T).extraSupportHour))}{ct("، یا بستهٔ ")}{fa(ct.l(T).extraSupportPack.hours)}{ct(" ساعته ")}{ct.l(tomanFa(ct.l(T).extraSupportPack.price))}{ct(" با اعتبار ")}{fa(ct.l(T).extraSupportPack.months)}{ct(" ماه.")}
      </li>
      {launchOfferOn() && (
        <li>
          {ct("تخفیف آغاز فروش ")}{fa(ct.l(T).launchDiscountPercent)}{ct("٪ فقط برای Basic و Pro، تا ")}{launchOfferUntilFa()}{ct(" یا ۱۰ لایسنس نخست هر محصول، هرکدام زودتر. همین مبلغ در صفحهٔ پرداخت هم حساب می‌شود و با تخفیف همکار یا حجمی جمع نمی‌شود.")}
        </li>
      )}
      <li>
        {ct("هزینهٔ API، سرویس‌های ابری و میزبانی جداست و ترجیحاً مستقیم به ارائه‌دهنده پرداخت می‌شود؛ اگر پارسیان پرداخت کند، مصرف واقعی مستند به اضافهٔ ")}{fa(ct.l(T).apiManagementFeePercent)}{ct("٪ کارمزد مدیریت با تأیید قبلی.")}
      </li>
      <li>
        {ct("نسخهٔ اختصاصی: نگهداری سالانه از ")}{fa(ct.l(T).customMaintenancePercent)}{ct("٪ مبلغ روز پروژه؛ API و قابلیت جدید جدا.")}
      </li>
      <li>{ct("خارج از قیمت این محصول: ")}{exceptions}</li>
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
    [ct('افزونه'), ct.t("کامل، نسخهٔ ${version}", [version]), ct('همان افزونه'), ct('همان افزونه'), ct('نسخهٔ توسعه‌یافتهٔ اختصاصی')],
    [ct('نصب و تنظیم'), ct('با خودت'), ct('یک نصب و تنظیم اولیه توسط ما'), ct('یک نصب و تنظیم اولیه توسط ما'), ct('طبق شرح خدمات')],
    [ct('دامنهٔ راه‌اندازی'), '—', p.scope.basic, p.scope.pro, p.scope.custom],
    [ct('اصلاح خطا و به‌روزرسانی'), ct('نسخهٔ فعلی، بدون تعهد'), ct('سال اول'), ct('سال اول'), ct.t("${fa(T.customWarrantyDays)} روز رفع نقص، سپس نگهداری", [fa(T.customWarrantyDays)])],
    [ct('راهنمایی و پشتیبانی'), '—', ct.t("تا ${fa(T.supportHours.basic)} ساعت در سال", [fa(T.supportHours.basic)]), ct.t("تا ${fa(T.supportHours.pro)} ساعت در سال", [fa(T.supportHours.pro)]), ct('طبق قرارداد')],
  ];
  return (
    <div className="lb-fvp">
      <h3 className="lb-fvp__title">{ct("رایگان یا پولی؟")}</h3>
      <p className="lb-fvp__lead">
        {ct("افزونهٔ رایگان کامل است و چیزی از آن کم نشده. نسخه‌های پولی همان افزونه را با راه‌اندازی، تنظیم برای فروشگاه تو، به‌روزرسانی و پشتیبانی تحویل می‌دهند.")}
      </p>
      <div className="lb-table-wrap" data-lenis-prevent role="region" aria-label={ct("مقایسهٔ نسخهٔ رایگان و پولی")} tabIndex={0}>
        <table className="lb-table">
          <thead>
            <tr>
              <th scope="col">{ct("موضوع")}</th>
              <th scope="col">{ct("رایگان")}</th>
              <th scope="col">{ct("پایه")}</th>
              <th scope="col" className="lb-col-rec">{ct("حرفه‌ای")}</th>
              <th scope="col">{ct("اختصاصی")}</th>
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
