const CACHE_NAME = "meridyen-static-v7";
const IMG_CACHE = "meridyen-images-v1";
const APP_SHELL = [
  "./index.html",
  "./style.css",
  "./manifest.json",
  "./sw.js",
  "./js/online-client.js",
  "./js/game.js",
  "./js/map-engine.js",
  "./js/sound.js",
  "./data/turkey-map.js",
  "./data/world-map.js",
  "./data/questions-turkey.js",
  "./data/questions-world.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames => Promise.all(cacheNames.map(cacheName => {
        const isOldMeridyenCache =
          cacheName.startsWith("meridyen-static-") ||
          cacheName.startsWith("meridyen-images-");
        const isCurrentCache = cacheName === CACHE_NAME || cacheName === IMG_CACHE;
        return isOldMeridyenCache && !isCurrentCache
          ? caches.delete(cacheName)
          : Promise.resolve(false);
      })))
      .then(() => self.clients.claim())
  );
});

function isWikimediaImage(request, url) {
  const imageHosts = ["upload.wikimedia.org", "thumb.wikimedia.org"];
  return imageHosts.includes(url.hostname) &&
    (request.destination === "image" || /\.(avif|gif|jpe?g|png|svg|webp)$/i.test(url.pathname));
}

async function cacheFirstImage(request) {
  const cache = await caches.open(IMG_CACHE);
  const cachedResponse = await cache.match(request);
  if (cachedResponse) return cachedResponse;

  try {
    const response = await fetch(request);
    if (response.ok || response.type === "opaque") {
      try {
        await cache.put(request, response.clone());
      } catch (error) {
        console.warn("Wikimedia görseli önbelleğe alınamadı.", error);
      }
    }
    return response;
  } catch (error) {
    console.warn("Wikimedia görseli çevrimdışıyken yüklenemedi.", error);
    return new Response("", {
      status: 504,
      statusText: "Image unavailable offline"
    });
  }
}

async function networkFirstLocal(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request);
    if (response.ok) {
      try {
        await cache.put(request, response.clone());
      } catch (error) {
        console.warn("Uygulama kaynağı önbelleğe alınamadı.", error);
      }
    }
    return response;
  } catch (error) {
    const cachedResponse = await cache.match(request);
    if (cachedResponse) return cachedResponse;

    if (request.mode === "navigate") {
      const cachedIndex = await cache.match("./index.html");
      if (cachedIndex) return cachedIndex;
    }
    console.warn("Uygulama kaynağı çevrimdışıyken bulunamadı.", error);
    return new Response("Bu içerik çevrimdışıyken kullanılamıyor.", {
      status: 503,
      statusText: "Offline"
    });
  }
}

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (
    request.method !== "GET" ||
    url.pathname.includes("/socket.io/") ||
    url.pathname.includes("/health")
  ) return;

  if (isWikimediaImage(request, url)) {
    event.respondWith(cacheFirstImage(request));
    return;
  }

  const appScope = new URL(self.registration.scope);
  if (url.origin === self.location.origin && url.pathname.startsWith(appScope.pathname)) {
    event.respondWith(networkFirstLocal(request));
  }
});
