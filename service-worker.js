
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('site-link-v2').then(cache => {
      return cache.addAll(['./','./index.html','./styles.css','./app.js']);
    })
  );
});
