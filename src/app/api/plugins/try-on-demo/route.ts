import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { TRYON_DEMO_ITEMS } from '@/config/products/ai-try-on-demo';
import { normalizeDatabaseUrl } from '@/lib/database-url';
import { clientIp, rateLimit } from '@/lib/plugins/rate-limit';
import { prisma } from '@/lib/prisma';

/**
 * AI try-on on the visitor's own photo, for the live demo on /plugins/ai-try-on/.
 * Every call spends AvalAI credit, so it is limited per visitor, per day for the whole site, and in parallel.
 * The photo is passed on to AvalAI and never written to disk, database or logs.
 */
export const dynamic = 'force-dynamic';
export const maxDuration = 120;

const DAY = 24 * 60 * 60 * 1000;
const PER_VISITOR = 3;
const MAX_PARALLEL = 2;
const MAX_BYTES = 3 * 1024 * 1024;
const RATIOS = ['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9'];
const USAGE = { event: 'demo_ai_tryon', product: 'ai-try-on' };

let running = 0;
/** After AvalAI says the account is out of credit, the option is hidden for a while instead of failing for everyone. */
let noCreditUntil = 0;
let memory = { day: '', count: 0 };

const today = () => new Date().toISOString().slice(0, 10);
const apiKey = () => process.env.AVALAI_API_KEY?.trim() || '';
const dailyCap = () => {
  const n = Number(process.env.TRYON_DEMO_DAILY_CAP ?? 30);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 30;
};

/** Uses today so far: the database survives restarts, memory covers a missing database. */
async function usedToday(): Promise<number> {
  if (memory.day !== today()) memory = { day: today(), count: 0 };
  normalizeDatabaseUrl();
  if (!process.env.DATABASE_URL) return memory.count;
  try {
    const stored = await prisma.labsEvent.count({ where: { ...USAGE, createdAt: { gte: new Date(`${today()}T00:00:00Z`) } } });
    return Math.max(stored, memory.count);
  } catch {
    return memory.count;
  }
}

async function recordUse() {
  memory.count += 1;
  if (!process.env.DATABASE_URL) return;
  try {
    await prisma.labsEvent.create({ data: { ...USAGE, channel: 'demo' } });
  } catch (err) {
    console.error('[try-on demo] usage save failed:', err instanceof Error ? err.message : err);
  }
}

function imageType(b: Buffer): string | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP') return 'image/webp';
  return null;
}

function sameSite(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    const host = new URL(origin).host;
    return host === 'parsianitco.com' || host === request.headers.get('host');
  } catch {
    return false;
  }
}

const PROMPT = (outfit: string) =>
  'You are a virtual try-on engine for an online clothing store. ' +
  'Image 1 is a photo of a person. Image 2 is a product photo of an outfit. ' +
  'If image 1 does not clearly show exactly one clothed adult, or the person could be under 18, do not generate an image: answer only with the word REFUSED. ' +
  `Otherwise generate a photorealistic photo of the exact same person from image 1 wearing the outfit from image 2 (${outfit}), replacing the current outfit. ` +
  'Keep the face, identity, skin tone, hair, any headscarf or head covering, body shape, pose, camera framing, background and lighting identical to image 1. ' +
  'Reproduce the outfit faithfully: same color, fabric, cut and length as in image 2, with natural folds and fit. The clothing covers the torso fully, with no bare midriff. ' +
  'Do not add text, watermarks, extra people or accessories. Return only the edited image.';

type Part = { inlineData?: { mimeType?: string; data?: string }; inline_data?: { mime_type?: string; data?: string } };

const fail = (code: string, status: number) => NextResponse.json({ ok: false, code }, { status, headers: { 'Cache-Control': 'no-store' } });

/** Tells the page whether to offer "my own photo" at all. */
export async function GET() {
  const enabled = Boolean(apiKey()) && Date.now() > noCreditUntil && (await usedToday()) < dailyCap();
  return NextResponse.json({ enabled }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  const key = apiKey();
  if (!key) return fail('off', 503);
  if (!sameSite(request)) return fail('input', 403);
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BYTES + 10_000) return fail('too_big', 413);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail('input', 400);
  }
  const photo = form.get('photo');
  const item = TRYON_DEMO_ITEMS.find((p) => String(p.id) === form.get('product_id') && p.ownPhoto);
  if (!(photo instanceof Blob) || !item?.ownPhoto) return fail('input', 400);
  if (photo.size > MAX_BYTES) return fail('too_big', 413);
  const person = Buffer.from(await photo.arrayBuffer());
  const personType = imageType(person);
  if (!personType) return fail('input', 400);
  const ratio = String(form.get('ratio') ?? '');

  if (Date.now() < noCreditUntil) return fail('daily', 503);
  if (running >= MAX_PARALLEL) return fail('busy', 429);
  running += 1;
  try {
    if ((await usedToday()) >= dailyCap()) return fail('daily', 429);
    if (!rateLimit(`tryon-demo:${clientIp(request)}`, PER_VISITOR, DAY)) return fail('visitor', 429);
    const garment = await readFile(path.join(process.cwd(), 'public', item.image));
    await recordUse();

    const model = process.env.AVALAI_TRYON_MODEL?.trim() || 'gemini-nano-banana-3';
    const res = await fetch(`https://api.avalai.ir/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key, Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              { text: PROMPT(item.ownPhoto) },
              { inline_data: { mime_type: personType, data: person.toString('base64') } },
              { inline_data: { mime_type: 'image/webp', data: garment.toString('base64') } },
            ],
          },
        ],
        generationConfig: { responseModalities: ['TEXT', 'IMAGE'], imageConfig: { aspectRatio: RATIOS.includes(ratio) ? ratio : '3:4' } },
      }),
      signal: AbortSignal.timeout(90_000),
    });
    if (!res.ok) {
      const outOfCredit = (await res.text()).includes('insufficient_quota');
      console.error('[try-on demo] AvalAI answered HTTP', res.status, outOfCredit ? '(out of credit)' : '');
      if (outOfCredit) {
        noCreditUntil = Date.now() + 10 * 60 * 1000;
        return fail('daily', 503);
      }
      return res.status === 429 ? fail('busy', 429) : fail('failed', 502);
    }
    const body = (await res.json()) as { candidates?: { content?: { parts?: Part[] } }[] };
    const parts = body.candidates?.[0]?.content?.parts ?? [];
    for (const part of parts) {
      const data = part.inlineData?.data ?? part.inline_data?.data;
      const type = part.inlineData?.mimeType ?? part.inline_data?.mime_type ?? 'image/jpeg';
      if (data && /^image\/(jpeg|png|webp)$/.test(type)) {
        return NextResponse.json({ ok: true, image: `data:${type};base64,${data}` }, { headers: { 'Cache-Control': 'no-store' } });
      }
    }
    return fail('refused', 422);
  } catch (err) {
    console.error('[try-on demo] request failed:', err instanceof Error ? err.name : 'unknown');
    return fail('failed', 502);
  } finally {
    running -= 1;
  }
}
