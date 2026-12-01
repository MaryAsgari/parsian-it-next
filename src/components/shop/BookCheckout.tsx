'use client';

import { waUrl } from '@/lib/whatsapp';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatToman, type BookProduct } from '@/config/books';
import { type Locale, localeConfig } from '@/lib/i18n';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
  book: BookProduct;
  paymentFailed?: boolean;
}

export default function BookCheckout({ locale, messages, book, paymentFailed }: Props) {
  const dir = localeConfig[locale].dir;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const t = (key: string) => messages[key] ?? key;
  const bookText = (field: 'title' | 'subtitle' | 'author' | 'description') =>
    book[field][locale as keyof typeof book.title] ?? book[field].fa;

  const handleCheckout = async () => {
    window.open(waUrl(`سلام، می‌خواهم کتاب «${bookText('title')}» را خریداری کنم.`), '_blank', 'noopener');
    return;
    if (!name.trim() || !email.trim() || !mobile.trim()) {
      setError(t('shop.error.fields'));
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/shop/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId: book.id, name, email, mobile, locale }),
      });
      const data = await res.json();
      if (!res.ok || !data.paymentUrl) throw new Error(data.error ?? 'checkout_failed');
      window.location.href = data.paymentUrl;
    } catch {
      setError(t('shop.error.checkout'));
      setLoading(false);
    }
  };

  return (
    <section className="section">
      <div className="container">
        <Link
          href={`/${locale}/shop`}
          className="inline-flex items-center gap-2 text-sm text-[var(--text2)] hover:text-[var(--primary)] mb-8 reveal"
        >
          ← {t('shop.backToShop')}
        </Link>

        {paymentFailed && (
          <div className="mb-6 p-4 rounded-xl border border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--text)] text-sm text-center reveal">
            {t('shop.paymentFailed')}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto reveal">
          <div className="card overflow-hidden" style={{ padding: 0 }}>
            <div className="relative aspect-[4/3] bg-[var(--surface2)]">
              <Image
                src={book.cover}
                alt={bookText('title')}
                fill
                className="object-contain p-6"
                sizes="(max-width:1024px) 100vw, 50vw"
                priority
              />
            </div>
            <div className={`stack ${dir === 'ltr' ? 'text-left' : 'text-right'}`} style={{ padding: 'var(--space-6)' }}>
              <h1 className="text-2xl font-extrabold text-[var(--text)]">{bookText('title')}</h1>
              <p className="text-[var(--color-secondary)] font-semibold">{bookText('subtitle')}</p>
              <p className="text-[.85rem] text-[var(--text2)] leading-relaxed">{bookText('description')}</p>
              <p className="text-[.78rem] text-[var(--text3)]">{bookText('author')}</p>
              <span className="badge w-fit">{t('shop.format')}</span>
            </div>
          </div>

          <div className="card stack" style={{ padding: 'var(--space-6)' }}>
            <div className="text-center stack" style={{ gap: 'var(--space-2)' }}>
              <p className="text-[.8rem] text-[var(--text3)]">{t('shop.priceLabel')}</p>
              <p className="font-en text-3xl font-black text-[var(--primary)]">
                {formatToman(book.priceToman, locale)}
              </p>
            </div>

            <hr className="border-[var(--border)]" />

            <h2 className="font-bold text-[var(--text)] text-center">{t('shop.checkoutTitle')}</h2>
            <p className="text-[.8rem] text-[var(--text2)] text-center">{t('shop.checkoutSub')}</p>

            <div className="stack" style={{ gap: 'var(--space-3)' }}>
              <div className="stack" style={{ gap: 'var(--space-2)' }}>
                <label className="form-label">{t('shop.name')}</label>
                <input className="input-field" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="stack" style={{ gap: 'var(--space-2)' }}>
                <label className="form-label">{t('shop.email')}</label>
                <input type="email" className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="stack" style={{ gap: 'var(--space-2)' }}>
                <label className="form-label">{t('shop.mobile')}</label>
                <input
                  type="tel"
                  className="input-field font-en"
                  dir="ltr"
                  placeholder="0912..."
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
              </div>
            </div>

            {error && <p className="text-sm text-[var(--accent)] text-center">{error}</p>}

            <button
              type="button"
              className="btn-primary w-full disabled:opacity-50"
              disabled={loading}
              onClick={handleCheckout}
            >
              {loading ? t('shop.paying') : t('shop.pay')}
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}
