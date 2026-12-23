self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
// Intentionally network-only: private documents and album media must never be cached by the service worker.
self.addEventListener('fetch',()=>{});
