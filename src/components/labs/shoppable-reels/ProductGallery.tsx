'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useState } from 'react';
import type { GalleryItem } from '@/config/products/shoppable-reels';

/** فقط مواردی که فایل واقعی دارند نمایش داده می‌شوند؛ اگر هیچ موردی نباشد بخش رندر نمی‌شود. */
export default function ProductGallery({ items }: { items: GalleryItem[] }) {
  const ct = useCt();
  const available = items.filter((i) => i.src);
  const [active, setActive] = useState(available[0]?.id);
  if (available.length === 0) return null;
  const current = available.find((i) => i.id === active) ?? available[0];

  return (
    <section className="lb-sec" aria-labelledby="lb-gal-title">
      <div className="lb-wrap">
        <div className="lb-head">
          <h2 className="lb-h2" id="lb-gal-title">
            {ct("نمای افزونه در دسکتاپ و موبایل")}
          </h2>
        </div>
        {available.length > 1 && (
          <div className="lb-gallery__tabs lb-toggle" role="tablist" aria-label={ct("پیش‌نمایش‌ها")}>
            {available.map((i) => (
              <button key={i.id} type="button" role="tab" aria-selected={i.id === current.id} onClick={() => setActive(i.id)}>
                {i.label}
              </button>
            ))}
          </div>
        )}
        <div className="lb-gallery__view" role="tabpanel">
          {current.kind === 'video' ? (
            <video key={current.id} src={current.src} controls playsInline preload="metadata" aria-label={current.alt} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={current.id} src={current.src} alt={current.alt} loading="lazy" decoding="async" />
          )}
        </div>
      </div>
    </section>
  );
}
