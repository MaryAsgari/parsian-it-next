'use server';

import { revalidatePath } from 'next/cache';
import { requireAdminSession } from '@/lib/auth/admin';
import {
  approveReviewRequest,
  createReviewRequest,
  deleteReviewRequest,
  publishReviewRequest,
  rejectReviewRequest,
  removeReviewAvatar,
  submitCustomerReview,
  unpublishReviewRequest,
  updateReviewAvatarGender,
  updateReviewPublicComment,
  uploadReviewAvatar,
} from '@/lib/review-requests';
import {
  createReviewRequestSchema,
  customerReviewSubmitSchema,
  removeReviewAvatarSchema,
  updatePublicCommentSchema,
  updateReviewAvatarGenderSchema,
} from '@/lib/validations/review-request';

import type { ActionResult } from '@/types/action-result';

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
      avatarGender: parsed.data.avatarGender,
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

export async function updateReviewAvatarGenderAction(input: unknown): Promise<ActionResult> {
  try {
    await requireAdminSession();
    const parsed = updateReviewAvatarGenderSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: 'انتخاب آواتار نامعتبر است.' };
    await updateReviewAvatarGender(parsed.data.id, parsed.data.avatarGender);
    revalidateReviewPaths();
    return { ok: true, data: undefined as undefined };
  } catch (err) {
    if ((err as Error).message === 'UNAUTHORIZED') return { ok: false, error: 'دسترسی غیرمجاز.' };
    return { ok: false, error: 'ذخیره آواتار ناموفق بود.' };
  }
}

export async function uploadReviewAvatarAction(formData: FormData): Promise<ActionResult<{ avatarUrl: string }>> {
  try {
    await requireAdminSession();
    const id = String(formData.get('id') ?? '');
    const file = formData.get('file');
    if (!id || !(file instanceof File) || file.size === 0) {
      return { ok: false, error: 'فایل تصویر انتخاب نشده است.' };
    }

    const row = await uploadReviewAvatar(id, file);
    revalidateReviewPaths();
    return { ok: true, data: { avatarUrl: row.avatarUrl ?? '' } };
  } catch (err) {
    const code = (err as Error).message;
    if (code === 'UNAUTHORIZED') return { ok: false, error: 'دسترسی غیرمجاز.' };
    if (code === 'INVALID_AVATAR_TYPE') return { ok: false, error: 'فقط JPG، PNG یا WebP مجاز است.' };
    if (code === 'AVATAR_TOO_LARGE') return { ok: false, error: 'حداکثر حجم تصویر ۲ مگابایت است.' };
    console.error('uploadReviewAvatarAction:', err);
    return { ok: false, error: 'آپلود تصویر ناموفق بود.' };
  }
}

export async function removeReviewAvatarAction(input: unknown): Promise<ActionResult> {
  try {
    await requireAdminSession();
    const parsed = removeReviewAvatarSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: 'درخواست نامعتبر است.' };
    await removeReviewAvatar(parsed.data.id);
    revalidateReviewPaths();
    return { ok: true, data: undefined as undefined };
  } catch (err) {
    if ((err as Error).message === 'UNAUTHORIZED') return { ok: false, error: 'دسترسی غیرمجاز.' };
    return { ok: false, error: 'حذف تصویر ناموفق بود.' };
  }
}
