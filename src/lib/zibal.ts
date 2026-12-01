/**
 * Zibal IPG (درگاه پرداخت زیبال) — server-to-server calls only.
 *   request:  POST {base}/v1/request  → result 100 + trackId
 *   start:    {base}/start/{trackId}   (the buyer is sent here)
 *   callback: GET callbackUrl?success=1|0&trackId=…&orderId=…&status=…
 *   verify:   POST {base}/v1/verify    → result 100 (201 = already verified → /v1/inquiry)
 * Amounts go to Zibal in Rial; the site works in Toman (× 10 here).
 * Merchant: PARSIAN_ZIBAL_MERCHANT below. Test without real money: ZIBAL_SANDBOX=1.
 */
const BASE = (process.env.ZIBAL_API_URL ?? 'https://gateway.zibal.ir').replace(/\/$/, '');
const REQUEST_TIMEOUT_MS = 25_000;

const MESSAGES: Record<number, string> = {
  102: 'مرچنت زیبال پیدا نشد.',
  103: 'مرچنت زیبال غیرفعال است.',
  104: 'مرچنت زیبال نامعتبر است.',
  105: 'مبلغ باید بیشتر از ۱٬۰۰۰ ریال باشد.',
  106: 'آدرس بازگشت (callbackUrl) نامعتبر است یا با دامنهٔ ثبت‌شده در زیبال یکی نیست.',
  113: 'مبلغ تراکنش از سقف مجاز بیشتر است.',
  114: 'کد ملی خریدار نامعتبر است.',
  115: 'آی‌پی سرور سایت در پنل زیبال ثبت نشده است.',
  202: 'سفارش پرداخت نشده یا ناموفق بوده است.',
  203: 'شناسهٔ پیگیری (trackId) نامعتبر است.',
};

interface RequestResponse {
  result: number;
  trackId?: number;
  message?: string;
}

interface VerifyResponse {
  result: number;
  message?: string;
  amount?: number;
  refNumber?: number | string;
  cardNumber?: string;
  orderId?: string;
  status?: number;
  paidAt?: string;
}

/**
 * Parsian IT's Zibal merchant: every payment on the site (plugins, books, services)
 * goes to this account. ZIBAL_SANDBOX=1 switches to Zibal's test merchant for local
 * testing; no other server setting can redirect payments to a different merchant.
 */
export const PARSIAN_ZIBAL_MERCHANT = '6ae6e85b3b49392bbc1c37dc';

export function zibalMerchant(): string {
  return process.env.ZIBAL_SANDBOX === '1' ? 'zibal' : PARSIAN_ZIBAL_MERCHANT;
}

function merchant(): string {
  const m = zibalMerchant();
  if (!m) throw new Error('ZIBAL_MERCHANT is not configured');
  return m;
}

function fail(code: number, fallback?: string): Error {
  const err = new Error(MESSAGES[code] ?? fallback ?? `Zibal error (result ${code})`);
  (err as Error & { code?: number }).code = code;
  return err;
}

async function postJson<T>(path: string, body: Record<string, unknown>): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    if (err instanceof Error && err.name === 'TimeoutError') {
      throw new Error('اتصال به درگاه زیبال برقرار نشد (timeout).');
    }
    throw new Error('اتصال به درگاه زیبال ناموفق بود. لطفاً دوباره تلاش کنید.');
  }
  const text = await res.text();
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error(`پاسخ نامعتبر از درگاه زیبال (HTTP ${res.status}).`);
  }
}

/** 09xxxxxxxxx, or undefined when the number can't be put in that form. */
export function zibalMobile(raw?: string): string | undefined {
  if (!raw) return undefined;
  let d = raw.replace(/[۰-۹]/g, (c) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/\D/g, '');
  if (d.startsWith('0098')) d = d.slice(4);
  else if (d.startsWith('98')) d = d.slice(2);
  if (d.length === 10 && d.startsWith('9')) d = `0${d}`;
  return /^09\d{9}$/.test(d) ? d : undefined;
}

export async function zibalRequestPayment(params: {
  orderId: string;
  amountToman: number;
  callbackUrl: string;
  mobile?: string;
  description?: string;
}): Promise<{ trackId: string; paymentUrl: string }> {
  const body: Record<string, unknown> = {
    merchant: merchant(),
    amount: Math.round(params.amountToman * 10),
    callbackUrl: params.callbackUrl,
    orderId: params.orderId,
  };
  const mobile = zibalMobile(params.mobile);
  if (mobile) body.mobile = mobile;
  if (params.description) body.description = params.description.slice(0, 250);

  const json = await postJson<RequestResponse>('/v1/request', body);
  if (Number(json.result) !== 100 || !json.trackId) throw fail(Number(json.result), json.message);

  const trackId = String(json.trackId);
  return { trackId, paymentUrl: `${BASE}/start/${trackId}` };
}

export async function zibalVerifyPayment(params: {
  trackId: string;
  orderId: string;
  amountToman: number;
}): Promise<{ refNumber?: string; cardNumber?: string }> {
  const trackId = Number(params.trackId);
  if (!Number.isFinite(trackId)) throw fail(203);

  let json = await postJson<VerifyResponse>('/v1/verify', { merchant: merchant(), trackId });
  const result = Number(json.result);
  if (result === 201) {
    // "previously verified" carries no amount or order, so a trackId paid for a
    // cheaper order could otherwise be replayed against this one: look it up.
    json = await postJson<VerifyResponse>('/v1/inquiry', { merchant: merchant(), trackId });
    if (Number(json.result) !== 100 || Number(json.status) !== 1) throw fail(202, json.message);
  } else if (result !== 100) {
    throw fail(result, json.message);
  }

  // The amount and order come from our own record; Zibal must agree with both.
  const expected = Math.round(params.amountToman * 10);
  if (Number(json.amount) !== expected) {
    throw new Error(`Zibal amount mismatch: paid ${json.amount} rial, order ${expected} rial`);
  }
  if (String(json.orderId ?? '') !== params.orderId) {
    throw new Error(`Zibal order mismatch: ${json.orderId} ≠ ${params.orderId}`);
  }

  return {
    refNumber: json.refNumber != null ? String(json.refNumber) : undefined,
    cardNumber: json.cardNumber,
  };
}
