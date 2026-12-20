import { GTM_ID } from '@/config/analytics';

/**
 * Google's standard GTM snippet as a plain inline <script> in <head>, so Google's tag checkers
 * (GA4 setup, Tag Assistant) find it in the server HTML. gtm.js itself loads async and does not block rendering.
 * Events from src/lib/analytics.ts already go to window.dataLayer, which GTM reads.
 */
export function GoogleTagManagerScript() {
  if (!GTM_ID) return null;
  return (
    <script
      id="gtm"
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
      }}
    />
  );
}

/** Fallback for visitors without JavaScript; goes first in <body>. */
export function GoogleTagManagerNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="Google Tag Manager" />
    </noscript>
  );
}
