/* Queen In Nature PWA service worker — v3.0.11 */
"use strict";
const CACHE_PREFIX = "queen-in-nature-";
const CACHE_NAME = `${CACHE_PREFIX}v3.0.11`;
const CORE = [
  "./",
  "./index.html",
  "./about.html",
  "./experience.html",
  "./expertise.html",
  "./insights.html",
  "./articles/transaction-lifecycle-management.html",
  "./articles/reconciliation-wallets-banks-payouts-settlements.html",
  "./articles/investigating-reconciliation-discrepancies.html",
  "./articles/designing-improving-process-flows.html",
  "./articles/cross-functional-collaboration-smooth-operations.html",
  "./articles/data-integrity-compliance-risk-management.html",
  "./media.html",
  "./resources.html",
  "./opportunities.html",
  "./contact.html",
  "./search.html",
  "./404.html",
  "./article-template.html",
  "./resource-template.html",
  "./content/content-index.json",
  "./assets/js/editorial.js",
  "./assets/css/styles.css",
  "./assets/css/editorial-articles.css",
  "./content/content-index.json",
  "./assets/js/site.js",
  "./assets/js/translations-fr.js",
  "./assets/js/search.js",
  "./assets/js/integration-config.js",
  "./assets/js/search-index.json",
  "./assets/images/favicon.svg",
  "./assets/images/Queen001.webp",
  "./assets/images/Queen003.webp",
  "./assets/images/Queen004.webp",
  "./assets/images/Queen002.webp",
  "./assets/images/Queen006.webp",
  "./assets/images/Smiling-Queen.webp",
  "./assets/images/transaction-lifecycle-cover.svg",
  "./assets/images/reconciliation-systems-cover.svg",
  "./assets/images/discrepancy-resolution-cover.svg",
  "./assets/images/process-design-cover.svg",
  "./assets/images/cross-functional-collaboration-cover.svg",
  "./assets/images/data-integrity-risk-cover.svg",
  "./assets/images/Queen-Laughing Woman-in-Navy-Hoodie.jpg",
    "./assets/images/pwa-icon-192.png",
  "./assets/images/pwa-icon-512.png"
];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE);
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  // Never cache form submissions or cross-origin provider requests.
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, response.clone());
        }
        return response;
      } catch (_) {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match(request)) || (await cache.match("./index.html")) ||
          new Response("You are offline. Please reconnect and try again.", {
            status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) cache.put(request, response.clone());
      return response;
    } catch (_) {
      return cached || Response.error();
    }
  })());
});
