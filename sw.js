const V='liekki-v2',IM='liekki-img',tag=x=>x&&(x.headers.get('etag')||x.headers.get('last-modified'));
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png'].map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.delete('tl').then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
if(u.origin==location.origin){const open=caches.open(V),old=open.then(c=>c.match(r,{ignoreSearch:true}));
const net=old.then(async o=>{const res=await fetch(r.url,{cache:'no-cache'});if(res.ok)await(await open).put(r,res.clone());return{res,changed:o&&res.ok&&tag(o)!=tag(res)}});
e.waitUntil(net.then(async n=>{if(n.changed&&r.mode=='navigate'){await new Promise(f=>setTimeout(f,2500));(await clients.matchAll()).forEach(c=>c.postMessage('update'))}}).catch(()=>{}));
e.respondWith(old.then(o=>o||net.then(n=>n.res)))}
else if(u.hostname=='raw.githubusercontent.com'&&r.mode=='cors')e.respondWith(caches.open(IM).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok){await c.put(r,res.clone());const k=await c.keys();if(k.length>600)await c.delete(k[0])}return res}))});
