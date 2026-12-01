'use client';

import { useCt } from '@/lib/content-i18n/client';
import { MessageCircle } from 'lucide-react';
import { track } from '@/lib/analytics';
import { OPEN_INQUIRY_EVENT } from '@/components/labs/shoppable-reels/PricingPlans';
import type { InquiryDetail } from '@/components/labs/shoppable-reels/CustomInquiryForm';

/** «برای خرید پیام بده»: opens the inquiry dialog for a widget that is sold with web design. */
export default function BuyMessageButton({
  product,
  productName,
  from,
  variant = 'primary',
  label,
  planLabel,
  intro,
}: {
  product: string;
  productName: string;
  from: string;
  variant?: 'primary' | 'ghost' | 'ink';
  label?: string;
  /** shown as the request's subject; default «<name>، همراه طراحی وبسایت» */
  planLabel?: string;
  /** text at the top of the request form; default is the branch-locator wording */
  intro?: string;
}) {
  const ct = useCt();
  label = label ?? ct('برای خرید پیام بده');
  return (
    <button
      type="button"
      className={`lb-btn lb-btn--${variant}`}
      onClick={() => {
        track('plan_selected', { product, plan: 'with-web-design', from });
        const detail: InquiryDetail = {
          label: planLabel ?? ct.t("${productName}، همراه طراحی وبسایت", [productName]),
          title: ct.t("خرید ${productName}", [productName]),
          intro:
            intro ??
            ct('این ویجت همراه طراحی وبسایت تحویل می‌شود. اطلاعات تماس و چند خط دربارهٔ کسب‌وکار و تعداد شعبه‌هایت بنویس؛ شرایط و هزینه را برایت می‌فرستیم.'),
        };
        window.dispatchEvent(new CustomEvent(OPEN_INQUIRY_EVENT, { detail }));
      }}
    >
      <MessageCircle size={18} aria-hidden />
      {label}
    </button>
  );
}
