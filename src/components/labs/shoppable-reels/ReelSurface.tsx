import { ct } from '@/lib/content-i18n/server';
import type { CSSProperties, ReactNode } from 'react';
import { Droplet, Footprints, Handbag, Headphones, Keyboard, Shirt, ShoppingBag, SprayCan, Watch } from 'lucide-react';
import type { DemoReel } from '@/config/products/shoppable-reels';

const GLYPHS: Record<string, typeof Shirt> = {
  bag: Handbag,
  dress: Shirt,
  serum: Droplet,
  skincare: SprayCan,
  headphones: Headphones,
  keyboard: Keyboard,
  blazer: Shirt,
  hoodie: Shirt,
  sneaker: Footprints,
  handbag: Handbag,
  perfume: SprayCan,
  watch: Watch,
};

export function ProductGlyph({ id, size = 24 }: { id: string; size?: number }) {
  const Icon = GLYPHS[id] ?? ShoppingBag;
  return <Icon size={size} strokeWidth={1.5} aria-hidden />;
}

export function toneStyle(reel: Pick<DemoReel, 'tone'>): CSSProperties {
  return { ['--tone-a' as string]: reel.tone[0], ['--tone-b' as string]: reel.tone[1] } as CSSProperties;
}

/** تصویر کوچک محصول؛ اگر thumb تنظیم نشده باشد آیکون دسته نمایش داده می‌شود */
export function ProductThumb({ reel, className }: { reel: DemoReel; className: string }) {
  return (
    <span className={className} style={toneStyle(reel)}>
      {reel.thumb ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={reel.thumb} alt="" loading="lazy" decoding="async" />
      ) : (
        <ProductGlyph id={reel.id} />
      )}
    </span>
  );
}

/**
 * سطح بصری یک ریلز بدون ویدئو (پوستر یا جای‌خالی).
 * ویدئوی واقعی در پلیر دمو کنترل می‌شود؛ این جزء برای پیش‌نمایش‌های ثابت (Hero، مقایسه) است.
 */
export function ReelPoster({ reel, children, showMissing = false }: { reel: DemoReel; children?: ReactNode; showMissing?: boolean }) {
  return (
    <div className="lb-reel" style={toneStyle(reel)}>
      {reel.poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="lb-reel__poster" src={reel.poster} alt="" loading="lazy" decoding="async" />
      ) : (
        <div className="lb-reel__placeholder" aria-hidden>
          <span className="lb-reel__glyph">
            <ProductGlyph id={reel.id} />
          </span>
          {showMissing && <span className="lb-reel__missing">{ct("ویدئوی نمونه به‌زودی")}</span>}
        </div>
      )}
      <span className="lb-reel__shade" />
      {children}
    </div>
  );
}
