'use client';

import { TECH_STACK } from '@/lib/it-icons';
import SectionTitle from '@/components/ui/SectionTitle';

interface Props {
  messages: Record<string, string>;
}

export default function TechSection({ messages }: Props) {
  const items = [...TECH_STACK, ...TECH_STACK];

  return (
    <section id="tech" className="section section--proto tech-section-proto">
      <div className="container-proto">
        <span className="sec-eyebrow-proto">{messages['tech.label']}</span>

        <div className="section-head-proto">
          <SectionTitle title={messages['tech.title']} className="gsap-reveal" />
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
