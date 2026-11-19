/**
 * One entry point for online payments, whichever gateway is in use.
 *
 * Gateway choice (server environment, no rebuild needed):
 *   ZIBAL_MERCHANT set                → Zibal (default)
 *   PAYMENT_GATEWAY=nextpay           → NextPay (needs NEXTPAY_API_KEY)
 *   only NEXTPAY_API_KEY set          → NextPay
 * The callback is matched by its own parameters (Zibal sends trackId, NextPay
 * sends trans_id), so an order started on one gateway still verifies after a switch.
 */
import { nextpayRequestPayment, nextpayVerifyPayment, NEXTPAY_PAYMENT_URL } from '@/lib/nextpay';
import { zibalMerchant, zibalRequestPayment, zibalVerifyPayment } from '@/lib/zibal';

export type Gateway = 'zibal' | 'nextpay';

export function activeGateway(): Gateway | null {
  const pref = process.env.PAYMENT_GATEWAY?.trim().toLowerCase();
  const hasNextpay = Boolean(process.env.NEXTPAY_API_KEY?.trim());
  if (pref === 'nextpay') return hasNextpay ? 'nextpay' : null;
  if (zibalMerchant()) return 'zibal';
  if (pref !== 'zibal' && hasNextpay) return 'nextpay';
  return null;
}

export function paymentConfigured(): boolean {
  return activeGateway() !== null;
}

/** Numeric order id, unique enough for both gateways. */
export function createOrderId(): string {
  return `${Date.now()}${Math.floor(Math.random() * 1_000_000)}`;
}

/** Start a payment; amount in Toman. Returns where to send the buyer and the gateway's reference. */
export async function requestPayment(params: {
  orderId: string;
  amountToman: number;
  callbackUrl: string;
  mobile?: string;
  payerName?: string;
  description?: string;
}): Promise<{ paymentUrl: string; ref: string; gateway: Gateway }> {
  const gateway = activeGateway();
  if (!gateway) throw new Error('payment_not_configured');

  if (gateway === 'zibal') {
    const { trackId, paymentUrl } = await zibalRequestPayment({
      orderId: params.orderId,
      amountToman: params.amountToman,
      callbackUrl: params.callbackUrl,
      mobile: params.mobile,
      description: params.description ?? params.payerName,
    });
    return { paymentUrl, ref: trackId, gateway };
  }

  const { transId } = await nextpayRequestPayment({
    orderId: params.orderId,
    amountToman: params.amountToman,
    callbackUrl: params.callbackUrl,
    customerPhone: params.mobile,
    payerName: params.payerName,
  });
  return { paymentUrl: `${NEXTPAY_PAYMENT_URL}/${transId}`, ref: transId, gateway };
}

/** What the gateway sent back to the callback URL. */
export function readCallback(searchParams: URLSearchParams): {
  gateway: Gateway | null;
  orderId: string | null;
  ref: string | null;
  /** false when the gateway already says the buyer cancelled or the payment failed */
  ok: boolean;
} {
  const trackId = searchParams.get('trackId');
  if (trackId) {
    return {
      gateway: 'zibal',
      orderId: searchParams.get('orderId'),
      ref: trackId,
      ok: searchParams.get('success') !== '0',
    };
  }
  const transId = searchParams.get('trans_id');
  if (transId) {
    return { gateway: 'nextpay', orderId: searchParams.get('order_id'), ref: transId, ok: true };
  }
  return { gateway: null, orderId: searchParams.get('orderId') ?? searchParams.get('order_id'), ref: null, ok: false };
}

/** Confirm with the gateway that the stored order was paid in full. Throws when it wasn't. */
export async function verifyPayment(params: {
  gateway: Gateway;
  orderId: string;
  ref: string;
  amountToman: number;
}): Promise<{ bankRef?: string }> {
  if (params.gateway === 'zibal') {
    const { refNumber } = await zibalVerifyPayment({
      trackId: params.ref,
      orderId: params.orderId,
      amountToman: params.amountToman,
    });
    return { bankRef: refNumber };
  }
  const { shaparakRefId } = await nextpayVerifyPayment({
    orderId: params.orderId,
    transId: params.ref,
    amountToman: params.amountToman,
  });
  return { bankRef: shaparakRefId };
}
