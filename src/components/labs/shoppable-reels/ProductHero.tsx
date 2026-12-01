'use client';

import { useCt } from '@/lib/content-i18n/client';
import { Check, Plus } from 'lucide-react';
import { formatTomanFa, PRODUCT_NAME, type DemoReel } from '@/config/products/shoppable-reels';
import { ProductThumb, ReelPoster } from './ReelSurface';
import { DEMO_SELECT_EVENT } from './ShoppableReelsDemo';

interface Props {
  reels: DemoReel[];
}

function scrollToId(id: string, focus = false) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  if (focus) {
    const target = el.querySelector<HTMLElement>('.lb-player');
    window.setTimeout(() => target?.focus({ preventScroll: true }), reduced ? 0 : 600);
  }
}

export default function ProductHero({ reels }: Props) {
  const ct = useCt();
  // سه کارت: چپ، وسط، راست
  const [a, b, c] = [reels[1], reels[0], reels[2]];

  const openReel = (id: string) => {
    window.dispatchEvent(new CustomEvent(DEMO_SELECT_EVENT, { detail: { id } }));
    scrollToId('demo', true);
  };

  return (
    <section className="lb-hero" aria-labelledby="lb-hero-title">
      <div className="lb-wrap lb-hero__grid">
        <div>
          <span className="lb-pill">
            <span className="lb-dot" aria-hidden />
            <span className="lb-latin">{ct.l(PRODUCT_NAME)}</span>
          </span>
          <h1 className="lb-hero__title" id="lb-hero-title">
            {ct("ریلزهای سایتت رو قابل خرید کن!")}
          </h1>
          <p className="lb-hero__sub">
            {ct("ویدئوهای محصولاتت رو مستقیماً به تجربه خرید تبدیل کن؛ مشتری ببینه، انتخاب کنه و بدون جست‌وجوی دوباره محصول رو به سبد خرید اضافه کنه.")}
          </p>
          <div className="lb-hero__actions">
            <a
              href="#demo"
              className="lb-btn lb-btn--primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToId('demo', true);
              }}
            >
              {ct("تست رایگان دمو")}
            </a>
            <a
              href="#pricing"
              className="lb-btn lb-btn--ghost"
              onClick={(e) => {
                e.preventDefault();
                scrollToId('pricing');
              }}
            >
              {ct("مشاهده پلن‌ها")}
            </a>
          </div>
          <ul className="lb-hero__facts">
            <li>
              <Check size={16} aria-hidden />{ct(" افزونهٔ وردپرس")}
            </li>
            <li>
              <Check size={16} aria-hidden />{ct(" اتصال به ووکامرس در نسخهٔ حرفه‌ای")}
            </li>
            <li>
              <Check size={16} aria-hidden />{ct(" پرامپت رایگان برای شروع")}
            </li>
          </ul>
        </div>

        <div className="lb-stack" aria-label={ct("پیش‌نمایش سه ریلز قابل خرید")}>
          {[
            { reel: a, cls: 'lb-stack__card--l' },
            { reel: c, cls: 'lb-stack__card--r' },
            { reel: b, cls: 'lb-stack__card--c' },
          ].map(({ reel, cls }) => (
            <div key={reel.id} className={`lb-stack__card ${cls}`}>
              <ReelPoster reel={reel}>
                <button
                  type="button"
                  className="lb-reel__chip"
                  onClick={() => openReel(reel.id)}
                  aria-label={ct.t("امتحان ${reel.product} در دمو", [reel.product])}
                >
                  <ProductThumb reel={reel} className="lb-reel__chip-thumb" />
                  <span className="lb-reel__chip-text">
                    <span className="lb-reel__chip-name">{reel.product}</span>
                    <span className="lb-reel__chip-price lb-num">{ct.isFa ? ct.l(formatTomanFa(reel.priceToman)) : `$${Math.round(reel.priceToman / 100000).toLocaleString(ct.num)}`}</span>
                  </span>
                  <span className="lb-reel__chip-add" aria-hidden>
                    <Plus size={18} />
                  </span>
                </button>
              </ReelPoster>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
