'use client';

import { useRef, useState, useTransition } from 'react';
import type { ReviewRequest } from '@prisma/client';
import {
  approveReviewAction,
  createReviewRequestAction,
  deleteReviewAction,
  publishReviewAction,
  rejectReviewAction,
  removeReviewAvatarAction,
  unpublishReviewAction,
  updatePublicCommentAction,
  updateReviewAvatarGenderAction,
  uploadReviewAvatarAction,
} from '@/actions/review-requests';
import { buildReviewLink } from '@/lib/review-link';
import { REVIEW_AVATAR_GENDERS, normalizeReviewAvatarGender, type ReviewAvatarGender } from '@/lib/review-avatar';
import type { ReviewFilter } from '@/types/review-request';
import ReviewAvatar from '@/components/ui/ReviewAvatar';
import RatingStars from '@/components/ui/RatingStars';
import { cn } from '@/lib/utils';
import { AlertTriangle, Check, Copy, Trash2, X } from 'lucide-react';

interface Props {
  initialRows: ReviewRequest[];
  initialFilter: ReviewFilter;
  initialSelectedId?: string | null;
  dbReady?: boolean;
}

const FILTERS: { key: ReviewFilter; label: string }[] = [
  { key: 'all', label: 'همه' },
  { key: 'pending', label: 'در انتظار پاسخ' },
  { key: 'submitted', label: 'ثبت‌شده' },
  { key: 'high_rating', label: 'امتیاز بالا' },
  { key: 'low_rating', label: 'امتیاز پایین' },
  { key: 'published', label: 'منتشرشده' },
];

const STATUS_LABELS: Record<string, string> = {
  pending: 'در انتظار پاسخ',
  submitted: 'ثبت‌شده',
  pending_publication: 'آماده بررسی انتشار',
  internal_only: 'فقط داخلی',
  approved: 'تأییدشده',
  rejected: 'ردشده',
  published: 'منتشرشده',
};

export default function ReviewsAdminPanel({
  initialRows,
  initialFilter,
  initialSelectedId = null,
  dbReady = true,
}: Props) {
  const resolveInitialSelected = () => {
    if (initialSelectedId && initialRows.some((row) => row.id === initialSelectedId)) {
      return initialRows.find((row) => row.id === initialSelectedId) ?? null;
    }
    return initialRows[0] ?? null;
  };

  const initialSelected = resolveInitialSelected();

  const [rows, setRows] = useState(initialRows);
  const [filter, setFilter] = useState<ReviewFilter>(initialFilter);
  const [selectedId, setSelectedId] = useState<string | null>(initialSelected?.id ?? null);
  const [message, setMessage] = useState('');
  const [publicCommentDraft, setPublicCommentDraft] = useState(initialSelected?.publicComment ?? '');
  const [createForm, setCreateForm] = useState({
    customerName: '',
    customerEmail: '',
    projectName: '',
    serviceName: '',
    expiresInDays: 30,
    avatarGender: 'female' as ReviewAvatarGender,
  });
  const [avatarGenderDraft, setAvatarGenderDraft] = useState<ReviewAvatarGender>(
    normalizeReviewAvatarGender(initialSelected?.avatarGender),
  );
  const [avatarUploading, setAvatarUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [createdLink, setCreatedLink] = useState('');
  const [pending, startTransition] = useTransition();

  const selected = rows.find((row) => row.id === selectedId) ?? null;

  const patchRow = (id: string, patch: Partial<ReviewRequest>) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  };

  const handleSaveComment = (reviewId: string) => {
    startTransition(async () => {
      const result = await updatePublicCommentAction({ id: reviewId, publicComment: publicCommentDraft });
      if (result.ok === false) {
        setMessage(result.error ?? 'ذخیره متن ناموفق بود.');
        return;
      }
      patchRow(reviewId, { publicComment: publicCommentDraft.trim() });
      setMessage('متن ذخیره شد.');
    });
  };

  const handleApprove = (reviewId: string) => {
    startTransition(async () => {
      const result = await approveReviewAction(reviewId);
      if (result.ok === false) {
        setMessage(result.error ?? 'تأیید ناموفق بود.');
        return;
      }
      patchRow(reviewId, { status: 'approved' });
      setMessage('تأیید شد.');
    });
  };

  const handlePublish = (reviewId: string) => {
    startTransition(async () => {
      const comment = publicCommentDraft.trim();
      const savedComment = (selected?.publicComment ?? '').trim();
      if (comment !== savedComment) {
        const saveResult = await updatePublicCommentAction({ id: reviewId, publicComment: comment });
        if (saveResult.ok === false) {
          setMessage(saveResult.error ?? 'ذخیره متن ناموفق بود.');
          return;
        }
        patchRow(reviewId, { publicComment: comment || null });
      }

      const result = await publishReviewAction(reviewId);
      if (result.ok === false) {
        setMessage(result.error ?? 'انتشار ناموفق بود.');
        return;
      }
      patchRow(reviewId, { status: 'published', isPublished: true });
      setMessage('در سایت منتشر شد.');
    });
  };

  const handleUnpublish = (reviewId: string) => {
    startTransition(async () => {
      const result = await unpublishReviewAction(reviewId);
      if (result.ok === false) {
        setMessage(result.error ?? 'لغو انتشار ناموفق بود.');
        return;
      }
      patchRow(reviewId, { status: 'approved', isPublished: false });
      setMessage('انتشار لغو شد.');
    });
  };

  const handleReject = (reviewId: string) => {
    startTransition(async () => {
      const result = await rejectReviewAction(reviewId);
      if (result.ok === false) {
        setMessage(result.error ?? 'رد کردن ناموفق بود.');
        return;
      }
      patchRow(reviewId, { status: 'rejected', isPublished: false });
      setMessage('رد شد.');
    });
  };

  const handleDelete = (reviewId: string) => {
    startTransition(async () => {
      const result = await deleteReviewAction(reviewId);
      if (result.ok === false) {
        setMessage(result.error ?? 'حذف ناموفق بود.');
        return;
      }
      const remaining = rows.filter((row) => row.id !== reviewId);
      setRows(remaining);
      const next = remaining[0] ?? null;
      setSelectedId(next?.id ?? null);
      setPublicCommentDraft(next?.publicComment ?? '');
      setAvatarGenderDraft(normalizeReviewAvatarGender(next?.avatarGender));
      setMessage('حذف شد.');
    });
  };

  const handleCreate = () => {
    startTransition(async () => {
      const result = await createReviewRequestAction(createForm);
      if (result.ok === false) {
        setMessage(result.error ?? 'خطا');
        return;
      }
      setCreatedLink(result.data.link);
      setMessage('لینک نظرسنجی ایجاد شد.');
      window.location.reload();
    });
  };

  const copyLink = async (token: string) => {
    await navigator.clipboard.writeText(buildReviewLink(token));
    setMessage('لینک کپی شد.');
  };

  const handleAvatarUpload = async (reviewId: string, file: File) => {
    const maxBytes = 2 * 1024 * 1024;
    if (file.size > maxBytes) {
      setMessage('حداکثر حجم تصویر ۲ مگابایت است.');
      return;
    }

    setAvatarUploading(true);
    const formData = new FormData();
    formData.set('id', reviewId);
    formData.set('file', file);
    const result = await uploadReviewAvatarAction(formData);
    setAvatarUploading(false);
    if (result.ok === false) {
      setMessage(result.error ?? 'آپلود ناموفق بود.');
      return;
    }
    patchRow(reviewId, { avatarUrl: result.data.avatarUrl });
    setMessage('عکس مشتری آپلود شد.');
  };

  const handleAvatarGenderChange = (reviewId: string, gender: ReviewAvatarGender) => {
    setAvatarGenderDraft(gender);
    startTransition(async () => {
      const result = await updateReviewAvatarGenderAction({ id: reviewId, avatarGender: gender });
      if (result.ok === false) {
        setMessage(result.error ?? 'خطا');
        return;
      }
      patchRow(reviewId, { avatarGender: gender });
      setMessage('نوع آواتار ذخیره شد.');
    });
  };

  const handleRemoveAvatar = (reviewId: string) => {
    startTransition(async () => {
      const result = await removeReviewAvatarAction({ id: reviewId });
      if (result.ok === false) {
        setMessage(result.error ?? 'خطا');
        return;
      }
      patchRow(reviewId, { avatarUrl: null });
      setMessage('عکس حذف شد.');
    });
  };

  return (
    <div className="admin-reviews" dir="rtl">
      <div className="admin-reviews__header">
        <h1>مدیریت نظرسنجی مشتریان</h1>
        <p>لینک اختصاصی بسازید، برای مشتری بفرستید، و پس از بررسی منتشر کنید.</p>
      </div>

      {message ? <p className="admin-reviews__message">{message}</p> : null}

      <section className="admin-reviews__create card">
        <h2>ایجاد لینک جدید</h2>
        <div className="admin-reviews__create-grid">
          <input
            placeholder="نام مشتری (اختیاری)"
            value={createForm.customerName}
            onChange={(e) => setCreateForm((f) => ({ ...f, customerName: e.target.value }))}
          />
          <input
            placeholder="ایمیل (اختیاری)"
            value={createForm.customerEmail}
            onChange={(e) => setCreateForm((f) => ({ ...f, customerEmail: e.target.value }))}
          />
          <input
            placeholder="نام پروژه"
            value={createForm.projectName}
            onChange={(e) => setCreateForm((f) => ({ ...f, projectName: e.target.value }))}
          />
          <input
            placeholder="نام خدمت"
            value={createForm.serviceName}
            onChange={(e) => setCreateForm((f) => ({ ...f, serviceName: e.target.value }))}
          />
        </div>
        <div className="admin-reviews__avatar-gender">
          <span>آواتار پیش‌فرض (بدون عکس)</span>
          <div className="admin-reviews__avatar-gender-btns">
            {REVIEW_AVATAR_GENDERS.map((item) => (
              <button
                key={item.value}
                type="button"
                className={cn(
                  'admin-reviews__avatar-gender-btn',
                  createForm.avatarGender === item.value && 'admin-reviews__avatar-gender-btn--active',
                )}
                onClick={() => setCreateForm((f) => ({ ...f, avatarGender: item.value }))}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <button type="button" className="btn-primary" onClick={handleCreate} disabled={pending || !dbReady}>
          ایجاد لینک
        </button>
        {createdLink ? (
          <div className="admin-reviews__created-link">
            <code>{createdLink}</code>
            <button type="button" onClick={() => navigator.clipboard.writeText(createdLink)}>
              <Copy size={14} /> کپی
            </button>
          </div>
        ) : null}
      </section>

      <div className="admin-reviews__filters">
        {FILTERS.map((item) => (
          <a
            key={item.key}
            href={`/admin/reviews/?filter=${item.key}`}
            className={cn('admin-reviews__filter', filter === item.key && 'admin-reviews__filter--active')}
          >
            {item.label}
          </a>
        ))}
      </div>

      <div className="admin-reviews__layout">
        <div className="admin-reviews__list">
          {rows.map((row) => (
            <button
              key={row.id}
              type="button"
              className={cn('admin-reviews__row card', selectedId === row.id && 'admin-reviews__row--active')}
              onClick={() => {
                setSelectedId(row.id);
                setPublicCommentDraft(row.publicComment ?? '');
                setAvatarGenderDraft(normalizeReviewAvatarGender(row.avatarGender));
                const params = new URLSearchParams(window.location.search);
                params.set('selected', row.id);
                window.history.replaceState(null, '', `/admin/reviews/?${params.toString()}`);
              }}
            >
              <div className="admin-reviews__row-top">
                <strong>{row.customerName || 'بدون نام'}</strong>
                <span>{STATUS_LABELS[row.status] ?? row.status}</span>
              </div>
              <p>{row.projectName || row.serviceName || '—'}</p>
              {row.rating ? <RatingStars rating={row.rating} size={12} /> : null}
            </button>
          ))}
        </div>

        {selected ? (
          <section className="admin-reviews__detail card">
            <div className="admin-reviews__detail-head">
              <div>
                <h2>{selected.customerName || 'مشتری'}</h2>
                <p>{selected.projectName || '—'} {selected.serviceName ? `· ${selected.serviceName}` : ''}</p>
              </div>
              <button type="button" onClick={() => copyLink(selected.token)}>
                <Copy size={14} /> کپی لینک
              </button>
            </div>

            {!selected.allowPublish ? (
              <p className="admin-reviews__warning"><AlertTriangle size={14} /> مشتری اجازه انتشار نداده است.</p>
            ) : null}
            {(selected.rating ?? 0) < 4 ? (
              <p className="admin-reviews__warning"><AlertTriangle size={14} /> امتیاز کمتر از ۴ است.</p>
            ) : null}

            {selected.rating ? <RatingStars rating={selected.rating} /> : null}

            <div className="admin-reviews__avatar card">
              <h3>عکس / آواتار مشتری</h3>
              <p className="admin-reviews__avatar-help">
                عکس واقعی آپلود کنید، یا بدون عکس از آواتار شیک خانم / آقا استفاده می‌شود.
              </p>
              <div className="admin-reviews__avatar-preview">
                <ReviewAvatar
                  name={selected.customerName || 'مشتری'}
                  src={selected.avatarUrl}
                  gender={avatarGenderDraft}
                  width={140}
                  height={175}
                  imageClassName="admin-reviews__avatar-img"
                />
              </div>
              <div className="admin-reviews__avatar-gender-btns">
                {REVIEW_AVATAR_GENDERS.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    className={cn(
                      'admin-reviews__avatar-gender-btn',
                      avatarGenderDraft === item.value && 'admin-reviews__avatar-gender-btn--active',
                    )}
                    disabled={pending || avatarUploading}
                    onClick={() => handleAvatarGenderChange(selected.id, item.value)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="admin-reviews__avatar-actions">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="admin-reviews__avatar-file"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void handleAvatarUpload(selected.id, file);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  className="btn-ghost"
                  disabled={pending || avatarUploading}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {avatarUploading ? 'در حال آپلود…' : 'آپلود عکس مشتری'}
                </button>
                {selected.avatarUrl ? (
                  <button
                    type="button"
                    className="btn-ghost"
                    disabled={pending || avatarUploading}
                    onClick={() => handleRemoveAvatar(selected.id)}
                  >
                    حذف عکس
                  </button>
                ) : null}
              </div>
            </div>

            <dl className="admin-reviews__answers">
              <div><dt>کیفیت همکاری</dt><dd>{selected.answerQuality || '—'}</dd></div>
              <div><dt>ارتباط و پاسخگویی</dt><dd>{selected.answerCommunication || '—'}</dd></div>
              <div><dt>هماهنگی با انتظار</dt><dd>{selected.answerExpectation || '—'}</dd></div>
              <div><dt>پیشنهاد به دیگران</dt><dd>{selected.answerRecommendation || '—'}</dd></div>
            </dl>

            <label className="admin-reviews__comment-edit">
              <span>متن عمومی برای سایت (اختیاری)</span>
              <textarea
                rows={4}
                value={publicCommentDraft}
                onChange={(e) => setPublicCommentDraft(e.target.value)}
              />
              <button
                type="button"
                className="btn-ghost"
                disabled={pending}
                onClick={() => handleSaveComment(selected.id)}
              >
                ذخیره متن
              </button>
            </label>

            <div className="admin-reviews__actions">
              <button type="button" className="btn-ghost" disabled={pending} onClick={() => handleApprove(selected.id)}>
                <Check size={14} /> تأیید
              </button>
              <button type="button" className="btn-primary" disabled={pending} onClick={() => handlePublish(selected.id)}>
                انتشار در سایت
              </button>
              <button type="button" className="btn-ghost" disabled={pending} onClick={() => handleUnpublish(selected.id)}>
                لغو انتشار
              </button>
              <button type="button" className="btn-ghost" disabled={pending} onClick={() => handleReject(selected.id)}>
                <X size={14} /> رد
              </button>
              <button
                type="button"
                className="admin-reviews__delete"
                disabled={pending}
                onClick={() => handleDelete(selected.id)}
              >
                <Trash2 size={14} /> حذف
              </button>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
