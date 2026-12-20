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
    // The short booking form sends a phone number or an email; either one is enough to call the visitor back.
    const phone = String(body.phone ?? '').replace(/(?!^\+)[^\d]/g, '').slice(0, 20);
    const service = String(body.service ?? '').trim().slice(0, 200);
    const message = String(body.message ?? '').trim().slice(0, 4000);
    // Service discovery intake (e.g. "crm-development-discovery" from the CRM page): name is optional,
    // the problem statement (message) is required, and the extra qualification fields go into the lead email.
    const intakeRaw = String(body.intake ?? '').trim();
    const intake = /^[a-z0-9-]{1,60}-discovery$/.test(intakeRaw) ? intakeRaw : '';
    const field = (k: string, max = 300) => String(body[k] ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
    const extra: [string, string][] = intake
      ? [
          ['Intake', intake],
          ['Company', field('company', 160)],
          ['Current tools', field('tools')],
          ['Budget range', field('budget', 60)],
          ['Timeline', field('timeline', 60)],
          ['Found us via', field('heardFrom', 80)],
          ['Landing page', field('landing', 200)],
          ['Referrer', field('referrer', 200)],
          ['UTM', field('utm', 200)],
        ]
      : [];

    // Honeypot filled in → a bot. Answer as if sent, send nothing.
    if (String(body.website ?? '').trim()) {
      return NextResponse.json({ success: true });
    }

    const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
    if (rateLimited(ip)) {
      return NextResponse.json({ error: 'Too many messages, try again later' }, { status: 429 });
    }

    if (intake ? !email || message.length < 10 : !name || (!email && !phone)) {
      return NextResponse.json({ error: intake ? 'Email and a short description are required' : 'Name and a phone number or email are required' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }
    if (!email && !/^\+?\d{8,15}$/.test(phone)) {
      return NextResponse.json({ error: 'Invalid phone number' }, { status: 400 });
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
      ...(email ? { replyTo: email } : {}),
      subject: intake
        ? `[${intake}] New discovery request — ${(name || email).replace(/[\r\n]+/g, ' ')}`
        : `درخواست مشاوره از وبسایت — ${name.replace(/[\r\n]+/g, ' ')}`,
      text: [
        `نام: ${name || '—'}`,
        `تلفن: ${phone || '—'}`,
        `ایمیل: ${email || '—'}`,
        `نوع پروژه: ${service || '—'}`,
        ...extra.map(([k, v]) => `${k}: ${v || '—'}`),
        '',
        'پیام:',
        message || '—',
      ].join('\n'),
      html: `
        <div dir="rtl">
        <h2>${intake ? 'درخواست جلسهٔ discovery از وبسایت' : 'درخواست مشاوره از فرم وبسایت'}</h2>
        <p><strong>نام:</strong> ${escapeHtml(name || '—')}</p>
        <p><strong>تلفن:</strong> ${phone ? `<a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a>` : '—'}</p>
        <p><strong>ایمیل:</strong> ${email ? `<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>` : '—'}</p>
        <p><strong>نوع پروژه:</strong> ${escapeHtml(service || '—')}</p>
        ${extra.map(([k, v]) => `<p dir="ltr"><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v || '—')}</p>`).join('')}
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
