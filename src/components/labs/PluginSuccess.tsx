'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useEffect, useState } from 'react';
import { Check, CircleCheck, Copy, Download } from 'lucide-react';
import { track } from '@/lib/analytics';

interface Props {
  productName: string;
  productPath: string;
  planId: string;
  planName: string;
  orderId: string;
  licenseKey: string;
  email: string;
  licenseSite: string | null;
  updatesUntil: string | null;
  supportUntil: string | null;
  downloadUrl: string;
  value: number;
}

export default function PluginSuccess(p: Props) {
  const ct = useCt();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // رویداد خرید فقط یک بار برای هر سفارش
    const key = `labs-purchase-${p.orderId}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch {
      /* ignore */
    }
    track('purchase_success', { plan: p.planId, value: p.value, order_id: p.orderId });
  }, [p.orderId, p.planId, p.value]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(p.licenseKey);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — key stays selectable */
    }
  };

  const rows: [string, string][] = [
    [ct('محصول'), ct.t("${p.productName}، نسخهٔ ${p.planName}", [p.productName, p.planName])],
    [ct('شمارهٔ سفارش'), p.orderId],
    [ct('ایمیل'), p.email],
    [ct('وب‌سایت مجوز'), p.licenseSite || ct('هنگام فعال‌سازی ثبت می‌شود')],
    ...(p.updatesUntil ? ([[ct('به‌روزرسانی تا'), p.updatesUntil]] as [string, string][]) : []),
    ...(p.supportUntil ? ([[ct('پشتیبانی تا'), p.supportUntil]] as [string, string][]) : []),
  ];

  return (
    <div>
      <span className="lb-drawer__done-icon" style={{ margin: 0 }}>
        <CircleCheck size={30} aria-hidden />
      </span>
      <h1 className="lb-h2" style={{ marginTop: '1rem' }}>
        {ct("پرداخت تأیید شد")}
      </h1>
      <p className="lb-lead">{ct("فایل افزونه و کلید مجوز آماده است. همین اطلاعات به ایمیلت هم فرستاده شد.")}</p>

      <div className="lb-co__form" style={{ marginTop: '2rem' }}>
        <label className="lb-field" style={{ gap: '0.5rem' }}>
          <span style={{ fontWeight: 800 }}>{ct("کلید مجوز")}</span>
          <span className="lb-license">
            <span>{p.licenseKey}</span>
            <button type="button" className="lb-iconbtn" onClick={copy} aria-label={copied ? ct('کپی شد') : ct('کپی کلید مجوز')}>
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </span>
        </label>

        <a href={p.downloadUrl} className="lb-btn lb-btn--primary lb-btn--block">
          <Download size={18} aria-hidden />
          {ct("دانلود فایل افزونه (ZIP)")}
        </a>

        <div>
          {rows.map(([k, v]) => (
            <div key={k} className="lb-co__row">
              <span>{k}</span>
              <strong className={/^[\w.@-]+$/.test(v) ? 'lb-latin' : undefined}>{v}</strong>
            </div>
          ))}
        </div>
      </div>

      <h2 style={{ margin: '2.5rem 0 1rem', fontSize: '1.15rem', fontWeight: 800 }}>{ct("نصب در چند قدم")}</h2>
      <ol className="lb-steps lb-steps--with">
        <li>{ct("در پیشخوان وردپرس به افزونه‌ها › افزودن › بارگذاری افزونه برو و فایل ZIP را نصب و فعال کن.")}</li>
        <li>{ct("در تنظیمات › «ویدیوی پارسیان» منبع ویدئوها را انتخاب کن: محصولات دارای ویدئو در ووکامرس یا تا ۱۲ ویدئوی سفارشی.")}</li>
        <li>{ct("برای هر محصول، در صفحهٔ ویرایش محصول بخش «ویدیوی قابل خرید» را با لینک ویدئو و کاور کامل کن.")}</li>
        <li>{ct("ویجت المنتور «ویدیوی قابل خرید» یا کد کوتاه [parsian_shoppable_video] را در برگهٔ دلخواه قرار بده.")}</li>
      </ol>

      <p className="lb-alert lb-alert--info" style={{ marginTop: '2rem' }}>
        {ct("کلید مجوز را نگه دار؛ برای پشتیبانی و دریافت نسخه‌های جدید لازم است. لینک این صفحه تا ۷ روز معتبر است. بعد از آن، با شمارهٔ سفارش و ایمیلت از پایین صفحهٔ محصول لینک تازه بگیر.")}
      </p>
      <a href={p.productPath} className="lb-back" style={{ marginTop: '1.5rem' }}>
        {ct("بازگشت به صفحهٔ محصول")}
      </a>
    </div>
  );
}
