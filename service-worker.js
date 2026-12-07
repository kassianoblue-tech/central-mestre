const CACHE='santa-cecilia-central-mestre-v2';
const CORE=['./','./index.html','./style.css','./data.js','./app.js','./v2.js','./manifest.webmanifest',
'./assets/icone_192.png','./assets/icone_512.png','./assets/brasao.webp','./assets/planta_terreo.webp',
'./assets/planta_primeiro.webp','./assets/mapa_jogadores.webp','./assets/selo.webp',
'./assets/sigilo_visor.webp','./assets/sigilo_sino.webp','./assets/boneca.webp',
'./assets/d01.webp','./assets/d02.webp','./assets/d03.webp','./assets/d04.webp',
'./assets/d05.webp','./assets/d08.webp','./assets/d07.webp','./assets/d07_laudo_1.webp','./assets/d07_laudo_2.webp','./assets/d09.webp','./assets/d09_inicial.webp'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}return response;})));
});
