'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useEffect, useRef, useState } from 'react';
import { CircleAlert, CircleCheck, LoaderCircle, X } from 'lucide-react';
import { getUtm, track } from '@/lib/analytics';
import { SITE } from '@/config/site';
import { OPEN_INQUIRY_EVENT } from './PricingPlans';

const PLATFORMS = ['وردپرس / ووکامرس', 'React / Next.js', 'Shopify', 'سایت اختصاصی دیگر', 'هنوز سایت ندارم'];
const FEATURE_OPTIONS = ['طراحی اختصاصی', 'انیمیشن اختصاصی', 'اتصال به کاتالوگ فعلی', 'اپلیکیشن موبایل', 'چند زبان', 'آمار پیشرفته'];

/** جزئیات اختیاری رویداد OPEN_INQUIRY_EVENT */
export interface InquiryDetail {
  /** مثلاً «Basic، ۴٬۹۰۰٬۰۰۰ تومان»؛ به ابتدای توضیحات درخواست اضافه می‌شود */
  label: string;
  title?: string;
  intro?: string;
}

let inquiryOwner: symbol | null = null;

type Errors = Partial<Record<'fullName' | 'contact' | 'websiteUrl' | 'consent', string>>;

/** فرم درخواست نسخهٔ اختصاصی در دیالوگ بومی (قفل فوکوس و بستن با Escape) */
export default function CustomInquiryForm({
  slug,
  title: titleProp,
  intro: introProp,
}: {
  slug: string;
  title?: string;
  intro?: string;
}) {
  const ct = useCt();
  const title = titleProp ?? ct('درخواست نسخهٔ اختصاصی');
  const intro = introProp ?? ct('نیازت را بگو؛ دامنهٔ کار را بررسی می‌کنیم و پیش‌فاکتور اختصاصی می‌فرستیم.');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState('');
  /** پلنی که از کارت قیمت انتخاب شده؛ عنوان فرم و متن درخواست را مشخص می‌کند */
  const [plan, setPlan] = useState<InquiryDetail | null>(null);

  // several pages mount more than one form; only the first one answers the open event
  const [owner] = useState(() => Symbol('inquiry'));
  useEffect(() => {
    if (inquiryOwner && inquiryOwner !== owner) return;
    inquiryOwner = owner;
    const open = (ev: Event) => {
      setPlan((ev as CustomEvent<InquiryDetail | undefined>).detail ?? null);
      openerRef.current = document.activeElement as HTMLElement | null;
      if (state === 'ok') setState('idle');
      dialogRef.current?.showModal();
      requestAnimationFrame(() => firstRef.current?.focus());
    };
    window.addEventListener(OPEN_INQUIRY_EVENT, open);
    return () => {
      window.removeEventListener(OPEN_INQUIRY_EVENT, open);
      if (inquiryOwner === owner) inquiryOwner = null;
    };
  }, [state, owner]);

  const close = () => dialogRef.current?.close();

  const validate = (fd: FormData): Errors => {
    const e: Errors = {};
    const name = String(fd.get('fullName') ?? '').trim();
    const contact = String(fd.get('contact') ?? '').trim();
    const site = String(fd.get('websiteUrl') ?? '').trim();
    if (name.length < 2) e.fullName = ct('نام را وارد کن.');
    const digits = contact.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, '');
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    if (!isEmail && (digits.length < 10 || digits.length > 13)) e.contact = ct('شمارهٔ موبایل یا ایمیل معتبر وارد کن.');
    if (site && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}/i.test(site)) e.websiteUrl = ct('آدرس سایت درست نیست؛ مثلاً example.com');
    if (!fd.get('consent')) e.consent = ct('برای ارسال، این گزینه را تأیید کن.');
    return e;
  };

  const submit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const errs = validate(fd);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState('sending');
    setServerError('');
    try {
      const res = await fetch('/api/plugins/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product: slug,
          fullName: fd.get('fullName'),
          contact: fd.get('contact'),
          websiteUrl: fd.get('websiteUrl') ?? '',
          platform: fd.get('platform') ?? '',
          features: fd.getAll('features'),
          description: [plan ? ct.t("پلن انتخابی: ${plan.label}", [plan.label]) : '', String(fd.get('description') ?? '')].filter(Boolean).join('\n').slice(0, 3000),
          consent: Boolean(fd.get('consent')),
          company: fd.get('company') ?? '',
          utm: getUtm(),
        }),
      });
      if (!res.ok) {
        setState('error');
        setServerError(
          res.status === 429
            ? ct('چند درخواست پشت‌سرهم ثبت شد. چند دقیقهٔ دیگر دوباره امتحان کن.')
            : res.status === 400
              ? ct('بعضی فیلدها درست پر نشده‌اند. دوباره بررسی کن.')
              : ct('درخواستت ثبت نشد.'),
        );
        return;
      }
      track('custom_inquiry_submitted', { product: slug, platform: String(fd.get('platform') ?? '') });
      setState('ok');
      form.reset();
    } catch {
      setState('error');
      setServerError(ct('اتصال برقرار نشد و درخواستت ثبت نشد.'));
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="lb-dialog"
      aria-labelledby="lb-inq-title"
      onClose={() => openerRef.current?.focus()}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="lb-dialog__head">
        <div>
          <h2 id="lb-inq-title">{plan?.title ?? title}</h2>
          <p>{plan?.intro ?? intro}</p>
        </div>
        <button type="button" className="lb-iconbtn" onClick={close} aria-label={ct("بستن فرم")}>
          <X size={18} />
        </button>
      </div>

      <div className="lb-dialog__body" data-lenis-prevent>
        {state === 'ok' ? (
          <div role="status" style={{ textAlign: 'center', padding: '1.5rem 0.5rem 0.5rem' }}>
            <span className="lb-drawer__done-icon">
              <CircleCheck size={30} aria-hidden />
            </span>
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem', fontWeight: 800 }}>{ct("درخواستت ثبت شد")}</h3>
            <p style={{ color: 'var(--lb-ink-3)', fontSize: '0.92rem' }}>{ct("تیم پارسیان آی‌تی برای بررسی نیازها با تو تماس می‌گیرد.")}</p>
            <button type="button" className="lb-btn lb-btn--ink" style={{ marginTop: '1.25rem' }} onClick={close}>
              {ct("بستن")}
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="lb-form-2">
              <div className="lb-field">
                <label htmlFor="lb-inq-name">{ct("نام کامل")}</label>
                <input ref={firstRef} id="lb-inq-name" name="fullName" className="lb-input" autoComplete="name" aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? 'lb-inq-name-e' : undefined} />
                {errors.fullName && <span id="lb-inq-name-e" className="lb-err">{errors.fullName}</span>}
              </div>
              <div className="lb-field">
                <label htmlFor="lb-inq-contact">{ct("موبایل یا ایمیل")}</label>
                <input id="lb-inq-contact" name="contact" className="lb-input lb-input--ltr" autoComplete="email" inputMode="email" aria-invalid={!!errors.contact} aria-describedby={errors.contact ? 'lb-inq-contact-e' : undefined} />
                {errors.contact && <span id="lb-inq-contact-e" className="lb-err">{errors.contact}</span>}
              </div>
            </div>
            <div className="lb-form-2">
              <div className="lb-field">
                <label htmlFor="lb-inq-site">
                  {ct("آدرس وب‌سایت ")}<span className="lb-opt">{ct("(اختیاری)")}</span>
                </label>
                <input id="lb-inq-site" name="websiteUrl" className="lb-input lb-input--ltr" placeholder="example.com" autoComplete="url" aria-invalid={!!errors.websiteUrl} aria-describedby={errors.websiteUrl ? 'lb-inq-site-e' : undefined} />
                {errors.websiteUrl && <span id="lb-inq-site-e" className="lb-err">{errors.websiteUrl}</span>}
              </div>
              <div className="lb-field">
                <label htmlFor="lb-inq-platform">{ct("پلتفرم سایت")}</label>
                <select id="lb-inq-platform" name="platform" className="lb-input" defaultValue="">
                  <option value="" disabled>
                    {ct("انتخاب کن")}
                  </option>
                  {ct.l(PLATFORMS).map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <fieldset className="lb-field" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend>{ct("قابلیت‌های موردنیاز")}</legend>
              <div className="lb-chips">
                {ct.l(FEATURE_OPTIONS).map((f) => (
                  <label key={f} className="lb-chip">
                    <input type="checkbox" name="features" value={f} />
                    <span>{f}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="lb-field">
              <label htmlFor="lb-inq-desc">
                {ct("توضیحات بیشتر ")}<span className="lb-opt">{ct("(اختیاری)")}</span>
              </label>
              <textarea id="lb-inq-desc" name="description" className="lb-input" maxLength={3000} placeholder={ct("مثلاً تعداد محصولات، زمان‌بندی یا نمونه‌ای که دوست داری.")} />
            </div>
            <div className="lb-hp" aria-hidden>
              <label htmlFor="lb-inq-company">Company</label>
              <input id="lb-inq-company" name="company" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="lb-field">
              <label className="lb-check">
                <input type="checkbox" name="consent" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'lb-inq-consent-e' : undefined} />
                <span>{ct("اطلاعاتم فقط برای پاسخ به همین درخواست استفاده شود. پارسیان آی‌تی آن را به اشخاص دیگر نمی‌دهد.")}</span>
              </label>
              {errors.consent && <span id="lb-inq-consent-e" className="lb-err">{errors.consent}</span>}
            </div>

            <div aria-live="assertive">
              {state === 'error' && (
                <p className="lb-alert lb-alert--error">
                  <CircleAlert size={18} aria-hidden />
                  <span>
                    {serverError}{ct(" می‌توانی مستقیم به")}{' '}
                    <a href={`mailto:${ct.l(SITE).email}`} className="lb-latin" style={{ color: 'inherit', fontWeight: 700 }}>
                      {ct.l(SITE).email}
                    </a>{' '}
                    {ct("ایمیل بزنی یا با")}{' '}
                    <a href={`tel:${ct.l(SITE).phone1.replace(/\s/g, '')}`} className="lb-latin" style={{ color: 'inherit', fontWeight: 700 }}>
                      {ct.l(SITE).phone1}
                    </a>{' '}
                    {ct("تماس بگیری.")}
                  </span>
                </p>
              )}
            </div>

            <button type="submit" className="lb-btn lb-btn--primary lb-btn--block" disabled={state === 'sending'}>
              {state === 'sending' && <LoaderCircle size={18} className="lb-spin" aria-hidden />}
              {state === 'sending' ? ct('در حال ارسال…') : ct('ارسال درخواست')}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
