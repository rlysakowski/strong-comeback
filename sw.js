const CACHE_NAME = 'strong-comeback-v22';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/app.js',
  './js/store.js',
  './js/vault.js',
  './js/cloudSync.js',
  './js/audio.js',
  './js/data/exercises.js',
  './js/data/guides.js',
  './js/data/muscles.js',
  './js/data/rpg.js',
  './js/views/todayView.js',
  './js/views/planView.js',
  './js/views/libraryView.js',
  './js/views/heroView.js',
  './js/views/dashboardView.js',
  './js/views/exerciseDetailView.js',
  './js/views/settingsView.js',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Strategia Network-First: gdy iPhone ma internet, ZAWSZE pobiera najnowszą wersję z GitHub Pages
// i aktualizuje kopię offline; gdy brak internetu — natychmiast działa z cache!
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
