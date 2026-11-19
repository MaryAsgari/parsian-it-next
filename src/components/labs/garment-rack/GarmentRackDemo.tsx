'use client';

import Script from 'next/script';
import { DEMO_GARMENTS, DEMO_SCRIPT, formatTomanFa } from '@/config/products/garment-rack';
import demo from './demo-settings.json';
import './garment-rack.css';

const ITEMS = '/labs/garment-rack/items';
const UID = 'gr-demo';
const DIALOG = `${UID}-dialog`;

type Settings = Record<string, string | number>;
const settings = demo.settings as Settings;

/** Same data shape the plugin's PHP (gr_product_data) hands to its script. */
const products = DEMO_GARMENTS.map((g, i) => ({
  id: i + 1,
  name: g.name,
  url: '#gr-demo-note',
  rack: `${ITEMS}/${g.slug}-front.svg`,
  side: '',
  video: '',
  views: [
    { url: `${ITEMS}/${g.slug}-front.svg`, alt: `${g.name}، نمای روبه‌رو`, id: i * 3 + 1 },
    { url: `${ITEMS}/${g.slug}-back.svg`, alt: `${g.name}، نمای پشت`, id: i * 3 + 2 },
    { url: `${ITEMS}/${g.slug}-detail.svg`, alt: `${g.name}، جزئیات`, id: i * 3 + 3 },
  ],
  subtitle: g.subtitle,
  price: `<span class="woocommerce-Price-amount amount"><bdi>${formatTomanFa(g.priceToman)}</bdi></span>`,
  excerpt: `<p>${g.excerpt}</p>`,
}));

const classes = [
  'gr',
  `gr-layout-${settings.layout}`,
  `gr-hanger-${settings.hanger_style}`,
  ...demo.toggles.map((k) => `gr-${k.replace(/_/g, '-')}-${settings[k]}`),
].join(' ');

const dataGr = JSON.stringify({ settings, products });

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
  return (
    <>
      <section id={UID} className={classes} aria-label={String(settings.title)} data-gr={dataGr}>
        <div className="gr-rest">
          <p className="gr-title">{settings.title}</p>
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
                className="gr-item"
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
                    <img className="gr-rack-image" src={p.rack} alt="" draggable={false} loading="lazy" decoding="async" width={400} height={500} />
                  </span>
                </span>
              </button>
            ))}
          </div>
          <div className="gr-footer">
            <div className="gr-caption" aria-live="polite" aria-atomic="true" />
            <p className="gr-hint">{settings.hint}</p>
          </div>
        </div>
        <div className="gr-dialog" id={DIALOG} role="dialog" aria-modal="true" aria-label="نمایش محصول" tabIndex={-1} hidden>
          <div className="gr-overlay" />
          <span className="gr-thread" aria-hidden="true" />
          <button className="gr-close" type="button">
            {settings.close_text}
          </button>
          <button className="gr-prev gr-arrow" type="button" aria-label="محصول قبلی">
            ←
          </button>
          <button className="gr-next gr-arrow" type="button" aria-label="محصول بعدی">
            →
          </button>
          <div className="gr-gallery-panel" hidden>
            <div className="gr-photos" />
          </div>
          <div className="gr-info">
            <div className="gr-counter" />
            <h3 className="gr-name" />
            <p className="gr-subtitle" />
            <div className="gr-tabs" role="tablist" aria-label="نماهای محصول" />
            <div className="gr-excerpt" />
            <div className="gr-divider">
              <div className="gr-price" />
              <a className="gr-buy">{settings.buy_text}</a>
              <button className="gr-back" type="button">
                {settings.back_text}
              </button>
            </div>
          </div>
          <span className="gr-sr gr-status" role="status" aria-live="polite" />
        </div>
      </section>
      <p id="gr-demo-note" className="lb-gr__note">
        لباس‌ها و قیمت‌ها نمونه‌اند. در فروشگاه تو، محصولات دستهٔ «رگال» با عکس‌ها و قیمت واقعی‌شان این‌جا می‌نشینند.
      </p>
      <Script src={DEMO_SCRIPT} strategy="lazyOnload" />
    </>
  );
}
