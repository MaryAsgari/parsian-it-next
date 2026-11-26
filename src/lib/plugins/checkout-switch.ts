/**
 * Online purchase for Labs products (every «پرداخت» button) goes through Zibal
 * with Parsian IT's merchant. It is on by default; set PLUGIN_CHECKOUT_ENABLED=false
 * in the server environment and restart to pause it — no rebuild needed (checkout
 * is rendered per request and the API reads the variable on every call).
 */
export function pluginCheckoutEnabled(): boolean {
  return (process.env.PLUGIN_CHECKOUT_ENABLED ?? 'true').toLowerCase() !== 'false';
}
