import 'server-only';
import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { normalizeDatabaseUrl } from '@/lib/database-url';

/**
 * ذخیرهٔ سفارش افزونه‌ها.
 * منبع اصلی MongoDB (مدل PluginOrder) است. اگر DATABASE_URL تنظیم نشده یا در دسترس نباشد،
 * سفارش در حافظهٔ سرور نگه داشته می‌شود (مثل فروشگاه کتاب) تا پرداخت از دست نرود،
 * و جزئیات سفارش موفق برای مدیر ایمیل می‌شود.
 */

export type OrderStatus = 'pending' | 'paid' | 'failed';

export interface PluginOrderRecord {
  orderId: string;
  productSlug: string;
  planId: string;
  amountToman: number;
  status: OrderStatus;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  siteDomain?: string | null;
  transId?: string | null;
  shaparakRef?: string | null;
  licenseKey?: string | null;
  licenseSite?: string | null;
  updatesUntil?: Date | null;
  supportUntil?: Date | null;
  utm?: Record<string, string> | null;
  paidAt?: Date | null;
  /** کجا ذخیره شده */
  storage: 'db' | 'memory';
}

const MEMORY_TTL_MS = 24 * 60 * 60 * 1000;
const memory = new Map<string, { order: PluginOrderRecord; exp: number }>();

function dbConfigured(): boolean {
  normalizeDatabaseUrl();
  return Boolean(process.env.DATABASE_URL);
}

function toRecord(row: {
  orderId: string; productSlug: string; planId: string; amountToman: number; status: string;
  customerName: string; customerEmail: string; customerPhone: string; siteDomain: string | null;
  transId: string | null; shaparakRef: string | null; licenseKey: string | null; licenseSite: string | null;
  updatesUntil: Date | null; supportUntil: Date | null; utm: Prisma.JsonValue | null; paidAt: Date | null;
}): PluginOrderRecord {
  return {
    ...row,
    status: row.status as OrderStatus,
    utm: (row.utm as Record<string, string> | null) ?? null,
    storage: 'db',
  };
}

export async function createPendingOrder(
  order: Omit<PluginOrderRecord, 'status' | 'storage'>,
): Promise<PluginOrderRecord> {
  if (dbConfigured()) {
    try {
      const row = await prisma.pluginOrder.create({
        data: {
          orderId: order.orderId,
          productSlug: order.productSlug,
          planId: order.planId,
          amountToman: order.amountToman,
          customerName: order.customerName,
          customerEmail: order.customerEmail,
          customerPhone: order.customerPhone,
          siteDomain: order.siteDomain ?? null,
          utm: (order.utm ?? undefined) as Prisma.InputJsonValue | undefined,
        },
      });
      return toRecord(row);
    } catch (err) {
      console.error('[plugins] DB create order failed, using memory fallback:', err);
    }
  }
  const rec: PluginOrderRecord = { ...order, status: 'pending', storage: 'memory' };
  memory.set(order.orderId, { order: rec, exp: Date.now() + MEMORY_TTL_MS });
  pruneMemory();
  return rec;
}

export async function findOrder(orderId: string): Promise<PluginOrderRecord | null> {
  const mem = memory.get(orderId);
  if (mem && Date.now() <= mem.exp) return mem.order;
  if (dbConfigured()) {
    try {
      const row = await prisma.pluginOrder.findUnique({ where: { orderId } });
      if (row) return toRecord(row);
    } catch (err) {
      console.error('[plugins] DB find order failed:', err);
    }
  }
  return null;
}

export async function markOrderPaid(
  order: PluginOrderRecord,
  data: {
    transId: string;
    shaparakRef?: string;
    licenseKey: string;
    licenseSite?: string | null;
    updatesUntil: Date;
    supportUntil: Date;
  },
): Promise<PluginOrderRecord> {
  const paidAt = new Date();
  const updated: PluginOrderRecord = { ...order, ...data, status: 'paid', paidAt };
  if (order.storage === 'db') {
    try {
      // فقط سفارشی که هنوز pending است پرداخت‌شده می‌شود (جلوگیری از ثبت دوباره)
      const res = await prisma.pluginOrder.updateMany({
        where: { orderId: order.orderId, status: 'pending' },
        data: {
          status: 'paid',
          transId: data.transId,
          shaparakRef: data.shaparakRef ?? null,
          licenseKey: data.licenseKey,
          licenseSite: data.licenseSite ?? null,
          updatesUntil: data.updatesUntil,
          supportUntil: data.supportUntil,
          paidAt,
        },
      });
      if (res.count === 0) {
        const current = await findOrder(order.orderId);
        if (current) return current;
      }
      return updated;
    } catch (err) {
      console.error('[plugins] DB mark paid failed, keeping in memory:', err);
    }
  }
  memory.set(order.orderId, { order: { ...updated, storage: 'memory' }, exp: Date.now() + MEMORY_TTL_MS });
  return { ...updated, storage: 'memory' };
}

export async function markOrderFailed(order: PluginOrderRecord): Promise<void> {
  if (order.status !== 'pending') return;
  if (order.storage === 'db') {
    try {
      await prisma.pluginOrder.updateMany({ where: { orderId: order.orderId, status: 'pending' }, data: { status: 'failed' } });
      return;
    } catch (err) {
      console.error('[plugins] DB mark failed error:', err);
    }
  }
  const mem = memory.get(order.orderId);
  if (mem) mem.order = { ...mem.order, status: 'failed' };
}

/** دسترسی مجدد به سفارش با شمارهٔ سفارش + ایمیل خریدار (فقط سفارش‌های ذخیره‌شده در دیتابیس یا حافظهٔ فعلی) */
export async function findPaidOrderForCustomer(orderId: string, email: string): Promise<PluginOrderRecord | null> {
  const order = await findOrder(orderId.trim());
  if (!order || order.status !== 'paid') return null;
  if (order.customerEmail.trim().toLowerCase() !== email.trim().toLowerCase()) return null;
  return order;
}

function pruneMemory(): void {
  if (memory.size < 500) return;
  const now = Date.now();
  for (const [id, v] of memory) if (now > v.exp) memory.delete(id);
}
