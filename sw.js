/* GeoQuest offline cache. Bump VERSION when publishing an update. */
const VERSION='gq-v3-2';
const ASSETS=['./',"app.js","art.js","data/countries.json","data/flags.json","data/places.json","data/world.json","fonts/fredoka-latin-500-normal.woff2","fonts/fredoka-latin-600-normal.woff2","fonts/fredoka-latin-700-normal.woff2","fonts/nunito-latin-500-normal.woff2","fonts/nunito-latin-700-normal.woff2","fonts/nunito-latin-800-normal.woff2","icons/apple-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","manifest.webmanifest","vendor/d3.min.js","vendor/globe.gl.min.js","vendor/peerjs.min.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!=='gq-photos').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;const u=new URL(req.url);if(req.method!=='GET')return;
 if(u.hostname==='upload.wikimedia.org'){e.respondWith(caches.open('gq-photos').then(c=>c.match(req).then(r=>r||fetch(req).then(res=>{c.put(req,res.clone());return res}))));return}
 if(u.hostname==='en.wikipedia.org'){e.respondWith(fetch(req).then(res=>{if(res.ok){const cl=res.clone();caches.open('gq-photos').then(c=>c.put(req,cl))}return res}).catch(()=>caches.match(req)));return}
 if(u.origin!==location.origin)return;
 const page=req.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')||u.pathname.endsWith('app.js');
 if(page){e.respondWith(fetch(req).then(r=>{if(r.ok){const c=r.clone();caches.open(VERSION).then(x=>x.put(req,c))}return r}).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('./'))));return}
 e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(res=>{if(res.ok){const c=res.clone();caches.open(VERSION).then(x=>x.put(req,c))}return res})))});
