import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { verifyAdminSession } from '@/lib/auth/admin';
import { checkDatabase, DB_UNAVAILABLE_MESSAGE } from '@/lib/db-health';
import { prisma } from '@/lib/prisma';
import { adminLogoutAction } from '@/actions/admin-auth';

export const metadata: Metadata = { title: 'قیف فروش ویجت‌ها | پارسیان آی‌تی', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const STEPS: [string, string][] = [
  ['landing_view', 'بازدید صفحه'],
  ['demo_opened', 'باز کردن دمو'],
  ['demo_video_played', 'پخش ویدیو'],
  ['plan_selected', 'انتخاب پلن'],
  ['checkout_started', 'شروع پرداخت'],
  ['purchase_success', 'خرید موفق'],
  ['custom_inquiry_submitted', 'ثبت درخواست'],
  ['free_plugin_downloaded', 'دانلود رایگان'],
];
const RANGES = [7, 30, 90];
const fa = (n: number) => n.toLocaleString('fa-IR');

export default async function FunnelPage({ searchParams }: { searchParams: Promise<{ days?: string; product?: string }> }) {
  if (!(await verifyAdminSession())) redirect('/admin/login/');
  const params = await searchParams;
  const days = RANGES.includes(Number(params.days)) ? Number(params.days) : 30;
  const since = new Date(Date.now() - days * 86400000);
  const db = await checkDatabase();

  type Row = { product: string; event: string; channel: string; _count: { _all: number } };
  let rows: Row[] = [];
  let paid: { productSlug: string; _count: { _all: number }; _sum: { amountToman: number | null } }[] = [];
  if (db.ready) {
    const ev = await prisma.labsEvent.groupBy({
      by: ['product', 'event', 'channel'],
      where: { createdAt: { gte: since }, ...(params.product ? { product: params.product } : {}) },
      orderBy: { product: 'asc' },
      _count: { _all: true },
    });
    rows = ev.map((r) => ({ product: r.product, event: r.event, channel: r.channel, _count: { _all: Number((r._count as { _all?: number })._all ?? 0) } }));
    const po = await prisma.pluginOrder.groupBy({
      by: ['productSlug'],
      where: { status: 'paid', paidAt: { gte: since } },
      orderBy: { productSlug: 'asc' },
      _count: { _all: true },
      _sum: { amountToman: true },
    });
    paid = po.map((r) => ({
      productSlug: r.productSlug,
      _count: { _all: Number((r._count as { _all?: number })._all ?? 0) },
      _sum: { amountToman: (r._sum as { amountToman?: number | null }).amountToman ?? 0 },
    }));
  }

  const products = [...new Set(rows.map((r) => r.product))].sort();
  const channels = [...new Set(rows.map((r) => r.channel))].sort();
  const count = (product: string, event: string, channel?: string) =>
    rows.filter((r) => r.product === product && r.event === event && (!channel || r.channel === channel)).reduce((n, r) => n + r._count._all, 0);
  const pct = (a: number, b: number) => (b ? `${fa(Math.round((a / b) * 100))}٪` : '—');

  return (
    <main className="admin-page" dir="rtl" style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem 1rem' }}>
      <form action={adminLogoutAction}>
        <button type="submit" className="admin-page__logout">خروج</button>
      </form>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>قیف فروش ویجت‌ها</h1>
      <p style={{ color: 'var(--text2)', marginTop: '0.4rem' }}>
        رویدادهای صفحه‌های محصول در {fa(days)} روز گذشته، بدون دادهٔ شخصی. «کانال» از پارامترهای UTM لینک می‌آید؛ بازدید بدون UTM «organic» است.
      </p>
      <nav style={{ display: 'flex', gap: '0.5rem', margin: '1rem 0 1.5rem', flexWrap: 'wrap' }}>
        {RANGES.map((d) => (
          <Link key={d} href={`/admin/funnel/?days=${d}`} className="admin-page__logout" style={{ position: 'static', opacity: d === days ? 1 : 0.6 }}>
            {fa(d)} روز
          </Link>
        ))}
        <Link href="/admin/reviews/" className="admin-page__logout" style={{ position: 'static', opacity: 0.6 }}>نظرسنجی‌ها</Link>
      </nav>

      {!db.ready ? (
        <div role="alert" className="admin-reviews__db-warning">{DB_UNAVAILABLE_MESSAGE}</div>
      ) : products.length === 0 ? (
        <p>هنوز رویدادی در این بازه ثبت نشده است.</p>
      ) : (
        products.map((product) => {
          const views = count(product, 'landing_view');
          const sold = paid.find((p) => p.productSlug === product);
          return (
            <section key={product} style={{ margin: '0 0 2rem', padding: '1.25rem', border: '1px solid var(--glass-border)', borderRadius: 16 }}>
              <h2 className="font-en" dir="ltr" style={{ fontSize: '1.15rem', fontWeight: 800, textAlign: 'right' }}>{product}</h2>
              {sold ? (
                <p style={{ color: 'var(--text2)', margin: '0.3rem 0 0' }}>
                  سفارش پرداخت‌شده: {fa(sold._count._all)} · مبلغ: {fa(sold._sum.amountToman ?? 0)} تومان
                </p>
              ) : null}
              <div style={{ overflowX: 'auto', marginTop: '0.9rem' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', minWidth: 640 }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: 'right', padding: '0.4rem' }}>مرحله</th>
                      <th style={{ padding: '0.4rem' }}>کل</th>
                      <th style={{ padding: '0.4rem' }}>نسبت به بازدید</th>
                      {channels.map((c) => (
                        <th key={c} className="font-en" style={{ padding: '0.4rem' }}>{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {STEPS.map(([key, label]) => {
                      const total = count(product, key);
                      return (
                        <tr key={key} style={{ borderTop: '1px solid var(--glass-border)' }}>
                          <th scope="row" style={{ textAlign: 'right', padding: '0.45rem', fontWeight: 600 }}>{label}</th>
                          <td style={{ textAlign: 'center' }}>{fa(total)}</td>
                          <td style={{ textAlign: 'center', color: 'var(--text2)' }}>{key === 'landing_view' ? '—' : pct(total, views)}</td>
                          {channels.map((c) => (
                            <td key={c} style={{ textAlign: 'center', color: 'var(--text2)' }}>{fa(count(product, key, c))}</td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })
      )}
    </main>
  );
}
