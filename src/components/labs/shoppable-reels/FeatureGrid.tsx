import { ct } from '@/lib/content-i18n/server';
import { ChartColumn, LayoutGrid, Palette, Play, ShoppingCart, Smartphone, Tag, Zap } from 'lucide-react';
import type { Feature } from '@/config/products/shoppable-reels';

const ICONS = { play: Play, tag: Tag, cart: ShoppingCart, layout: LayoutGrid, palette: Palette, chart: ChartColumn, phone: Smartphone, zap: Zap };

export default function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <section className="lb-sec" aria-labelledby="lb-feat-title" style={{ background: 'var(--lb-mist)' }}>
      <div className="lb-wrap">
        <div className="lb-head">
          <h2 className="lb-h2" id="lb-feat-title">
            {ct("چه چیزهایی در افزونه هست")}
          </h2>
          <p className="lb-lead">{ct("بعضی قابلیت‌ها فقط در نسخهٔ حرفه‌ای هستند؛ جزئیات هر نسخه را در جدول مقایسهٔ پایین صفحه ببین.")}</p>
        </div>
        <ul className="lb-features">
          {features.map((f) => {
            const Icon = ICONS[f.icon];
            return (
              <li key={f.title} className="lb-feature">
                <span className="lb-feature__icon" aria-hidden>
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <div>
                  <h3>
                    {f.title}
                    {f.status === 'planned' && <span className="lb-soon">{ct("به‌زودی")}</span>}
                  </h3>
                  <p>{f.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
