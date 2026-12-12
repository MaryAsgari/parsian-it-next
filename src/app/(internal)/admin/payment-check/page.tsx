import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { verifyAdminSession } from '@/lib/auth/admin';
import { pluginCheckoutEnabled } from '@/lib/plugins/checkout-switch';
import { getSiteUrl } from '@/lib/site-url';
import { PARSIAN_ZIBAL_MERCHANT, zibalMerchant, zibalRequestPayment } from '@/lib/zibal';

export const metadata: Metadata = { title: 'بررسی درگاه زیبال | پارسیان آی‌تی', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

/** The IP this server uses for outgoing requests: the one Zibal sees and must have on its allow-list. */
async function outboundIp(): Promise<string> {
  for (const url of ['https://api.ipify.org', 'https://ifconfig.me/ip', 'https://icanhazip.com']) {
    try {
      const res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
      const ip = (await res.text()).trim();
      if (/^[\d.:a-f]+$/i.test(ip)) return ip;
    } catch {
      /* try the next service */
    }
  }
  return 'پیدا نشد';
}

/**
 * Admin-only: a real /v1/request to Zibal (it only creates a trackId; nobody pays),
 * so the gateway's own answer shows what blocks the pay buttons.
 */
async function zibalTest(callbackUrl: string): Promise<{ ok: boolean; text: string }> {
  try {
    const { trackId } = await zibalRequestPayment({
      orderId: `check${Date.now()}`,
      amountToman: 1000,
      callbackUrl,
      description: 'تست اتصال از پنل مدیریت',
    });
    return { ok: true, text: `اتصال سالم است (trackId ${trackId}). دکمه‌های پرداخت باید کار کنند.` };
  } catch (err) {
    const code = err instanceof Error ? (err as Error & { code?: number }).code : undefined;
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, text: `${message}${code ? ` — کد ${code}` : ''}` };
  }
}

export default async function PaymentCheckPage() {
  if (!(await verifyAdminSession())) redirect('/admin/login/');

  const callbackUrl = `${getSiteUrl()}/api/plugins/verify/`;
  const [ip, test] = await Promise.all([outboundIp(), zibalTest(callbackUrl)]);
  const merchant = zibalMerchant();

  const rows: [string, string][] = [
    ['آی‌پی خروجی سرور (این را در زیبال ثبت کنید)', ip],
    ['مرچنت', merchant === PARSIAN_ZIBAL_MERCHANT ? `پارسیان آی‌تی (${merchant})` : `${merchant} (حالت تست ZIBAL_SANDBOX)`],
    ['خرید آنلاین (PLUGIN_CHECKOUT_ENABLED)', pluginCheckoutEnabled() ? 'روشن' : 'خاموش'],
    ['آدرس بازگشت (callbackUrl)', callbackUrl],
  ];

  return (
    <main dir="rtl" lang="fa" style={{ maxWidth: 720, margin: '3rem auto', padding: '0 16px', fontFamily: 'inherit', lineHeight: 1.8 }}>
      <h1 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>بررسی اتصال درگاه زیبال</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem' }}>
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} style={{ borderBottom: '1px solid rgba(128,128,128,.25)' }}>
              <th style={{ textAlign: 'right', padding: '.6rem .4rem', fontWeight: 500, width: '45%' }}>{k}</th>
              <td style={{ padding: '.6rem .4rem', direction: 'ltr', textAlign: 'left', fontFamily: 'monospace', wordBreak: 'break-all' }}>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div
        role="status"
        style={{
          padding: '1rem',
          borderRadius: 8,
          border: `1px solid ${test.ok ? '#2e9d5b' : '#c0392b'}`,
          background: test.ok ? 'rgba(46,157,91,.1)' : 'rgba(192,57,43,.1)',
        }}
      >
        <strong>نتیجهٔ تست زیبال: </strong>
        {test.text}
      </div>
      {!test.ok && (
        <ul style={{ marginTop: '1rem', paddingInlineStart: '1.2rem' }}>
          <li>کد ۱۱۵: آی‌پی بالا را در پنل زیبال ← درگاه ← آی‌پی‌های مجاز ثبت کنید.</li>
          <li>کد ۱۰۶: دامنهٔ ثبت‌شده در زیبال باید با دامنهٔ آدرس بازگشت یکی باشد.</li>
          <li>کد ۱۰۳ یا ۱۰۴: درگاه در زیبال هنوز فعال یا تأیید نشده است.</li>
        </ul>
      )}
    </main>
  );
}
