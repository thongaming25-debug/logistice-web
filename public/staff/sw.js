// BT Staff app service worker (scope /staff/).
// Network only: staff always see live data, nothing is cached.
// Also shows push notifications (new customer chat messages).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {
  /* let the browser handle every request normally */
});

self.addEventListener("push", (event) => {
  let d = {};
  try {
    d = event.data ? event.data.json() : {};
  } catch {
    d = { body: event.data ? event.data.text() : "" };
  }
  event.waitUntil(
    self.registration.showNotification(d.title || "BT Staff", {
      body: d.body || "",
      icon: "/staff/icons/icon-192.png",
      badge: "/staff/icons/icon-192.png",
      tag: d.tag || undefined,
      renotify: !!d.tag,
      data: { url: d.url || "/staff/chat" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL(
    (event.notification.data && event.notification.data.url) || "/staff/chat",
    self.location.origin,
  ).href;
  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((list) => {
        for (const c of list) {
          if (c.url.startsWith(self.location.origin + "/staff")) {
            c.focus();
            return c.navigate ? c.navigate(url) : undefined;
          }
        }
        return self.clients.openWindow(url);
      }),
  );
});

self.addEventListener("pushsubscriptionchange", () => {});
