'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import SectionTitle from '@/components/ui/SectionTitle';

export interface FaqItem {
  q: string;
  a: string;
}

interface Props {
  messages: Record<string, string>;
  items: FaqItem[];
}

export default function FaqSection({ messages, items }: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section section--proto">
      <div className="container-proto">
        <span className="sec-eyebrow-proto">{messages['faq.label']}</span>
        <SectionTitle title={messages['faq.title']} className="gsap-reveal" style={{ marginBottom: '3rem' }} />

        <div className="faq-list gsap-stagger">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <article key={i} className={cn('faq-item', isOpen && 'faq-item--open')}>
                <button
                  type="button"
                  className="faq-item__trigger"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <ChevronDown size={18} className="faq-item__icon" aria-hidden />
                </button>
                <div className={cn('faq-item__panel', isOpen && 'faq-item__panel--open')}>
                  <div className="faq-item__panel-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
