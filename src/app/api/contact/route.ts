import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { SITE } from '@/config/site';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim();
    const service = String(body.service ?? '').trim();
    const message = String(body.message ?? '').trim();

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
      subject: `پیام جدید از وبسایت — ${name}`,
      text: [
        `نام: ${name}`,
        `ایمیل: ${email}`,
        `نوع پروژه: ${service || '—'}`,
        '',
        'پیام:',
        message || '—',
      ].join('\n'),
      html: `
        <h2>پیام جدید از فرم تماس وبسایت</h2>
        <p><strong>نام:</strong> ${name}</p>
        <p><strong>ایمیل:</strong> <a href="mailto:${email}">${email}</a></p>
        <p><strong>نوع پروژه:</strong> ${service || '—'}</p>
        <hr />
        <p><strong>پیام:</strong></p>
        <p>${(message || '—').replace(/\n/g, '<br />')}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact form email error:', err);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
