/* Rendered only by the app/ root layouts, so these pages/-router rules do not apply. */
/* eslint-disable @next/next/no-head-element, @next/next/no-page-custom-font */
import { siteJsonLd } from '@/lib/seo/site';
import JsonLd from '@/components/seo/JsonLd';

const themeInit = `(function(){try{var t=localStorage.getItem('parsian-theme');var d=t==='dark'?'dark':'light';if(t!=='light'&&t!=='dark'){d='light';try{localStorage.setItem('parsian-theme','light');}catch(e){}}document.documentElement.classList.remove('dark','light');document.documentElement.classList.add(d);document.documentElement.style.colorScheme=d;}catch(e){document.documentElement.classList.add('light');document.documentElement.style.colorScheme='light';}})();`;

interface Props {
  lang: string;
  dir: 'rtl' | 'ltr';
  children: React.ReactNode;
}

/**
 * The <html> document shared by the root layouts. lang and dir are rendered on the
 * server, so crawlers and link previews see the page's real language without JavaScript.
 */
export default function HtmlDocument({ lang, dir, children }: Props) {
  return (
    <html lang={lang} dir={dir} className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700;800;900&family=Kanit:wght@300;400;500;600;700;800;900&family=Montserrat:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Vazirmatn:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <JsonLd data={siteJsonLd} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
