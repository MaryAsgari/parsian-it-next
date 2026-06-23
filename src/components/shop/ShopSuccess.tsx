'use client';

import { type Locale } from '@/lib/i18n';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
  token: string;
}

export default function ShopSuccess({ locale, messages, token }: Props) {
  const t = (key: string) => messages[key] ?? key;
  const downloadUrl = `/api/shop/download?token=${encodeURIComponent(token)}`;

  return (
    <section className="section">
      <div className="container-sm">
        <div className="card text-center stack items-center reveal" style={{ padding: 'var(--space-8)' }}>
          <div className="text-5xl">✅</div>
          <h1 className="text-2xl font-extrabold text-[var(--text)]">{t('shop.successTitle')}</h1>
          <p className="text-[var(--text2)] max-w-md">{t('shop.successSub')}</p>
          <a href={downloadUrl} className="btn-primary">
            {t('shop.download')}
          </a>
          <a href={`/${locale}/shop`} className="btn-ghost text-sm">
            {t('shop.back')}
          </a>
          <p className="text-[.72rem] text-[var(--text3)] max-w-sm">{t('shop.downloadNote')}</p>
        </div>
      </div>
    </section>
  );
}
