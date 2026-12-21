"use strict";
const CACHE = "sarf-calculator-v1";
const CORE = ["./calculator.html", "./calculator.webmanifest", "./calculator-icon.svg"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  const isCalculator = url.pathname.endsWith("/calculator.html") || url.pathname.endsWith("/calculator.webmanifest") || url.pathname.endsWith("/calculator-icon.svg");
  if (event.request.method !== "GET" || !isCalculator) return;
  // Network-first so updates arrive; cache fallback keeps the app working offline.
  event.respondWith(
    fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match(event.request, {ignoreSearch: true}))
  );
});
