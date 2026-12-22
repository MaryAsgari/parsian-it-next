import {
  BarChart3,
  Bot,
  Box,
  Braces,
  Building2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Languages,
  Layers,
  MonitorPlay,
  Search,
  Server,
  ShoppingCart,
  Sparkles,
  Stethoscope,
  Smartphone,
  Terminal,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export const SERVICE_ICON_BY_KEY: Record<string, LucideIcon> = {
  '🌐': Globe,
  '📱': Smartphone,
  '🤖': Bot,
  '📊': BarChart3,
  '🔍': Search,
  '📺': MonitorPlay,
  '🧭': Compass,
  '🛒': ShoppingCart,
  '🌍': Languages,
  '🧩': Code2,
  '✨': Sparkles,
  '🏢': Building2,
  '🩺': Stethoscope,
};

export const SERVICE_ICON_COMPONENTS: LucideIcon[] = [
  Globe,
  Smartphone,
  Bot,
  BarChart3,
  Search,
  MonitorPlay,
];

export const TECH_STACK: { label: string; Icon: LucideIcon }[] = [
  { label: 'React', Icon: Code2 },
  { label: 'Next.js', Icon: Layers },
  { label: 'Node.js', Icon: Server },
  { label: 'Python', Icon: Terminal },
  { label: 'Flutter', Icon: Smartphone },
  { label: 'TypeScript', Icon: Braces },
  { label: 'AWS', Icon: Cloud },
  { label: 'Docker', Icon: Box },
  { label: 'PostgreSQL', Icon: Database },
  { label: 'GraphQL', Icon: GitBranch },
  { label: 'AI / LLM', Icon: Bot },
  { label: 'Kubernetes', Icon: Cloud },
  { label: 'React Native', Icon: Smartphone },
  { label: 'MongoDB', Icon: Database },
  { label: 'Redis', Icon: Zap },
  { label: 'WordPress', Icon: Globe },
];

export function MarqueeDot({ size = 14 }: { size?: number }) {
  return <Cpu size={size} strokeWidth={1.75} className="marquee-dot-icon" aria-hidden />;
}
