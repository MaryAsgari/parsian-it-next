// Placeholder — unregister any stale service workers from prior deployments.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then((clients) => {
      clients.forEach((client) => client.navigate(client.url));
    }),
  );
  return self.registration.unregister();
});
