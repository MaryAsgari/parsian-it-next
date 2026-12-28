'use server';

import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth/admin';
import { getPurchasablePlan } from '@/config/products';
import { createOrderId, requestPayment } from '@/lib/payment';
import { createPendingOrder } from '@/lib/plugins/orders';
import { getSiteUrl } from '@/lib/site-url';
import { TEST_AMOUNT_TOMAN, TEST_PLAN, TEST_PRODUCT } from './config';

const PAGE = '/admin/test-payment/';

/**
 * A real purchase of the Basic plugin at a small fixed price, for the site owner only.
 * The amount is stored on the order, so /api/plugins/verify checks it and then issues the
 * license, download link and emails exactly as for a customer. Public prices are untouched.
 */
export async function startTestPayment(formData: FormData): Promise<void> {
  await requireAdminSession();

  const name = String(formData.get('name') ?? '').trim().slice(0, 80);
  const email = String(formData.get('email') ?? '').trim().toLowerCase().slice(0, 120);
  const mobile = String(formData.get('mobile') ?? '')
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/\D/g, '');
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !/^(98|0)?9\d{9}$/.test(mobile)) {
    redirect(`${PAGE}?error=fields`);
  }

  const found = getPurchasablePlan(TEST_PRODUCT, TEST_PLAN);
  if (!found) redirect(`${PAGE}?error=plan`);

  let target: string;
  try {
    const orderId = createOrderId();
    await createPendingOrder({
      orderId,
      productSlug: found.product.slug,
      planId: found.plan.id,
      amountToman: TEST_AMOUNT_TOMAN,
      customerName: name,
      customerEmail: email,
      customerPhone: mobile,
      siteDomain: null,
      utm: { utm_source: 'admin-test' },
    });
    const { paymentUrl } = await requestPayment({
      orderId,
      amountToman: TEST_AMOUNT_TOMAN,
      callbackUrl: `${getSiteUrl()}/api/plugins/verify/`,
      mobile,
      payerName: name,
      description: `پرداخت آزمایشی مدیر — ${found.product.name}`,
    });
    target = paymentUrl;
  } catch (err) {
    console.error('[admin] test payment failed:', err);
    const code = err instanceof Error ? (err as Error & { code?: number }).code : undefined;
    target = `${PAGE}?error=gateway${code ? `&code=${code}` : ''}`;
  }
  redirect(target);
}
