// Network first: always the newest game when online, the saved copy when offline.
const CACHE='ludu-offline-v1',PAGE='./index.html';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>fetch(PAGE,{cache:'no-store'}).then(r=>{if(r.ok)return c.put(PAGE,r)})))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url),scope=new URL(self.registration.scope);
 // Only the game page itself; other folders such as crazy/ are left alone.
 if(e.request.mode!=='navigate'||(url.pathname!==scope.pathname&&url.pathname!==scope.pathname+'index.html'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(PAGE,copy)))}return r}).catch(()=>caches.match(PAGE).then(r=>r||Response.error())));
});
