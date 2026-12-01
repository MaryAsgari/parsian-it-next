'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useEffect, useState } from 'react';

/** نوار CTA موبایل: بعد از عبور از Hero ظاهر و هنگام دیده‌شدن بخش قیمت‌ها پنهان می‌شود. */
export default function StickyMobileCTA({ fromPrice }: { fromPrice: string }) {
  const ct = useCt();
  const [pastHero, setPastHero] = useState(false);
  const [pricingVisible, setPricingVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.lb-hero');
    const pricing = document.getElementById('pricing');
    const ios: IntersectionObserver[] = [];
    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0 });
      io.observe(hero);
      ios.push(io);
    }
    if (pricing) {
      const io = new IntersectionObserver(([e]) => setPricingVisible(e.isIntersecting), { threshold: 0 });
      io.observe(pricing);
      ios.push(io);
    }
    return () => ios.forEach((io) => io.disconnect());
  }, []);

  const on = pastHero && !pricingVisible;

  return (
    <div className={`lb-sticky${on ? ' lb-sticky--on' : ''}`} aria-hidden={!on} {...(!on ? { inert: true } : {})}>
      <div className="lb-sticky__price">
        {ct("نسخهٔ آماده از")}
        <strong className="lb-num">{fromPrice}</strong>
      </div>
      <a href="#pricing" className="lb-btn lb-btn--primary lb-btn--sm">
        {ct("مشاهده پلن‌ها")}
      </a>
    </div>
  );
}
