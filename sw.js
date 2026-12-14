// Офлайн-режим: сначала сеть, при её отсутствии сохранённая копия
const C='avoska-1.2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','apple-touch-icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  const saved=()=>caches.match(e.request,{ignoreSearch:true});
  const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r});
  const slow=new Promise(res=>setTimeout(()=>saved().then(r=>r&&res(r)),3000));
  e.respondWith(Promise.race([net,slow]).catch(()=>saved()));
});
