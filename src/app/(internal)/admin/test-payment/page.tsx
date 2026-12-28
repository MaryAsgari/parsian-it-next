import { stat } from 'node:fs/promises';
import path from 'node:path';
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { verifyAdminSession } from '@/lib/auth/admin';
import { getLabsProduct } from '@/config/products';
import { isMailConfigured } from '@/lib/plugins/mail';
import { accessTokenConfigured } from '@/lib/plugins/token';
import { startTestPayment } from './actions';
import { TEST_AMOUNT_TOMAN, TEST_PLAN, TEST_PRODUCT } from './config';

export const metadata: Metadata = { title: 'پرداخت آزمایشی | پارسیان آی‌تی', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const ERRORS: Record<string, string> = {
  fields: 'نام، ایمیل یا موبایل درست نیست.',
  plan: 'نسخهٔ پایهٔ افزونه برای خرید پیدا نشد.',
  gateway: 'درگاه درخواست را نپذیرفت. صفحهٔ بررسی درگاه را ببینید.',
};

/** Is the plugin zip that a buyer downloads really on this server? */
async function packageRow(planId: string): Promise<{ label: string; ok: boolean; text: string }> {
  const file = getLabsProduct(TEST_PRODUCT)?.getPlan(planId)?.packageFile;
  const label = `فایل نسخهٔ ${planId === 'pro' ? 'حرفه‌ای' : 'پایه'}`;
  if (!file) return { label, ok: false, text: 'تعریف نشده' };
  try {
    const { size } = await stat(path.join(process.cwd(), 'private', 'plugins', path.basename(file)));
    return { label, ok: size > 0, text: `${file} (${Math.round(size / 1024)} KB)` };
  } catch {
    return { label, ok: false, text: `${file} روی سرور نیست` };
  }
}

const field: CSSProperties = {
  display: 'block',
  width: '100%',
  marginTop: 6,
  padding: '.7rem .8rem',
  border: '1px solid rgba(128,128,128,.5)',
  borderRadius: 8,
  background: 'transparent',
  color: 'inherit',
  font: 'inherit',
};

export default async function TestPaymentPage({ searchParams }: { searchParams: Promise<{ error?: string; code?: string }> }) {
  if (!(await verifyAdminSession())) redirect('/admin/login/');
  const { error, code } = await searchParams;

  const mail = isMailConfigured();
  const token = accessTokenConfigured();
  const rows = [
    await packageRow('basic'),
    await packageRow('pro'),
    { label: 'کلید لینک دانلود', ok: token, text: token ? 'تنظیم شده' : 'SHOP_DOWNLOAD_SECRET روی سرور تنظیم نشده' },
    { label: 'ارسال ایمیل', ok: mail, text: mail ? 'تنظیم شده' : 'تنظیم نشده؛ ایمیل خرید فرستاده نمی‌شود' },
  ];
  const ready = token && rows[TEST_PLAN === 'basic' ? 0 : 1].ok;

  return (
    <main dir="rtl" lang="fa" style={{ maxWidth: 560, margin: '3rem auto', padding: '0 16px', lineHeight: 1.8 }}>
      <h1 style={{ fontSize: '1.4rem', marginBottom: '.5rem' }}>پرداخت آزمایشی</h1>
      <p style={{ marginBottom: '1.5rem' }}>
        خرید واقعی نسخهٔ پایهٔ Shoppable Reels با مبلغ {TEST_AMOUNT_TOMAN.toLocaleString('fa-IR')} تومان. این صفحه فقط برای مدیر باز می‌شود و قیمت مشتری‌ها تغییر نمی‌کند.
      </p>

      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem' }}>
        {rows.map((r) => (
          <li key={r.label} style={{ padding: '.5rem 0', borderBottom: '1px solid rgba(128,128,128,.25)' }}>
            <span aria-hidden>{r.ok ? '✓' : '✗'}</span> {r.label}: <bdi>{r.text}</bdi>
          </li>
        ))}
      </ul>

      {error && (
        <p role="alert" style={{ padding: '.8rem 1rem', border: '1px solid #c0392b', borderRadius: 8, marginBottom: '1.5rem' }}>
          {ERRORS[error] ?? 'پرداخت شروع نشد.'}
          {code && /^\d{1,4}$/.test(code) ? ` کد زیبال: ${code}` : ''}
        </p>
      )}

      <form action={startTestPayment} style={{ display: 'grid', gap: '1rem' }}>
        <label>
          نام
          <input name="name" required minLength={2} maxLength={80} autoComplete="name" style={field} />
        </label>
        <label>
          ایمیل (رسید و لینک دانلود به آن می‌رسد)
          <input name="email" type="email" required maxLength={120} autoComplete="email" dir="ltr" style={field} />
        </label>
        <label>
          موبایل
          <input name="mobile" type="tel" required maxLength={20} autoComplete="tel" dir="ltr" placeholder="09121234567" style={field} />
        </label>
        <button
          type="submit"
          disabled={!ready}
          style={{ padding: '.8rem', borderRadius: 8, border: 0, background: '#5b2a86', color: '#fff', font: 'inherit', fontWeight: 700, cursor: ready ? 'pointer' : 'not-allowed', opacity: ready ? 1 : 0.5 }}
        >
          پرداخت {TEST_AMOUNT_TOMAN.toLocaleString('fa-IR')} تومان
        </button>
        {!ready && <p style={{ margin: 0 }}>تا فایل نسخهٔ پایه و کلید لینک دانلود روی سرور نباشند، پرداخت بسته است.</p>}
      </form>
    </main>
  );
}
