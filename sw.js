const C='ombak-v1.4';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./inspirasi.js','./mindfulness.js','./learning.js','./manifest.json','./icon-192-logo.png','./icon-512-logo.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all(['ombak-v1','ombak-v1.1','ombak-v1.1-icon2','ombak-v1.2','ombak-v1.3'].map(k=>caches.delete(k))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===self.location.origin)e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
