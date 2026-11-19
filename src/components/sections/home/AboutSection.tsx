'use client';

import { Sparkles } from 'lucide-react';
import { type Locale } from '@/lib/i18n';
import SectionTitle from '@/components/ui/SectionTitle';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
  points: string[];
  statItems: [string, string][];
}

export default function AboutSection({ messages, points, statItems }: Props) {
  return (
    <section id="about" className="section section--proto about-section">
      <div className="container-proto">
        <span className="sec-eyebrow-proto">{messages['about.label']}</span>

        <div className="about-grid">
          <div className="about-statement gsap-reveal">
            <SectionTitle
              title={`${messages['about.statement'] ?? "We don't just write code."}|${messages['about.statementHighlight'] ?? 'We build things that matter.'}`}
              className="about-statement__title"
            />
            <p className="about-statement__desc">{messages['about.desc']}</p>
          </div>

          <div className="about-points gsap-stagger">
            {points.map((point, i) => (
              <div key={i} className="about-point">
                <span className="about-point__icon" aria-hidden>
                  <Sparkles size={16} strokeWidth={1.75} />
                </span>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>

        {statItems.length > 0 ? (
        <div className="about-mini-stats gsap-stagger">
          {statItems.map(([num, label], i) => (
            <div key={i} className="about-mini-stat">
              <div className="about-mini-stat__num font-num">{num}</div>
              <div className="about-mini-stat__label">{label}</div>
            </div>
          ))}
        </div>
        ) : null}
      </div>
    </section>
  );
}
