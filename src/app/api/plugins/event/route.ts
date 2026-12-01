import { NextResponse } from 'next/server';
import { z } from 'zod';
import { normalizeDatabaseUrl } from '@/lib/database-url';
import { clientIp, rateLimit } from '@/lib/plugins/rate-limit';
import { prisma } from '@/lib/prisma';

const EVENTS = [
  'landing_view',
  'demo_opened',
  'demo_video_played',
  'plan_selected',
  'checkout_started',
  'purchase_success',
  'custom_inquiry_submitted',
  'free_plugin_downloaded',
  'free_prompt_downloaded',
] as const;

const short = z.string().trim().max(60).optional();
const schema = z.object({
  event: z.enum(EVENTS),
  product: z.string().trim().regex(/^[a-z0-9-]{1,40}$/),
  plan: short,
  channel: z.string().trim().max(40).default('organic'),
  source: short,
  medium: short,
  campaign: short,
});

/** Stores one funnel event (no personal data). Always answers 204 so tracking can never break a page. */
export async function POST(request: Request) {
  if (!rateLimit(`event:${clientIp(request)}`, 120, 10 * 60 * 1000)) return new NextResponse(null, { status: 204 });
  let input: z.infer<typeof schema>;
  try {
    input = schema.parse(JSON.parse(await request.text()));
  } catch {
    return new NextResponse(null, { status: 204 });
  }
  normalizeDatabaseUrl();
  if (process.env.DATABASE_URL) {
    try {
      await prisma.labsEvent.create({ data: { ...input, plan: input.plan || null, source: input.source || null, medium: input.medium || null, campaign: input.campaign || null } });
    } catch (err) {
      console.error('[labs] event save failed:', err instanceof Error ? err.message : err);
    }
  }
  return new NextResponse(null, { status: 204 });
}
