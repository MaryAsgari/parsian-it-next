import { ct } from '@/lib/content-i18n/server';
import { ChevronDown } from 'lucide-react';
import OrderAccessForm from './OrderAccessForm';

export default function ProductFAQ({ items, slug }: { items: { q: string; a: string }[]; slug: string }) {
  return (
    <section className="lb-sec" aria-labelledby="lb-faq-title" style={{ background: 'var(--lb-mist)' }}>
      <div className="lb-wrap">
        <div className="lb-faq">
          <div className="lb-head" style={{ marginBottom: 0 }}>
            <h2 className="lb-h2" id="lb-faq-title">
              {ct("مجوز، نصب و پشتیبانی")}
            </h2>
            <p className="lb-lead">{ct("پاسخ سؤال‌هایی که معمولاً پیش از خرید پرسیده می‌شود.")}</p>
          </div>
          <div className="lb-faq__list">
            {items.map((item, i) => (
              <details key={item.q} open={i === 0}>
                <summary>
                  <span>{item.q}</span>
                  <ChevronDown size={18} aria-hidden />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
        <OrderAccessForm slug={slug} />
      </div>
    </section>
  );
}
