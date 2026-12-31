const NAME='pink-money-01c1fd0c76',FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "font-0206c2b63e.woff2", "font-6c9039eb48.woff2", "font-a26ed7121b.woff2", "font-2027536eb9.woff2", "font-601e948e34.woff2", "font-c5768ebcbb.woff2", "font-53cc8e7b25.woff2", "font-f804057e73.woff2", "font-61bdd426ea.woff2", "font-da269089dd.woff2", "font-21e4d04218.woff2", "font-24ecd8c9b8.woff2"],HERE=new URL('./',location).pathname;
addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pink-money-')&&n!=NAME).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.startsWith(HERE+'blue/'))return;
 e.respondWith(caches.open(NAME).then(c=>c.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
const words=async k=>{try{return await(await(await caches.open('pinknotes')).match(k)).json()}catch{return{}}};
const day=n=>{const t=new Date();t.setDate(t.getDate()+n);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
const GO={debt:'moveout.debts',save:'moveout.challenge',cal:'planner.cal'};
addEventListener('push',e=>e.waitUntil((async()=>{let k='',i='';try{({k,i}=e.data.json())}catch{}
 let title='What’s mine',body='Open the app to see what is new.';
 if(k=='log')body='Did you spend or get any money today? Write it down.';
 if(k=='save')body='Put a little into your savings this week.';
 if(k=='test')body='Your reminders work.';
 if(k=='cal'){body='You have something on your calendar.';const w=(await words('cal'))[i];
  if(w){const[y,m,d]=w[1].split('-').map(Number),when=w[1]==day(0)?'Today':w[1]==day(1)?'Tomorrow':new Date(y,m-1,d).toLocaleDateString('en',{weekday:'long',month:'long',day:'numeric'});
   title=w[0];body=when;if(w[2]){const[h,n]=w[2].split(':');body+=` at ${h%12||12}:${n} ${h<12?'AM':'PM'}`}}}
 if(k=='debt'){let who='';try{const n=await words('debts'),t=new Date();t.setDate(t.getDate()+1);const d=t.getDate(),u=new Date(t);u.setDate(d+1);const last=u.getMonth()!=t.getMonth();who=Object.keys(n).filter(x=>x==d||(last&&x>d)).flatMap(x=>n[x]).join(', ')}catch{}
  body=who?'Due tomorrow: '+who:'A debt payment is due tomorrow.'}
 await registration.showNotification(title,{body,icon:'icon-192.png',tag:'mine-'+k+(i||''),data:{go:GO[k]||'home'}})})()));
addEventListener('notificationclick',e=>{e.notification.close();const go=e.notification.data?.go||'home';
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>{const p=new URL(x.url).pathname;return p==HERE||p==HERE+'index.html'});if(c){c.postMessage({go});return c.focus()}return clients.openWindow('./?go='+go)}))});
