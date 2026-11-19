import { NextResponse } from 'next/server';
import { getPurchasablePlan, isServicePlan } from '@/config/products';
import { readCallback, verifyPayment } from '@/lib/payment';
import { addMonths, generateLicenseKey } from '@/lib/plugins/license';
import { escapeHtml, isMailConfigured, sendSiteMail } from '@/lib/plugins/mail';
import { findOrder, markOrderFailed, markOrderPaid, type PluginOrderRecord } from '@/lib/plugins/orders';
import { createPluginAccessToken } from '@/lib/plugins/token';
import { getSiteUrl } from '@/lib/site-url';

/**
 * بازگشت از درگاه پرداخت (زیبال یا نکست‌پی).
 * مبلغ و پلن فقط از سفارش ذخیره‌شده روی سرور خوانده می‌شود، نه از پارامترهای آدرس.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cb = readCallback(searchParams);
  const transId = cb.ref;
  const orderId = cb.orderId;

  const order = orderId ? await findOrder(orderId) : null;
  const slug = order?.productSlug ?? 'shoppable-reels';
  // back to the product page, where the buy buttons are; it shows the result
  const failUrl = new URL(`/fa/plugins/${slug}/`, getSiteUrl());
  failUrl.searchParams.set('payment', 'failed');
  failUrl.hash = 'pricing';

  if (!transId || !orderId || !order || !cb.gateway) return NextResponse.redirect(failUrl);

  const found = getPurchasablePlan(order.productSlug, order.planId);
  if (!found) return NextResponse.redirect(failUrl);
  const { product, plan } = found;
  const service = isServicePlan(plan);

  let paid: PluginOrderRecord = order;

  if (order.status !== 'paid') {
    let shaparakRefId: string | undefined;
    try {
      if (!cb.ok) throw new Error(`payment not completed (status ${searchParams.get('status') ?? '?'})`);
      ({ bankRef: shaparakRefId } = await verifyPayment({ gateway: cb.gateway, orderId, ref: transId, amountToman: order.amountToman }));
    } catch (err) {
      console.error('[plugins] verify failed:', err);
      await markOrderFailed(order);
      return NextResponse.redirect(failUrl);
    }

    const now = new Date();
    paid = await markOrderPaid(order, {
      transId,
      shaparakRef: shaparakRefId,
      licenseKey: generateLicenseKey(product.licensePrefix),
      licenseSite: order.siteDomain ?? null,
      updatesUntil: addMonths(now, plan.updateMonths ?? 12),
      supportUntil: addMonths(now, plan.supportMonths ?? 3),
    });

    await notifyPaid(paid, product.name, plan.name, service).catch((err) => console.error('[plugins] notify failed:', err));
  }

  if (service) {
    // setup service: nothing to download; the product page confirms the order
    const doneUrl = new URL(`/fa/plugins/${paid.productSlug}/`, getSiteUrl());
    doneUrl.searchParams.set('payment', 'success');
    doneUrl.searchParams.set('order', paid.orderId);
    doneUrl.hash = 'pricing';
    return NextResponse.redirect(doneUrl);
  }

  const token = createPluginAccessToken({
    product: paid.productSlug,
    plan: paid.planId,
    orderId: paid.orderId,
    licenseKey: paid.licenseKey ?? '',
    email: paid.customerEmail,
  });

  const successUrl = new URL(`/fa/plugins/${paid.productSlug}/success/`, getSiteUrl());
  successUrl.searchParams.set('token', token);
  return NextResponse.redirect(successUrl);
}

async function notifyPaid(order: PluginOrderRecord, productName: string, planName: string, service = false) {
  if (!isMailConfigured()) {
    console.warn('[plugins] SMTP not configured — paid order not emailed:', order.orderId);
    return;
  }
  const accessToken = createPluginAccessToken({
    product: order.productSlug,
    plan: order.planId,
    orderId: order.orderId,
    licenseKey: order.licenseKey ?? '',
    email: order.customerEmail,
  });
  const accessUrl = `${getSiteUrl()}/fa/plugins/${order.productSlug}/success/?token=${encodeURIComponent(accessToken)}`;
  const fmtDate = (d?: Date | null) => (d ? new Date(d).toLocaleDateString('fa-IR') : '—');

  if (service) {
    const info = [
      `محصول: ${productName} — نسخهٔ ${planName} (نصب و راه‌اندازی)`,
      `شمارهٔ سفارش: ${order.orderId}`,
      `مبلغ: ${order.amountToman.toLocaleString('fa-IR')} تومان`,
      `پشتیبانی و به‌روزرسانی تا: ${fmtDate(order.supportUntil)}`,
    ];
    const buyer = `خریدار: ${order.customerName} — ${order.customerEmail} — ${order.customerPhone}`;
    await sendSiteMail({
      to: order.customerEmail,
      subject: `رسید خرید ${productName} — سفارش ${order.orderId}`,
      text: [`${order.customerName} عزیز، پرداخت شما تأیید شد.`, '', ...info, '', 'تا ۲ روز کاری برای نصب و راه‌اندازی با شما تماس می‌گیریم.'].join('\n'),
      html: `<div dir="rtl" style="font-family:Tahoma,sans-serif;line-height:1.9">
      <p>${escapeHtml(order.customerName)} عزیز، پرداخت شما تأیید شد.</p>
      <ul>${info.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>
      <p>تا ۲ روز کاری برای نصب و راه‌اندازی با شما تماس می‌گیریم.</p>
    </div>`,
    });
    await sendSiteMail({
      subject: `سفارش نصب ${productName} (${planName}) — ${order.orderId}`,
      text: [...info, buyer, `تراکنش: ${order.transId ?? ''} / ${order.shaparakRef ?? ''}`, `UTM: ${JSON.stringify(order.utm ?? {})}`].join('\n'),
      html: `<pre dir="rtl">${escapeHtml([...info, buyer, `تراکنش: ${order.transId ?? ''} / ${order.shaparakRef ?? ''}`].join('\n'))}</pre>`,
    });
    return;
  }

  const lines = [
    `محصول: ${productName} — نسخهٔ ${planName}`,
    `شمارهٔ سفارش: ${order.orderId}`,
    `کلید مجوز: ${order.licenseKey}`,
    `وب‌سایت: ${order.licenseSite || 'هنگام فعال‌سازی ثبت می‌شود'}`,
    `به‌روزرسانی تا: ${fmtDate(order.updatesUntil)}`,
    `پشتیبانی تا: ${fmtDate(order.supportUntil)}`,
  ];

  await sendSiteMail({
    to: order.customerEmail,
    subject: `خرید ${productName} — کلید مجوز و لینک دانلود`,
    text: [`${order.customerName} عزیز، پرداخت شما تأیید شد.`, '', ...lines, '', `دانلود و جزئیات مجوز (معتبر تا ۷ روز): ${accessUrl}`, '', 'پس از انقضای لینک، با شمارهٔ سفارش و همین ایمیل از صفحهٔ محصول دوباره دسترسی بگیرید.'].join('\n'),
    html: `<div dir="rtl" style="font-family:Tahoma,sans-serif;line-height:1.9">
      <p>${escapeHtml(order.customerName)} عزیز، پرداخت شما تأیید شد.</p>
      <ul>${lines.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>
      <p><a href="${accessUrl}">دانلود افزونه و مشاهدهٔ مجوز</a> (لینک تا ۷ روز معتبر است)</p>
      <p style="color:#666;font-size:12px">پس از انقضای لینک، با شمارهٔ سفارش و همین ایمیل از صفحهٔ محصول دوباره دسترسی بگیرید.</p>
    </div>`,
  });

  await sendSiteMail({
    subject: `سفارش جدید ${productName} (${planName}) — ${order.orderId}`,
    text: [...lines, `خریدار: ${order.customerName} — ${order.customerEmail} — ${order.customerPhone}`, `مبلغ: ${order.amountToman} تومان`, `تراکنش: ${order.transId ?? ''} / ${order.shaparakRef ?? ''}`, `ذخیره‌سازی: ${order.storage}`, `UTM: ${JSON.stringify(order.utm ?? {})}`].join('\n'),
    html: `<pre dir="rtl">${escapeHtml([...lines, `خریدار: ${order.customerName} — ${order.customerEmail} — ${order.customerPhone}`, `مبلغ: ${order.amountToman} تومان`, `تراکنش: ${order.transId ?? ''} / ${order.shaparakRef ?? ''}`, `ذخیره‌سازی: ${order.storage}`, `UTM: ${JSON.stringify(order.utm ?? {})}`].join('\n'))}</pre>`,
  });
}
