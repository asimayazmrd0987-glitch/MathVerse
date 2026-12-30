// Cache only the static classroom app, never third-party or private responses.
const cachePrefix = "mathverse:static:" + self.registration.scope + ":";
const cacheName = cachePrefix + "24.0.0";
const files = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "mark.svg",
  "icon192.png",
  "icon512.png",
  "style.css",
  "platform.css", "courses24.css", "curriculum24.js", "courses24.js",
  "vendor/math.js",
  "models20.js",
  "engineering.js",
  "calculator.js",
  "campus.js",
  "platform22.js", "store23.js", "learning23.js", "experience23.js",
  "circuits.css",
  "dc.js",
  "circuit-lab.js",
  "workbench.js",
  "experiments.js",
  "subnets.js",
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
          keys.filter((k) => (k.startsWith(cachePrefix) && k !== cacheName) || (new URL(self.registration.scope).pathname === "/" && /^mathverse-\d+\.\d+\.\d+$/.test(k))).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  url.hash = "";
  if (request.mode === "navigate") url.search = "";
  if (!files.some((path) => new URL(path, self.registration.scope).href === url.href)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      const fallback = await cache.match(url.href);
      if (fallback && request.mode !== "navigate") return fallback;
      try {
        const result = await fetch(request);
        if (result.ok && !result.redirected) await cache.put(url.href, result.clone());
        return result;
      } catch (err) {
        return fallback || Response.error();
      }
    })(),
  );
});
