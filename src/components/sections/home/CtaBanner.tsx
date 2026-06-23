'use client';

import { type Locale } from '@/lib/i18n';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
}

export default function CtaBanner({ locale, messages }: Props) {
  const titleParts = (messages['cta.title'] ?? "Let's Build Something|Great Together").split('|');
  const line1 = titleParts[0] ?? '';
  const line2 = titleParts[1] ?? '';

  return (
    <section className="cta-banner-proto gsap-reveal">
      <div className="cta-banner-proto__inner">
        <div>
          <h2 className="cta-banner-proto__title">
            {line1}
            <br />
            <span className="gradient-text">{line2}</span>
          </h2>
          <p className="cta-banner-proto__sub">{messages['cta.sub']}</p>
        </div>
        <div className="cta-banner-proto__actions">
          <a href="#contact" className="btn-primary">{messages['cta.btn1']}</a>
          <a href="#portfolio" className="btn-ghost">{messages['cta.btn2']}</a>
        </div>
      </div>
    </section>
  );
}
