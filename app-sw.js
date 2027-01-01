// كسر ذاكرة قوي: الصفحات وshare.js تُجلب من الشبكة دائماً دون ذاكرة HTTP،
// حتى يصل أي تحديث (كحوار التحديث) عند فتح التطبيق التالي لا بعد انتهاء ذاكرة GitHub Pages.
const CACHE='khadamat-harem-v22';
const FILES=['./','index.html','pharmacy.html','calculator.html','weather.html','prayer.html','qibla.html?v=6','share.js?v=22','stats.js','app.webmanifest','app-icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'reload'}).then(r=>{if(r.ok)return c.put(f,r);}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==self.location.origin)return;
  // HTML والسكربتات وبيانات النسخة: شبكة أولاً دون ذاكرة HTTP، والذاكرة للطوارئ دون إنترنت فقط
  const fresh=/(\.html|\.js|\.json|\/)$/.test(u.pathname)||e.request.mode==='navigate';
  e.respondWith(fetch(e.request,{cache:fresh?'no-store':'default'}).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
