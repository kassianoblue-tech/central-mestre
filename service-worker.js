const CACHE='central-mestre-v3-20261207';
const CORE=["./","./index.html","./core/campaigns.js","./core/storage.js","./core/style.css","./campanhas/a-turma-esquecida/","./campanhas/a-turma-esquecida/index.html","./campanhas/a-turma-esquecida/data.js","./campanhas/a-turma-esquecida/app.js","./campanhas/a-turma-esquecida/v2.js","./manifest.webmanifest","./assets/icone_192.png","./assets/icone_512.png","./assets/brasao.webp","./assets/planta_terreo.webp","./assets/planta_primeiro.webp","./assets/mapa_jogadores.webp","./assets/selo.webp","./assets/sigilo_visor.webp","./assets/sigilo_sino.webp","./assets/boneca.webp","./assets/d01.webp","./assets/d02.webp","./assets/d03.webp","./assets/d04.webp","./assets/d05.webp","./assets/d08.webp","./assets/d07.webp","./assets/d07_laudo_1.webp","./assets/d07_laudo_2.webp","./assets/d09.webp","./assets/d09_inicial.webp"];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('central-mestre-')||k.startsWith('santa-cecilia-central-mestre-')).filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
 const isCode=event.request.mode==='navigate'||/\.(?:js|css|html|webmanifest)$/.test(url.pathname);
 if(isCode){event.respondWith(fetch(event.request).then(r=>{if(r.ok){const clone=r.clone();caches.open(CACHE).then(c=>c.put(event.request,clone));}return r;}).catch(()=>caches.match(event.request)));}
 else{event.respondWith(caches.match(event.request).then(r=>r||fetch(event.request).then(x=>{if(x.ok){const clone=x.clone();caches.open(CACHE).then(c=>c.put(event.request,clone));}return x;})));}
});
