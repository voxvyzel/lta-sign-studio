// LTA Sign Studio, offline copy: the app from the newest visit, the map and signs from your pack
const SHELL='lta-app-58428cd4',FILES=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lta-app-')&&n!==SHELL).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const saved=async k=>(await caches.open(SHELL)).match(k,{ignoreSearch:true});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open('lta-fonts').then(async c=>{const h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok||x.type==='opaque')c.put(r,x.clone());return x}).catch(()=>Response.error()));return}
 if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const old=await saved('./'),net=fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open(SHELL).then(c=>c.put('./',k))}return x});if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(f=>setTimeout(()=>f(old),2500))])})());return}
 if(/\/(manifest\.webmanifest|icon-\d+\.png|sw\.js)$/.test(u.pathname)){e.respondWith(saved(r).then(h=>h||fetch(r)));return}
 e.respondWith(caches.open('lta-data').then(c=>c.match(r,{ignoreSearch:true})).then(h=>h||fetch(r)))});
