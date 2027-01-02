// توحيد حجم الخانات مع الرئيسية والمتصفح: صفحات الخانات مصممة بعناوين
// وبطاقات وخطوط أكبر من الرئيسية، فتبدو منتفخة. نطبّع أحجامها هنا لكل
// المستخدمين، دون مساس بالشريط السفلي الثابت أو زر المشاركة أو الحوارات.
(function(){try{
 var page=location.pathname.split('/').pop()||'index.html';
 if(page==='index.html'||page==='')return;
 var st=document.createElement('style');st.id='section-size-normalize';
 st.textContent=[
  'body{font-size:15px!important}',
  'h1{font-size:23px!important;margin-top:4px!important}',
  'h2{font-size:18px!important}h3{font-size:16px!important}',
  '.desc,.sub{font-size:14.5px!important}',
  '.card,.panel,.day-card,.pharmacy-card{padding:13px!important}',
  '.note,.bulletin,.sensor-help,.flat-note,.net{font-size:14.5px!important;line-height:1.7!important;padding:12px 14px!important}',
  '.status,.live-heading{font-size:16.5px!important}',
  '.curcard .price{font-size:14px!important}.curcard .price b{font-size:17px!important}',
  '.curcard .curname,.chg{font-size:14.5px!important}',
  '.tab{font-size:14.5px!important;padding:10px 2px!important}',
  'input[type=number],input[type=text],select{font-size:16.5px!important}',
  '.nm{font-size:16.5px!important}.tm{font-size:18px!important}',
  '.v{font-size:19px!important}.t{font-size:16px!important}',
  '.temp{font-size:46px!important}.icon{font-size:56px!important}',
  '.ang{font-size:36px!important}',
  'button.save,button.refresh,button.install{font-size:16px!important;padding:12px!important}',
  'details summary{font-size:14.5px!important;padding:12px 14px!important}'
 ].join('');
 (document.head||document.documentElement).appendChild(st);
}catch(e){}})();
// حجم الخط المختار من الإعدادات يطبق على كل الصفحات
(function(){try{var v=parseFloat(localStorage.getItem('font_scale'))||1.08;
function a(){document.documentElement.style.fontSize=(16*v)+'px';/* لا zoom على الجسم: كان يفيض بالبانر الثابت عن الشاشة ويحرّك النصوص والبانرات */}
a();document.addEventListener('DOMContentLoaded',a);}catch(e){}})();
// البقاء بنفس الصفحة عند الخروج المؤقت (زر الهاتف/المشاركة لواتساب) والعودة:
// لا تحويل للرئيسية هنا أبداً. الرئيسية تظهر فقط عند إغلاق التطبيق بالكامل
// ثم فتحه من جديد (التطبيق نفسه يحمّل الرئيسية عند الإنشاء الجديد).
(function(){try{localStorage.removeItem('harem_left_at');}catch(e){}})();
(function(){
var btn=document.createElement('button');
btn.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="6" cy="12" r="3" fill="#fff" stroke="none"/><circle cx="18" cy="5" r="3" fill="#fff" stroke="none"/><circle cx="18" cy="19" r="3" fill="#fff" stroke="none"/><path d="M8.6 10.6 15.4 6.4M8.6 13.4l6.8 4.2"/></svg>';
btn.title='شارك معلومة الصفحة';
btn.style.cssText='width:44px;height:44px;box-sizing:border-box;margin-inline:auto;display:grid;place-items:center;border-radius:50%;border:3px solid var(--share-ring,#fff);background:linear-gradient(135deg,#7c3aed,#2563eb);color:#fff;font-size:24px;box-shadow:0 3px 10px rgba(37,99,235,.45);cursor:pointer;margin-top:-12px;flex:none';
(function(){
 var page=location.pathname.split('/').pop()||'index.html';
 var nav=document.querySelector('.bottom-nav,nav.bottom,footer nav');
 // شريط سفلي ثابت تماماً: شبكة خمسة أعمدة متساوية بعرض الشاشة، فلا ينزاح
 // الشريط ولا زر المشاركة الأوسط عند دخول خانة والرجوع، ولا يتأثر بعرض
 // الصفحة أو شريط التمرير أو اتجاه RTL.
 function fixNav(n){
  n.style.position='fixed';n.style.left='0';n.style.right='0';n.style.bottom='0';
  n.style.width='auto';n.style.maxWidth='none';n.style.margin='0';
  n.style.boxSizing='border-box';n.style.display='grid';
  n.style.gridTemplateColumns='repeat(5,minmax(0,1fr))';n.style.alignItems='end';
  n.style.setProperty('padding','0 4px 0','important');
  n.style.transform='translateZ(0)';n.style.direction='rtl';
  Array.prototype.forEach.call(n.children,function(c){
   c.style.boxSizing='border-box';c.style.width='100%';c.style.minWidth='0';
   c.style.marginInline='0';c.style.textAlign='center';c.style.justifySelf='stretch';});
  document.documentElement.style.scrollbarGutter='stable';
  document.body.style.overflowX='hidden';
  document.body.style.setProperty('padding-bottom','76px','important');
 }
 if(!nav){
  nav=document.createElement('div');
  nav.style.cssText='z-index:99999;background:#17171f;border-top:1px solid rgba(255,255,255,.18);box-shadow:0 -6px 18px rgba(0,0,0,.35);font-size:12px';
  function item(icon,label,href){var a=document.createElement('a');a.href=href;a.innerHTML='<span style="font-size:18px;line-height:1.05">'+icon+'</span><br>'+label;a.style.cssText='color:#e2e8f0;font-weight:700;text-decoration:none;text-align:center;line-height:1.15;font-size:12px;padding:0';return a;}
  nav.appendChild(item('🏠','الرئيسية','index.html'));
  nav.appendChild(item('▦','الخدمات','index.html#servicesGrid'));
  var wrap=document.createElement('div');wrap.style.cssText='text-align:center;color:#c4b5fd;font-size:12px;font-weight:700;line-height:1.1';
  wrap.appendChild(btn);var cap=document.createElement('div');cap.textContent='مشاركة';cap.style.cssText='font-size:11.5px;line-height:1.1';wrap.appendChild(cap);
  nav.appendChild(wrap);
  nav.appendChild(item('♡','المفضلة','index.html'));
  nav.appendChild(item('👤','حسابي','index.html'));
  document.body.appendChild(nav);
  fixNav(nav);
  // ألوان البنر السفلي تتكيف تلقائياً مع الوضع الفاتح/الداكن حتى لا تتضارب
  function navTheme(){
   var h=new Date().getHours();var m='auto';try{m=localStorage.getItem('hub_theme_mode')||'auto'}catch(e){}
   var light=m==='light'||(m==='auto'&&!document.body.classList.contains('dark-mode')&&(document.body.classList.contains('light-mode')||(h>=6&&h<18)));
   nav.style.background=light?'#ffffff':'#17171f';
   nav.style.borderTop=light?'1px solid #e5e7eb':'1px solid rgba(255,255,255,.18)';
   nav.querySelectorAll('a').forEach(function(a){a.style.setProperty('color',light?'#1f2937':'#f1f5f9','important');});
   wrap.style.color=light?'#4b5563':'#c4b5fd';
  }
  navTheme();setInterval(navTheme,60000);
 }else{
  var buttons=nav.querySelectorAll('button,a');
  var mid=buttons[Math.floor(buttons.length/2)];
  if(mid){mid.replaceWith(btn);}
  fixNav(nav);
 }
})();
var APP='https://alhloo-shipping-calculator-2026-f91.vercel.app/api/harem-apk';
var INSTALL='https://alhlooalhloo9-ship-it.github.io/-/install.html'; // رابط التثبيت الثابت لمشاركة التطبيق من الرئيسية // رابط APK مباشر: ينزّل ملف التطبيق نفسه بلا صفحات وسيطة
function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function stamp(){var d=new Date();return d.toLocaleDateString('ar-SY')+' · '+d.toLocaleTimeString('ar-SY',{hour:'2-digit',minute:'2-digit'});}
async function info(){
 var page=location.pathname.split('/').pop()||'index.html';
 if(page.indexOf('calculator')>-1){
  var r=await (await fetch('../rates.json',{cache:'no-store'})).json();
  var p=r.previous||{};
  function chg(cur,prev){if(prev===undefined||prev===null)return '';var d=Math.round((cur-prev)*100)/100;if(d===0)return ' ➖ بدون تغيير';return ' '+(d>0?'▲ +':'▼ ')+d+' (كان '+prev+')';}
  return {title:'💱 سعر الصرف في إدلب اليوم',lines:['الدولار: شراء '+r.usd.buy+chg(r.usd.buy,p.usd&&p.usd.buy)+' · مبيع '+r.usd.sell+chg(r.usd.sell,p.usd&&p.usd.sell)+' ل.س','التركي: شراء '+r.try.buy+chg(r.try.buy,p.try&&p.try.buy)+' · مبيع '+r.try.sell+chg(r.try.sell,p.try&&p.try.sell)+' ل.س']};
 }
 if(page.indexOf('index')>-1||page===''){
  return {title:'🏠 خدمات حارم',app:true,lines:['الصيدليات المناوبة · أسعار الدولار · الطقس · مواقيت الصلاة','كل ما تحتاجه يومياً في حارم بمكان واحد']};
 }
 if(page.indexOf('pharmacy')>-1){
  try{
   var html=await (await fetch('index.html',{cache:'no-store'})).text();
   var m=html.match(/dutySchedule=(\{.*?\});/s);
   if(m){var sch=JSON.parse(m[1]);var e=sch[today()];
    if(e)return {title:'💊 الصيدلية المناوبة اليوم في حارم',lines:[e[0],e[1]||'','المناوبة حتى الساعة 12 ليلاً']};}
  }catch(e){}
  return {title:'🏠 خدمات حارم',lines:['الصيدليات المناوبة · أسعار الدولار','الطقس · مواقيت الصلاة']};
 }
 if(page.indexOf('weather')>-1){
  var w=await (await fetch('https://api.open-meteo.com/v1/forecast?latitude=36.22&longitude=36.52&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FDamascus')).json();
  return {title:'🌤️ طقس حارم الآن',lines:['الحرارة: '+Math.round(w.current.temperature_2m)+'°','العظمى '+Math.round(w.daily.temperature_2m_max[0])+'° · الصغرى '+Math.round(w.daily.temperature_2m_min[0])+'°','الرطوبة '+w.current.relative_humidity_2m+'% · الرياح '+Math.round(w.current.wind_speed_10m)+' كم/س']};
 }
 if(page.indexOf('qibla')>-1){
  var la1=36.20*Math.PI/180,la2=21.4225*Math.PI/180,dl=(39.8262-36.52)*Math.PI/180;
  var y=Math.sin(dl)*Math.cos(la2);
  var x=Math.cos(la1)*Math.sin(la2)-Math.sin(la1)*Math.cos(la2)*Math.cos(dl);
  var brg=Math.round((Math.atan2(y,x)*180/Math.PI+360)%360);
  var a=Math.sin((la2-la1)/2)*Math.sin((la2-la1)/2)+Math.cos(la1)*Math.cos(la2)*Math.sin(dl/2)*Math.sin(dl/2);
  var dist=Math.round(6371*2*Math.asin(Math.sqrt(a)));
  return {title:'🧭 اتجاه القبلة من حارم',lines:['القبلة على زاوية '+brg+'° من الشمال','جنوب-جنوب شرق · نحو الكعبة 🕋','المسافة إلى مكة تقريباً '+dist.toLocaleString('en-US')+' كم']};
 }
 if(page.indexOf('prayer')>-1){
  var d=new Date();var ds=String(d.getDate()).padStart(2,'0')+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+d.getFullYear();
  var p=await (await fetch('https://api.aladhan.com/v1/timings/'+ds+'?latitude=36.22&longitude=36.52&method=3')).json();
  var t=p.data.timings;
  return {title:'🕌 مواقيت الصلاة في حارم اليوم',lines:['الفجر '+t.Fajr+' · الشروق '+t.Sunrise,'الظهر '+t.Dhuhr+' · العصر '+t.Asr,'المغرب '+t.Maghrib+' · العشاء '+t.Isha]};
 }
 return {title:'🏠 خدمات حارم',lines:['كل ما تحتاجه يومياً في حارم']};
}
function drawCard(data){
 var c=document.createElement('canvas');c.width=1080;c.height=1080;var x=c.getContext('2d');
 var g=x.createLinearGradient(0,0,1080,1080);g.addColorStop(0,'#4c1d95');g.addColorStop(1,'#1e3a8a');
 x.fillStyle=g;x.fillRect(0,0,1080,1080);
 x.fillStyle='rgba(255,255,255,.08)';x.beginPath();x.arc(950,120,260,0,7);x.fill();
 x.beginPath();x.arc(80,980,220,0,7);x.fill();
 x.textAlign='center';x.direction='rtl';
 x.fillStyle='#fbbf24';x.font='bold 54px Arial';x.fillText('مركز الحلو | خدمات حارم',540,150);
 x.fillStyle='#fff';x.font='bold 64px Arial';
 var words=data.title.split(' '),line='',yy=300;
 words.forEach(function(w){if((line+' '+w).length>24){x.fillText(line,540,yy);yy+=84;line=w;}else line=line?line+' '+w:w;});
 x.fillText(line,540,yy);yy+=120;
 x.font='52px Arial';
 data.lines.forEach(function(l){x.fillText(l,540,yy);yy+=92;});
 x.fillStyle='#c4b5fd';x.font='40px Arial';x.fillText(stamp(),540,940);
 x.fillStyle='#fbbf24';x.font='bold 38px Arial';x.fillText(APP,540,1010);
 return new Promise(function(res){c.toBlob(res,'image/png');});
}
var SHARE_ICON=btn.innerHTML;
btn.onclick=async function(){
 btn.textContent='⏳';
 try{
  var data=await info();
  var text=data.app?(data.title+'\n'+data.lines.join('\n')+'\nثبّت التطبيق من هنا: '+INSTALL):(data.title+'\n'+data.lines.join('\n')+'\n'+stamp()+'\nمن تطبيق خدمات حارم، ثبّته من هنا: '+APP);
  if(window.HaremAndroid&&HaremAndroid.shareText){HaremAndroid.shareText(data.title,text);btn.innerHTML=SHARE_ICON;return;}
  var blob=await drawCard(data);
  var file=new File([blob],'khadamat-harem.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){
   await navigator.share({files:[file],text:text,title:data.title});
  }else if(navigator.share){
   await navigator.share({text:text,title:data.title,url:APP});
  }else{
   var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='khadamat-harem.png';a.click();
   if(navigator.clipboard)await navigator.clipboard.writeText(text);
   alert('انحفظت الصورة واننسخ النص ✅');
  }
 }catch(e){}
 btn.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="6" cy="12" r="3" fill="#fff" stroke="none"/><circle cx="18" cy="5" r="3" fill="#fff" stroke="none"/><circle cx="18" cy="19" r="3" fill="#fff" stroke="none"/><path d="M8.6 10.6 15.4 6.4M8.6 13.4l6.8 4.2"/></svg>';
};
})();

// إشعارات منفصلة لكل خانة: زر صغير أعلى صفحة الخانة، تفعيل/إيقاف لهذه الصفحة فقط
(function(){
 var CATS={'pharmacy.html':['pharmacy','💊','الصيدليات'],'calculator.html':['dollar','💱','العملات'],'weather.html':['weather','🌦️','الطقس'],'deaths.html':['deaths','🕊️','وفيات حارم']};
 var page=location.pathname.split('/').pop()||'index.html';
 var info=CATS[page];if(!info)return;
 var cat=info[0];
 function prefs(){try{return JSON.parse(localStorage.getItem('harem_notif_prefs')||'{}');}catch(e){return{};}}
 function isOn(){
  try{if(window.HaremAndroid&&HaremAndroid.getNotifPref)return HaremAndroid.getNotifPref(cat)!=='off';}catch(e){}
  var p=prefs();return p[cat]!==false;
 }
 function save(on){
  try{var p=prefs();p[cat]=on;localStorage.setItem('harem_notif_prefs',JSON.stringify(p));}catch(e){}
  try{if(window.HaremAndroid&&HaremAndroid.setNotifPref)HaremAndroid.setNotifPref(cat,on);}catch(e){}
 }
 function build(){
  if(!document.body||document.getElementById('haremNotifBar'))return;
  var on=isOn();save(on);
  var bar=document.createElement('div');bar.id='haremNotifBar';bar.dir='rtl';
  bar.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px;padding:7px 12px;border-radius:12px;background:#0B3D2E;color:#fff;font-size:13px;font-weight:700;box-shadow:0 2px 8px rgba(0,0,0,.18)';
  var label=document.createElement('span');label.textContent='🔔 إشعارات '+info[2]+' '+info[1];
  var btn=document.createElement('button');btn.type='button';
  btn.style.cssText='border:none;border-radius:999px;padding:5px 16px;font-size:13px;font-weight:800;cursor:pointer;color:#fff;flex:none';
  function paint(){btn.textContent=on?'مفعّلة ✓':'موقوفة ✕';btn.style.background=on?'#17b57e':'#6b7280';btn.setAttribute('aria-pressed',on?'true':'false');}
  paint();
  btn.onclick=function(){
   on=!on;save(on);paint();
   if(on){try{if(window.HaremAndroid&&HaremAndroid.notificationStatus&&HaremAndroid.notificationStatus()!=='granted'&&HaremAndroid.requestNotifications)HaremAndroid.requestNotifications();}catch(e){}}
  };
  var test=document.createElement('button');test.type='button';test.textContent='تجربة إشعار';
  test.style.cssText='border:1px solid rgba(255,255,255,.55);border-radius:999px;padding:5px 12px;font-size:12px;font-weight:800;cursor:pointer;color:#fff;background:transparent;flex:none';
  test.onclick=function(){
   try{if(window.HaremAndroid&&HaremAndroid.testNotification){HaremAndroid.testNotification(cat);return;}}catch(e){}
   alert('زر تجربة الإشعار يعمل داخل تطبيق خدمات حارم بعد التحديث.');
  };
  var right=document.createElement('span');right.style.cssText='display:flex;align-items:center;gap:8px;flex:none';
  right.appendChild(test);right.appendChild(btn);
  bar.appendChild(label);bar.appendChild(right);
  document.body.insertBefore(bar,document.body.firstChild);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();


// شريط تحديث لمستخدمي النسخ القديمة (قبل المحدّث الداخلي): يظهر داخل التطبيق فقط
// إذا كانت نسخة المستخدم أقدم من المنشورة، ويقوده لتنزيل النسخة الجديدة مرة أخيرة.
// من عنده المحدّث الداخلي (جسر appVersionCode) يصله الحوار من التطبيق نفسه فلا شريط.
(function(){
 try{
  var m=/HaremAndroidApp\/([0-9]+(?:\.[0-9]+)*)/.exec(navigator.userAgent||'');
  if(!m)return; // متصفح عادي: لا شريط
  try{if(window.HaremAndroid&&HaremAndroid.appVersionCode&&HaremAndroid.appVersionCode()>0)return;}catch(e){}
  var mine=m[1].split('.').map(Number);
  function newer(a,b){for(var i=0;i<Math.max(a.length,b.length);i++){var x=a[i]||0,y=b[i]||0;if(x!==y)return x>y;}return false;}
  // فحص مرة واحدة في جلسة فتح التطبيق فقط، لا عند التنقل بين الخانات
  try{if(sessionStorage.getItem('harem_update_checked'))return;sessionStorage.setItem('harem_update_checked','1');}catch(e){}
  var checking=false;
  function check(){
   if(checking||document.getElementById('haremUpdateBar'))return;
   checking=true;
  fetch('../app-version-beta.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json();}).then(function(v){
   checking=false;
   var latest=String(v.versionName||'').split('.').map(Number);
   if(!newer(latest,mine))return;
   // «لاحقاً» يؤجل نفس النسخة 12 ساعة؛ نسخة أحدث من المؤجلة تظهر فوراً
   try{var d=JSON.parse(localStorage.getItem('harem_update_dismissed_v2')||'null');
    if(d&&d.vc>=(v.versionCode||0)&&Date.now()-d.at<12*3600*1000)return;}catch(e){}
   function build(){
    if(!document.body||document.getElementById('haremUpdateBar'))return;
    var bar=document.createElement('div');bar.id='haremUpdateBar';bar.dir='rtl';
    // حوار داخل التطبيق يظهر عند كل فتح/عودة حتى يتم التحديث
    bar.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:20px';
    var card=document.createElement('div');
    card.style.cssText='width:100%;max-width:420px;padding:18px;border-radius:18px;background:linear-gradient(135deg,#0B3D2E,#127a55);color:#fff;box-shadow:0 8px 30px rgba(0,0,0,.4);font-size:14px;line-height:1.7';
    bar.appendChild(card);
    var title=document.createElement('div');
    title.style.cssText='font-weight:800;font-size:16px';
    title.textContent='⬆️ يوجد تحديث جديد لخدمات حارم'+(v.versionName?' (نسخة '+v.versionName+')':'');
    card.appendChild(title);
    if(v.notes){var notes=document.createElement('div');notes.style.cssText='white-space:pre-line;opacity:.95';notes.textContent=v.notes;card.appendChild(notes);}
    var row=document.createElement('div');
    row.style.cssText='display:flex;gap:8px;margin-top:10px';
    var btn=document.createElement('a');
    // رابط مباشر لملف APK بنوعه الصحيح: ينزّله الهاتف ويضغطه المستخدم فيثبّت فوق القديم
    btn.href=(v.apkUrl||'https://alhloo-shipping-calculator-2026-f91.vercel.app/api/harem-apk'); // ملف APK مباشر: كأن المستخدم ضغط على APK
    btn.textContent='تحديث الآن ⬇️';
    btn.onclick=function(){btn.textContent='عم ينزّل التحديث… ⏳';hint.textContent='انتظر لحظة، سيبدأ تنزيل ملف التحديث ثم اضغط عليه لتثبيته فوق القديم دون حذف.';};
    btn.style.cssText='flex:1;text-align:center;background:#17b57e;color:#fff;text-decoration:none;border-radius:12px;padding:11px;font-weight:800;font-size:15px';
    var later=document.createElement('button');later.type='button';later.textContent='لاحقاً';
    later.style.cssText='background:rgba(255,255,255,.16);color:#fff;border:none;border-radius:12px;padding:11px 18px;font-weight:700;font-size:14px;cursor:pointer';
    later.onclick=function(){
     try{localStorage.setItem('harem_update_dismissed_v2',JSON.stringify({vc:v.versionCode||0,at:Date.now()}));}catch(e){}
     bar.remove();
    };
    row.appendChild(btn);row.appendChild(later);card.appendChild(row);
    var hint=document.createElement('div');
    hint.style.cssText='margin-top:8px;font-size:12.5px;opacity:.9';
    hint.textContent='اضغط تحديث الآن وسيبدأ التنزيل، ثم ثبّته فوق القديم دون حذف. بعد هذا التحديث تصلك كل التحديثات من داخل التطبيق مباشرة.';
    card.appendChild(hint);
    document.body.insertBefore(bar,document.body.firstChild);
   }
   if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
  }).catch(function(){checking=false;});
  }
  check(); // عند فتح التطبيق فقط
 }catch(e){}
})();
