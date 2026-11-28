'use client';

import { useCt } from '@/lib/content-i18n/client';
import type { ReactNode } from 'react';
import { track } from '@/lib/analytics';
import { OPEN_INQUIRY_EVENT } from '@/components/labs/shoppable-reels/PricingPlans';
import type { InquiryDetail } from '@/components/labs/shoppable-reels/CustomInquiryForm';

/** دکمهٔ کارت قیمت: یا به پرداخت آنلاین می‌رود، یا فرم درخواست را با نام پلن باز می‌کند */
export default function LabsPlanButton({
  product,
  plan,
  href,
  variant,
  label,
  title,
  children,
}: {
  product: string;
  plan: string;
  href?: string;
  variant: 'primary' | 'ink';
  label: string;
  title: string;
  children: ReactNode;
}) {
  const ct = useCt();
  const cls = `lb-btn lb-btn--block lb-btn--${variant}`;
  if (href) {
    return (
      <a href={href} className={cls} onClick={() => track('plan_selected', { product, plan })}>
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={cls}
      onClick={() => {
        track('plan_selected', { product, plan });
        const detail: InquiryDetail = {
          label,
          title,
          intro: ct('اطلاعات تماست را بگذار؛ پیش‌فاکتور و مراحل نصب را برایت می‌فرستیم.'),
        };
        window.dispatchEvent(new CustomEvent(OPEN_INQUIRY_EVENT, { detail }));
      }}
    >
      {children}
    </button>
  );
}
