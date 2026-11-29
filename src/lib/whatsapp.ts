/** شماره واتس‌اپ فروش Parsian IT (با کد کشور، بدون +) */
export const WHATSAPP_NUMBER = '989122518754';

/** لینک wa.me با پیام آماده */
export function waUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
