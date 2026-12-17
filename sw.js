/* Minimal service worker — exists to make the game installable ("Add to Home
   Screen" / the Android install prompt). No offline caching: the whole game is
   one small bundle and the deploy workflow replaces files on every release. */
self.addEventListener("install", (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (event) => event.respondWith(fetch(event.request)));
