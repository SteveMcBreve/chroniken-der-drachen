'use strict';
// One cache per release AND deployment scope; never clear other apps' caches.
const scope = self.registration.scope;
const prefix = 'chroniken-offline:' + scope + ':';
const cacheName = prefix + RELEASE + ':' + BUILD;
const urls = new Map(Object.entries(FILES).map(([path, hash]) => [new URL(path, scope).href, hash]));
const indexURL = new URL('index.html', scope).href;
const digest = async buffer => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buffer)),b=>b.toString(16).padStart(2,'0')).join('');
async function verifiedFetch(url, expected){
  const response = await fetch(url,{cache:'reload',credentials:'same-origin',redirect:'error'});
  if(!response.ok || await digest(await response.clone().arrayBuffer()) !== expected) throw new Error('Datei fehlt oder passt nicht zur Version: '+new URL(url).pathname);
  return response;
}
async function populate(){
  const cache=await caches.open(cacheName);
  // Limited parallelism to avoid flooding a phone's connection.
  const entries=[...urls];
  for(let i=0;i<entries.length;i+=8) await Promise.all(entries.slice(i,i+8).map(async ([url,hash])=>{
    const existing=await cache.match(url);
    if(existing && await digest(await existing.arrayBuffer())===hash) return;
    await cache.put(url,await verifiedFetch(url,hash));
  }));
}
self.addEventListener('install',event=>{
  // Do not skip waiting automatically: players decide when to reload.
  event.waitUntil(populate());
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith(prefix)&&key!==cacheName) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin || !url.href.startsWith(scope)) return;
  // The portal is hash-routed. Only the known entrypoint is a navigation fallback.
  const isEntry=req.mode==='navigate' && (url.pathname===new URL(scope).pathname || url.pathname===new URL(indexURL).pathname);
  const key=isEntry?indexURL:url.href;
  if(!urls.has(key)) return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const cached=await cache.match(key);
    if(cached) return cached;
    try{const response=await verifiedFetch(key,urls.get(key));await cache.put(key,response.clone());return response;}
    catch(e){return new Response(isEntry?'Offline-Paket fehlt. Bitte online erneut öffnen.':'Datei offline nicht verfügbar.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
  })());
});
self.addEventListener('message',event=>{
  const type=event.data?.type;
  if(type==='ACTIVATE_UPDATE'){event.waitUntil(self.skipWaiting());return;}
  if(type!=='STATUS'&&type!=='REPAIR')return;
  const port=event.ports[0]; if(!port)return;
  event.waitUntil((async()=>{
    let error='';
    if(type==='REPAIR')try{await populate();}catch(e){error=e.message;}
    const cache=await caches.open(cacheName);
    const present=(await Promise.all([...urls.keys()].map(url=>cache.match(url)))).filter(Boolean).length;
    port.postMessage({release:RELEASE,build:BUILD,present,total:urls.size,error});
  })().catch(e=>port.postMessage({error:e.message})));
});
