import { ct, setContentLocale } from '@/lib/content-i18n/server';
import { paymentConfigured } from '@/lib/payment';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { getPurchasablePlan } from '@/config/products';
import { PRODUCT_NAME, PRODUCT_PATH, PRODUCT_SLUG } from '@/config/products/shoppable-reels';
import PluginCheckout from '@/components/labs/PluginCheckout';
import { pluginCheckoutEnabled } from '@/lib/plugins/checkout-switch';
import { PRICING_TERMS, launchOfferOn, payablePrice } from '@/config/products/pricing';
import '@/components/labs/labs.css';

/** صفحهٔ پرداخت به‌صورت پویا رندر می‌شود تا قیمت همیشه با مبلغ دریافتی سرور یکی باشد. */
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ plan: string }> }): Promise<Metadata> {
  const { plan } = await params;
  const found = getPurchasablePlan(ct.l(PRODUCT_SLUG), plan);
  return {
    title: { absolute: `خرید ${ct.l(PRODUCT_NAME)}${found ? ct.t(" — نسخهٔ ${found.plan.name}", [found.plan.name]) : ''} | Parsian IT` },
    robots: { index: false, follow: false },
  };
}

export default async function CheckoutPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; plan: string }>;
  searchParams: Promise<{ payment?: string }>;
}) {
  const { locale: loc, plan: planId } = await params;
  const { payment } = await searchParams;
  setContentLocale(loc);
  const found = getPurchasablePlan(ct.l(PRODUCT_SLUG), planId);
  if (!found) notFound();
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const { plan } = found;

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir={ct.dir} lang={ct.lang}>
        <section className="lb-sec--tight lb-sec">
          <div className="lb-wrap">
            <PluginCheckout
              product={{ slug: ct.l(PRODUCT_SLUG), name: ct.l(PRODUCT_NAME), path: ct.l(PRODUCT_PATH) }}
              plan={{
                id: plan.id,
                name: plan.name,
                nameEn: plan.nameEn,
                priceToman: payablePrice(plan.priceToman),
                listPriceToman: plan.priceToman,
                discountPercent: launchOfferOn() ? ct.l(PRICING_TERMS).launchDiscountPercent : 0,
                features: plan.features,
                updateMonths: plan.updateMonths ?? 12,
                supportMonths: plan.supportMonths ?? 12,
                supportHours: plan.supportHours,
              }}
              paymentFailed={payment === 'failed'}
              paymentConfigured={paymentConfigured()}
              checkoutOpen={pluginCheckoutEnabled()}
            />
          </div>
        </section>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
