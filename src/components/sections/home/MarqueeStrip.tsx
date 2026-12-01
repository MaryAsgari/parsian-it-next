'use client';

import { useCt } from '@/lib/content-i18n/client';
import { type Locale } from '@/lib/i18n';
import { MarqueeDot } from '@/lib/it-icons';

const ITEMS_EN = [
  'Web Development', 'Mobile Apps', 'AI Solutions', 'CRM Systems', 'Brand & Design',
];

const ITEMS_FA = [
  'توسعه وب', 'اپ موبایل', 'هوش مصنوعی', 'سیستم CRM', 'برند و طراحی',
];

const ITEMS_AR = [
  'تطوير الويب', 'تطبيقات الجوال', 'الذكاء الاصطناعي', 'أنظمة CRM', 'الهوية والتصميم',
];

interface Props {
  locale: Locale;
}

export default function MarqueeStrip({ locale }: Props) {
  const ct = useCt();
  const items = locale === 'fa' ? ct.l(ITEMS_FA) : locale === 'ar' ? ct.l(ITEMS_AR) : ITEMS_EN;
  const track = [...items, ...items];

  return (
    <div className="marquee-strip" aria-hidden>
      <div className="marquee-strip__track">
        {track.map((t, i) => (
          <span key={i} className="marquee-strip__entry">
            <span className="marquee-strip__item">{t}</span>
            <MarqueeDot />
          </span>
        ))}
      </div>
    </div>
  );
}
