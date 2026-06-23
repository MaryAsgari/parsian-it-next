'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BOOKS, formatToman } from '@/config/books';
import { type Locale } from '@/lib/i18n';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
}

export default function ShopSection({ locale, messages }: Props) {
  const t = (key: string) => messages[key] ?? key;
  const bookText = (book: (typeof BOOKS)[number], field: 'title' | 'subtitle' | 'author' | 'description') =>
    book[field][locale as keyof typeof book.title] ?? book[field].fa;

  const titleParts = t('shop.title').split(' ');
  const first = titleParts[0] ?? '';
  const rest = titleParts.slice(1).join(' ');

  return (
    <section id="shop" className="section section--proto shop-section-proto">
      <div className="container-proto">
        <span className="sec-eyebrow-proto">{t('shop.label')}</span>

        <div className="section-head-proto">
          <h2 className="section-title-proto gsap-reveal">
            <span className="gradient-text">{first}</span>
            {rest ? ` ${rest}` : ''}
          </h2>
          <Link href={`/${locale}/shop/`} className="portfolio-view-all font-en">
            {t('shop.buyNow')} <ArrowUpRight size={14} aria-hidden />
          </Link>
        </div>

        <p className="shop-section-proto__sub gsap-reveal">{t('shop.sub')}</p>

        <div className="shop-section-proto__grid gsap-stagger">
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
                <h3 className="shop-card-proto__title">{bookText(book, 'title')}</h3>
                <p className="shop-card-proto__subtitle">{bookText(book, 'subtitle')}</p>
                <p className="shop-card-proto__desc">{bookText(book, 'description')}</p>
                <p className="shop-card-proto__author">{bookText(book, 'author')}</p>
                <div className="shop-card-proto__footer">
                  <span className="shop-card-proto__price font-num">{formatToman(book.priceToman, locale)}</span>
                  <span className="tag-pill-proto">{t('shop.format')}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
