'use client';

import { Check, Minus } from 'lucide-react';
import { track } from '@/lib/analytics';
import { OPEN_INQUIRY_EVENT } from '@/components/labs/shoppable-reels/PricingPlans';
import type { InquiryDetail } from '@/components/labs/shoppable-reels/CustomInquiryForm';

export interface EditionCard {
  id: string;
  name: string;
  nameEn: string;
  tagline: string;
  /** null: no price yet, the button asks for it by message */
  priceToman: number | null;
  features: string[];
  recommended?: boolean;
}

const NEGATIVE = /^بدون /;

/** Two or three edition cards; every button opens the request form with the edition's name. */
export default function EditionCards({ product, productName, editions }: { product: string; productName: string; editions: EditionCard[] }) {
  return (
    <div className={`lb-plans lb-plans--${editions.length}`}>
      {editions.map((e) => (
        <article key={e.id} className={`lb-plan${e.recommended ? ' lb-plan--rec' : ''}`} aria-labelledby={`lb-ed-${e.id}`}>
          {e.recommended && <span className="lb-tag lb-tag--plum lb-plan__rec">پیشنهاد پارسیان</span>}
          <h3 className="lb-plan__name" id={`lb-ed-${e.id}`}>
            {e.name}
            <small className="lb-latin">{e.nameEn}</small>
          </h3>
          <p className="lb-plan__tagline">{e.tagline}</p>

          <div className={`lb-plan__price${e.priceToman ? ' lb-plan__price--paid' : ''}`}>
            {e.priceToman ? (
              <>
                <span className="lb-plan__amount lb-num">{e.priceToman.toLocaleString('fa-IR')}</span>
                <span className="lb-plan__unit">تومان</span>
              </>
            ) : (
              <span className="lb-plan__ask">قیمت را با پیام می‌گوییم</span>
            )}
          </div>

          <ul className="lb-plan__list">
            {e.features.map((f) => {
              const no = NEGATIVE.test(f);
              return (
                <li key={f} className={no ? 'lb-plan__no' : undefined}>
                  {no ? <Minus size={16} aria-hidden /> : <Check size={16} aria-hidden />}
                  <span>{f}</span>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className={`lb-btn lb-btn--block ${e.recommended ? 'lb-btn--primary' : 'lb-btn--ink'}`}
            onClick={() => {
              track('plan_selected', { product, plan: e.id, from: 'editions' });
              const detail: InquiryDetail = {
                label: `${productName}، نسخهٔ ${e.name} (${e.nameEn})`,
                title: `خرید نسخهٔ ${e.name}`,
                intro: 'اطلاعات تماست را بگذار و بنویس سایتت با چه چیزی ساخته شده؛ قیمت، نصب و تحویل را برایت می‌فرستیم.',
              };
              window.dispatchEvent(new CustomEvent(OPEN_INQUIRY_EVENT, { detail }));
            }}
          >
            درخواست نسخهٔ {e.name}
          </button>
        </article>
      ))}
    </div>
  );
}
