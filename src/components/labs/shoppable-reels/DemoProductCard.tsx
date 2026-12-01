'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useEffect, useState } from 'react';
import { CircleCheck, Minus, Plus, ShoppingCart } from 'lucide-react';
import { type DemoReel } from '@/config/products/shoppable-reels';
import { ProductThumb } from './ReelSurface';

interface Props {
  reel: DemoReel;
  onAdd: (reel: DemoReel, option: string | null, qty: number) => void;
  panelRef?: React.Ref<HTMLDivElement>;
}

/** کارت محصول انتخاب‌شده در دمو: گزینه، تعداد و افزودن به سبد آزمایشی */
export default function DemoProductCard({ reel, onAdd, panelRef }: Props) {
  const ct = useCt();
  const [option, setOption] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [needOption, setNeedOption] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 2600);
    return () => window.clearTimeout(t);
  }, [added]);

  const handleAdd = () => {
    if (reel.options?.length && !option) {
      setNeedOption(true);
      return;
    }
    onAdd(reel, option, qty);
    setAdded(true);
  };

  const optionLabel = reel.id === 'sneaker' ? ct('سایز کفش') : ct('سایز');

  return (
    <div className="lb-panel" ref={panelRef} tabIndex={-1} aria-labelledby={`lb-p-${reel.id}`}>
      <div className="lb-panel__head">
        <ProductThumb reel={reel} className="lb-panel__thumb" />
        <div>
          <span className="lb-panel__cat">{reel.category}</span>
          <h3 className="lb-panel__name" id={`lb-p-${reel.id}`}>
            {reel.product}
          </h3>
        </div>
      </div>

      <div className="lb-panel__price">
        {ct.lang === 'fa' ? (
          <>
            <strong className="lb-num">{reel.priceToman.toLocaleString(ct.num)}</strong>
            <span>{ct("تومان، قیمت نمونه")}</span>
          </>
        ) : (
          <>
            <strong className="lb-num">${Math.round(reel.priceToman / 100000).toLocaleString(ct.num)}</strong>
            <span>{ct.lang === 'ar' ? 'دولار، سعر تجريبي' : 'USD, sample price'}</span>
          </>
        )}
      </div>

      {reel.options?.length ? (
        <>
          <span className="lb-panel__label" id={`lb-o-${reel.id}`}>
            {optionLabel}
          </span>
          <div className="lb-options" role="group" aria-labelledby={`lb-o-${reel.id}`}>
            {reel.options.map((o) => (
              <button
                key={o}
                type="button"
                className="lb-option"
                aria-pressed={option === o}
                onClick={() => {
                  setOption(o);
                  setNeedOption(false);
                }}
              >
                {o}
              </button>
            ))}
          </div>
          {needOption && (
            <p className="lb-err" role="alert" style={{ marginTop: '0.4rem' }}>
              {ct("اول ")}{optionLabel}{ct(" را انتخاب کن.")}
            </p>
          )}
        </>
      ) : null}

      <span className="lb-panel__label" id={`lb-q-${reel.id}`}>
        {ct("تعداد")}
      </span>
      <div className="lb-qty" role="group" aria-labelledby={`lb-q-${reel.id}`}>
        <button type="button" aria-label={ct("افزایش تعداد")} onClick={() => setQty((q) => Math.min(9, q + 1))} disabled={qty >= 9}>
          <Plus size={16} />
        </button>
        <output aria-live="polite" className="lb-num">
          {qty.toLocaleString(ct.num)}
        </output>
        <button type="button" aria-label={ct("کاهش تعداد")} onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}>
          <Minus size={16} />
        </button>
      </div>

      <div className="lb-panel__actions">
        <button type="button" className="lb-btn lb-btn--cart lb-btn--block" onClick={handleAdd}>
          <ShoppingCart size={18} aria-hidden />
          {ct("افزودن به سبد")}
        </button>
        <div aria-live="polite">
          {added && (
            <p className="lb-panel__added">
              <CircleCheck size={18} aria-hidden />
              {ct("به سبد آزمایشی اضافه شد.")}
            </p>
          )}
        </div>
      </div>
      <p className="lb-panel__hint">{ct("در سایت واقعی، این دکمه محصول ووکامرس را مستقیم به سبد خرید فروشگاه اضافه می‌کند.")}</p>
    </div>
  );
}
