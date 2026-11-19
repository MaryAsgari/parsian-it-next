'use client';

import { Check, Minus } from 'lucide-react';
import type { Plan } from '@/config/products/shoppable-reels';
import { track } from '@/lib/analytics';
import { launchPriceOf, renewalOf } from '@/config/products/pricing';
import InlineBuy, { PaymentResult } from '@/components/labs/InlineBuy';
import Link from 'next/link';

export const OPEN_INQUIRY_EVENT = 'labs:open-inquiry';

interface Props {
  plans: Plan[];
  freeFile: string;
  /** @deprecated plans are bought inline now; kept so old callers compile */
  checkoutBase?: string;
  note: string;
  /** قیمت آغاز فروش را زیر قیمت Basic/Pro نشان بده (از سرور: launchOfferOn()) */
  launchOffer?: boolean;
  /** false while online payment is off: a short note says so under the plans */
  checkoutOpen?: boolean;
  /** last day of the launch offer, e.g. «۲ آذر ۱۴۰۵» */
  launchUntil?: string;
}

const NEGATIVE = /^بدون /;

export default function PricingPlans({ plans, freeFile, note, launchOffer = false, checkoutOpen = true, launchUntil = '' }: Props) {
  return (
    <>
      <PaymentResult />
      <div className="lb-plans">
        {plans.map((p) => (
          <article key={p.id} className={`lb-plan${p.recommended ? ' lb-plan--rec' : ''}`} aria-labelledby={`lb-plan-${p.id}`}>
            {p.recommended && <span className="lb-tag lb-tag--plum lb-plan__rec">پیشنهاد پارسیان</span>}
            <h3 className="lb-plan__name" id={`lb-plan-${p.id}`}>
              {p.name}
              <small className="lb-latin">{p.nameEn}</small>
            </h3>
            <p className="lb-plan__tagline">{p.tagline}</p>

            <div className={`lb-plan__price${p.priceToman > 0 ? ' lb-plan__price--paid' : ''}`}>
              {p.priceFrom && <span className="lb-plan__from">شروع از</span>}
              <span className="lb-plan__amount lb-num">{p.priceToman === 0 ? 'رایگان' : p.priceToman.toLocaleString('fa-IR')}</span>
              {p.priceToman > 0 && <span className="lb-plan__unit">تومان</span>}
              {p.priceToman > 0 && !p.priceFrom && (
                <>
                  {launchOffer && (
                    <span className="lb-plan__launch">
                      آغاز فروش{launchUntil ? ` (تا ${launchUntil})` : ''}: <strong className="lb-num">{launchPriceOf(p.priceToman).toLocaleString('fa-IR')} تومان</strong>
                    </span>
                  )}
                  <span className="lb-plan__renew">تمدید اختیاری از سال دوم: {renewalOf(p.priceToman).toLocaleString('fa-IR')} تومان در سال</span>
                </>
              )}
              {p.priceFrom && <span className="lb-plan__renew">قیمت نهایی پس از برآورد دامنهٔ کار</span>}
            </div>

            <ul className="lb-plan__list">
              {p.features.map((f) => {
                const no = NEGATIVE.test(f);
                return (
                  <li key={f} className={no ? 'lb-plan__no' : undefined}>
                    {no ? <Minus size={16} aria-hidden /> : <Check size={16} aria-hidden />}
                    <span>{f}</span>
                  </li>
                );
              })}
            </ul>

            {p.id === 'free' ? (
              <a
                href={freeFile}
                download
                className="lb-btn lb-btn--ghost lb-btn--block"
                onClick={() => {
                  track('plan_selected', { plan: 'free' });
                  track('free_prompt_downloaded', { from: 'pricing' });
                }}
              >
                {p.cta}
              </a>
            ) : p.id === 'custom' ? (
              <Link href="/fa/#contact" className="lb-btn lb-btn--ink lb-btn--block" onClick={() => track('plan_selected', { plan: 'custom' })}>
                {p.cta}
              </Link>
            ) : (
              <InlineBuy
                product="shoppable-reels"
                plan={p.id === 'pro' ? 'pro' : 'basic'}
                planName={p.name}
                payableToman={launchOffer ? launchPriceOf(p.priceToman) : p.priceToman}
                variant={p.recommended ? 'primary' : 'ink'}
              />
            )}
          </article>
        ))}
      </div>
      <p className="lb-pricing__note">
        {!checkoutOpen ? 'پرداخت آنلاین به‌زودی فعال می‌شود؛ تا آن زمان برای خرید تماس بگیر. ' : null}
        {note}
      </p>
    </>
  );
}
