'use client';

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

type Errors = Partial<Record<'fullName' | 'contact' | 'websiteUrl' | 'consent', string>>;

/** فرم درخواست نسخهٔ اختصاصی در دیالوگ بومی (قفل فوکوس و بستن با Escape) */
export default function CustomInquiryForm({
  slug,
  title = 'درخواست نسخهٔ اختصاصی',
  intro = 'نیازت را بگو؛ دامنهٔ کار را بررسی می‌کنیم و پیش‌فاکتور اختصاصی می‌فرستیم.',
}: {
  slug: string;
  title?: string;
  intro?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState('');
  /** پلنی که از کارت قیمت انتخاب شده؛ عنوان فرم و متن درخواست را مشخص می‌کند */
  const [plan, setPlan] = useState<InquiryDetail | null>(null);

  useEffect(() => {
    const open = (ev: Event) => {
      setPlan((ev as CustomEvent<InquiryDetail | undefined>).detail ?? null);
      openerRef.current = document.activeElement as HTMLElement | null;
      if (state === 'ok') setState('idle');
      dialogRef.current?.showModal();
      requestAnimationFrame(() => firstRef.current?.focus());
    };
    window.addEventListener(OPEN_INQUIRY_EVENT, open);
    return () => window.removeEventListener(OPEN_INQUIRY_EVENT, open);
  }, [state]);

  const close = () => dialogRef.current?.close();

  const validate = (fd: FormData): Errors => {
    const e: Errors = {};
    const name = String(fd.get('fullName') ?? '').trim();
    const contact = String(fd.get('contact') ?? '').trim();
    const site = String(fd.get('websiteUrl') ?? '').trim();
    if (name.length < 2) e.fullName = 'نام را وارد کن.';
    const digits = contact.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, '');
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    if (!isEmail && (digits.length < 10 || digits.length > 13)) e.contact = 'شمارهٔ موبایل یا ایمیل معتبر وارد کن.';
    if (site && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}/i.test(site)) e.websiteUrl = 'آدرس سایت درست نیست؛ مثلاً example.com';
    if (!fd.get('consent')) e.consent = 'برای ارسال، این گزینه را تأیید کن.';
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
          description: [plan ? `پلن انتخابی: ${plan.label}` : '', String(fd.get('description') ?? '')].filter(Boolean).join('\n').slice(0, 3000),
          consent: Boolean(fd.get('consent')),
          company: fd.get('company') ?? '',
          utm: getUtm(),
        }),
      });
      if (!res.ok) {
        setState('error');
        setServerError(
          res.status === 429
            ? 'چند درخواست پشت‌سرهم ثبت شد. چند دقیقهٔ دیگر دوباره امتحان کن.'
            : res.status === 400
              ? 'بعضی فیلدها درست پر نشده‌اند. دوباره بررسی کن.'
              : 'درخواستت ثبت نشد.',
        );
        return;
      }
      track('custom_inquiry_submitted', { product: slug, platform: String(fd.get('platform') ?? '') });
      setState('ok');
      form.reset();
    } catch {
      setState('error');
      setServerError('اتصال برقرار نشد و درخواستت ثبت نشد.');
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
        <button type="button" className="lb-iconbtn" onClick={close} aria-label="بستن فرم">
          <X size={18} />
        </button>
      </div>

      <div className="lb-dialog__body" data-lenis-prevent>
        {state === 'ok' ? (
          <div role="status" style={{ textAlign: 'center', padding: '1.5rem 0.5rem 0.5rem' }}>
            <span className="lb-drawer__done-icon">
              <CircleCheck size={30} aria-hidden />
            </span>
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem', fontWeight: 800 }}>درخواستت ثبت شد</h3>
            <p style={{ color: 'var(--lb-ink-3)', fontSize: '0.92rem' }}>تیم پارسیان آی‌تی برای بررسی نیازها با تو تماس می‌گیرد.</p>
            <button type="button" className="lb-btn lb-btn--ink" style={{ marginTop: '1.25rem' }} onClick={close}>
              بستن
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="lb-form-2">
              <div className="lb-field">
                <label htmlFor="lb-inq-name">نام کامل</label>
                <input ref={firstRef} id="lb-inq-name" name="fullName" className="lb-input" autoComplete="name" aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? 'lb-inq-name-e' : undefined} />
                {errors.fullName && <span id="lb-inq-name-e" className="lb-err">{errors.fullName}</span>}
              </div>
              <div className="lb-field">
                <label htmlFor="lb-inq-contact">موبایل یا ایمیل</label>
                <input id="lb-inq-contact" name="contact" className="lb-input lb-input--ltr" autoComplete="email" inputMode="email" aria-invalid={!!errors.contact} aria-describedby={errors.contact ? 'lb-inq-contact-e' : undefined} />
                {errors.contact && <span id="lb-inq-contact-e" className="lb-err">{errors.contact}</span>}
              </div>
            </div>
            <div className="lb-form-2">
              <div className="lb-field">
                <label htmlFor="lb-inq-site">
                  آدرس وب‌سایت <span className="lb-opt">(اختیاری)</span>
                </label>
                <input id="lb-inq-site" name="websiteUrl" className="lb-input lb-input--ltr" placeholder="example.com" autoComplete="url" aria-invalid={!!errors.websiteUrl} aria-describedby={errors.websiteUrl ? 'lb-inq-site-e' : undefined} />
                {errors.websiteUrl && <span id="lb-inq-site-e" className="lb-err">{errors.websiteUrl}</span>}
              </div>
              <div className="lb-field">
                <label htmlFor="lb-inq-platform">پلتفرم سایت</label>
                <select id="lb-inq-platform" name="platform" className="lb-input" defaultValue="">
                  <option value="" disabled>
                    انتخاب کن
                  </option>
                  {PLATFORMS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <fieldset className="lb-field" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend>قابلیت‌های موردنیاز</legend>
              <div className="lb-chips">
                {FEATURE_OPTIONS.map((f) => (
                  <label key={f} className="lb-chip">
                    <input type="checkbox" name="features" value={f} />
                    <span>{f}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="lb-field">
              <label htmlFor="lb-inq-desc">
                توضیحات بیشتر <span className="lb-opt">(اختیاری)</span>
              </label>
              <textarea id="lb-inq-desc" name="description" className="lb-input" maxLength={3000} placeholder="مثلاً تعداد محصولات، زمان‌بندی یا نمونه‌ای که دوست داری." />
            </div>
            <div className="lb-hp" aria-hidden>
              <label htmlFor="lb-inq-company">Company</label>
              <input id="lb-inq-company" name="company" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="lb-field">
              <label className="lb-check">
                <input type="checkbox" name="consent" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'lb-inq-consent-e' : undefined} />
                <span>اطلاعاتم فقط برای پاسخ به همین درخواست استفاده شود. پارسیان آی‌تی آن را به اشخاص دیگر نمی‌دهد.</span>
              </label>
              {errors.consent && <span id="lb-inq-consent-e" className="lb-err">{errors.consent}</span>}
            </div>

            <div aria-live="assertive">
              {state === 'error' && (
                <p className="lb-alert lb-alert--error">
                  <CircleAlert size={18} aria-hidden />
                  <span>
                    {serverError} می‌توانی مستقیم به{' '}
                    <a href={`mailto:${SITE.email}`} className="lb-latin" style={{ color: 'inherit', fontWeight: 700 }}>
                      {SITE.email}
                    </a>{' '}
                    ایمیل بزنی یا با{' '}
                    <a href={`tel:${SITE.phone1.replace(/\s/g, '')}`} className="lb-latin" style={{ color: 'inherit', fontWeight: 700 }}>
                      {SITE.phone1}
                    </a>{' '}
                    تماس بگیری.
                  </span>
                </p>
              )}
            </div>

            <button type="submit" className="lb-btn lb-btn--primary lb-btn--block" disabled={state === 'sending'}>
              {state === 'sending' && <LoaderCircle size={18} className="lb-spin" aria-hidden />}
              {state === 'sending' ? 'در حال ارسال…' : 'ارسال درخواست'}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
