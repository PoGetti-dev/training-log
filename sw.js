self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('tl').then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png'])))});
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('tl').then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
