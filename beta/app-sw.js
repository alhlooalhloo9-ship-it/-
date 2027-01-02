// 1.25: أيقونة المطور أسفل الشريط الجانبي. // 1.24: سرعة وبلا إعادة تحميل: الصفحات والبيانات من الذاكرة فوراً وتُحدَّث بالخلفية.
// app-version.json وحده من الشبكة دائماً (حوار التحديث).
const CACHE='khadamat-harem-beta-v10';
const FILES=['./','index.html','pharmacy.html','calculator.html','weather.html','prayer.html','qibla.html','deaths.html','share.js?v=29','stats.js','app.webmanifest','app-icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'reload'}).then(r=>{if(r.ok)return c.put(f,r);}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==self.location.origin)return;
  if(/app-version(-beta)?\.json$/.test(u.pathname)){e.respondWith(fetch(e.request,{cache:'no-store'}));return;}
  const isHtml=e.request.mode==='navigate'||e.request.destination==='iframe'||/\.html$/.test(u.pathname)||u.pathname.endsWith('/');
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const isHome=/\/(index\.html|stats-admin\.html)?$/.test(u.pathname)||u.pathname.endsWith('/beta/')||u.pathname.endsWith('/-/');
    if(isHtml&&!isHome&&hit){ /* 1.39: الخانة من الكاش فوراً وتُحدَّث بالخلفية */ fetch(e.request,{cache:'no-store'}).then(r=>{if(r.ok)c.put(e.request,r.clone());}).catch(()=>{}); return hit; }
    if(isHtml){
      /* 1.34: الصفحات من الشبكة أولاً دائماً (no-store) فلا تُخدم صفحة قديمة أبداً،
         والكاش احتياط عند انقطاع الشبكة أو بطئها الشديد فقط */
      try{
        const r=await Promise.race([fetch(e.request,{cache:'no-store'}),new Promise((_,rej)=>setTimeout(rej,3500))]);
        if(r&&r.ok){c.put(e.request,r.clone());return r;}
        if(hit)return hit; return r;
      }catch(_){ if(hit)return hit; return fetch(e.request); }
    }
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;}).catch(()=>hit);
    return hit||net;
  }));
});
