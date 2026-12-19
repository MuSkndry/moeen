const C='moeen-e9d341cd',I='moeen-img',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('moeen-')&&x!=C&&x!=I).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;
 if(r.url.includes('/i/'))return e.respondWith(caches.open(I).then(c=>c.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}))));
 e.respondWith((r.mode=='navigate'?fetch(r.url,{cache:'no-cache'}):fetch(r)).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r.mode=='navigate'?'./':r,y))}return x}).catch(()=>caches.match(r.mode=='navigate'?'./':r)))});
