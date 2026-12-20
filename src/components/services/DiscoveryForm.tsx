'use client';

import { useId, useRef, useState } from 'react';
import { SITE } from '@/config/site';
import { getUtm, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/**
 * Inline discovery request for a single service page (English, CRM first).
 * Posts to /api/contact/ with intake "<service>-discovery"; the lead record is the email the route sends.
 *
 * Analytics: discovery_form_start once on first interaction, generate_lead once and only after the
 * server confirms receipt. No email, name, free text or other personal data goes to analytics.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { email: '', name: '', company: '', problem: '', tools: '', budget: '', timeline: '', heardFrom: '', website: '' };
type Field = keyof typeof EMPTY;
type Status = 'idle' | 'sending' | 'sent' | 'error';
type Errors = Partial<Record<'email' | 'problem', string>>;

/** Qualification minimum: $10,000 (owner left the choice to us, 2026-12-20; MVP Sprint package is $9,500). */
const BUDGET_MIN_HINT = 'Custom CRM projects usually start at $10,000.';
const BUDGETS = ['$10,000 – $25,000', '$25,000 – $50,000', '$50,000 – $100,000', 'Over $100,000', 'Below $10,000', 'Not sure yet'];
const TIMELINES = ['Within a month', 'In 1 – 3 months', 'In 3 – 6 months', 'Just researching'];
const CHANNELS = ['Google or Bing search', 'AI assistant (ChatGPT, Copilot, Gemini…)', 'LinkedIn', 'Referral', 'Directory (GoodFirms, DesignRush, Sortlist…)', 'Other'];

export default function DiscoveryForm({ service, cta }: { service: string; cta: string }) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const started = useRef(false);
  const leadSent = useRef(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const problemRef = useRef<HTMLTextAreaElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track('discovery_form_start', { product: service, form: `${service}-discovery` });
  };

  const set = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [k]: value }));
    if (k === 'email' || k === 'problem') setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const er: Errors = {};
    if (!EMAIL_RE.test(form.email.trim())) er.email = 'Enter a valid business email address.';
    if (form.problem.trim().length < 10) er.problem = 'Tell us briefly where your current process breaks.';
    setErrors(er);
    if (er.email) return emailRef.current?.focus();
    if (er.problem) return problemRef.current?.focus();

    setStatus('sending');
    try {
      const utm = getUtm();
      let referrer = '';
      try {
        referrer = document.referrer ? new URL(document.referrer).origin : '';
      } catch {
        /* ignore */
      }
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          intake: `${service}-discovery`,
          service,
          email: form.email,
          name: form.name,
          company: form.company,
          message: form.problem,
          tools: form.tools,
          budget: form.budget,
          timeline: form.timeline,
          heardFrom: form.heardFrom,
          landing: window.location.pathname,
          referrer,
          utm: [utm.utm_source, utm.utm_medium, utm.utm_campaign].filter(Boolean).join(' / '),
          website: form.website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !data.success) throw new Error('send_failed');
      if (!leadSent.current) {
        leadSent.current = true;
        track('generate_lead', { product: service, form: `${service}-discovery`, lead_source: 'website_form' });
      }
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
        <p className="fold-form-done__title">Thanks, we’ve received your request.</p>
        <p>We’ll review your workflow and reply by email to arrange a call. No meeting is booked until we confirm a time with you.</p>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <form className="fold-form" onSubmit={onSubmit} onFocus={onStart} noValidate aria-busy={sending}>
      <p className="fold-form__hint">Fields marked * are required.</p>

      <div className="fold-form__row">
        <div className="fold-field">
          <label htmlFor={id('email')}>
            Business email <span aria-hidden="true">*</span>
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
        <div className="fold-field">
          <label htmlFor={id('name')}>
            Your name <span className="fold-field__opt">(optional)</span>
          </label>
          <input id={id('name')} name="name" autoComplete="name" maxLength={120} value={form.name} onChange={set('name')} className="input-field-proto" />
        </div>
      </div>

      <div className="fold-field">
        <label htmlFor={id('problem')}>
          How do you quote today, and where does the process break? <span aria-hidden="true">*</span>
        </label>
        <textarea
          ref={problemRef}
          id={id('problem')}
          name="problem"
          rows={4}
          required
          maxLength={4000}
          value={form.problem}
          onChange={set('problem')}
          aria-invalid={Boolean(errors.problem)}
          aria-describedby={errors.problem ? id('problem-err') : undefined}
          className={cn('input-field-proto', 'input-field-proto--area')}
        />
        {errors.problem ? <p id={id('problem-err')} className="fold-field__error">{errors.problem}</p> : null}
      </div>

      <div className="fold-form__row">
        <div className="fold-field">
          <label htmlFor={id('company')}>
            Company <span className="fold-field__opt">(optional)</span>
          </label>
          <input id={id('company')} name="company" autoComplete="organization" maxLength={160} value={form.company} onChange={set('company')} className="input-field-proto" />
        </div>
        <div className="fold-field">
          <label htmlFor={id('tools')}>
            Tools you use today <span className="fold-field__opt">(optional)</span>
          </label>
          <input id={id('tools')} name="tools" maxLength={300} placeholder="e.g. HubSpot, NetSuite, spreadsheets" value={form.tools} onChange={set('tools')} className="input-field-proto" />
        </div>
      </div>

      <div className="fold-form__row">
        <div className="fold-field">
          <label htmlFor={id('budget')}>
            Budget range <span className="fold-field__opt">(optional)</span>
          </label>
          <select id={id('budget')} name="budget" value={form.budget} onChange={set('budget')} aria-describedby={id('budget-hint')} className="input-field-proto">
            <option value="">Choose one</option>
            {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <p id={id('budget-hint')} className="fold-form__hint">{BUDGET_MIN_HINT}</p>
        </div>
        <div className="fold-field">
          <label htmlFor={id('timeline')}>
            Timeline <span className="fold-field__opt">(optional)</span>
          </label>
          <select id={id('timeline')} name="timeline" value={form.timeline} onChange={set('timeline')} className="input-field-proto">
            <option value="">Choose one</option>
            {TIMELINES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="fold-field">
        <label htmlFor={id('heard')}>
          How did you find us? <span className="fold-field__opt">(optional)</span>
        </label>
        <select id={id('heard')} name="heardFrom" value={form.heardFrom} onChange={set('heardFrom')} className="input-field-proto">
          <option value="">Choose one</option>
          {CHANNELS.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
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
            Sending…
          </>
        ) : (
          cta
        )}
      </button>

      <div aria-live="polite" className="fold-form__live">
        {status === 'error' ? (
          <p className="fold-form__error">
            We couldn’t send your request. Please try again, or email us at{' '}
            <a href={`mailto:${SITE.email}`} dir="ltr">{SITE.email}</a>
          </p>
        ) : null}
      </div>
    </form>
  );
}
