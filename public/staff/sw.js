// Brathna Staff app service worker (scope /staff/).
// Network only: staff always see live data, nothing is cached.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {
  /* let the browser handle every request normally */
});
