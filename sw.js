// A ogni aggiornamento dell'app cambia il numero di versione.
const PREFIX='kymex-gestionale-',CACHE=PREFIX+'v1';
const FILES=['./','index.html','jspdf.js','manifest.json','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Cancella solo le proprie versioni vecchie: sullo stesso indirizzo ci sono altre app.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PREFIX)&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    if(e.request.mode==='navigate'){
      try{const r=await fetch(e.request);if(r.ok)await c.put('index.html',r.clone());return r}
      catch(x){return await c.match('index.html')||Response.error()}
    }
    return await c.match(e.request)||fetch(e.request);
  }));
});
