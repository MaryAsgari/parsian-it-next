import 'server-only';
import nodemailer from 'nodemailer';
import { SITE } from '@/config/site';

/** همان تنظیمات SMTP فرم تماس سایت */
export function isMailConfigured(): boolean {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

export async function sendSiteMail(opts: {
  to?: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}): Promise<void> {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) throw new Error('SMTP is not configured');

  const port = Number(process.env.SMTP_PORT ?? 587);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
    port,
    secure,
    auth: { user, pass },
    ...(secure ? {} : { requireTLS: true }),
  });

  await transporter.sendMail({
    from: `"Parsian IT" <${user}>`,
    to: opts.to ?? process.env.CONTACT_EMAIL ?? SITE.email,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text: opts.text,
    html: opts.html,
  });
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
