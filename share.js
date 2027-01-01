// حجم الخط المختار من الإعدادات يطبق على كل الصفحات
(function(){try{var v=parseFloat(localStorage.getItem('font_scale'))||1.08;
function a(){document.documentElement.style.fontSize=(16*v)+'px';/* لا zoom على الجسم: كان يفيض بالبانر الثابت عن الشاشة ويحرّك النصوص والبانرات */}
a();document.addEventListener('DOMContentLoaded',a);}catch(e){}})();
// عند الخروج من التطبيق والعودة إليه: الرجوع للصفحة الرئيسية دائماً
(function(){
  var path=location.pathname;
  var isHome=/\/$/.test(path)||/index\.html$/.test(path);
  try{
    if(isHome){sessionStorage.setItem('harem_in_app','1');localStorage.removeItem('harem_left_at');}
    else{
      if(!sessionStorage.getItem('harem_in_app')){location.replace('./index.html');return;}
      document.addEventListener('visibilitychange',function(){
        if(document.hidden){localStorage.setItem('harem_left_at',String(Date.now()));}
        else{
          var left=Number(localStorage.getItem('harem_left_at')||0);
          if(left&&Date.now()-left>2000){localStorage.removeItem('harem_left_at');location.replace('./index.html');}
        }
      });
    }
  }catch(e){}
})();
(function(){
var btn=document.createElement('button');
btn.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="6" cy="12" r="3" fill="#fff" stroke="none"/><circle cx="18" cy="5" r="3" fill="#fff" stroke="none"/><circle cx="18" cy="19" r="3" fill="#fff" stroke="none"/><path d="M8.6 10.6 15.4 6.4M8.6 13.4l6.8 4.2"/></svg>';
btn.title='شارك معلومة الصفحة';
btn.style.cssText='width:60px;height:60px;display:grid;place-items:center;border-radius:50%;border:4px solid var(--share-ring,#fff);background:linear-gradient(135deg,#7c3aed,#2563eb);color:#fff;font-size:24px;box-shadow:0 6px 18px rgba(37,99,235,.5);cursor:pointer;margin-top:-30px;flex:none';
(function(){
 var page=location.pathname.split('/').pop()||'index.html';
 var nav=document.querySelector('.bottom-nav,nav.bottom,footer nav');
 if(!nav){
  nav=document.createElement('div');
  nav.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:99999;display:flex;justify-content:space-around;align-items:flex-end;padding:8px 4px calc(8px + env(safe-area-inset-bottom));background:#17171f;border-top:1px solid rgba(255,255,255,.18);box-shadow:0 -6px 18px rgba(0,0,0,.35);font-size:12px';
  function item(icon,label,href){var a=document.createElement('a');a.href=href;a.innerHTML='<span style="font-size:23px;line-height:1.25">'+icon+'</span><br>'+label;a.style.cssText='color:#e2e8f0;font-weight:700;text-decoration:none;text-align:center;min-width:60px;line-height:1.45;font-size:14px';return a;}
  nav.appendChild(item('🏠','الرئيسية','index.html'));
  nav.appendChild(item('▦','الخدمات','index.html#servicesGrid'));
  var wrap=document.createElement('div');wrap.style.cssText='text-align:center;color:#c4b5fd;font-size:12.5px;font-weight:700;line-height:1.4';
  wrap.appendChild(btn);var cap=document.createElement('div');cap.textContent='شارك معلومة الصفحة';wrap.appendChild(cap);
  nav.appendChild(wrap);
  nav.appendChild(item('♡','المفضلة','index.html'));
  nav.appendChild(item('👤','حسابي','index.html'));
  nav.style.transform='translateZ(0)';
  document.body.appendChild(nav);
  document.body.style.paddingBottom='112px';
  // ألوان البنر السفلي تتكيف تلقائياً مع الوضع الفاتح/الداكن حتى لا تتضارب
  function navTheme(){
   var h=new Date().getHours();
   var light=document.body.classList.contains('light-mode')||(h>=6&&h<18);
   nav.style.background=light?'#ffffff':'#17171f';
   nav.style.borderTop=light?'1px solid #e5e7eb':'1px solid rgba(255,255,255,.18)';
   nav.querySelectorAll('a').forEach(function(a){a.style.setProperty('color',light?'#1f2937':'#f1f5f9','important');});
   wrap.style.color=light?'#4b5563':'#c4b5fd';
  }
  navTheme();setInterval(navTheme,60000);
 }else{
  var center=nav.querySelector('button,a');
  var buttons=nav.querySelectorAll('button,a');
  var mid=buttons[Math.floor(buttons.length/2)];
  if(mid){mid.replaceWith(btn);}
 }
})();
var APP='https://alhlooalhloo9-ship-it.github.io/-/install.html';
function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function stamp(){var d=new Date();return d.toLocaleDateString('ar-SY')+' · '+d.toLocaleTimeString('ar-SY',{hour:'2-digit',minute:'2-digit'});}
async function info(){
 var page=location.pathname.split('/').pop()||'index.html';
 if(page.indexOf('calculator')>-1){
  var r=await (await fetch('rates.json',{cache:'no-store'})).json();
  var p=r.previous||{};
  function chg(cur,prev){if(prev===undefined||prev===null)return '';var d=Math.round((cur-prev)*100)/100;if(d===0)return ' ➖ بدون تغيير';return ' '+(d>0?'▲ +':'▼ ')+d+' (كان '+prev+')';}
  return {title:'💱 سعر الصرف في إدلب اليوم',lines:['الدولار: شراء '+r.usd.buy+chg(r.usd.buy,p.usd&&p.usd.buy)+' · مبيع '+r.usd.sell+chg(r.usd.sell,p.usd&&p.usd.sell)+' ل.س','التركي: شراء '+r.try.buy+chg(r.try.buy,p.try&&p.try.buy)+' · مبيع '+r.try.sell+chg(r.try.sell,p.try&&p.try.sell)+' ل.س']};
 }
 if(page.indexOf('pharmacy')>-1||page.indexOf('index')>-1||page===''){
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
  var text=data.title+'\n'+data.lines.join('\n')+'\n'+stamp()+'\nمن تطبيق خدمات حارم، ثبّته من هنا: '+APP;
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
 var CATS={'pharmacy.html':['pharmacy','💊','الصيدليات'],'calculator.html':['dollar','💵','الدولار'],'weather.html':['weather','🌦️','الطقس'],'deaths.html':['deaths','🕊️','وفيات حارم']};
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
  bar.appendChild(label);bar.appendChild(btn);
  document.body.insertBefore(bar,document.body.firstChild);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
