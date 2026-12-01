'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useState } from 'react';
import { Download } from 'lucide-react';
import { track } from '@/lib/analytics';


export default function FreePromptDownload({ file }: { file: string }) {
  const ct = useCt();
  const [done, setDone] = useState(false);

  const onDownload = () => {
    track('free_prompt_downloaded', { from: 'free_section' });
    setDone(true);
  };

  return (
    <section id="free" className="lb-sec" aria-labelledby="lb-free-title">
      <div className="lb-wrap">
        <div className="lb-free">
          <div>
            <h2 className="lb-h2" id="lb-free-title">
              {ct("اول خودت یه نسخه ساده بساز!")}
            </h2>
            <p className="lb-lead">
              {ct("با پرامپت رایگان پارسیان، ساخت یک نمونه ابتدایی از این ویجت رو امتحان کن. برای پروژه واقعی، نسخه‌های آماده و حرفه‌ای رو ببین.")}
            </p>
            <div className="lb-free__actions">
              <a href={file} download className="lb-btn lb-btn--primary" onClick={onDownload}>
                <Download size={18} aria-hidden />
                {ct("دریافت رایگان پرامپت")}
              </a>
              <a href="#pricing" className="lb-btn lb-btn--ghost">
                {ct("نسخه‌های آماده")}
              </a>
            </div>
            <p className="lb-free__meta">{ct("فایل متنی (Markdown)، بدون ثبت‌نام و بدون دریافت اطلاعات تماس. نسخهٔ آموزشی مجوز تجاری و پشتیبانی ندارد.")}</p>
            <div aria-live="polite">
              {done && (
                <div className="lb-free__done">
                  <strong>{ct("دانلود شروع شد.")}</strong>
                  {ct("برای فروشگاه واقعی، نسخهٔ حرفه‌ای ریلزها را به محصولات و سبد خرید ووکامرس وصل می‌کند و پشتیبانی دارد. ")}<a href="#pricing">{ct("مقایسهٔ نسخه‌ها")}</a>
                </div>
              )}
            </div>
          </div>
          <pre className="lb-free__code" aria-label={ct("بخشی از متن پرامپت")}>
            {'You are a senior front-end engineer.\nBuild a single, self-contained HTML file\nthat demonstrates a '}
            <b>&quot;shoppable reels&quot;</b>
            {' widget\nfor an online store.\n\n1. Layout\n   - 4 vertical video cards (9:16)\n   - swipe on mobile, RTL support\n2. Each reel card\n   - play/pause, mute, progress bar\n   - product chip with price\n3. Behaviour\n   - only the visible video plays\n   - '}
            <b>add to cart</b>
            {' from a bottom sheet\n   - respect prefers-reduced-motion\n…'}
          </pre>
        </div>
      </div>
    </section>
  );
}
