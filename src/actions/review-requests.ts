'use server';

import { revalidatePath } from 'next/cache';
import { requireAdminSession } from '@/lib/auth/admin';
import {
  approveReviewRequest,
  createReviewRequest,
  deleteReviewRequest,
  publishReviewRequest,
  rejectReviewRequest,
  submitCustomerReview,
  unpublishReviewRequest,
  updateReviewPublicComment,
} from '@/lib/review-requests';
import {
  createReviewRequestSchema,
  customerReviewSubmitSchema,
  updatePublicCommentSchema,
} from '@/lib/validations/review-request';

export type ActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function revalidateReviewPaths() {
  revalidatePath('/');
  revalidatePath('/fa');
  revalidatePath('/en');
  revalidatePath('/ar');
  revalidatePath('/admin/reviews');
}

export async function createReviewRequestAction(
  input: unknown,
): Promise<ActionResult<{ token: string; link: string }>> {
  try {
    await requireAdminSession();
    const parsed = createReviewRequestSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: 'اطلاعات درخواست نامعتبر است.' };

    const row = await createReviewRequest({
      customerName: parsed.data.customerName,
      customerEmail: parsed.data.customerEmail || undefined,
      projectName: parsed.data.projectName,
      serviceName: parsed.data.serviceName,
      expiresInDays: parsed.data.expiresInDays,
    });

    const { buildReviewLink } = await import('@/lib/review-link');
    revalidatePath('/admin/reviews');
    return { ok: true, data: { token: row.token, link: buildReviewLink(row.token) } };
  } catch (err) {
    if ((err as Error).message === 'UNAUTHORIZED') return { ok: false, error: 'دسترسی غیرمجاز.' };
    console.error('createReviewRequestAction:', err);
    return { ok: false, error: (err as Error).message || 'ایجاد لینک ناموفق بود.' };
  }
}

export async function submitCustomerReviewAction(input: unknown): Promise<ActionResult> {
  const parsed = customerReviewSubmitSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'لطفاً همه فیلدهای الزامی را کامل کنید.' };

  try {
    await submitCustomerReview(parsed.data);
    revalidateReviewPaths();
    return { ok: true, data: undefined as undefined };
  } catch (err) {
    const code = (err as Error).message;
    if (code === 'NOT_FOUND') return { ok: false, error: 'لینک نظرسنجی معتبر نیست.' };
    if (code === 'ALREADY_SUBMITTED') return { ok: false, error: 'این فرم قبلاً تکمیل شده است.' };
    if (code === 'EXPIRED') return { ok: false, error: 'مهلت تکمیل این فرم به پایان رسیده است.' };
    if (code === 'DB_UNAVAILABLE') {
      return { ok: false, error: 'سرویس موقتاً در دسترس نیست. لطفاً بعداً تلاش کنید.' };
    }
    console.error('submitCustomerReviewAction:', err);
    return { ok: false, error: 'ثبت نظر ناموفق بود.' };
  }
}

export async function approveReviewAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminSession();
    await approveReviewRequest(id);
    revalidateReviewPaths();
    return { ok: true, data: undefined as undefined };
  } catch (err) {
    const code = (err as Error).message;
    if (code === 'UNAUTHORIZED') return { ok: false, error: 'دسترسی غیرمجاز.' };
    if (code === 'PUBLISH_NOT_ALLOWED') return { ok: false, error: 'مشتری اجازه انتشار نداده است.' };
    if (code === 'RATING_TOO_LOW') return { ok: false, error: 'امتیاز کمتر از ۴ است.' };
    return { ok: false, error: 'تأیید ناموفق بود.' };
  }
}

export async function rejectReviewAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminSession();
    await rejectReviewRequest(id);
    revalidateReviewPaths();
    return { ok: true, data: undefined as undefined };
  } catch (err) {
    if ((err as Error).message === 'UNAUTHORIZED') return { ok: false, error: 'دسترسی غیرمجاز.' };
    return { ok: false, error: 'رد کردن ناموفق بود.' };
  }
}

export async function publishReviewAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminSession();
    await publishReviewRequest(id);
    revalidateReviewPaths();
    return { ok: true, data: undefined as undefined };
  } catch (err) {
    const code = (err as Error).message;
    if (code === 'UNAUTHORIZED') return { ok: false, error: 'دسترسی غیرمجاز.' };
    if (code === 'PUBLISH_NOT_ALLOWED') return { ok: false, error: 'مشتری اجازه انتشار نداده است.' };
    if (code === 'RATING_TOO_LOW') return { ok: false, error: 'امتیاز کمتر از ۴ است.' };
    if (code === 'MISSING_PUBLIC_COMMENT') return { ok: false, error: 'متن عمومی نظر خالی است.' };
    return { ok: false, error: 'انتشار ناموفق بود.' };
  }
}

export async function unpublishReviewAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminSession();
    await unpublishReviewRequest(id);
    revalidateReviewPaths();
    return { ok: true, data: undefined as undefined };
  } catch (err) {
    if ((err as Error).message === 'UNAUTHORIZED') return { ok: false, error: 'دسترسی غیرمجاز.' };
    return { ok: false, error: 'لغو انتشار ناموفق بود.' };
  }
}

export async function updatePublicCommentAction(input: unknown): Promise<ActionResult> {
  try {
    await requireAdminSession();
    const parsed = updatePublicCommentSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: 'متن نظر نامعتبر است.' };
    await updateReviewPublicComment(parsed.data.id, parsed.data.publicComment);
    revalidateReviewPaths();
    return { ok: true, data: undefined as undefined };
  } catch (err) {
    if ((err as Error).message === 'UNAUTHORIZED') return { ok: false, error: 'دسترسی غیرمجاز.' };
    return { ok: false, error: 'ویرایش متن ناموفق بود.' };
  }
}

export async function deleteReviewAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminSession();
    await deleteReviewRequest(id);
    revalidateReviewPaths();
    return { ok: true, data: undefined as undefined };
  } catch (err) {
    if ((err as Error).message === 'UNAUTHORIZED') return { ok: false, error: 'دسترسی غیرمجاز.' };
    return { ok: false, error: 'حذف ناموفق بود.' };
  }
}
