const NAME='pink-money-50cdc4d397',FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "font-0206c2b63e.woff2", "font-6c9039eb48.woff2", "font-a26ed7121b.woff2", "font-2027536eb9.woff2", "font-601e948e34.woff2", "font-c5768ebcbb.woff2", "font-53cc8e7b25.woff2", "font-f804057e73.woff2", "font-61bdd426ea.woff2", "font-da269089dd.woff2", "font-21e4d04218.woff2", "font-e7084b4ec9.woff2"];
addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pink-money-')&&n!=NAME).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(caches.open(NAME).then(c=>c.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
addEventListener('push',e=>e.waitUntil((async()=>{let k='';try{k=e.data.json().k}catch{}
 let body='Open Pink money to see what is new.';
 if(k=='log')body='Did you spend or get any money today? Write it down.';
 if(k=='save')body='Put a little into your savings this week.';
 if(k=='test')body='Your reminders work.';
 if(k=='debt'){let who='';try{const n=await(await(await caches.open('pinknotes')).match('debts')).json(),t=new Date();t.setDate(t.getDate()+1);const d=t.getDate(),u=new Date(t);u.setDate(d+1);const last=u.getMonth()!=t.getMonth();who=Object.keys(n).filter(x=>x==d||(last&&x>d)).flatMap(x=>n[x]).join(', ')}catch{}
  body=who?'Due tomorrow: '+who:'A debt payment is due tomorrow.'}
 await registration.showNotification('Pink money',{body,icon:'icon-192.png',tag:'pink-'+k})})()));
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l[0]?l[0].focus():clients.openWindow('./')))});
