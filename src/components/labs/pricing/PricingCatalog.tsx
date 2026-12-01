'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpLeft, Search } from 'lucide-react';
import type { LabsPricing } from '@/config/products/pricing-data';
import type { UsdPricing } from '@/config/products/pricing-usd';

interface Item extends LabsPricing {
  fa: string;
  href?: string;
}


/** Searchable catalogue of every Labs product with its three tiers. */
export default function PricingCatalog({ items, launch, launchPercent, usd }: { items: Item[]; launch: boolean; launchPercent: number; usd?: Record<string, UsdPricing> }) {
  const ct = useCt();
  const fa = (n: number) => n.toLocaleString(ct.num);
  const mil = (n: number) => ct.t("${(n / 1_000_000).toLocaleString('fa-IR')} میلیون", [(n / 1_000_000).toLocaleString(ct.num)]);
  const priceOf = (p: Item) => (usd ? usd[p.key] : { basic: p.basic, pro: p.pro, customFrom: p.customFrom, customTo: p.customTo });
  const money = (n: number) => (usd ? `$${fa(n)}` : `${fa(n)} ${ct('تومان')}`);
  const [q, setQ] = useState('');
  const [onlyPages, setOnlyPages] = useState(false);
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items.filter(
      (p) =>
        (!onlyPages || p.href) &&
        (!t || p.fa.includes(t) || p.name.toLowerCase().includes(t) || p.audience.includes(t) || p.scope.basic.includes(t) || p.scope.pro.includes(t)),
    );
  }, [items, q, onlyPages]);
  const launchOf = (n: number) => Math.round((n * (100 - launchPercent)) / 100);

  return (
    <div className="pc">
      <div className="pc__tools">
        <label className="pc__search">
          <Search size={18} aria-hidden />
          <span className="sr-only">{ct("جست‌وجو در محصولات")}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={ct("جست‌وجو: پوشاک، سه‌بعدی، رستوران…")} />
        </label>
        <label className="pc__toggle">
          <input type="checkbox" checked={onlyPages} onChange={(e) => setOnlyPages(e.target.checked)} />
          <span>{ct("فقط محصولات دارای دمو")}</span>
        </label>
        <p className="pc__count" aria-live="polite">
          {fa(shown.length)}{ct(" محصول از ")}{fa(items.length)}
        </p>
      </div>

      {shown.length === 0 ? (
        <p className="pc__empty">{ct("محصولی با این عبارت پیدا نشد. عبارت کوتاه‌تری امتحان کن یا فیلتر را بردار.")}</p>
      ) : (
        <ul className="pc__grid">
          {shown.map((p) => (
            <li key={p.key} className="pc-card">
              <header className="pc-card__head">
                <div>
                  <h3 className="pc-card__name">{p.fa}</h3>
                  <span className="pc-card__en lb-latin" dir="ltr">{p.name}</span>
                </div>
                {p.href ? (
                  <Link href={p.href} className="pc-card__demo">
                    {ct("دمو و جزئیات ")}<ArrowUpLeft size={14} aria-hidden />
                  </Link>
                ) : null}
              </header>
              <p className="pc-card__aud">{p.audience}</p>

              <dl className="pc-card__tiers">
                {(
                  [
                    ['basic', ct('پایه'), priceOf(p)!.basic, p.scope.basic],
                    ['pro', ct('حرفه‌ای'), priceOf(p)!.pro, p.scope.pro],
                  ] as const
                ).map(([id, label, price, scope]) => (
                  <div key={id} className={`pc-tier pc-tier--${id}`}>
                    <dt>
                      <span className="pc-tier__label">{label}</span>
                      <span className="pc-tier__price lb-num">{usd ? money(price) : <>{fa(price)} <small>{ct("تومان")}</small></>}</span>
                      {launch ? <span className="pc-tier__launch">{ct("آغاز فروش: ")}{money(launchOf(price))}</span> : null}
                    </dt>
                    <dd>{scope}</dd>
                  </div>
                ))}
                <div className="pc-tier pc-tier--custom">
                  <dt>
                    <span className="pc-tier__label">{ct("اختصاصی")}</span>
                    <span className="pc-tier__price">
                      {usd ? `${money(usd[p.key].customFrom)} – ${money(usd[p.key].customTo)}` : <><span className="pc-tier__range">{mil(p.customFrom)}{ct(" تا ")}{mil(p.customTo)}</span> <small>{ct("تومان")}</small></>}
                    </span>
                  </dt>
                  <dd>{p.scope.custom}</dd>
                </div>
              </dl>

              <p className="pc-card__note">{ct("خارج از قیمت: ")}{p.exceptions}</p>

              <div className="pc-card__actions">
                {p.href ? (
                  <Link href={`${p.href}#pricing`} className="lb-btn lb-btn--primary">
                    {ct("خرید و جزئیات")}
                  </Link>
                ) : (
                  <Link href={ct("/fa/#contact")} className="lb-btn lb-btn--ink">
                    {ct("سفارش با تماس")}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
