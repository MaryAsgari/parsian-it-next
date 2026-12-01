import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { SITE } from '@/config/site';

const escapeHtml = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Best-effort per-IP limit (in memory, per server process). */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? '').trim().slice(0, 120);
    const email = String(body.email ?? '').trim().slice(0, 160);
    const service = String(body.service ?? '').trim().slice(0, 200);
    const message = String(body.message ?? '').trim().slice(0, 4000);

    // Honeypot filled in → a bot. Answer as if sent, send nothing.
    if (String(body.website ?? '').trim()) {
      return NextResponse.json({ success: true });
    }

    const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
    if (rateLimited(ip)) {
      return NextResponse.json({ error: 'Too many messages, try again later' }, { status: 429 });
    }

    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpUser || !smtpPass) {
      console.error('SMTP_USER or SMTP_PASS is not configured');
      return NextResponse.json({ error: 'Email service is not configured' }, { status: 500 });
    }

    const port = Number(process.env.SMTP_PORT ?? 587);
    const secure = process.env.SMTP_SECURE === 'true' || port === 465;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
      port,
      secure,
      auth: { user: smtpUser, pass: smtpPass },
      ...(secure ? {} : { requireTLS: true }),
    });

    const to = process.env.CONTACT_EMAIL ?? SITE.email;

    await transporter.sendMail({
      from: `"Parsian IT Contact" <${smtpUser}>`,
      to,
      replyTo: email,
      subject: `پیام جدید از وبسایت — ${name.replace(/[\r\n]+/g, ' ')}`,
      text: [
        `نام: ${name}`,
        `ایمیل: ${email}`,
        `نوع پروژه: ${service || '—'}`,
        '',
        'پیام:',
        message || '—',
      ].join('\n'),
      html: `
        <div dir="rtl">
        <h2>پیام جدید از فرم تماس وبسایت</h2>
        <p><strong>نام:</strong> ${escapeHtml(name)}</p>
        <p><strong>ایمیل:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        <p><strong>نوع پروژه:</strong> ${escapeHtml(service || '—')}</p>
        <hr />
        <p><strong>پیام:</strong></p>
        <p>${escapeHtml(message || '—').replace(/\n/g, '<br />')}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact form email error:', err);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
