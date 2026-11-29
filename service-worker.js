// Self-unregistering service worker to clean up the legacy Sapper service worker
// for returning users. Safe to remove once legacy users have transitioned.

self.addEventListener("install", () => {
  // Activate immediately so this cleanup worker replaces the legacy Sapper worker
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // Delete all legacy Sapper caches (`cache*` and `offline*`)
      const cacheKeys = await caches.keys();
      await Promise.all(cacheKeys.map((key) => caches.delete(key)));

      // Unregister this service worker so future requests bypass SW interception
      await self.registration.unregister();
    })(),
  );
});
