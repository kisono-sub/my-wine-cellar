const PREFIX='my-wine-cellar:'+self.registration.scope+':';
const CACHE=PREFIX+'8.0';
const ASSETS=['./','./index.html','./style.css?v=8.0','./app.js?v=8.0','./quiz.js?v=8.0','./personal.js?v=8.0','./stock.js?v=8.0','./map-land.js?v=8.0','./map.js?v=8.0','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
const URLS=new Set(ASSETS.map(a=>new URL(a,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!URLS.has(e.request.url))return;
 e.respondWith(caches.open(CACHE).then(async c=>{const cached=await c.match(e.request);return cached||fetch(e.request)}));
});

self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting()});
