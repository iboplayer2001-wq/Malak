const C='daftari-v37',APK=self.location.hostname==='localhost',CDN='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const F=APK?[]:['./','index.html','icons.js','manifest.json','icon-192.png','icon-512.png',CDN+'pdf.min.js',CDN+'pdf.worker.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// cache first: everything opens instantly from the device. Only index.html refreshes quietly in the background.
// Inside the Android app the app files come from the APK itself, so only outside files (fonts) are cached here.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);if(APK&&u.origin===self.location.origin)return;
 if(u.hostname==='translate.googleapis.com'||u.hostname==='api.mymemory.translated.net')return;
 const page=e.request.mode==='navigate'||u.pathname.endsWith('/index.html');
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>{
  const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>h);
  if(h)return page?(net,h):h;
  return net;}))});
