'use client';

import type { ReactNode } from 'react';
import { track } from '@/lib/analytics';

/** In-page link to the discovery form; records the CTA click (diagnostic only, not a lead). */
export default function DiscoveryCtaLink({ service, placement, className, children }: { service: string; placement: string; className?: string; children: ReactNode }) {
  return (
    <a
      href="#discovery"
      className={className}
      onClick={() => track('discovery_cta_click', { product: service, placement })}
    >
      {children}
    </a>
  );
}
