'use client';

import { type Locale, localeConfig } from '@/lib/i18n';
import type { PublicTestimonial } from '@/types/review-request';
import SectionTitle from '@/components/ui/SectionTitle';
import RatingStars from '@/components/ui/RatingStars';
import ReviewAvatar from '@/components/ui/ReviewAvatar';
import InfiniteMarquee from '@/components/ui/InfiniteMarquee';

interface Props {
  reviews: PublicTestimonial[];
  messages: Record<string, string>;
  locale: Locale;
  showCTA?: boolean;
}

function subtitle(review: PublicTestimonial): string {
  return review.customerCompany || review.projectName || '';
}

function TestimonialCard({ review }: { review: PublicTestimonial }) {
  const role = subtitle(review);

  return (
    <article className="testimonials-marquee-card">
      <div className="testimonials-marquee-card__photo">
        <ReviewAvatar
          name={review.customerName}
          src={review.avatarUrl}
          gender={review.avatarGender}
          fill
          imageClassName="testimonials-photo"
          sizes="(max-width: 768px) 42vw, 11.5rem"
        />
      </div>
      <div className="testimonials-marquee-card__body">
        <p className="testimonials-marquee-card__name">{review.customerName}</p>
        {role ? <p className="testimonials-marquee-card__role">{role}</p> : null}
        <RatingStars rating={review.rating} />
        {review.comment ? (
          <p className="testimonials-marquee-card__quote">&ldquo;{review.comment}&rdquo;</p>
        ) : null}
      </div>
    </article>
  );
}

function renderCards(reviews: PublicTestimonial[], keyPrefix = '') {
  return reviews.map((review) => (
    <TestimonialCard key={`${keyPrefix}${review.id}`} review={review} />
  ));
}

export default function TestimonialsSectionView({
  reviews,
  messages,
  locale,
}: Props) {
  const emptyText = messages['reviews.empty'] ?? 'هنوز نظری ثبت نشده است.';
  const direction = localeConfig[locale].dir;
  const loop = reviews.length < 4 ? [...reviews, ...reviews] : reviews;

  return (
    <section id="testimonials" className="section section-alt testimonials-section">
      <div className="container">
        <div className="sec-header">
          <span className="sec-eyebrow-proto">{messages['testimonials.label']}</span>
          <SectionTitle title={messages['testimonials.title'] ?? ''} />
        </div>

        {reviews.length === 0 ? (
          <div className="testimonials-empty">
            <p>{emptyText}</p>
          </div>
        ) : (
          <div className="testimonials-marquee-wrap">
            <InfiniteMarquee
              direction={direction}
              duration={56}
              className="testimonials-marquee"
              duplicate={renderCards(loop, 'dup-')}
            >
              {renderCards(loop)}
            </InfiniteMarquee>
          </div>
        )}
      </div>
    </section>
  );
}
