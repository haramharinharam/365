const home=new URL('index.html',self.registration.scope).href
const cache='study365-v4-'+self.registration.scope
self.oninstall=e=>e.waitUntil((async()=>{const c=await caches.open(cache);await c.add(new Request(home,{cache:'reload'}));await self.skipWaiting()})())
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const url=new URL(e.request.url)
 if(e.request.mode!=='navigate'||![home,self.registration.scope].includes(url.origin+url.pathname))return
 e.respondWith((async()=>{const c=await caches.open(cache)
 try{const r=await fetch(e.request);if(r.ok&&r.headers.get('content-type')?.includes('text/html')){await c.put(home,r.clone());return r}return await c.match(home)||r}catch{return c.match(home)}})())
}
