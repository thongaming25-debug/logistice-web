// Brathna Logistics — customer PWA service worker (scope /customer/).
// No page caching on purpose: every deploy shows up right away.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("push", (event) => {
  let d = {};
  try {
    d = event.data ? event.data.json() : {};
  } catch {
    d = { body: event.data ? event.data.text() : "" };
  }
  const title = d.title || "Brathna Logistics";
  event.waitUntil(
    self.registration.showNotification(title, {
      body: d.body || "",
      icon: "/customer/icons/icon-192.png",
      badge: "/customer/icons/icon-192.png",
      tag: d.tag || undefined,
      renotify: !!d.tag,
      data: { url: d.url || "/customer/" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL(
    (event.notification.data && event.notification.data.url) || "/customer/",
    self.location.origin,
  ).href;
  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((list) => {
        for (const c of list) {
          if (c.url.startsWith(self.location.origin + "/customer")) {
            c.focus();
            return c.navigate ? c.navigate(url) : undefined;
          }
        }
        return self.clients.openWindow(url);
      }),
  );
});

// A browser can rotate the subscription; the app re-saves it next time the
// customer opens Settings → Notifications.
self.addEventListener("pushsubscriptionchange", () => {});
