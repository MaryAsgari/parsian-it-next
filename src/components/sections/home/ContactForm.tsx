'use client';

import { useId, useRef, useState } from 'react';
import { SITE } from '@/config/site';
import { cn } from '@/lib/utils';
import { track } from '@/lib/analytics';
import type { Locale } from '@/lib/i18n';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
  serviceOptions: string[];
}

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Errors = Partial<Record<'name' | 'contact', string>>;

const EMPTY = { name: '', contact: '', service: '', message: '', website: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Persian/Arabic digits to Latin, then keep a leading + and digits only. */
const normalizePhone = (v: string) =>
  v
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/(?!^\+)[^\d]/g, '');
const isPhone = (v: string) => /^\+?\d{8,15}$/.test(normalizePhone(v.trim()));

const COPY: Record<Locale, { contact: string; contactHint: string; contactInvalid: string; service: string; message: string; send: string; sentBody: string; or: string; whatsapp: string; call: string }> = {
  fa: {
    contact: 'شماره موبایل یا ایمیل',
    contactHint: 'برای هماهنگی زمان مشاوره با شما تماس می‌گیریم.',
    contactInvalid: 'یک شماره موبایل یا ایمیل معتبر وارد کنید.',
    service: 'چه خدمتی لازم دارید؟',
    message: 'یک خط دربارهٔ پروژه',
    send: 'رزرو مشاورهٔ رایگان',
    sentBody: 'به‌زودی برای هماهنگی زمان مشاوره با شما تماس می‌گیریم.',
    or: 'یا همین حالا:',
    whatsapp: 'پیام در واتس‌اپ',
    call: 'تماس تلفنی',
  },
  en: {
    contact: 'Phone or email',
    contactHint: 'We will contact you to agree a time for the call.',
    contactInvalid: 'Enter a valid phone number or email address.',
    service: 'What do you need?',
    message: 'One line about the project',
    send: 'Book a free consultation',
    sentBody: 'We will contact you shortly to agree a time for the call.',
    or: 'Or right now:',
    whatsapp: 'Message on WhatsApp',
    call: 'Call us',
  },
  ar: {
    contact: 'رقم الجوال أو البريد الإلكتروني',
    contactHint: 'سنتواصل معك لتحديد موعد الاستشارة.',
    contactInvalid: 'أدخل رقم جوال أو بريدًا إلكترونيًا صالحًا.',
    service: 'ما الخدمة التي تحتاجها؟',
    message: 'سطر واحد عن المشروع',
    send: 'احجز استشارة مجانية',
    sentBody: 'سنتواصل معك قريبًا لتحديد موعد الاستشارة.',
    or: 'أو الآن مباشرة:',
    whatsapp: 'راسلنا على واتساب',
    call: 'اتصل بنا',
  },
};

const WHATSAPP = 'https://wa.me/989122518754';

/**
 * Short booking form (conversion: a visitor should reach a booking in one step).
 * Two required fields, name and phone-or-email, one tap to pick a service and an optional line;
 * WhatsApp and phone sit beside it for an instant booking. Posts to /api/contact/.
 */
export default function ContactForm({ locale, messages: m, serviceOptions }: Props) {
  const c = COPY[locale] ?? COPY.fa;
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const nameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [k]: value }));
    if (k === 'name' || k === 'contact') setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = (): Errors => {
    const er: Errors = {};
    if (!form.name.trim()) er.name = m['contact.nameRequired'];
    const v = form.contact.trim();
    if (!EMAIL_RE.test(v) && !isPhone(v)) er.contact = c.contactInvalid;
    return er;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const er = validate();
    setErrors(er);
    if (er.name) return nameRef.current?.focus();
    if (er.contact) return contactRef.current?.focus();

    const v = form.contact.trim();
    const isEmail = EMAIL_RE.test(v);
    setStatus('sending');
    try {
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: isEmail ? v : '',
          phone: isEmail ? '' : normalizePhone(v),
          service: form.service,
          message: form.message,
          website: form.website,
          locale,
        }),
      });
      if (!res.ok) throw new Error('send_failed');
      // Confirmed receipt only; no personal data in the event.
      track('generate_lead', { product: form.service || 'general', form: 'home-contact', lead_source: 'website_form' });
      setStatus('sent');
      setForm(EMPTY);
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div ref={doneRef} tabIndex={-1} className="fold-form-done" role="status">
        <p className="fold-form-done__title">{m['contact.sentTitle'] ?? m['contact.sent']}</p>
        <p>{c.sentBody}</p>
        <button type="button" className="fold-btn fold-btn--quiet" onClick={() => setStatus('idle')}>
          {m['contact.sendAnother']}
        </button>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <form className="fold-form fold-form--quick" onSubmit={onSubmit} noValidate aria-busy={sending}>
      <div className="fold-form__row">
        <div className="fold-field">
          <label htmlFor={id('name')}>
            {m['contact.name']} <span aria-hidden="true">*</span>
          </label>
          <input
            ref={nameRef}
            id={id('name')}
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            value={form.name}
            onChange={set('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? id('name-err') : undefined}
            className="input-field-proto"
          />
          {errors.name ? <p id={id('name-err')} className="fold-field__error">{errors.name}</p> : null}
        </div>

        <div className="fold-field">
          <label htmlFor={id('contact')}>
            {c.contact} <span aria-hidden="true">*</span>
          </label>
          <input
            ref={contactRef}
            id={id('contact')}
            name="contact"
            type="text"
            autoComplete="tel"
            dir="ltr"
            required
            maxLength={160}
            value={form.contact}
            onChange={set('contact')}
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? id('contact-err') : id('contact-hint')}
            className="input-field-proto"
          />
          {errors.contact ? (
            <p id={id('contact-err')} className="fold-field__error">{errors.contact}</p>
          ) : (
            <p id={id('contact-hint')} className="fold-form__hint">{c.contactHint}</p>
          )}
        </div>
      </div>

      <fieldset className="fold-chips">
        <legend>
          {c.service} <span className="fold-field__opt">({m['contact.optional']})</span>
        </legend>
        <div className="fold-chips__list">
          {serviceOptions.map((s) => (
            <label key={s} className={cn('fold-chip', form.service === s && 'is-on')}>
              <input
                type="radio"
                name="service"
                value={s}
                checked={form.service === s}
                onChange={() => setForm((f) => ({ ...f, service: s }))}
              />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="fold-field">
        <label htmlFor={id('message')}>
          {c.message} <span className="fold-field__opt">({m['contact.optional']})</span>
        </label>
        <input
          id={id('message')}
          name="message"
          maxLength={4000}
          value={form.message}
          onChange={set('message')}
          className="input-field-proto"
        />
      </div>

      {/* spam trap: hidden from people and assistive tech */}
      <div className="fold-form__trap" aria-hidden="true">
        <label htmlFor={id('website')}>Website</label>
        <input id={id('website')} name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
      </div>

      <button type="submit" className="fold-btn fold-btn--primary fold-form__submit" disabled={sending}>
        {sending ? (
          <>
            <span className="contact-submit__spinner" aria-hidden="true" />
            {m['contact.sending']}
          </>
        ) : (
          c.send
        )}
      </button>

      <p className="fold-form__instant">
        <span>{c.or}</span>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">{c.whatsapp}</a>
        <a href="tel:+989122518754" dir="ltr">{c.call}</a>
      </p>

      <div aria-live="polite" className="fold-form__live">
        {status === 'error' ? (
          <p className="fold-form__error">
            {m['contact.error']} {m['contact.errorFallback']}{' '}
            <a href={`mailto:${SITE.email}`} dir="ltr">{SITE.email}</a>
          </p>
        ) : null}
      </div>
    </form>
  );
}
