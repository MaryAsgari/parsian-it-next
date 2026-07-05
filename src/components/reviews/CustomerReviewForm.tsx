'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star } from 'lucide-react';
import { submitCustomerReviewAction } from '@/actions/review-requests';
import { REVIEW_QUESTIONS } from '@/types/review-request';
import { cn } from '@/lib/utils';

interface Props {
  token: string;
  prefilledName?: string | null;
  prefilledProject?: string | null;
}

export default function CustomerReviewForm({ token, prefilledName, prefilledProject }: Props) {
  const router = useRouter();
  const [form, setForm] = useState({
    customerName: prefilledName ?? '',
    projectName: prefilledProject ?? '',
    rating: 5,
    answerQuality: '',
    answerCommunication: '',
    answerExpectation: '',
    answerRecommendation: '',
    publicComment: '',
    allowPublish: false,
  });
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  const setAnswer = (key: keyof typeof form, value: string | number | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError('');

    const result = await submitCustomerReviewAction({
      token,
      ...form,
      publicComment: form.publicComment || undefined,
    });

    setSending(false);
    if (result.ok === false) {
      setError(result.error);
      return;
    }

    router.push(`/review/${token}/thank-you/`);
  };

  return (
    <form className="customer-review-form" onSubmit={handleSubmit}>
      <div className="customer-review-form__grid">
        <label className="customer-review-form__field">
          <span>نام و نام خانوادگی</span>
          <input
            required
            value={form.customerName}
            onChange={(e) => setAnswer('customerName', e.target.value)}
            placeholder="نام شما"
          />
        </label>

        <label className="customer-review-form__field">
          <span>نام شرکت / پروژه</span>
          <input
            required
            value={form.projectName}
            onChange={(e) => setAnswer('projectName', e.target.value)}
            placeholder="مثلاً UsedConex"
          />
        </label>
      </div>

      <label className="customer-review-form__field">
        <span>امتیاز کلی همکاری</span>
        <div className="customer-review-form__stars" role="group" aria-label="امتیاز">
          {Array.from({ length: 5 }, (_, i) => {
            const value = i + 1;
            const active = value <= form.rating;
            return (
              <button
                key={value}
                type="button"
                className={cn('customer-review-form__star', active && 'customer-review-form__star--active')}
                onClick={() => setAnswer('rating', value)}
                aria-label={`${value} ستاره`}
              >
                <Star size={24} fill={active ? 'var(--brand-teal)' : 'transparent'} stroke="var(--brand-teal)" />
              </button>
            );
          })}
        </div>
      </label>

      {REVIEW_QUESTIONS.map((question, index) => {
        const keys = [
          'answerQuality',
          'answerCommunication',
          'answerExpectation',
          'answerRecommendation',
        ] as const;
        const key = keys[index];
        return (
          <label key={question} className="customer-review-form__field">
            <span>{index + 1}. {question}</span>
            <textarea
              required
              rows={3}
              value={form[key]}
              onChange={(e) => setAnswer(key, e.target.value)}
              placeholder="پاسخ شما…"
            />
          </label>
        );
      })}

      <label className="customer-review-form__field">
        <span>متن نظر برای نمایش در سایت (اختیاری)</span>
        <textarea
          rows={4}
          value={form.publicComment}
          onChange={(e) => setAnswer('publicComment', e.target.value)}
          placeholder="اگر مایلید خلاصه‌ای از تجربه‌تان در سایت نمایش داده شود، اینجا بنویسید…"
        />
      </label>

      <label className="customer-review-form__checkbox">
        <input
          type="checkbox"
          checked={form.allowPublish}
          onChange={(e) => setAnswer('allowPublish', e.target.checked)}
        />
        <span>اجازه می‌دهم نظر من در سایت منتشر شود</span>
      </label>

      {error ? <p className="customer-review-form__error">{error}</p> : null}

      <button type="submit" className="btn-primary customer-review-form__submit" disabled={sending}>
        {sending ? 'در حال ارسال…' : 'ثبت نظر'}
      </button>
    </form>
  );
}
