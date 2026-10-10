import type { BookId } from '@/config/books';

interface PendingOrder {
  bookId: BookId;
  locale: string;
  amountToman: number;
  exp: number;
}

const TTL_MS = 30 * 60 * 1000;
const pending = new Map<string, PendingOrder>();

export function rememberOrder(orderId: string, data: Omit<PendingOrder, 'exp'>): void {
  pending.set(orderId, { ...data, exp: Date.now() + TTL_MS });
  if (pending.size > 500) prune();
}

export function recallOrder(orderId: string): PendingOrder | null {
  const order = pending.get(orderId);
  if (!order) return null;
  if (Date.now() > order.exp) {
    pending.delete(orderId);
    return null;
  }
  return order;
}

function prune(): void {
  const now = Date.now();
  for (const [id, order] of pending) {
    if (now > order.exp) pending.delete(id);
  }
}
