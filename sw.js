// Sert l'appli depuis le téléphone dès que tout est enregistré, sinon depuis le réseau
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('/fichiers.json')||u.searchParams.has('neuf'))return;
 e.respondWith((async()=>{const c=await caches.open('roi'),cle=e.request.mode=='navigate'?new URL(u.pathname.endsWith('/ancienne.html')?'ancienne.html':'index.html',self.registration.scope).href:u.origin+u.pathname,r=await c.match(cle);
  if(r&&await c.match(new URL('complet',self.registration.scope).href))return r;
  try{return await fetch(e.request)}catch(z){if(r)return r;throw z}})())});
