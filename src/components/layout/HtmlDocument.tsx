/* Rendered only by the app/ root layouts, so these pages/-router rules do not apply. */
/* eslint-disable @next/next/no-head-element */
import { siteJsonLd } from '@/lib/seo/site';
import JsonLd from '@/components/seo/JsonLd';
import { GoogleTagManagerNoScript, GoogleTagManagerScript } from '@/components/analytics/GoogleTagManager';

const themeInit = `(function(){try{var t=localStorage.getItem('parsian-theme');var d=t==='dark'?'dark':'light';if(t!=='light'&&t!=='dark'){d='light';try{localStorage.setItem('parsian-theme','light');}catch(e){}}document.documentElement.classList.remove('dark','light');document.documentElement.classList.add(d);document.documentElement.style.colorScheme=d;}catch(e){document.documentElement.classList.add('light');document.documentElement.style.colorScheme='light';}})();`;

interface Props {
  lang: string;
  dir: 'rtl' | 'ltr';
  children: React.ReactNode;
  /** Load Google Tag Manager (public site only, not admin or review pages). */
  analytics?: boolean;
}

/**
 * The <html> document shared by the root layouts. lang and dir are rendered on the
 * server, so crawlers and link previews see the page's real language without JavaScript.
 * Fonts are self-hosted (src/styles/fonts*.css), so no external font links are needed.
 */
export default function HtmlDocument({ lang, dir, children, analytics = false }: Props) {
  return (
    <html lang={lang} dir={dir} className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <JsonLd data={siteJsonLd} />
      </head>
      <body suppressHydrationWarning>
        {analytics && <GoogleTagManagerNoScript />}
        {children}
        {analytics && <GoogleTagManagerScript />}
      </body>
    </html>
  );
}
