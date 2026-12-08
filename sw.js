const C='casse-v122',F=['./','index.html','lingua-zh.js','manifest.json','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png'];
// Storia delle versioni: CLAUDE.md. Tabetto si apre subito dalla copia sul telefono e intanto scarica la versione nuova.
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
// (casse-v60) sempre dal server, mai dalla copia di 10 minuti che tiene GitHub: così la versione vecchia non resta
const net=fetch(new Request(e.request.url,{cache:'no-cache'})).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r});
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||net).catch(()=>caches.match('index.html')));
e.waitUntil(net.then(()=>{},()=>{}))});
