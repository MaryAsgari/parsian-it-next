/** cPanel users sometimes paste `DATABASE_URL=mongodb://...` into the Value field. */
export function normalizeDatabaseUrl(): void {
  const raw = process.env.DATABASE_URL?.trim();
  if (!raw) return;
  if (raw.startsWith('DATABASE_URL=')) {
    process.env.DATABASE_URL = raw.slice('DATABASE_URL='.length).trim();
  }
}

export function parseMongoError(err: unknown): string {
  const message = err instanceof Error ? err.message : String(err);

  if (process.env.DATABASE_URL?.startsWith('DATABASE_URL=')) {
    return 'مقدار DATABASE_URL اشتباه است: در cPanel فقط connection string بگذارید، بدون DATABASE_URL= در ابتدای Value.';
  }
  if (message.includes('replica set') || message.includes('P2031')) {
    return 'MongoDB باید replica set باشد. روی هاست اشتراکی از MongoDB Atlas استفاده کنید، یا از SSH یک‌بار rs.initiate() اجرا کنید.';
  }
  if (/authentication failed|bad auth|SCRAM/i.test(message)) {
    return 'احراز هویت MongoDB ناموفق — یوزر، پسورد و authSource در DATABASE_URL را بررسی کنید.';
  }
  if (/Connection refused|Server selection timeout|ECONNREFUSED/i.test(message)) {
    return 'MongoDB در دسترس نیست — سرویس MongoDB روی سرور اجرا نشده یا آدرس/پورت DATABASE_URL اشتباه است.';
  }

  return message;
}
