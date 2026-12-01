'use client';

import { Download, Wrench } from 'lucide-react';
import { track } from '@/lib/analytics';

const DEFAULT_PRODUCT = 'ai-try-on';

/** دکمهٔ دانلود رایگان افزونه (با ثبت رویداد) */
export function DownloadPluginButton({ href, label, variant = 'primary', from, product = DEFAULT_PRODUCT, block = false }: { href: string; label: string; variant?: 'primary' | 'ghost'; from: string; product?: string; block?: boolean }) {
  return (
    <a
      href={href}
      download
      className={`lb-btn lb-btn--${variant}${block ? ' lb-btn--block' : ''}`}
      onClick={() => track('free_plugin_downloaded', { product, from })}
    >
      <Download size={18} aria-hidden />
      {label}
    </a>
  );
}

/** دکمهٔ دانلود پرامپت (با ثبت رویداد) */
export function DownloadPromptButton({ href, label, product = DEFAULT_PRODUCT }: { href: string; label: string; product?: string }) {
  return (
    <a
      href={href}
      download
      className="lb-btn lb-btn--ghost"
      onClick={() => track('free_prompt_downloaded', { product, file: href })}
    >
      <Download size={18} aria-hidden />
      {label}
    </a>
  );
}

/** Setup is bought from the pricing cards on the same page: take the visitor there. */
export function SetupRequestButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="lb-btn lb-btn--ghost"
      onClick={() => document.querySelector('.lb-plans')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
    >
      <Wrench size={18} aria-hidden />
      {label}
    </button>
  );
}

/** ویدیوی دمو: بدون پخش خودکار، با پوستر و کنترل‌های مرورگر */
export function DemoVideo({ src, poster, width, height, label, product = DEFAULT_PRODUCT }: { src: string; poster: string; width: number; height: number; label: string; product?: string }) {
  return (
    <video
      className="lb-tryon__video"
      controls
      playsInline
      preload="none"
      poster={poster}
      width={width}
      height={height}
      aria-label={label}
      onPlay={() => track('demo_video_played', { product })}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
