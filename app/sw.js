// SPDX-License-Identifier: MPL-2.0
const version='atlas-familial-shell-aa8d125aff7afc', files=["index.html", "manifest.webmanifest", "atlas-180.png", "atlas-192.png", "atlas-512.png"]
const urls=files.map(f=>new URL(f,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(urls.map(url=>new Request(url,{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('atlas-familial-shell-')&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const u=new URL(e.request.url);u.search='';u.hash=''
 const key=u.href===self.registration.scope?urls[0]:u.href
 if(!urls.includes(key))return
 e.respondWith(caches.open(version).then(async c=>(await c.match(key))||fetch(e.request)))
})
