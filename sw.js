// BladderCare Connect — minimal service worker (PREPARED, NOT YET APPLIED)
// Purpose: makes the PWA installable and lets the app shell load offline.
// A service worker is REQUIRED for a Trusted Web Activity (PWABuilder route).
// To apply: copy this file into the bladdercare-connect repo root (next to
// index.html) and add the registration snippet in README.md in this folder.
// Bump CACHE_VERSION on every deploy so users get fresh files.

const CACHE_VERSION = "bcc-v1";
const CORE = [
  "./",
  "./index.html",
  "./config.js",
  "./native-bridge.js",
  "./manifest.json",
  "./icon.svg",
  "./privacy.html",
  "./terms.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  // Network-first for the page itself so updates land, cache fallback offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_VERSION).then((cache) => cache.put("./index.html", copy));
        return res;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }
  // Cache-first for static assets.
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
      return res;
    }))
  );
});
