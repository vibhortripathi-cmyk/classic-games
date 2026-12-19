const CACHE_NAME = "classic-games-hub-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./ludo/",
  "./ludo/index.html",
  "./snake%20and%20ladder/",
  "./snake%20and%20ladder/index.html",
  "./Raja-Rani-Chor-Sipahi/",
  "./Raja-Rani-Chor-Sipahi/index.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return (
        cached ||
        fetch(event.request)
          .then((response) => {
            if (response && response.status === 200 && response.type === "basic") {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            }
            return response;
          })
          .catch(() => caches.match("./index.html"))
      );
    })
  );
});
