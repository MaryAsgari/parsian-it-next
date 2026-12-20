'use client';

/**
 * رویدادهای تحلیلی صفحات محصول.
 * رویدادها به window.dataLayer (سازگار با Google Tag Manager) و در صورت وجود به gtag فرستاده می‌شوند
 * و یک CustomEvent با نام `parsian:track` هم منتشر می‌شود.
 * هیچ دادهٔ شخصی (نام، ایمیل، تلفن) در رویدادها قرار نمی‌گیرد.
 */

export type LabsEvent =
  | 'landing_view'
  | 'demo_opened'
  | 'reel_played'
  | 'product_selected'
  | 'demo_add_to_cart'
  | 'plan_selected'
  | 'checkout_started'
  | 'purchase_success'
  | 'free_prompt_downloaded'
  | 'custom_inquiry_submitted'
  | 'free_plugin_downloaded'
  | 'demo_video_played'
  // service discovery funnel (diagnostic click/start; generate_lead only after confirmed receipt)
  | 'discovery_cta_click'
  | 'discovery_form_start'
  | 'generate_lead';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
const STORE_KEY = 'parsian-labs-utm';

type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** UTM آدرس فعلی را برای همین نشست ذخیره می‌کند؛ بازدید بدون UTM «organic» حساب می‌شود. */
export function captureUtm(): Utm {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const fromUrl: Utm = {};
  for (const k of UTM_KEYS) {
    const v = params.get(k);
    if (v) fromUrl[k] = v.slice(0, 120);
  }
  try {
    if (Object.keys(fromUrl).length) {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(fromUrl));
      return fromUrl;
    }
    const stored = sessionStorage.getItem(STORE_KEY);
    if (stored) return JSON.parse(stored) as Utm;
  } catch {
    /* storage unavailable */
  }
  return fromUrl;
}

export function getUtm(): Utm {
  if (typeof window === 'undefined') return {};
  try {
    const stored = sessionStorage.getItem(STORE_KEY);
    if (stored) return JSON.parse(stored) as Utm;
  } catch {
    /* ignore */
  }
  return {};
}

export function channelOf(utm: Utm): string {
  if (!utm.utm_source) return 'organic';
  if (utm.utm_source === 'instagram') return utm.utm_medium === 'dm' ? 'instagram_dm' : 'instagram_reels';
  if (utm.utm_source === 'telegram') return 'telegram';
  return utm.utm_source;
}

/** Events that are also stored on the server for the funnel report (/admin/funnel/). */
const FUNNEL: LabsEvent[] = [
  'landing_view',
  'demo_opened',
  'demo_video_played',
  'plan_selected',
  'checkout_started',
  'purchase_success',
  'custom_inquiry_submitted',
  'free_plugin_downloaded',
  'free_prompt_downloaded',
];

/** Product slug from props, else from the URL (/fa/plugins/<slug>/ or /fa/pricing/). */
function productOf(props: Record<string, unknown>): string {
  if (typeof props.product === 'string' && props.product) return props.product;
  const m = window.location.pathname.match(/\/plugins\/([a-z0-9-]+)/);
  if (m) return m[1];
  if (/\/pricing\//.test(window.location.pathname)) return 'labs-catalog';
  return 'site';
}

export function track(event: LabsEvent, props: Record<string, string | number | boolean | undefined> = {}): void {
  if (typeof window === 'undefined') return;
  const utm = getUtm();
  const product = productOf(props);
  const payload = { event, channel: channelOf(utm), ...utm, ...props, product };
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    window.gtag?.('event', event, payload);
    window.dispatchEvent(new CustomEvent('parsian:track', { detail: payload }));
  } catch {
    /* never break the UI for analytics */
  }
  if (FUNNEL.includes(event)) {
    try {
      const body = JSON.stringify({
        event,
        product,
        plan: typeof props.plan === 'string' ? props.plan : undefined,
        channel: channelOf(utm),
        source: utm.utm_source,
        medium: utm.utm_medium,
        campaign: utm.utm_campaign,
      });
      const blob = new Blob([body], { type: 'application/json' });
      if (!navigator.sendBeacon?.('/api/plugins/event/', blob)) {
        void fetch('/api/plugins/event/', { method: 'POST', body, headers: { 'Content-Type': 'application/json' }, keepalive: true });
      }
    } catch {
      /* ignore */
    }
  }
  if (process.env.NODE_ENV !== 'production') console.debug('[track]', payload);
}
