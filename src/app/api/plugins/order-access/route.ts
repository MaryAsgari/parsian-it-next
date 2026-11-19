import { NextResponse } from 'next/server';
import { z } from 'zod';
import { findPaidOrderForCustomer } from '@/lib/plugins/orders';
import { clientIp, rateLimit } from '@/lib/plugins/rate-limit';
import { createPluginAccessToken } from '@/lib/plugins/token';

const schema = z.object({
  orderId: z.string().trim().min(6).max(40),
  email: z.string().trim().email().max(120),
});

/** صدور دوبارهٔ لینک دانلود با شمارهٔ سفارش + ایمیل خریدار */
export async function POST(request: Request) {
  if (!rateLimit(`access:${clientIp(request)}`, 8, 15 * 60 * 1000)) {
    return NextResponse.json({ error: 'too_many_requests' }, { status: 429 });
  }
  let input: z.infer<typeof schema>;
  try {
    input = schema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: 'invalid_fields' }, { status: 400 });
  }

  const order = await findPaidOrderForCustomer(input.orderId, input.email);
  if (!order || !order.licenseKey) {
    return NextResponse.json({ error: 'order_not_found' }, { status: 404 });
  }

  const token = createPluginAccessToken({
    product: order.productSlug,
    plan: order.planId,
    orderId: order.orderId,
    licenseKey: order.licenseKey,
    email: order.customerEmail,
  });
  return NextResponse.json({ url: `/fa/plugins/${order.productSlug}/success/?token=${encodeURIComponent(token)}` });
}
