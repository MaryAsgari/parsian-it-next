import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getReviewRequestByToken } from '@/lib/review-requests';
import CustomerReviewForm from '@/components/reviews/CustomerReviewForm';

export const metadata: Metadata = {
  title: 'نظرسنجی مشتری | پارسیان آی‌تی',
  robots: { index: false, follow: false },
};

interface Props {
  params: Promise<{ token: string }>;
}

export default async function CustomerReviewPage({ params }: Props) {
  const { token } = await params;
  const request = await getReviewRequestByToken(token);

  if (!request) notFound();

  const expired = request.expiresAt ? request.expiresAt < new Date() : false;
  const alreadySubmitted = request.status !== 'pending';

  return (
    <main className="customer-review-page" dir="rtl">
      <div className="customer-review-page__inner">
        <div className="customer-review-page__brand">
          <span className="customer-review-page__logo">Parsian IT</span>
          <p>فرم خصوصی نظرسنجی پس از اتمام همکاری</p>
        </div>

        {alreadySubmitted ? (
          <div className="customer-review-page__state card">
            <h1>این فرم قبلاً تکمیل شده است</h1>
            <p>از زمانی که شما ثبت کردید، امکان ارسال مجدد وجود ندارد.</p>
          </div>
        ) : expired ? (
          <div className="customer-review-page__state card">
            <h1>مهلت تکمیل فرم به پایان رسیده است</h1>
            <p>لطفاً با تیم پارسیان آی‌تی تماس بگیرید تا لینک جدید دریافت کنید.</p>
          </div>
        ) : (
          <>
            <header className="customer-review-page__header">
              <h1>نظر شما برای ما ارزشمند است</h1>
              <p>لطفاً تجربه همکاری خود را در ۴ سؤال کوتاه با ما به اشتراک بگذارید.</p>
            </header>
            <CustomerReviewForm
              token={token}
              prefilledName={request.customerName}
              prefilledProject={request.projectName}
            />
          </>
        )}
      </div>
    </main>
  );
}
