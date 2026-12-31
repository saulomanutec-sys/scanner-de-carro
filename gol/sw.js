// Guarda o app no celular (funciona sem internet) e guarda os pedaços de mapa já vistos ou baixados.
const C='scanner-gol-v31',M='gol-mapa-v1';
const F=['./','index.html','dtc.js','comp.js','veic.js','fichas.json','manifest.json','icon-192.png','icon-512.png'];
const MAPA=['unpkg.com','tiles.openfreemap.org'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==M).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(MAPA.includes(u.hostname)){// mapa: usa o guardado; só baixa o que ainda não tem
    e.respondWith(caches.open(M).then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}));
    return;
  }
  if(u.origin!==location.origin)return;// trajeto, postos e pesquisas: direto da internet
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
