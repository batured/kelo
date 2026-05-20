const CACHE_NAME = "kelo-jobs-v1";
const ASSETS = ["/", "/assets/css/style.css", "/assets/js/app.js", "/manifest.json"];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))));
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).catch(() => caches.match("/"))));
});
self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : { title: "Kelo Jobs", body: "You have a new notification." };
  event.waitUntil(self.registration.showNotification(data.title, { body: data.body, icon: "/assets/img/icon.svg" }));
});
