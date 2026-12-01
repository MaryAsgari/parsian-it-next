import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getPurchasablePlan } from '@/config/products';
import { createOrderId, paymentConfigured, requestPayment } from '@/lib/payment';
import { createPendingOrder } from '@/lib/plugins/orders';
import { normalizeDomain } from '@/lib/plugins/license';
import { clientIp, rateLimit } from '@/lib/plugins/rate-limit';
import { getSiteUrl } from '@/lib/site-url';
import { pluginCheckoutEnabled } from '@/lib/plugins/checkout-switch';
import { payablePrice } from '@/config/products/pricing';

const schema = z.object({
  product: z.string().min(1).max(60),
  plan: z.string().min(1).max(20),
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  mobile: z.string().trim().max(20),
  site: z.string().trim().max(200).optional().default(''),
  utm: z.record(z.string(), z.string().max(120)).optional(),
});

export async function POST(request: Request) {
  if (!pluginCheckoutEnabled()) {
    return NextResponse.json({ error: 'checkout_disabled' }, { status: 503 });
  }
  if (!rateLimit(`checkout:${clientIp(request)}`, 10, 10 * 60 * 1000)) {
    return NextResponse.json({ error: 'too_many_requests' }, { status: 429 });
  }

  let input: z.infer<typeof schema>;
  try {
    input = schema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: 'invalid_fields' }, { status: 400 });
  }

  const mobile = input.mobile.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, '');
  if (mobile.length < 10 || mobile.length > 13) {
    return NextResponse.json({ error: 'invalid_mobile' }, { status: 400 });
  }

  const found = getPurchasablePlan(input.product, input.plan);
  if (!found) {
    return NextResponse.json({ error: 'plan_not_purchasable' }, { status: 404 });
  }
  const { product, plan } = found;
  // same rule as the product page: launch price while the offer runs
  const amountToman = payablePrice(plan.priceToman);

  if (!paymentConfigured()) {
    return NextResponse.json({ error: 'payment_not_configured' }, { status: 503 });
  }

  const utm = input.utm
    ? Object.fromEntries(Object.entries(input.utm).filter(([k]) => /^utm_(source|medium|campaign|content|term)$/.test(k)))
    : undefined;

  try {
    const orderId = createOrderId();
    await createPendingOrder({
      orderId,
      productSlug: product.slug,
      planId: plan.id,
      amountToman,
      customerName: input.name,
      customerEmail: input.email.toLowerCase(),
      customerPhone: mobile,
      siteDomain: normalizeDomain(input.site) || null,
      utm: utm ?? null,
    });

    const { paymentUrl } = await requestPayment({
      orderId,
      amountToman,
      callbackUrl: `${getSiteUrl()}/api/plugins/verify/`,
      mobile,
      payerName: input.name,
      description: `${product.name} — ${plan.name} — ${input.name}`,
    });

    return NextResponse.json({ paymentUrl, orderId });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'checkout_failed';
    const code = err instanceof Error ? (err as Error & { code?: number }).code : undefined;
    console.error('[plugins] checkout error:', message, code ?? '');
    // the gateway's own result code tells the buyer (and us) what went wrong
    return NextResponse.json({ error: 'checkout_failed', gatewayCode: code ?? null }, { status: 502 });
  }
}
