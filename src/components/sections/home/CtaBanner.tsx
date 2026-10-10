'use client';

import { type Locale } from '@/lib/i18n';
import SectionTitle from '@/components/ui/SectionTitle';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
}

export default function CtaBanner({ locale, messages }: Props) {
  return (
    <section className="cta-banner-proto gsap-reveal">
      <div className="cta-banner-proto__inner">
        <div>
          <SectionTitle
            title={messages['cta.title'] ?? "Let's Build Something|Great Together"}
            className="cta-banner-proto__title"
          />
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
