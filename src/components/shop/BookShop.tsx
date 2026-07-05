'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BOOKS, formatToman } from '@/config/books';
import { type Locale, localeConfig } from '@/lib/i18n';
import SectionTitle from '@/components/ui/SectionTitle';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
}

export default function BookShop({ locale, messages }: Props) {
  const dir = localeConfig[locale].dir;
  const t = (key: string) => messages[key] ?? key;
  const bookText = (book: (typeof BOOKS)[number], field: 'title' | 'subtitle' | 'author' | 'description') =>
    book[field][locale as keyof typeof book.title] ?? book[field].fa;

  return (
    <section className="section">
      <div className="container">
        <div className="sec-header reveal">
          <div className="sec-eyebrow">{t('shop.label')}</div>
          <SectionTitle as="h1" title={t('shop.title')} />
          <p>{t('shop.sub')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto reveal">
          {BOOKS.map((book) => (
            <Link
              key={book.id}
              href={`/${locale}/shop/${book.id}`}
              className={`card stack items-stretch overflow-hidden transition-all hover:border-[var(--primary)] ${
                dir === 'ltr' ? 'text-left' : 'text-right'
              }`}
              style={{ padding: 0 }}
            >
              <div className="relative aspect-[4/3] bg-[var(--surface2)]">
                <Image
                  src={book.cover}
                  alt={bookText(book, 'title')}
                  fill
                  className="object-contain p-4"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </div>
              <div className="stack" style={{ padding: 'var(--space-5)' }}>
                <h2 className="font-bold text-[var(--text)] text-lg">{bookText(book, 'title')}</h2>
                <p className="text-sm text-[var(--color-secondary)] font-semibold">{bookText(book, 'subtitle')}</p>
                <p className="text-[.82rem] text-[var(--text2)] leading-relaxed line-clamp-3">
                  {bookText(book, 'description')}
                </p>
                <p className="text-[.75rem] text-[var(--text3)]">{bookText(book, 'author')}</p>
                <div className="flex items-center justify-between pt-2 gap-3">
                  <p className="font-en text-xl font-black text-[var(--primary)]">
                    {formatToman(book.priceToman, locale)}
                  </p>
                  <span className="btn-primary text-sm shrink-0">{t('shop.buyNow')}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
