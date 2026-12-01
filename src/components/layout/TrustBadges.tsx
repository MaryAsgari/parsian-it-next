import { ct } from '@/lib/content-i18n/server';
export default function TrustBadges({ locale = 'fa' }: { locale?: string }) {
  return (
    <div className="footer-trust-badges" aria-label="Trust seals">
      {/* eNamad trust seal — official snippet */}
      <a
        referrerPolicy="origin"
        target="_blank"
        href="https://trustseal.enamad.ir/?id=6487725&Code=CsakfWhgsUVDvQRWtcIAi5yVJlYFnJ4y"
        className="footer-trust-badge"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          referrerPolicy="origin"
          src="https://trustseal.enamad.ir/logo.aspx?id=6487725&Code=CsakfWhgsUVDvQRWtcIAi5yVJlYFnJ4y"
          alt={ct("نماد اعتماد الکترونیکی")}
          width={110}
          height={110}
          style={{ cursor: 'pointer', height: 'auto' }}
          {...{ code: 'CsakfWhgsUVDvQRWtcIAi5yVJlYFnJ4y' }}
        />
      </a>
      {locale === 'fa' && (<>
      {/* Zibal trust seal — official plain-HTML snippet (no third-party script) */}
      <a
        href="https://gateway.zibal.ir/trustMe/parsianitco.com"
        target="_blank"
        rel="noopener"
        className="footer-trust-badge"
        aria-label={ct("نشان اعتماد زیبال")}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://zibal.ir/trust/assets/2.png"
          alt={ct("نشان اعتماد زیبال")}
          style={{ maxWidth: 110, height: 'auto', cursor: 'pointer' }}
        />
      </a>
      </>)}
    </div>
  );
}
