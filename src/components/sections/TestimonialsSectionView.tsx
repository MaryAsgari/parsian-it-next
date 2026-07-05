'use client';

import { motion } from 'framer-motion';
import { type Locale } from '@/lib/i18n';
import type { PublicTestimonial } from '@/types/review-request';
import SectionTitle from '@/components/ui/SectionTitle';
import RatingStars from '@/components/ui/RatingStars';
import ReviewAvatar from '@/components/ui/ReviewAvatar';

interface Props {
  reviews: PublicTestimonial[];
  messages: Record<string, string>;
  locale: Locale;
  showCTA?: boolean;
}

function subtitle(review: PublicTestimonial): string {
  return review.customerCompany || review.projectName || '';
}

export default function TestimonialsSectionView({
  reviews,
  messages,
  locale,
  showCTA = true,
}: Props) {
  const emptyText = messages['reviews.empty'] ?? 'هنوز نظری ثبت نشده است.';

  return (
    <section id="testimonials" className="section section-alt testimonials-section">
      <div className="container">
        <div className="sec-header reveal">
          <span className="sec-eyebrow-proto">{messages['testimonials.label']}</span>
          <SectionTitle title={messages['testimonials.title'] ?? ''} />
        </div>

        {reviews.length === 0 ? (
          <div className="testimonials-empty reveal">
            <p>{emptyText}</p>
          </div>
        ) : (
          <>
            <div className="testimonials-clients reveal">
              {reviews.map((review, i) => (
                <motion.div
                  key={`client-${review.id}`}
                  className="testimonials-client"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                >
                  <div className="testimonials-photo-wrap">
                    <ReviewAvatar name={review.customerName} />
                  </div>
                  <p className="testimonials-name">{review.customerName}</p>
                  {subtitle(review) ? (
                    <p className="testimonials-role">{subtitle(review)}</p>
                  ) : null}
                </motion.div>
              ))}
            </div>

            <div className="testimonials-quotes">
              {reviews.map((review, i) => (
                <motion.article
                  key={`quote-${review.id}`}
                  className="card testimonials-quote testimonials-quote--glass reveal"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <RatingStars rating={review.rating} />
                  <p className="testimonials-quote-text">&ldquo;{review.comment}&rdquo;</p>
                </motion.article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
