'use client';

import { useState } from 'react';
import { CircleAlert, LoaderCircle } from 'lucide-react';

/** دسترسی دوباره به دانلود و مجوز با شمارهٔ سفارش و ایمیل خریدار */
export default function OrderAccessForm({ slug }: { slug: string }) {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState('loading');
    setMsg('');
    try {
      const res = await fetch('/api/plugins/order-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: orderId.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))), email, product: slug }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      setState('error');
      setMsg(
        res.status === 404
          ? 'سفارش پرداخت‌شده‌ای با این شماره و ایمیل پیدا نشد. شمارهٔ سفارش در ایمیل خرید آمده است.'
          : res.status === 429
            ? 'تعداد تلاش‌ها زیاد بود. چند دقیقهٔ دیگر دوباره امتحان کن.'
            : 'الان امکان بررسی سفارش نیست. با parsian.it.comp@gmail.com تماس بگیر.',
      );
    } catch {
      setState('error');
      setMsg('اتصال برقرار نشد. اینترنت را بررسی کن و دوباره امتحان کن.');
    }
  };

  return (
    <div className="lb-access">
      <div>
        <h3>قبلاً خرید کرده‌ای؟</h3>
        <p>با شمارهٔ سفارش و ایمیلی که هنگام خرید وارد کردی، لینک دانلود و کلید مجوز را دوباره ببین.</p>
      </div>
      <div>
        <form onSubmit={submit} noValidate>
          <div className="lb-field">
            <label htmlFor="lb-acc-order">شمارهٔ سفارش</label>
            <input id="lb-acc-order" className="lb-input lb-input--ltr" inputMode="numeric" required value={orderId} onChange={(e) => setOrderId(e.target.value)} autoComplete="off" />
          </div>
          <div className="lb-field">
            <label htmlFor="lb-acc-email">ایمیل خرید</label>
            <input id="lb-acc-email" type="email" className="lb-input lb-input--ltr" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </div>
          <button type="submit" className="lb-btn lb-btn--ink" disabled={state === 'loading' || !orderId.trim() || !email.trim()}>
            {state === 'loading' ? <LoaderCircle size={18} className="lb-spin" aria-hidden /> : null}
            نمایش سفارش
          </button>
        </form>
        <div aria-live="polite">
          {state === 'error' && (
            <p className="lb-alert lb-alert--error" style={{ marginTop: '0.75rem' }}>
              <CircleAlert size={18} aria-hidden />
              {msg}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
