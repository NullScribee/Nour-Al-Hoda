const CACHE_NAME = 'nour-el-hoda-v11-light-ghazawat';
const urlsToCache = [
  'index.html',
  'style.css',
  'app.js',
  'quran_extras.js',
  'favicon.svg',
  'favicon.png',
  'favicon-16.png',
  'favicon-32.png',
  'favicon-48.png',
  'favicon-128.png',
  'favicon-256.png',
  'icon-192.png',
  'icon-512.png',
  'icons/logo-mark.svg',
  'icons/logo.svg',
  'icons/logo-horizontal.svg',
  'icons/favicon.svg',
  'icons/favicon.ico',
  'icons/favicon.png',
  'icons/favicon-16.png',
  'icons/favicon-32.png',
  'icons/favicon-48.png',
  'icons/favicon-128.png',
  'icons/favicon-256.png',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'manifest.json'
];

// تثبيت الـ Service Worker وتخزين الملفات
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('تم فتح الكاش');
        return cache.addAll(urlsToCache);
      })
      .catch(err => console.error('خطأ في تخزين الكاش:', err))
  );
  self.skipWaiting();
});

// جلب الملفات من الكاش أو من الشبكة
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) return response;
        return fetch(event.request)
          .then(networkResponse => {
            if (networkResponse && networkResponse.status === 200 && networkResponse.url.startsWith(self.location.origin)) {
              const clone = networkResponse.clone();
              caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
            }
            return networkResponse;
          });
      })
      .catch(() => {
        // fallback عند فقدان الاتصال
        if (event.request.mode === 'navigate') {
          return caches.match('index.html');
        }
      })
  );
});

// تحديث الكاش عند وجود نسخة جديدة
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});
