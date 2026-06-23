'use client';

import Script from 'next/script';

export default function NextPayTrustBadge() {
  return (
    <div id="nextpay" className="flex justify-center [&_img]:w-20">
      <Script src="https://nextpay.org/nx/js-trust/192632" strategy="lazyOnload" />
    </div>
  );
}
