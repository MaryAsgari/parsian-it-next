'use server';

import { redirect } from 'next/navigation';
import {
  createAdminSession,
  clearAdminSession,
  verifyAdminPassword,
} from '@/lib/auth/admin';
import { adminLoginSchema } from '@/lib/validations/review-request';

export type AdminActionResult =
  | { ok: true }
  | { ok: false; error: string };

export async function adminLoginAction(password: string): Promise<AdminActionResult> {
  const parsed = adminLoginSchema.safeParse({ password });
  if (!parsed.success) return { ok: false, error: 'رمز عبور نامعتبر است.' };
  if (!verifyAdminPassword(parsed.data.password)) {
    return { ok: false, error: 'رمز عبور اشتباه است.' };
  }
  try {
    await createAdminSession();
  } catch (err) {
    const msg = (err as Error).message;
    if (msg.includes('ADMIN_SESSION_SECRET')) {
      return { ok: false, error: 'تنظیمات سرور ناقص است. ADMIN_SESSION_SECRET را در cPanel تنظیم کنید.' };
    }
    console.error('adminLoginAction:', err);
    return { ok: false, error: 'خطای سرور هنگام ورود. لاگ Node.js را بررسی کنید.' };
  }
  return { ok: true };
}

export async function adminLogoutAction(): Promise<void> {
  await clearAdminSession();
  redirect('/admin/login/');
}
