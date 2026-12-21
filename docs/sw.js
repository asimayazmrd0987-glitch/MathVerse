// Cache only the static classroom app, never third-party or private responses.
const cacheName = "mathverse-14.0.1";
const files = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "mark.svg",
  "icon192.png",
  "icon512.png",
  "style.css",
  "fonts/Inter_400Regular.woff",
  "fonts/Inter_700Bold.woff",
  "fonts/SpaceGrotesk_700Bold.woff",
  "fonts/NotoNaskhArabic.woff",
  ...[
    "app",
    "math",
    "models",
    "extended-models",
    "v7-models",
    "study",
    "new-lessons",
    "urdu",
    "labs",
    "extended-labs",
    "v7-lessons",
    "plotter",
    "v7-labs",
    "render",
    "studio",
  ].map((n) => n + ".js"),
];
self.addEventListener("install", (event) =>
  event.waitUntil(
    caches
      .open(cacheName)
      .then((c) => c.addAll(files))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith("mathverse-") && k !== cacheName).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (event) => {
  if (
    event.request.method !== "GET" ||
    !files.some((x) => new URL(x, self.registration.scope).href === event.request.url)
  )
    return;
  event.respondWith(
    fetch(event.request)
      .then(async (r) => {
        if (r.ok) {
          let c = await caches.open(cacheName);
          await c.put(event.request, r.clone());
        }
        return r;
      })
      .catch(() => caches.match(event.request)),
  );
});
