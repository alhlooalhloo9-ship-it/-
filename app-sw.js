// سرعة الفتح أولاً: الصفحات والسكربتات الثابتة تُفتح فوراً من الذاكرة
// وتُحدَّث بالخلفية (stale-while-revalidate)، فلا تنتظر الخانة الشبكة.
// المتغيّر فقط يبقى طازجاً: app-version.json (حوار التحديث) وبيانات اليوم
// (rates/weather/deaths) تُجلب من الشبكة أولاً مع رجوع للذاكرة دون إنترنت.
const CACHE='khadamat-harem-v29';
const FILES=['./','index.html','pharmacy.html','calculator.html','weather.html','prayer.html','qibla.html','deaths.html','share.js?v=27','stats.js','app.webmanifest','app-icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'reload'}).then(r=>{if(r.ok)return c.put(f,r);}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==self.location.origin)return;
  if(/app-version\.json$/.test(u.pathname)){
    e.respondWith(fetch(e.request,{cache:'no-store'}));
    return;
  }
  if(/(rates|weather-source|deaths)\.json$/.test(u.pathname)){
    e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{
      const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;
    }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
    return;
  }
  if(e.request.mode==='navigate'||/\.html$/.test(u.pathname)||u.pathname.endsWith('/-/')){
    e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put('index.html',cp));return r;}).catch(()=>caches.match('index.html',{ignoreSearch:true})));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{
      if(r.ok)c.put(e.request,r.clone());
      return r;
    }).catch(()=>hit);
    return hit||net;
  }));
});
