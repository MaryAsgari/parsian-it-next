'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BOOKS, formatToman } from '@/config/books';
import { type Locale } from '@/lib/i18n';
import SectionTitle from '@/components/ui/SectionTitle';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
}

export default function BookShop({ locale, messages }: Props) {
  const t = (key: string) => messages[key] ?? key;
  const bookText = (book: (typeof BOOKS)[number], field: 'title' | 'subtitle' | 'author' | 'description') =>
    book[field][locale as keyof typeof book.title] ?? book[field].fa;

  return (
    <section className="section section--proto shop-section-proto shop-page">
      <div className="container-proto">
        <span className="sec-eyebrow-proto">{t('shop.label')}</span>
        <SectionTitle as="h1" title={t('shop.title')} className="shop-page__title" />
        <p className="shop-section-proto__sub">{t('shop.sub')}</p>

        <div className="shop-section-proto__grid">
          {BOOKS.map((book) => (
            <Link
              key={book.id}
              href={`/${locale}/shop/${book.id}/`}
              className="shop-card-proto"
              data-cursor="view"
            >
              <div className="shop-card-proto__cover">
                <Image
                  src={book.cover}
                  alt={bookText(book, 'title')}
                  fill
                  className="shop-card-proto__img"
                  sizes="(max-width:768px) 100vw, 400px"
                />
              </div>
              <div className="shop-card-proto__body">
                <h2 className="shop-card-proto__title">{bookText(book, 'title')}</h2>
                <p className="shop-card-proto__subtitle">{bookText(book, 'subtitle')}</p>
                <p className="shop-card-proto__desc">{bookText(book, 'description')}</p>
                <p className="shop-card-proto__author">{bookText(book, 'author')}</p>
                <div className="shop-card-proto__footer">
                  <span className="shop-card-proto__price font-num">{formatToman(book.priceToman, locale)}</span>
                  <span className="tag-pill-proto">{t('shop.buyNow')}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
