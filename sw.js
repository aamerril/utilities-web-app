// Simple network-first service worker with offline fallback for shell files.
const VERSION = "v23";
const CACHE = `hub-${VERSION}`;
const SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./tools.json",
  "./manifest.webmanifest",
  "./tools/drill-feedback.css",
  "./tools/drill-feedback.js",
  "./tools/reading-drill/",
  "./tools/reading-drill/index.html",
  "./tools/reading-drill/words.json",
  "./tools/letters-and-numbers/",
  "./tools/letters-and-numbers/index.html",
  "./tools/letters-and-numbers/characters.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  event.respondWith(
    fetch(request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(request).then((r) => r || caches.match("./index.html")))
  );
});
