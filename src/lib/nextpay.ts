/**
 * NextPay webservice API — از سرور به api.nextpay.org وصل می‌شود.
 * آدرس nextpay.org/nx از بسیاری شبکه‌ها timeout می‌دهد.
 * مستندات: https://nextpay.org/nx/docs
 */
const TOKEN_URL = process.env.NEXTPAY_TOKEN_URL ?? 'https://api.nextpay.org/gateway/token.http';
const VERIFY_URL = process.env.NEXTPAY_VERIFY_URL ?? 'https://api.nextpay.org/gateway/verify.http';
export const NEXTPAY_PAYMENT_URL =
  process.env.NEXTPAY_PAYMENT_URL ?? 'https://api.nextpay.org/gateway/payment';

const REQUEST_TIMEOUT_MS = 25_000;

interface TokenResponse {
  code: number;
  trans_id?: string;
  message?: string;
}

interface VerifyResponse {
  code: number;
  message?: string;
  Shaparak_Ref_Id?: string;
}

function apiKey(): string {
  const key = process.env.NEXTPAY_API_KEY?.trim();
  if (!key) throw new Error('NEXTPAY_API_KEY is not configured');
  return key;
}

async function postForm<T>(url: string, fields: Record<string, string>): Promise<T> {
  const body = new URLSearchParams(fields);

  let res: Response;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    const cause = err instanceof Error ? err.cause : undefined;
    const code = cause && typeof cause === 'object' && 'code' in cause ? String(cause.code) : '';
    if (code === 'UND_ERR_CONNECT_TIMEOUT' || (err instanceof Error && err.name === 'TimeoutError')) {
      throw new Error('اتصال به درگاه نکست‌پی برقرار نشد. اتصال اینترنت یا فیلترینگ را بررسی کنید.');
    }
    throw new Error('اتصال به درگاه نکست‌پی ناموفق بود. لطفاً دوباره تلاش کنید.');
  }

  const text = await res.text();
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error('پاسخ نامعتبر از درگاه نکست‌پی دریافت شد.');
  }
}

/** مبلغ به تومان */
export async function nextpayRequestPayment(params: {
  orderId: string;
  amountToman: number;
  callbackUrl: string;
  customerPhone?: string;
  payerName?: string;
}): Promise<{ transId: string }> {
  const fields: Record<string, string> = {
    api_key: apiKey(),
    order_id: params.orderId,
    amount: String(params.amountToman),
    callback_uri: params.callbackUrl,
  };

  if (params.customerPhone) fields.customer_phone = params.customerPhone;
  if (params.payerName) fields.payer_name = params.payerName.slice(0, 35);

  const json = await postForm<TokenResponse>(TOKEN_URL, fields);

  if (Number(json.code) !== -1 || !json.trans_id) {
    const err = new Error(json.message ?? `NextPay token failed (code ${json.code})`);
    (err as Error & { code?: number }).code = Number(json.code);
    throw err;
  }

  return { transId: json.trans_id };
}

export async function nextpayVerifyPayment(params: {
  orderId: string;
  amountToman: number;
  transId: string;
}): Promise<{ shaparakRefId?: string }> {
  const json = await postForm<VerifyResponse>(VERIFY_URL, {
    api_key: apiKey(),
    order_id: params.orderId,
    amount: String(params.amountToman),
    trans_id: params.transId,
  });

  if (Number(json.code) !== 0) {
    const err = new Error(json.message ?? `NextPay verify failed (code ${json.code})`);
    (err as Error & { code?: number }).code = Number(json.code);
    throw err;
  }

  return { shaparakRefId: json.Shaparak_Ref_Id };
}

/** شماره سفارش عددی */
export function createShopOrderId(): string {
  const suffix = Math.floor(Math.random() * 1_000_000);
  return `${Date.now()}${suffix}`;
}
