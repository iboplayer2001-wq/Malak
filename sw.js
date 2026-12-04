const C='daftari-v28',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','icons/f1.webp','icons/f2.webp','icons/f3.webp','icons/f4.webp','icons/f5.webp','icons/f6.webp','icons/f7.webp','icons/f8.webp','icons/f9.webp','icons/f10.webp','icons/f11.webp','icons/f12.webp','icons/f13.webp','icons/f14.webp','icons/f15.webp','icons/f16.webp','icons/f17.webp','icons/f18.webp','icons/f19.webp','icons/f20.webp','icons/f21.webp','icons/f22.webp','icons/f23.webp','icons/f24.webp','icons/f25.webp','icons/f26.webp','icons/f27.webp','icons/f28.webp','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// network first, cached copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
