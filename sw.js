const C='prets-v4',A=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./logo.png','./emblem.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('prets-v')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))))});

self.addEventListener('periodicsync',e=>{if(e.tag==='retards')e.waitUntil(chk())});
async function chk(){const c=await caches.open('prets-data'),r=await c.match('summary');if(!r)return;const s=await r.json(),t=new Date().toISOString().slice(0,10),n=new Date(t),dd=d=>Math.round((n-new Date(d))/864e5),late=s.l.filter(x=>x.d<t),up=s.l.filter(x=>x.d>=t&&-dd(x.d)<=s.rap);
if(late.length||up.length){const L=late.length?late:up;await self.registration.showNotification(s.nom+' · '+(late.length?late.length+' paiement(s) en retard':up.length+' échéance(s) proche(s)'),{body:L.slice(0,3).map(x=>x.c+' '+x.a+' F').join(', '),icon:'icon-192.png',tag:'retards'})}
const b=s.bk;if(b&&b.on&&dd(b.l)>=7&&dd([b.l,b.n||''].sort().pop())>=7){await self.registration.showNotification(s.nom+' · Sauvegarde',{body:'Pensez à sauvegarder vos données (Paramètres, Télécharger la sauvegarde).',icon:'icon-192.png',tag:'sauvegarde'});b.n=t;await c.put('summary',new Response(JSON.stringify(s)))}}
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
