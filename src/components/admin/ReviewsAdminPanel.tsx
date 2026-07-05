'use client';

import { useState, useTransition } from 'react';
import type { ReviewRequest } from '@prisma/client';
import {
  approveReviewAction,
  createReviewRequestAction,
  deleteReviewAction,
  publishReviewAction,
  rejectReviewAction,
  unpublishReviewAction,
  updatePublicCommentAction,
  type ActionResult,
} from '@/actions/review-requests';
import { buildReviewLink } from '@/lib/review-link';
import type { ReviewFilter } from '@/types/review-request';
import RatingStars from '@/components/ui/RatingStars';
import { cn } from '@/lib/utils';
import { AlertTriangle, Check, Copy, Trash2, X } from 'lucide-react';

interface Props {
  initialRows: ReviewRequest[];
  initialFilter: ReviewFilter;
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

export default function ReviewsAdminPanel({ initialRows, initialFilter, dbReady = true }: Props) {
  const [rows, setRows] = useState(initialRows);
  const [filter, setFilter] = useState<ReviewFilter>(initialFilter);
  const [selectedId, setSelectedId] = useState<string | null>(initialRows[0]?.id ?? null);
  const [message, setMessage] = useState('');
  const [publicCommentDraft, setPublicCommentDraft] = useState('');
  const [createForm, setCreateForm] = useState({
    customerName: '',
    customerEmail: '',
    projectName: '',
    serviceName: '',
    expiresInDays: 30,
  });
  const [createdLink, setCreatedLink] = useState('');
  const [pending, startTransition] = useTransition();

  const selected = rows.find((row) => row.id === selectedId) ?? null;

  const run = (fn: () => Promise<ActionResult>, onSuccess?: () => void) => {
    startTransition(async () => {
      const result = await fn();
      if (result.ok === false) {
        setMessage(result.error ?? 'خطا');
        return;
      }
      setMessage('انجام شد.');
      onSuccess?.();
      window.location.reload();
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

            <dl className="admin-reviews__answers">
              <div><dt>کیفیت همکاری</dt><dd>{selected.answerQuality || '—'}</dd></div>
              <div><dt>ارتباط و پاسخگویی</dt><dd>{selected.answerCommunication || '—'}</dd></div>
              <div><dt>هماهنگی با انتظار</dt><dd>{selected.answerExpectation || '—'}</dd></div>
              <div><dt>پیشنهاد به دیگران</dt><dd>{selected.answerRecommendation || '—'}</dd></div>
            </dl>

            <label className="admin-reviews__comment-edit">
              <span>متن عمومی برای سایت</span>
              <textarea
                rows={4}
                value={publicCommentDraft}
                onChange={(e) => setPublicCommentDraft(e.target.value)}
              />
              <button
                type="button"
                className="btn-ghost"
                disabled={pending}
                onClick={() => run(() => updatePublicCommentAction({ id: selected.id, publicComment: publicCommentDraft }))}
              >
                ذخیره متن
              </button>
            </label>

            <div className="admin-reviews__actions">
              <button type="button" className="btn-ghost" disabled={pending} onClick={() => run(() => approveReviewAction(selected.id))}>
                <Check size={14} /> تأیید
              </button>
              <button type="button" className="btn-primary" disabled={pending} onClick={() => run(() => publishReviewAction(selected.id))}>
                انتشار در سایت
              </button>
              <button type="button" className="btn-ghost" disabled={pending} onClick={() => run(() => unpublishReviewAction(selected.id))}>
                لغو انتشار
              </button>
              <button type="button" className="btn-ghost" disabled={pending} onClick={() => run(() => rejectReviewAction(selected.id))}>
                <X size={14} /> رد
              </button>
              <button type="button" className="admin-reviews__delete" disabled={pending} onClick={() => run(() => deleteReviewAction(selected.id))}>
                <Trash2 size={14} /> حذف
              </button>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
