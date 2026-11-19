import { MARK_BOX, RIBBONS, ribbonPath } from '@/lib/folded-mark';
import { cn } from '@/lib/utils';

interface Props {
  className?: string;
  /** shift ribbons apart, as at the start of the 3D assembly */
  exploded?: boolean;
}

/**
 * Static SVG of the folded "P". It is the poster under the WebGL scene and
 * the full replacement when 3D is unavailable (reduced motion, weak device,
 * no WebGL). Purely decorative.
 */
export default function FoldedMark({ className, exploded = false }: Props) {
  return (
    <svg
      className={cn('folded-mark', exploded && 'folded-mark--exploded', className)}
      viewBox={`-20 -10 ${MARK_BOX.width + 40} ${MARK_BOX.height + 20}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {RIBBONS.map((r) => (
          <linearGradient
            key={r.id}
            id={`fm-${r.id}`}
            x1="0"
            y1="0"
            x2={r.id === 'stem' ? '0' : '1'}
            y2="1"
          >
            <stop offset="0" stopColor={r.id === 'diagonal' ? r.shade : r.light} />
            <stop offset="0.55" stopColor={r.color} />
            <stop offset="1" stopColor={r.id === 'diagonal' ? r.light : r.shade} />
          </linearGradient>
        ))}
      </defs>
      {RIBBONS.map((r) => (
        <path
          key={r.id}
          className={`folded-mark__ribbon folded-mark__ribbon--${r.id}`}
          d={ribbonPath(r.points)}
          fill={`url(#fm-${r.id})`}
          style={
            {
              '--fx': `${r.from[0] * 26}px`,
              '--fy': `${r.from[1] * 26}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </svg>
  );
}
