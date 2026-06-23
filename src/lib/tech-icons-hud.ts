'use client';

import {
  Brain,
  Cloud,
  Cpu,
  Database,
  Laptop,
  Monitor,
  Server,
  Smartphone,
  Wifi,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const HERO_TECH_ICONS: { Icon: LucideIcon; label: string }[] = [
  { Icon: Laptop, label: 'Laptop' },
  { Icon: Brain, label: 'AI' },
  { Icon: Cloud, label: 'Cloud' },
  { Icon: Smartphone, label: 'Mobile' },
  { Icon: Cpu, label: 'CPU' },
  { Icon: Monitor, label: 'Monitor' },
  { Icon: Database, label: 'Database' },
  { Icon: Server, label: 'Server' },
  { Icon: Wifi, label: 'Network' },
];
