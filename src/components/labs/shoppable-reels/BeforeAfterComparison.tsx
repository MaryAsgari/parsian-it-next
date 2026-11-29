'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { formatTomanFa, type DemoReel } from '@/config/products/shoppable-reels';
import { ProductGlyph, ProductThumb, ReelPoster, toneStyle } from './ReelSurface';

type Mode = 'without' | 'with';

export default function BeforeAfterComparison({ reels }: { reels: DemoReel[] }) {
  const ct = useCt();
  const [mode, setMode] = useState<Mode>('with');
  const uid = useId();
  const items = reels.slice(0, 3);

  const tabs: { id: Mode; label: string }[] = [
    { id: 'without', label: ct('بدون Shoppable Reels') },
    { id: 'with', label: ct('با Parsian Shoppable Reels') },
  ];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      setMode((m) => (m === 'with' ? 'without' : 'with'));
      requestAnimationFrame(() => document.getElementById(`${uid}-tab-${mode === 'with' ? 'without' : 'with'}`)?.focus());
    }
  };

  return (
    <section className="lb-sec" aria-labelledby={`${uid}-title`} style={{ background: 'var(--lb-bg)' }}>
      <div className="lb-wrap">
        <div className="lb-head">
          <h2 className="lb-h2" id={`${uid}-title`}>
            {ct("از تماشای محصول تا انتخاب و خرید")}
          </h2>
          <p className="lb-lead">{ct("همان محصولات، دو تجربهٔ متفاوت. بین دو حالت جابه‌جا شو و مسیر مشتری را مقایسه کن.")}</p>
        </div>

        <div className="lb-toggle" role="tablist" aria-label={ct("حالت نمایش")} onKeyDown={onKey}>
          {tabs.map((t) => (
            <button
              key={t.id}
              id={`${uid}-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={mode === t.id}
              aria-controls={`${uid}-panel`}
              tabIndex={mode === t.id ? 0 : -1}
              onClick={() => setMode(t.id)}
            >
              {t.id === 'with' ? (
                <>
                  {ct("با ")}<span className="lb-latin">Parsian Shoppable Reels</span>
                </>
              ) : (
                t.label
              )}
            </button>
          ))}
        </div>

        <div className="lb-compare__grid" id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${mode}`}>
          <div className="lb-browser" aria-hidden>
            <div className="lb-browser__bar">
              <span className="lb-browser__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="lb-browser__url">your-store.ir</span>
            </div>
            <div className="lb-browser__body" key={mode}>
              <div className="lb-shop-head">
                <span>{mode === 'with' ? ct('تازه‌ها را ببین و بخر') : ct('محصولات جدید')}</span>
              </div>
              {mode === 'without' ? (
                <div className="lb-shop-grid">
                  {items.map((r) => (
                    <div key={r.id} className="lb-shop-card">
                      <div className="lb-shop-card__img" style={toneStyle(r)}>
                        {r.thumb ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={r.thumb} alt="" loading="lazy" />
                        ) : (
                          <ProductGlyph id={r.id} />
                        )}
                      </div>
                      <div className="lb-shop-card__body">
                        <div>{r.product}</div>
                        <div className="lb-shop-card__link">{ct("مشاهدهٔ محصول")}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="lb-shop-reels">
                  {items.map((r) => (
                    <div key={r.id} className="lb-shop-reels__item">
                      <ReelPoster reel={r}>
                        <span className="lb-reel__chip" style={{ cursor: 'default', padding: '0.35rem', gap: '0.4rem', insetInline: 6, bottom: 6, borderRadius: 12 }}>
                          <ProductThumb reel={r} className="lb-reel__chip-thumb" />
                          <span className="lb-reel__chip-text">
                            <span className="lb-reel__chip-name" style={{ fontSize: '0.66rem' }}>{r.product}</span>
                            <span className="lb-reel__chip-price lb-num" style={{ fontSize: '0.62rem' }}>{ct.isFa ? ct.l(formatTomanFa(r.priceToman)) : `$${Math.round(r.priceToman / 100000).toLocaleString(ct.num)}`}</span>
                          </span>
                          <span className="lb-reel__chip-add" style={{ width: 26, height: 26, borderRadius: 8 }}>
                            <Plus size={14} />
                          </span>
                        </span>
                      </ReelPoster>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div aria-live="polite">
            {mode === 'without' ? (
              <>
                <p className="lb-compare__caption">{ct("مسیر معمول مشتری")}</p>
                <ol className="lb-steps">
                  <li>{ct("عکس ثابت محصول را در فهرست می‌بیند.")}</li>
                  <li>{ct("برای دیدن جزئیات وارد صفحهٔ محصول می‌شود.")}</li>
                  <li>{ct("اگر محصول را در ویدئوی شبکه‌های اجتماعی دیده، باید دوباره آن را در سایت جست‌وجو کند.")}</li>
                  <li>{ct("سایز را انتخاب می‌کند و به سبد اضافه می‌کند.")}</li>
                </ol>
              </>
            ) : (
              <>
                <p className="lb-compare__caption">{ct("مسیر با ریلز قابل خرید")}</p>
                <ol className="lb-steps lb-steps--with">
                  <li>{ct("ویدئوی کوتاه محصول را همان‌جا در سایت تماشا می‌کند.")}</li>
                  <li>{ct("از کارت محصول روی ویدئو، سایز را انتخاب و محصول را به سبد اضافه می‌کند.")}</li>
                </ol>
              </>
            )}
            <p className="lb-compare__foot">{ct("نتیجهٔ فروش به محصول، محتوای ویدئو و مخاطب هر فروشگاه بستگی دارد.")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
