import Script from 'next/script';

export default function TrustBadges() {
  return (
    <div className="footer-trust-badges" aria-label="Trust seals">
      <a
        referrerPolicy="origin"
        target="_blank"
        rel="noopener noreferrer"
        href="https://trustseal.enamad.ir/?id=6487725&Code=CsakfWhgsUVDvQRWtcIAi5yVJlYFnJ4y"
        className="footer-trust-badge"
        aria-label="eNamad"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          referrerPolicy="origin"
          src="https://trustseal.enamad.ir/logo.aspx?id=6487725&Code=CsakfWhgsUVDvQRWtcIAi5yVJlYFnJ4y"
          alt="نماد اعتماد الکترونیکی"
          width={80}
          height={80}
        />
      </a>

      <div className="footer-trust-badge footer-trust-badge--nextpay" id="nextpay-footer">
        <Script src="https://nextpay.org/nx/js-trust/192632" strategy="lazyOnload" />
      </div>
    </div>
  );
}
