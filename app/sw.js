// Служба приложения: быстрый запуск и уведомления. Данные садика здесь не хранятся, только сами экраны и картинки
const V='wk-app-3',SHELL=['./','app.css?v=1','app.js?v=3','icon-180.png','../bot/config.js','../bot/img/vondi-wave.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const keep=async(k,r)=>{if(r.status===200&&r.type!=='opaque'){const c=await caches.open(V);await c.put(k,r.clone())}return r};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(r.method!=='GET'||r.headers.has('range')||u.origin!==location.origin&&!font)return;
  if(r.mode==='navigate'){if(!u.pathname.startsWith('/app/'))return;const key=new URL('./',location.href).href;return e.respondWith(fetch(r).then(x=>keep(key,x)).catch(()=>caches.match(key)))}
  if(font||/\.(webp|jpg|png|svg|css|js)$/.test(u.pathname)&&(u.searchParams.has('v')||!/\.(css|js)$/.test(u.pathname)))return e.respondWith(caches.match(r).then(x=>x||fetch(r).then(x=>keep(r,x))));
  if(/\.(js|html|json|webmanifest)$/.test(u.pathname))e.respondWith(fetch(r).then(x=>keep(r,x)).catch(()=>caches.match(r).then(x=>x||Response.error())))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.title||'Wonder Kids',{body:d.body||'',tag:d.tag,icon:'icon-192.png',badge:'badge.png',data:{q:d.q||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const q=e.notification.data?.q||'';e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async A=>{const c=A.find(c=>new URL(c.url).pathname.startsWith('/app/'));if(c){c.postMessage({go:q});try{return await c.focus()}catch{}}return self.clients.openWindow(new URL('./',location.href).href+(q?'?'+q:''))}))});
