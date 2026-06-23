'use client';

import Image from 'next/image';
import { Star } from 'lucide-react';
import { CLIENT_PHOTOS } from '@/config/clients';

export interface TestimonialItem {
  name: string;
  role: string;
  text: string;
  stars: number;
}

interface Props {
  messages: Record<string, string>;
  items: TestimonialItem[];
}

export default function TestimonialsSection({ messages, items }: Props) {
  const titleParts = messages['testimonials.title'].split(' ');
  const lastWord = titleParts.pop() ?? '';

  return (
    <section id="testimonials" className="section section-alt testimonials-section">
      <div className="container">
        <div className="sec-header reveal">
          <span className="sec-eyebrow-proto">{messages['testimonials.label']}</span>
          <h2 className="section-title-proto">
            {titleParts.join(' ')}{' '}
            <span className="gradient-text">{lastWord}</span>
          </h2>
        </div>

        <div className="testimonials-clients reveal">
          {items.map((item, i) => (
            <div key={item.name} className="testimonials-client">
              <div className="testimonials-photo-wrap">
                <Image
                  src={CLIENT_PHOTOS[i] ?? CLIENT_PHOTOS[0]}
                  alt={item.name}
                  width={280}
                  height={350}
                  className="testimonials-photo"
                  sizes="(max-width: 768px) 30vw, 200px"
                />
              </div>
              <p className="testimonials-name">{item.name}</p>
              <p className="testimonials-role">{item.role}</p>
            </div>
          ))}
        </div>

        <div className="testimonials-quotes">
          {items.map((item, i) => (
            <article
              key={`quote-${item.name}`}
              className="card testimonials-quote reveal"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="testimonials-stars" aria-label={`${item.stars} stars`}>
                {Array.from({ length: item.stars }, (_, j) => (
                  <Star key={j} size={14} fill="#A78BFA" stroke="#A78BFA" aria-hidden />
                ))}
              </div>
              <p className="testimonials-quote-text">&ldquo;{item.text}&rdquo;</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
