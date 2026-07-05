import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'با تشکر | پارسیان آی‌تی',
  robots: { index: false, follow: false },
};

export default function ReviewThankYouPage() {
  return (
    <main className="customer-review-page" dir="rtl">
      <div className="customer-review-page__inner">
        <div className="customer-review-page__state card customer-review-page__state--success">
          <h1>با تشکر از شما</h1>
          <p>نظر شما با موفقیت ثبت شد. تیم پارسیان آی‌تی از بازخورد شما قدردانی می‌کند.</p>
          <Link href="https://parsianitco.com/fa/" className="testimonials-cta">
            بازگشت به وبسایت
          </Link>
        </div>
      </div>
    </main>
  );
}
