// 1.25: أيقونة المطور أسفل الشريط الجانبي. // 1.24: سرعة وبلا إعادة تحميل: الصفحات والبيانات من الذاكرة فوراً وتُحدَّث بالخلفية.
// app-version.json وحده من الشبكة دائماً (حوار التحديث).
const CACHE='khadamat-harem-v33';
const FILES=['./','index.html','pharmacy.html','calculator.html','weather.html','prayer.html','qibla.html','deaths.html','share.js?v=27','stats.js','app.webmanifest','app-icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'reload'}).then(r=>{if(r.ok)return c.put(f,r);}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==self.location.origin)return;
  if(/app-version\.json$/.test(u.pathname)){e.respondWith(fetch(e.request,{cache:'no-store'}));return;}
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;}).catch(()=>hit);
    return hit||net;
  }));
});
