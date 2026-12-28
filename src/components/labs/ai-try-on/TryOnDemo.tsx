import type { ReactNode } from 'react';
import { ct } from '@/lib/content-i18n/server';
import { TRYON_DEMO_API, TRYON_DEMO_ITEMS, TRYON_DEMO_MODEL, TRYON_DEMO_SCRIPT } from '@/config/products/ai-try-on-demo';
import TryOnDemoRuntime from './TryOnDemoRuntime';
import './pvto.css';
import './pvto-demo.css';

const NOTE_ID = 'to-demo-note';
/** Widget settings, as the plugin's PHP prints them. One outfit at a time (layering off). */
const CONFIG = JSON.stringify({ layering: false, fly: true, flyMs: 700, autoGender: false });

const PATHS: Record<string, ReactNode> = {
  hanger: <><path d="M12 7.5a2.25 2.25 0 1 0-2.25-2.25" /><path d="M12 7.5v1.2L2.9 15.4A1.2 1.2 0 0 0 3.6 17.6h16.8a1.2 1.2 0 0 0 .7-2.2L12 8.7" /></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />,
  bag: <><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
  undo: <><path d="M9 14 4 9l5-5" /><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" /></>,
  reset: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></>,
  download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
  upload: <><path d="M12 16V4" /><path d="m7 9 5-5 5 5" /><path d="M5 20h14" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

function Icon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

/**
 * Live demo: the markup mirrors the plugin's Elementor widget output, and the plugin's own,
 * unmodified script and styles run it. Results are prepared images, so trying on the sample model sends nothing.
 * Only the visitor's own photo goes to the AI service, when the server has a key and today's cap is not used up.
 */
export default function TryOnDemo() {
  const items = ct.l(TRYON_DEMO_ITEMS);
  const results = Object.fromEntries(items.map((p) => [String(p.id), p.result]));
  const ownPhoto = TRYON_DEMO_ITEMS.filter((p) => p.ownPhoto).map((p) => String(p.id));
  const uploadLabel = ct('عکس خودم');
  const i18n = {
    busy: ct('صبر کنید، لباس قبلی هنوز در حال پوشاندن است…'),
    failed: ct('پرو انجام نشد. دوباره امتحان کنید.'),
    timeout: ct('زمان پرو طولانی شد. دوباره امتحان کنید.'),
    noModel: ct('اول یک مدل انتخاب کنید.'),
    added: ct('به سبد خرید نمونه اضافه شد'),
    addFail: ct('افزودن به سبد انجام نشد'),
    uploading: ct('در حال آماده کردن عکس…'),
    uploadFail: ct('این عکس باز نشد. یک عکس JPG یا PNG انتخاب کنید.'),
    tooBig: ct('حجم عکس بیشتر از حد مجاز است.'),
    yourPhoto: ct('عکس شما'),
    sampleOnly: ct('این لباس در دمو فقط روی مدل نمونه پرو می‌شود. یکی از لباس‌های دیگر را امتحان کنید.'),
    visitor: ct('سهم امروز شما از پرو روی عکس خودتان تمام شد. روی مدل نمونه همچنان می‌توانید پرو کنید.'),
    daily: ct('سقف امروز دمو پر شده است. فردا دوباره امتحان کنید یا روی مدل نمونه پرو کنید.'),
    crowded: ct('چند نفر دیگر هم در حال پرو هستند. چند ثانیه بعد دوباره امتحان کنید.'),
    refused: ct('روی این عکس نشد. یک عکس تمام‌قد و واضح از یک فرد بزرگسال انتخاب کنید.'),
    removeLayer: ct('برداشتن این لباس'),
  };
  const room = ct('اتاق پرو');
  const tryLabel = ct('پرو کن');
  const cartLabel = ct('افزودن به سبد خرید');
  const wishLabel = ct('افزودن به علاقه‌مندی‌ها');
  const model = ct('مدل نمونه');

  return (
    <TryOnDemoRuntime script={TRYON_DEMO_SCRIPT} api={TRYON_DEMO_API} ownPhoto={ownPhoto} results={results} i18n={i18n}>
      <div className="pvto pvto--room-start pvto--drawer-tablet pvto--sticky pvto-zoom-yes" data-pvto={CONFIG}>
        <aside className="pvto-room" aria-label={room} data-lenis-prevent>
          <div className="pvto-room__head">
            <div>
              <div className="pvto-room__title">{room}</div>
              <p className="pvto-room__sub">{ct('روی «پرو کن» هر لباس بزن تا روی مدل پوشانده شود.')}</p>
            </div>
            <button type="button" className="pvto-room__close" aria-label={ct('بستن')}>
              <Icon name="close" />
            </button>
          </div>

          <div className="pvto-stage" aria-live="polite">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="pvto-stage__img" src={TRYON_DEMO_MODEL.image} alt={ct('نتیجهٔ پرو')} width={840} height={1120} loading="lazy" decoding="async" />
            <div className="pvto-stage__loader" hidden>
              <span className="pvto-spinner" aria-hidden="true" />
              <span className="pvto-stage__loader-text">{ct('در حال پوشاندن لباس روی مدل…')}</span>
            </div>
          </div>

          <div className="pvto-layers" data-label={ct('لباس تن مدل')} hidden />

          <div className="pvto-models" role="group" aria-label={ct('انتخاب مدل')} data-label={ct('روی چه کسی پرو شود؟')}>
            <button type="button" className="pvto-model is-active" data-type="model" data-id="1" data-full={TRYON_DEMO_MODEL.image} data-gender="female" data-size="M" aria-pressed="true" title={model}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={TRYON_DEMO_MODEL.thumb} alt={model} width={162} height={204} loading="lazy" />
              <span className="pvto-model__size">M</span>
            </button>
            <label className="pvto-model pvto-model--upload" title={uploadLabel}>
              <input type="file" accept="image/jpeg,image/png,image/webp" className="pvto-upload-input" />
              <Icon name="upload" />
              <span>{uploadLabel}</span>
            </label>
          </div>

          <div className="pvto-room__actions">
            <button type="button" className="pvto-act pvto-act--undo" disabled>
              <Icon name="undo" />
              <span>{ct('برگشت')}</span>
            </button>
            <button type="button" className="pvto-act pvto-act--reset" disabled>
              <Icon name="reset" />
              <span>{ct('از نو')}</span>
            </button>
            <a className="pvto-act pvto-act--download is-disabled" href="#" target="_blank" rel="noopener" download aria-disabled="true">
              <Icon name="download" />
              <span>{ct('دانلود')}</span>
            </a>
            <button type="button" className="pvto-act pvto-act--primary pvto-act--addall" disabled>
              <Icon name="bag" />
              <span>{ct('خرید این ست')}</span>
            </button>
          </div>
          <p className="pvto-room__note">{ct('عکس خودت را بگذار (تمام‌قد، بالای ۱۸ سال). برای ساخت نتیجه به سرویس هوش مصنوعی AvalAI فرستاده می‌شود و روی سایت ما ذخیره نمی‌شود. هر روز ۳ پرو.')}</p>
        </aside>

        <div className="pvto-main">
          <div className="pvto-grid">
            {items.map((p) => (
              <article key={p.id} className="pvto-card" data-product-id={p.id} data-name={p.name} data-thumb={p.image} data-link={`#${NOTE_ID}`} data-gender="female" data-simple="1">
                <div className="pvto-card__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="pvto-card__img" src={p.image} alt={p.name} width={p.width} height={900} loading="lazy" decoding="async" />
                  <div className="pvto-card__tools">
                    <button type="button" className="pvto-wish pvto-wishlist" data-product-id={p.id} aria-label={`${wishLabel}: ${p.name}`}>
                      <Icon name="heart" />
                    </button>
                  </div>
                  <div className="pvto-card__bar">
                    <button type="button" className="pvto-tryon" data-product-id={p.id} aria-label={`${tryLabel}: ${p.name}`}>
                      <Icon name="hanger" />
                      <span>{tryLabel}</span>
                    </button>
                    <button type="button" className="pvto-card__cart pvto-ajax-cart" data-product-id={p.id} aria-label={`${cartLabel}: ${p.name}`}>
                      <Icon name="bag" />
                    </button>
                  </div>
                </div>
                <div className="pvto-card__body">
                  <h3 className="pvto-card__title">{p.name}</h3>
                  <div className="pvto-card__meta">
                    <div className="pvto-card__price">{p.price}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <button type="button" className="pvto-fab" aria-expanded="false">
          <Icon name="hanger" />
          <span>{room}</span>
          <span className="pvto-fab__badge" hidden>
            0
          </span>
        </button>
        <div className="pvto-backdrop" hidden />
        <div className="pvto-toast" role="status" aria-live="polite" hidden />
      </div>
      <p id={NOTE_ID} className="lb-gr__note">
        {ct('رابط و رفتار همان افزونه است. لباس‌ها و قیمت‌ها نمونه‌اند و نتیجهٔ مدل نمونه از قبل آماده شده؛ در فروشگاه تو، تصویر هر پرو را سرویس هوش مصنوعی انتخاب‌شده می‌سازد.')}
      </p>
    </TryOnDemoRuntime>
  );
}
