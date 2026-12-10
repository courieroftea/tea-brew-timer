/* Tea brew timer — service worker
   Scope: the directory this file is placed in (/timer/).
   Strategy:
     - Navigations: network first, fall back to the cached page offline.
       (index.html is served with Cache-Control: no-cache, so updates
       keep flowing while online.)
     - Other same-origin GETs: cache first, then network (and the
       network result is added to the cache).
   Saved data lives in localStorage and is never touched here.
   Bump CACHE_NAME whenever the precache list or this file changes
   in a way that must replace the old cache. */
"use strict";

const CACHE_NAME = "tea-brew-timer-v9";

const CORE_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./favicon.ico",
  "./favicon-32x32.png",
  "./favicon-192x192.png",
  "./apple-touch-icon.png",
  "./icon-512.png",
  "./icon-maskable-512.png"
];

const HELP_IMAGES = [
  "./assets/help-main.jpg",
  "./assets/help-manual.jpg",
  "./assets/help-preset-list.jpg",
  "./assets/help-preset-edit.jpg",
  "./assets/help-chime.jpg",
  "./assets/help-memo.jpg",
  "./assets/help-settings.jpg",
  "./assets/help-storage.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        cache
          .addAll(CORE_FILES)
          // Help images are decorative: a missing one must not
          // prevent the offline shell from being installed.
          .then(() =>
            Promise.allSettled(HELP_IMAGES.map((url) => cache.add(url)))
          )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put("./index.html", copy))
            .catch(() => {});
          return response;
        })
        .catch(() =>
          caches
            .match("./index.html")
            .then((cached) => cached || caches.match("./"))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request).then((response) => {
          const copy = response.clone();
          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(request, copy))
            .catch(() => {});
          return response;
        })
    )
  );
});
