'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useEffect, useMemo, useState } from 'react';
import type { Ct } from '@/lib/content-i18n/core';
import Script from 'next/script';
import { DEMO_CREDITS, DEMO_GARMENTS, DEMO_LICENSE_URL, DEMO_SCRIPT, formatTomanFa } from '@/config/products/garment-rack';
import demo from './demo-settings.json';
import './garment-rack.css';

const ITEMS = '/labs/garment-rack/items';
const UID = 'gr-demo';
const DIALOG = `${UID}-dialog`;

type Settings = Record<string, string | number>;
const settings = demo.settings as Settings;

/** Same data shape the plugin's PHP (gr_product_data) hands to its script. */
const buildProducts = (ct: Ct, clips: boolean) => ct.l(DEMO_GARMENTS).map((g, i) => ({
  id: i + 1,
  name: g.name,
  url: '#gr-demo-note',
  rack: `${ITEMS}/${g.slug}-front.webp`,
  side: `${ITEMS}/${g.slug}-side.webp`,
  video: clips ? `${ITEMS}/${g.slug}-turn.webm` : '',
  views: [
    { url: `${ITEMS}/${g.slug}-front.webp`, alt: ct.t("${g.name}، نمای روبه‌رو", [g.name]), id: i * 3 + 1 },
    { url: `${ITEMS}/${g.slug}-back.webp`, alt: ct.t("${g.name}، نمای پشت", [g.name]), id: i * 3 + 2 },
    { url: `${ITEMS}/${g.slug}-detail.webp`, alt: ct.t("${g.name}، جزئیات", [g.name]), id: i * 3 + 3 },
  ],
  subtitle: g.subtitle,
  price: `<span class="woocommerce-Price-amount amount"><bdi>${ct.l(formatTomanFa(g.priceToman))}</bdi></span>`,
  excerpt: `<p>${g.excerpt}</p>`,
}));

const classes = [
  'gr',
  `gr-layout-${settings.layout}`,
  `gr-hanger-${settings.hanger_style}`,
  ...demo.toggles.map((k) => `gr-${k.replace(/_/g, '-')}-${settings[k]}`),
].join(' ');


/**
 * The turn clips are transparent VP9, which WebKit paints on black, and they only
 * play on hover. Everywhere else the plugin fades from the side photo to the front.
 */
function canPlayTurnClips() {
  const webkit = 'GestureEvent' in window || CSS.supports('-webkit-touch-callout', 'none');
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return !webkit && !saveData && window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;
}

function Hanger() {
  return (
    <>
      <span className="gr-cord" aria-hidden="true" />
      <svg className="gr-hanger" viewBox="0 0 160 55" aria-hidden="true" focusable="false">
        <path className="gr-hook" d="M80 18V13c0-5 8-4 8-9 0-8-14-8-14 0" />
        <path className="gr-wood" d="M80 16Q65 27 14 43Q8 46 14 50Q80 42 146 50Q152 46 146 43Q95 27 80 16Z" />
        <path className="gr-wire" d="M80 16L12 45Q8 50 16 50H144Q152 50 148 45Z" />
      </svg>
    </>
  );
}

/**
 * Live demo: the markup mirrors the plugin's gr_render() output and the
 * plugin's own, unmodified script and styles bring it to life. The script
 * loads after the page is idle, finds `.gr[data-gr]` and takes over; it
 * cleans itself up when the section leaves the DOM.
 */
export default function GarmentRackDemo() {
  const ct = useCt();
  // null until the browser is known: the plugin reads the markup once, so its script waits for this.
  const [clips, setClips] = useState<boolean | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setClips(canPlayTurnClips()), []);
  const products = useMemo(() => buildProducts(ct, clips === true), [ct, clips]);
  const lsettings = useMemo(() => ct.l(settings), [ct]);
  const dataGr = JSON.stringify({ settings: lsettings, products });
  return (
    <>
      <section id={UID} className={classes} aria-label={String(lsettings.title)} data-gr={dataGr}>
        <div className="gr-rest">
          <p className="gr-title">{lsettings.title}</p>
          <div className="gr-frame" aria-hidden="true">
            <i className="gr-floor" />
            <i className="gr-post gr-post-left" />
            <i className="gr-post gr-post-right" />
            <i className="gr-bottom" />
            <i className="gr-foot gr-foot-left" />
            <i className="gr-foot gr-foot-right" />
            <i className="gr-rail" />
          </div>
          <div className="gr-row">
            {products.map((p, index) => (
              <button
                key={p.id}
                className="gr-item gr-natural"
                data-index={index}
                aria-label={p.name}
                type="button"
                aria-haspopup="dialog"
                aria-expanded="false"
                aria-controls={DIALOG}
              >
                <span className="gr-turn">
                  <span className="gr-sway">
                    <Hanger />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="gr-rack-image" src={p.rack} alt="" draggable={false} loading="lazy" decoding="async" width={400} height={564} />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="gr-rack-image gr-side-image" src={p.side} alt="" draggable={false} loading="lazy" decoding="async" width={400} height={564} />
                    {p.video && <video className="gr-turn-video" data-src={p.video} muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />}
                  </span>
                </span>
              </button>
            ))}
          </div>
          <div className="gr-footer">
            <div className="gr-caption" aria-live="polite" aria-atomic="true" />
            <p className="gr-hint">{lsettings.hint}</p>
          </div>
        </div>
        <div className="gr-dialog" id={DIALOG} role="dialog" aria-modal="true" aria-label={ct("نمایش محصول")} tabIndex={-1} hidden>
          <div className="gr-overlay" />
          <span className="gr-thread" aria-hidden="true" />
          <button className="gr-close" type="button">
            {lsettings.close_text}
          </button>
          <button className="gr-prev gr-arrow" type="button" aria-label={ct("محصول قبلی")}>
            ←
          </button>
          <button className="gr-next gr-arrow" type="button" aria-label={ct("محصول بعدی")}>
            →
          </button>
          <div className="gr-gallery-panel" hidden>
            <div className="gr-photos" />
          </div>
          <div className="gr-info">
            <div className="gr-counter" />
            <h3 className="gr-name" />
            <p className="gr-subtitle" />
            <div className="gr-tabs" role="tablist" aria-label={ct("نماهای محصول")} />
            <div className="gr-excerpt" />
            <div className="gr-divider">
              <div className="gr-price" />
              <a className="gr-buy">{lsettings.buy_text}</a>
              <button className="gr-back" type="button">
                {lsettings.back_text}
              </button>
            </div>
          </div>
          <span className="gr-sr gr-status" role="status" aria-live="polite" />
        </div>
      </section>
      <p id="gr-demo-note" className="lb-gr__note">
        {ct("لباس‌ها و قیمت‌ها نمونه‌اند. در فروشگاه تو، محصولات دستهٔ «رگال» با عکس‌ها و قیمت واقعی‌شان این‌جا می‌نشینند.")}
      </p>
      <p className="lb-gr__note lb-gr__credits">
        {ct('مدل‌های سه‌بعدی لباس‌ها:')}{' '}
        <span dir="ltr">
          {DEMO_CREDITS.map((c, i) => (
            <span key={c.url}>
              {i > 0 && ' · '}
              <a href={c.url} target="_blank" rel="noopener noreferrer" title={c.title}>
                {c.author}
              </a>
            </span>
          ))}
        </span>
        {ct('، با مجوز ')}
        <a href={DEMO_LICENSE_URL} target="_blank" rel="license noopener noreferrer" dir="ltr">
          CC BY 4.0
        </a>
        {ct('؛ تصویرها از روی همین مدل‌ها رندر شده‌اند.')}
      </p>
      {clips !== null && <Script src={ct.l(DEMO_SCRIPT)} strategy="lazyOnload" />}
    </>
  );
}
