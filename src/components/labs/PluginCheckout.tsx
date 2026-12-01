'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useEffect, useState } from 'react';
import { ArrowRight, CircleAlert, LoaderCircle, Lock } from 'lucide-react';
import { captureUtm, getUtm, track } from '@/lib/analytics';
import { waUrl } from '@/lib/whatsapp';

interface Props {
  product: { slug: string; name: string; path: string };
  plan: { id: string; name: string; nameEn: string; priceToman: number; features: string[]; updateMonths: number; supportMonths: number; supportHours?: number; listPriceToman?: number; discountPercent?: number };
  paymentFailed: boolean;
  paymentConfigured: boolean;
  /** false until online purchase is switched on (PLUGIN_CHECKOUT_ENABLED) */
  checkoutOpen?: boolean;
}

type Field = 'name' | 'email' | 'mobile' | 'site' | 'terms';

const toLatinDigits = (s: string) => s.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

/** فرم پرداخت پلن‌های پولی — قابل استفاده برای همهٔ محصولات Labs */
export default function PluginCheckout({ product, plan, paymentFailed, paymentConfigured, checkoutOpen = true }: Props) {
  const ct = useCt();
  const [values, setValues] = useState({ name: '', email: '', mobile: '', site: '', terms: false });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    captureUtm();
  }, []);

  const set = (k: Field, v: string | boolean) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<Field, string>> = {};
    if (values.name.trim().length < 2) e.name = ct('نام و نام خانوادگی را وارد کن.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) e.email = ct('ایمیل معتبر وارد کن؛ لینک دانلود به این ایمیل فرستاده می‌شود.');
    const m = toLatinDigits(values.mobile).replace(/\D/g, '');
    if (m.length < 10 || m.length > 13) e.mobile = ct('شمارهٔ موبایل معتبر وارد کن؛ مثلاً ۰۹۱۲۱۲۳۴۵۶۷');
    if (values.site.trim() && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}/i.test(values.site.trim())) e.site = ct('دامنه درست نیست؛ مثلاً mystore.ir');
    if (!values.terms) e.terms = ct('برای ادامه، شرایط مجوز را بپذیر.');
    return e;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!checkoutOpen) {
      window.open(waUrl(`سلام، می‌خواهم پلن ${plan.id} ${product.name} را خریداری کنم.\nقیمت: ${fa(plan.priceToman)} تومان`), '_blank', 'noopener');
      return;
    }
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`lb-co-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setState('loading');
    setServerError('');
    track('checkout_started', { plan: plan.id, value: plan.priceToman });
    try {
      const res = await fetch('/api/plugins/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product: product.slug,
          plan: plan.id,
          name: values.name,
          email: values.email,
          mobile: toLatinDigits(values.mobile),
          site: values.site,
          utm: getUtm(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.paymentUrl) {
        setState('error');
        setServerError(
          res.status === 503
            ? ct('درگاه پرداخت هنوز فعال نشده است. لطفاً بعداً تلاش کن یا با ما تماس بگیر.')
            : res.status === 429
              ? ct('تعداد تلاش‌ها زیاد بود. چند دقیقهٔ دیگر دوباره امتحان کن.')
              : res.status === 400
                ? ct('اطلاعات وارد‌شده کامل نیست. فیلدها را بررسی کن.')
                : ct('اتصال به درگاه پرداخت برقرار نشد. چند لحظهٔ دیگر دوباره امتحان کن.'),
        );
        return;
      }
      window.location.href = data.paymentUrl;
    } catch {
      setState('error');
      setServerError(ct('اتصال اینترنت برقرار نیست. دوباره امتحان کن.'));
    }
  };

  const fa = (n: number) => n.toLocaleString(ct.num);

  return (
    <>
      <a href={`${product.path}#pricing`} className="lb-back">
        <ArrowRight size={16} aria-hidden />
        {ct("بازگشت به مقایسهٔ نسخه‌ها")}
      </a>

      {paymentFailed && (
        <p className="lb-alert lb-alert--error" role="alert" style={{ marginBottom: '1.5rem' }}>
          <CircleAlert size={18} aria-hidden />
          {ct("پرداخت انجام نشد یا تأیید نشد. اگر مبلغی از حسابت کم شده، طبق قوانین شاپرک حداکثر تا ۷۲ ساعت برمی‌گردد. می‌توانی دوباره پرداخت کنی.")}
        </p>
      )}

      <div className="lb-co">
        <aside className="lb-co__summary" aria-labelledby="lb-co-sum">
          <span className="lb-pill">
            <span className="lb-dot" aria-hidden />
            <span className="lb-latin">{product.name}</span>
          </span>
          <h1 className="lb-h2" id="lb-co-sum" style={{ marginTop: '1rem', fontSize: 'clamp(1.5rem,3vw,2rem)' }}>
            {ct("نسخهٔ ")}{plan.name}
          </h1>
          <div style={{ marginTop: '1.25rem' }}>
            {plan.listPriceToman && plan.listPriceToman > plan.priceToman ? (
              <div className="lb-co__row">
                <span>{ct("قیمت نسخه")}</span>
                <s className="lb-num" style={{ color: 'var(--lb-ink-3)' }}>{fa(plan.listPriceToman)}{ct(" تومان")}</s>
              </div>
            ) : null}
            {plan.discountPercent ? (
              <div className="lb-co__row">
                <span>{ct("تخفیف آغاز فروش")}</span>
                <strong className="lb-num" style={{ color: 'var(--lb-teal-ink)' }}>{fa(plan.discountPercent)}{ct("٪")}</strong>
              </div>
            ) : null}
            <div className="lb-co__row">
              <span>{ct("مبلغ قابل پرداخت")}</span>
              <strong className="lb-num">{fa(plan.priceToman)}{ct(" تومان")}</strong>
            </div>
            <div className="lb-co__row">
              <span>{ct("مجوز")}</span>
              <strong>{ct("یک وب‌سایت")}</strong>
            </div>
            <div className="lb-co__row">
              <span>{ct("به‌روزرسانی")}</span>
              <strong className="lb-num">{fa(plan.updateMonths)}{ct(" ماه")}</strong>
            </div>
            <div className="lb-co__row">
              <span>{ct("پشتیبانی")}</span>
              <strong className="lb-num">
                {fa(plan.supportMonths)}{ct(" ماه")}{plan.supportHours ? ct.t("، تا ${fa(plan.supportHours)} ساعت راهنمایی", [fa(plan.supportHours)]) : ''}
              </strong>
            </div>
          </div>
          <ul className="lb-plan__list" style={{ marginBottom: 0 }}>
            {plan.features.slice(0, 6).map((f) => (
              <li key={f}>
                <span aria-hidden style={{ color: 'var(--lb-teal-ink)' }}>✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </aside>

        <form className="lb-co__form" onSubmit={submit} noValidate aria-labelledby="lb-co-form-title">
          <h2 id="lb-co-form-title" style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>
            {ct("مشخصات خریدار")}
          </h2>
          <p style={{ fontSize: '0.86rem', color: 'var(--lb-ink-3)', marginTop: '-0.5rem' }}>
            {ct("بعد از پرداخت، لینک دانلود و کلید مجوز همین‌جا نمایش داده و به ایمیلت فرستاده می‌شود.")}
          </p>

          {(
            [
              { k: 'name', label: ct('نام و نام خانوادگی'), type: 'text', auto: 'name', ltr: false },
              { k: 'email', label: ct('ایمیل'), type: 'email', auto: 'email', ltr: true },
              { k: 'mobile', label: ct('موبایل'), type: 'tel', auto: 'tel', ltr: true, ph: '09121234567' },
              { k: 'site', label: ct('دامنهٔ سایتی که افزونه روی آن نصب می‌شود'), type: 'text', auto: 'url', ltr: true, ph: 'mystore.ir', optional: true },
            ] as const
          ).map((f) => (
            <div className="lb-field" key={f.k}>
              <label htmlFor={`lb-co-${f.k}`}>
                {f.label} {'optional' in f && f.optional && <span className="lb-opt">{ct("(اختیاری، بعداً هم قابل ثبت است)")}</span>}
              </label>
              <input
                id={`lb-co-${f.k}`}
                className={`lb-input${f.ltr ? ' lb-input--ltr' : ''}`}
                type={f.type}
                autoComplete={f.auto}
                inputMode={f.k === 'mobile' ? 'tel' : f.k === 'email' ? 'email' : undefined}
                placeholder={'ph' in f ? f.ph : undefined}
                value={values[f.k]}
                onChange={(e) => set(f.k, e.target.value)}
                aria-invalid={!!errors[f.k]}
                aria-describedby={errors[f.k] ? `lb-co-${f.k}-e` : undefined}
              />
              {errors[f.k] && (
                <span className="lb-err" id={`lb-co-${f.k}-e`}>
                  {errors[f.k]}
                </span>
              )}
            </div>
          ))}

          <div className="lb-field">
            <label className="lb-check">
              <input id="lb-co-terms" type="checkbox" checked={values.terms} onChange={(e) => set('terms', e.target.checked)} aria-invalid={!!errors.terms} aria-describedby={errors.terms ? 'lb-co-terms-e' : undefined} />
              <span>
                {ct("می‌دانم مجوز برای یک وب‌سایت است و به‌روزرسانی و پشتیبانی پس از پایان دورهٔ نسخه، با تمدید ادامه پیدا می‌کند.")}
              </span>
            </label>
            {errors.terms && (
              <span className="lb-err" id="lb-co-terms-e">
                {errors.terms}
              </span>
            )}
          </div>

          <div aria-live="assertive">
            {!checkoutOpen && (
              <p className="lb-alert lb-alert--info">
                <CircleAlert size={18} aria-hidden />
                <span>
                  {ct("پرداخت آنلاین این نسخه به‌زودی فعال می‌شود. تا آن زمان درخواست خرید را ثبت کن؛ برای پرداخت و تحویل با تو تماس می‌گیریم.")}
                </span>
              </p>
            )}
            {checkoutOpen && !paymentConfigured && (
              <p className="lb-alert lb-alert--info">
                <CircleAlert size={18} aria-hidden />
                {ct("درگاه پرداخت در این محیط تنظیم نشده است.")}
              </p>
            )}
            {state === 'error' && (
              <p className="lb-alert lb-alert--error">
                <CircleAlert size={18} aria-hidden />
                {serverError}
              </p>
            )}
          </div>

          {checkoutOpen ? (
            <button type="submit" className="lb-btn lb-btn--primary lb-btn--block" disabled={state === 'loading'}>
              {state === 'loading' ? <LoaderCircle size={18} className="lb-spin" aria-hidden /> : <Lock size={16} aria-hidden />}
              {state === 'loading' ? ct('در حال انتقال به درگاه…') : ct.t("پرداخت ${fa(plan.priceToman)} تومان", [fa(plan.priceToman)])}
            </button>
          ) : (
            <a href={`${product.path}#pricing`} className="lb-btn lb-btn--primary lb-btn--block">
              {ct("ثبت درخواست خرید")}
            </a>
          )}
        </form>
      </div>
    </>
  );
}
