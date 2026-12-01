import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getLabsProduct } from '@/config/products';
import { normalizeDatabaseUrl } from '@/lib/database-url';
import { escapeHtml, isMailConfigured, sendSiteMail } from '@/lib/plugins/mail';
import { clientIp, rateLimit } from '@/lib/plugins/rate-limit';
import { prisma } from '@/lib/prisma';

const schema = z.object({
  product: z.string().min(1).max(60),
  fullName: z.string().trim().min(2).max(80),
  contact: z.string().trim().min(5).max(120),
  websiteUrl: z.string().trim().max(200).optional().default(''),
  platform: z.string().trim().max(60).optional().default(''),
  features: z.array(z.string().trim().max(80)).max(12).optional().default([]),
  description: z.string().trim().max(3000).optional().default(''),
  consent: z.literal(true),
  /** فیلد تله برای ربات‌ها — باید خالی بماند */
  company: z.string().max(0).optional(),
  utm: z.record(z.string(), z.string().max(120)).optional(),
});

/**
 * ثبت درخواست نسخهٔ اختصاصی.
 * درخواست هم در دیتابیس ذخیره و هم برای تیم ایمیل می‌شود.
 * اگر هیچ‌کدام موفق نشود، خطا برگردانده می‌شود تا کاربر بداند پیامش ثبت نشده — هیچ درخواستی بی‌صدا حذف نمی‌شود.
 */
export async function POST(request: Request) {
  if (!rateLimit(`lead:${clientIp(request)}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: 'too_many_requests' }, { status: 429 });
  }

  let input: z.infer<typeof schema>;
  try {
    input = schema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: 'invalid_fields' }, { status: 400 });
  }

  const product = getLabsProduct(input.product);
  if (!product) return NextResponse.json({ error: 'unknown_product' }, { status: 404 });

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.contact);
  const digits = input.contact.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, '');
  if (!isEmail && (digits.length < 10 || digits.length > 13)) {
    return NextResponse.json({ error: 'invalid_contact' }, { status: 400 });
  }

  const utm = input.utm
    ? Object.fromEntries(Object.entries(input.utm).filter(([k]) => /^utm_(source|medium|campaign|content|term)$/.test(k)))
    : {};

  let savedId: string | null = null;
  normalizeDatabaseUrl();
  if (process.env.DATABASE_URL) {
    try {
      const row = await prisma.pluginLead.create({
        data: {
          productSlug: product.slug,
          fullName: input.fullName,
          contact: input.contact,
          websiteUrl: input.websiteUrl || null,
          platform: input.platform || null,
          features: input.features,
          description: input.description || null,
          utm,
        },
      });
      savedId = row.id;
    } catch (err) {
      console.error('[plugins] lead DB save failed:', err);
    }
  }

  let emailed = false;
  if (isMailConfigured()) {
    const rows: [string, string][] = [
      ['محصول', product.name],
      ['نام', input.fullName],
      ['راه ارتباط', input.contact],
      ['وب‌سایت', input.websiteUrl || '—'],
      ['پلتفرم', input.platform || '—'],
      ['قابلیت‌های موردنیاز', input.features.join('، ') || '—'],
      ['توضیحات', input.description || '—'],
      ['کمپین', Object.entries(utm).map(([k, v]) => `${k}=${v}`).join(' ') || 'مستقیم'],
      ['شناسهٔ ذخیره', savedId ?? 'ذخیره در دیتابیس انجام نشد'],
    ];
    try {
      await sendSiteMail({
        subject: `درخواست نسخهٔ اختصاصی ${product.name} — ${input.fullName}`,
        replyTo: isEmail ? input.contact : undefined,
        text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
        html: `<div dir="rtl" style="font-family:Tahoma,sans-serif;line-height:1.9"><h2>درخواست نسخهٔ اختصاصی</h2>${rows
          .map(([k, v]) => `<p><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v).replace(/\n/g, '<br/>')}</p>`)
          .join('')}</div>`,
      });
      emailed = true;
      if (savedId) {
        await prisma.pluginLead.update({ where: { id: savedId }, data: { emailSent: true } }).catch(() => undefined);
      }
    } catch (err) {
      console.error('[plugins] lead email failed:', err);
    }
  }

  if (!savedId && !emailed) {
    console.error('[plugins] LEAD NOT STORED — payload:', JSON.stringify({ ...input, utm }));
    return NextResponse.json({ error: 'lead_not_stored' }, { status: 503 });
  }

  return NextResponse.json({ ok: true });
}
