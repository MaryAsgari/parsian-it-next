'use client';

import { TRUST_BRANDS, getPortfolioUrlByTitle } from '@/config/site';
import { type Locale } from '@/lib/i18n';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
}

export default function TrustStrip({ messages }: Props) {
  const brands = [...TRUST_BRANDS, ...TRUST_BRANDS];

  return (
    <section id="trust" className="trust-strip" aria-label={messages['trust.label']}>
      <p className="trust-strip__label font-en">{messages['trust.seeUsAt'] ?? 'See Us At'}</p>
      <div className="trust-strip__marquee">
        <div className="trust-strip__track">
          {brands.map((b, i) => {
            const href = getPortfolioUrlByTitle(b);
            const className = 'trust-strip__brand font-en';
            return href ? (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={className}>
                {b}
              </a>
            ) : (
              <span key={i} className={className}>{b}</span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
