// Exact app assets only. Imported projects are never sent to this worker.
const base=self.registration.scope;
const prefix='fieldnotes-pocket-'+base+'|';
const version=prefix+'1.0.0';
const assets=['./index.html','./app.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'].map(s=>new URL(s,base).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(assets.map(s=>new Request(s,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 let url=event.request.url;
 if(event.request.method!=='GET')return;
 if(url===base)url=assets[0];
 if(!assets.includes(url))return;
 event.respondWith((async()=>{const c=await caches.open(version);return (await c.match(url))||fetch(event.request)})());
});
