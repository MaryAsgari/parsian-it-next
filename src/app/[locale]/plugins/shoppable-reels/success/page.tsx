import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { getLabsProduct } from '@/config/products';
import { PRODUCT_PATH, PRODUCT_SLUG } from '@/config/products/shoppable-reels';
import { verifyPluginAccessToken } from '@/lib/plugins/token';
import { findOrder } from '@/lib/plugins/orders';
import PluginSuccess from '@/components/labs/PluginSuccess';
import OrderAccessForm from '@/components/labs/shoppable-reels/OrderAccessForm';
import '@/components/labs/labs.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'خرید موفق | Parsian Shoppable Reels' },
  robots: { index: false, follow: false },
};

export default async function SuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  const { locale: loc } = await params;
  const { token } = await searchParams;
  if (loc !== 'fa') notFound();
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);

  const access = token ? verifyPluginAccessToken(token) : null;
  const product = access ? getLabsProduct(access.product) : undefined;
  const plan = access && product ? product.getPlan(access.plan) : undefined;
  const order = access ? await findOrder(access.orderId) : null;

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir="rtl" lang="fa">
        <section className="lb-sec lb-sec--tight">
          <div className="lb-wrap" style={{ maxWidth: 820 }}>
            {access && product && plan && token ? (
              <PluginSuccess
                productName={product.name}
                productPath={PRODUCT_PATH}
                planId={plan.id}
                planName={plan.name}
                orderId={access.orderId}
                licenseKey={access.licenseKey}
                email={access.email}
                licenseSite={order?.licenseSite ?? null}
                updatesUntil={order?.updatesUntil ? new Date(order.updatesUntil).toLocaleDateString('fa-IR') : null}
                supportUntil={order?.supportUntil ? new Date(order.supportUntil).toLocaleDateString('fa-IR') : null}
                downloadUrl={`/api/plugins/download?token=${encodeURIComponent(token)}`}
                value={order?.amountToman ?? plan.priceToman}
              />
            ) : (
              <>
                <h1 className="lb-h2">لینک دسترسی معتبر نیست یا منقضی شده</h1>
                <p className="lb-lead">لینک‌های دانلود تا ۷ روز معتبرند. با شمارهٔ سفارش و ایمیل خرید، لینک تازه بگیر.</p>
                <OrderAccessForm slug={PRODUCT_SLUG} />
              </>
            )}
          </div>
        </section>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
