import { cn } from '@/lib/utils';

export function parseSectionTitle(title: string) {
  const trimmed = title.trim();
  if (!trimmed) return { lead: '', accent: [] as string[] };

  if (trimmed.includes('|')) {
    const parts = trimmed.split('|').map((p) => p.trim()).filter(Boolean);
    return { lead: parts[0] ?? '', accent: parts.slice(1) };
  }

  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length <= 1) return { lead: trimmed, accent: [] as string[] };
  const last = words.pop()!;
  return { lead: words.join(' '), accent: [last] };
}

interface Props {
  title: string;
  className?: string;
  size?: 'default' | 'sm';
  style?: React.CSSProperties;
  as?: 'h1' | 'h2';
}

export default function SectionTitle({
  title,
  className,
  size = 'default',
  style,
  as: Tag = 'h2',
}: Props) {
  const { lead, accent } = parseSectionTitle(title);

  return (
    <Tag
      className={cn(
        'section-title-proto',
        'story-fill',
        size === 'sm' && 'section-title-proto--sm',
        className,
      )}
      style={{ '--story-fill': '0%', ...style } as React.CSSProperties}
    >
      {lead ? <span className="section-title-proto__lead">{lead}</span> : null}
      {accent.map((line) => (
        <span key={line}>
          {' '}
          <span className="section-title-proto__accent gradient-text">{line}</span>
        </span>
      ))}
    </Tag>
  );
}
