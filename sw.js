const C='pc-v6';
const ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    const copy=res.clone();
    if(e.request.method==='GET' && res.status===200 && (e.request.url.includes('tile')||e.request.url.includes(self.location.origin))){
      caches.open(C).then(c=>c.put(e.request,copy)).catch(()=>{});
    }
    return res;
  }).catch(()=>caches.match('./index.html'))));
});
