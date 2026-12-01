import { ct } from '@/lib/content-i18n/server';
import { Check, Minus } from 'lucide-react';
import type { Cell, ComparisonRow, Plan } from '@/config/products/shoppable-reels';

function CellView({ value }: { value: Cell }) {
  if (value === true)
    return (
      <span className="lb-yes">
        <Check size={18} aria-hidden />
        <span className="lb-hp">{ct("دارد")}</span>
      </span>
    );
  if (value === false)
    return (
      <span className="lb-no">
        <Minus size={18} aria-hidden />
        <span className="lb-hp">{ct("ندارد")}</span>
      </span>
    );
  return <span className="lb-cell-text">{value}</span>;
}

export default function PricingComparison({ plans, rows }: { plans: Plan[]; rows: ComparisonRow[] }) {
  return (
    <div className="lb-table-wrap" data-lenis-prevent role="region" aria-label={ct("جدول مقایسهٔ نسخه‌ها")} tabIndex={0}>
      <table className="lb-table">
        <caption>{ct("مقایسهٔ کامل نسخه‌ها")}</caption>
        <thead>
          <tr>
            <th scope="col">{ct("قابلیت")}</th>
            {plans.map((p) => (
              <th key={p.id} scope="col" className={p.recommended ? 'lb-col-rec' : undefined}>
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              {plans.map((p) => (
                <td key={p.id} className={p.recommended ? 'lb-col-rec' : undefined}>
                  <CellView value={r.cells[p.id]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
