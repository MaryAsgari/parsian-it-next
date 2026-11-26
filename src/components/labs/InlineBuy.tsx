'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, LoaderCircle, Lock, TriangleAlert } from 'lucide-react';
import { track } from '@/lib/analytics';
import { SITE } from '@/config/site';

const faNum = (n: number) => n.toLocaleString('fa-IR');
const toLatin = (s: string) => s.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
const MOBILE_RE = /^(?:\+?98|0)?9\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Errors = Partial<Record<'name' | 'mobile' | 'email', string>>;

/**
 * Buy a Basic/Pro plan right inside its pricing card: the button opens three
 * fields (name, mobile, email) under it, and paying sends the buyer straight
 * to the gateway. No drawer, no separate checkout page.
 */
export default function InlineBuy({
  product,
  plan,
  planName,
  payableToman,
  variant,
}: {
  product: string;
  plan: 'basic' | 'pro';
  planName: string;
  /** what the buyer pays now (launch price when the offer runs) */
  payableToman: number;
  variant: 'primary' | 'ink';
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<'idle' | 'loading'>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) nameRef.current?.focus();
  }, [open]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') ?? '').trim();
    const mobile = toLatin(String(fd.get('mobile') ?? '')).replace(/[\s-]/g, '');
    const email = toLatin(String(fd.get('email') ?? '')).trim();

    const next: Errors = {};
    if (name.length < 2) next.name = 'نامت را بنویس.';
    if (!MOBILE_RE.test(mobile)) next.mobile = 'شمارهٔ موبایل را مثل ۰۹۱۲۱۲۳۴۵۶۷ بنویس.';
    if (!EMAIL_RE.test(email)) next.email = 'ایمیل درست نیست؛ لینک دانلود و رسید به آن فرستاده می‌شود.';
    setErrors(next);
    setFormError(null);
    if (Object.keys(next).length) return;

    setState('loading');
    track('checkout_started', { product, plan });
    try {
      const utm = Object.fromEntries(
        Array.from(new URLSearchParams(window.location.search)).filter(([k]) => k.startsWith('utm_')),
      );
      const res = await fetch('/api/plugins/checkout/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product, plan, name, mobile, email, utm }),
      });
      const json = (await res.json().catch(() => ({}))) as { paymentUrl?: string; error?: string; gatewayCode?: number | null };
      if (res.ok && json.paymentUrl) {
        window.location.href = json.paymentUrl;
        return;
      }
      const msg: Record<string, string> = {
        checkout_disabled: 'پرداخت آنلاین این محصول هنوز باز نشده است.',
        payment_not_configured: 'درگاه پرداخت موقتاً در دسترس نیست.',
        too_many_requests: 'چند بار پشت سر هم تلاش شد؛ چند دقیقهٔ دیگر دوباره امتحان کن.',
        invalid_mobile: 'شمارهٔ موبایل درست نیست.',
        invalid_fields: 'نام، موبایل یا ایمیل درست نیست.',
      };
      const code = json.gatewayCode ? ` (کد خطای زیبال: ${faNum(json.gatewayCode).replace(/٬/g, '')})` : '';
      setFormError((msg[json.error ?? ''] ?? 'اتصال به درگاه انجام نشد. دوباره امتحان کن.') + code);
    } catch {
      setFormError('اتصال برقرار نشد. اینترنت را بررسی کن و دوباره امتحان کن.');
    }
    setState('idle');
  }

  if (!open) {
    return (
      <button
        type="button"
        className={`lb-btn lb-btn--block lb-btn--${variant}`}
        aria-expanded={false}
        aria-controls={`${id}-form`}
        onClick={() => {
          track('plan_selected', { product, plan });
          setOpen(true);
        }}
      >
        خرید نسخهٔ {planName}
      </button>
    );
  }

  return (
    <form
      id={`${id}-form`}
      className="lb-ibuy"
      onSubmit={submit}
      noValidate
      aria-label={`خرید نسخهٔ ${planName}`}
      onChange={(e) => {
        // a field's message goes away as soon as it is being corrected
        const field = (e.target as unknown as HTMLInputElement).name as keyof Errors;
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
      }}
    >
      <div className="lb-field">
        <label htmlFor={`${id}-name`}>نام کامل</label>
        <input ref={nameRef} id={`${id}-name`} name="name" className="lb-input" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${id}-name-err` : undefined} />
        {errors.name && <span className="lb-err" id={`${id}-name-err`}>{errors.name}</span>}
      </div>
      <div className="lb-field">
        <label htmlFor={`${id}-mobile`}>موبایل</label>
        <input id={`${id}-mobile`} name="mobile" className="lb-input lb-input--ltr" type="tel" inputMode="tel" autoComplete="tel" placeholder="09121234567" required aria-invalid={Boolean(errors.mobile)} aria-describedby={errors.mobile ? `${id}-mobile-err` : undefined} />
        {errors.mobile && <span className="lb-err" id={`${id}-mobile-err`}>{errors.mobile}</span>}
      </div>
      <div className="lb-field">
        <label htmlFor={`${id}-email`}>ایمیل</label>
        <input id={`${id}-email`} name="email" className="lb-input lb-input--ltr" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? `${id}-email-err` : undefined} />
        {errors.email && <span className="lb-err" id={`${id}-email-err`}>{errors.email}</span>}
      </div>

      {formError && (
        <div className="lb-alert lb-alert--error" role="alert">
          <TriangleAlert size={18} aria-hidden />
          <span>
            {formError} برای خرید تلفنی: <a href={`tel:${SITE.phone1.replace(/\s/g, '')}`} dir="ltr">{SITE.phone1}</a>
          </span>
        </div>
      )}

      <button type="submit" className={`lb-btn lb-btn--block lb-btn--${variant}`} disabled={state === 'loading'}>
        {state === 'loading' ? <LoaderCircle size={18} className="lb-spin" aria-hidden /> : <Lock size={16} aria-hidden />}
        {state === 'loading' ? 'در حال انتقال به درگاه…' : `پرداخت ${faNum(payableToman)} تومان`}
      </button>
      <p className="lb-ibuy__note">پرداخت امن با درگاه زیبال؛ رسید و جزئیات به ایمیلت فرستاده می‌شود.</p>
    </form>
  );
}

/** After the gateway sends the buyer back: ?payment=success|failed on the product page. */
export function PaymentResult() {
  const [result, setResult] = useState<{ ok: boolean; order?: string } | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get('payment');
    // reading the address after hydration; the page itself is static
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (p === 'success' || p === 'failed') setResult({ ok: p === 'success', order: q.get('order') ?? undefined });
  }, []);

  useEffect(() => {
    if (result) boxRef.current?.scrollIntoView({ block: 'center' });
  }, [result]);

  if (!result) return null;
  return result.ok ? (
    <div ref={boxRef} className="lb-alert lb-alert--info lb-payres" role="status">
      <CheckCircle2 size={18} aria-hidden />
      <span>
        پرداخت انجام شد{result.order ? <> و سفارش <strong className="lb-num" dir="ltr">{result.order}</strong> ثبت شد</> : null}. تا ۲ روز کاری برای
        نصب و راه‌اندازی با تو تماس می‌گیریم؛ رسید هم به ایمیلت فرستاده شد.
      </span>
    </div>
  ) : (
    <div ref={boxRef} className="lb-alert lb-alert--error lb-payres" role="alert">
      <TriangleAlert size={18} aria-hidden />
      <span>
        پرداخت انجام نشد و مبلغی کم نشده است؛ اگر کم شده باشد، بانک تا ۷۲ ساعت برمی‌گرداند. می‌توانی دوباره از دکمهٔ خرید امتحان کنی یا با{' '}
        <a href={`tel:${SITE.phone1.replace(/\s/g, '')}`} dir="ltr">{SITE.phone1}</a> تماس بگیری.
      </span>
    </div>
  );
}
