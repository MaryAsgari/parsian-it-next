'use client';

import { TECH_STACK } from '@/lib/it-icons';

interface Props {
  messages: Record<string, string>;
}

export default function TechSection({ messages }: Props) {
  const titleParts = messages['tech.title'].split(' ');
  const last = titleParts.pop() ?? '';
  const items = [...TECH_STACK, ...TECH_STACK];

  return (
    <section id="tech" className="section section--proto tech-section-proto">
      <div className="container-proto">
        <span className="sec-eyebrow-proto">{messages['tech.label']}</span>

        <div className="section-head-proto">
          <h2 className="section-title-proto gsap-reveal">
            {titleParts.join(' ')}{' '}
            <span className="gradient-text">{last}</span>
          </h2>
          <p className="section-desc-proto">{messages['tech.sub']}</p>
        </div>

        <div className="tech-marquee-proto" aria-hidden>
          <div className="tech-marquee-proto__track">
            {items.map(({ label, Icon }, i) => (
              <span key={i} className="tech-marquee-proto__chip">
                <Icon size={14} strokeWidth={1.75} aria-hidden />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
