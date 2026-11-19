/**
 * Online purchase for Labs products stays off until the owner has run a
 * real test payment. Turn it on by setting PLUGIN_CHECKOUT_ENABLED=true in
 * the server environment and restarting — no rebuild needed (checkout is
 * rendered per request and the API reads the variable on every call).
 */
export function pluginCheckoutEnabled(): boolean {
  return process.env.PLUGIN_CHECKOUT_ENABLED === 'true';
}
