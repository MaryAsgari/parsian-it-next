'use client';

import { useId, useRef, useState } from 'react';
import { SITE } from '@/config/site';
import { cn } from '@/lib/utils';

interface Props {
  messages: Record<string, string>;
  serviceOptions: string[];
  companyOptions: string[];
}

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Errors = Partial<Record<'name' | 'email', string>>;

const EMPTY = { name: '', email: '', company: '', service: '', message: '', website: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact form. Same endpoint and payload as before (/api/contact/), now
 * a real <form> with visible labels, inline validation tied to fields,
 * announced status, and a direct-email fallback when sending fails.
 */
export default function ContactForm({ messages: m, serviceOptions, companyOptions }: Props) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [k]: value }));
    if (k === 'name' || k === 'email') setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = (): Errors => {
    const er: Errors = {};
    if (!form.name.trim()) er.name = m['contact.nameRequired'];
    if (!EMAIL_RE.test(form.email.trim())) er.email = m['contact.emailInvalid'];
    return er;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const er = validate();
    setErrors(er);
    if (er.name) return nameRef.current?.focus();
    if (er.email) return emailRef.current?.focus();

    setStatus('sending');
    try {
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          service: [form.company, form.service].filter(Boolean).join(' · ') || form.service,
          message: form.message,
          website: form.website,
        }),
      });
      if (!res.ok) throw new Error('send_failed');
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
        <p>{m['contact.sentBody']}</p>
        <button type="button" className="fold-btn fold-btn--quiet" onClick={() => setStatus('idle')}>
          {m['contact.sendAnother']}
        </button>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <form className="fold-form" onSubmit={onSubmit} noValidate aria-busy={sending}>
      <p className="fold-form__hint">{m['contact.requiredHint']}</p>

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
          <label htmlFor={id('email')}>
            {m['contact.email']} <span aria-hidden="true">*</span>
          </label>
          <input
            ref={emailRef}
            id={id('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            required
            maxLength={160}
            value={form.email}
            onChange={set('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? id('email-err') : undefined}
            className="input-field-proto"
          />
          {errors.email ? <p id={id('email-err')} className="fold-field__error">{errors.email}</p> : null}
        </div>
      </div>

      <div className="fold-form__row">
        <div className="fold-field">
          <label htmlFor={id('company')}>
            {m['contact.company']} <span className="fold-field__opt">({m['contact.optional']})</span>
          </label>
          <select id={id('company')} name="company" value={form.company} onChange={set('company')} className="input-field-proto">
            <option value="">—</option>
            {companyOptions.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="fold-field">
          <label htmlFor={id('service')}>
            {m['contact.service']} <span className="fold-field__opt">({m['contact.optional']})</span>
          </label>
          <select id={id('service')} name="service" value={form.service} onChange={set('service')} className="input-field-proto">
            <option value="">—</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="fold-field">
        <label htmlFor={id('message')}>
          {m['contact.message']} <span className="fold-field__opt">({m['contact.optional']})</span>
        </label>
        <textarea
          id={id('message')}
          name="message"
          rows={4}
          maxLength={4000}
          value={form.message}
          onChange={set('message')}
          className={cn('input-field-proto', 'input-field-proto--area')}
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
          m['contact.send']
        )}
      </button>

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
