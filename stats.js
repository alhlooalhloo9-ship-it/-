(function(){
var URL_='https://mqocqecocoyppevcugvef.supabase.co/rest/v1/stats_events';
var KEY='sb_publishable_4bckjZSwEJXkbxr9VwbBYg_gziRgQem';
var H={'apikey':KEY,'Content-Type':'application/json'};
var device=localStorage.getItem('stats_device');
if(!device){device='d'+Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('stats_device',device);}
function send(type){
 fetch(URL_,{method:'POST',headers:H,body:JSON.stringify({device_id:device,event_type:type})}).catch(function(){});
}
var today=new Date().toISOString().slice(0,10);
if(localStorage.getItem('stats_visit_day')!==today){send('visit');localStorage.setItem('stats_visit_day',today);}
send('online');setInterval(function(){if(!document.hidden)send('online');},60000);
window.addEventListener('appinstalled',function(){send('install');});
var page=location.pathname.split('/').pop();
if(page===''||page==='index.html'){
 var box=document.createElement('div');
 box.style.cssText='margin:18px 12px 90px;padding:14px;border-radius:16px;background:rgba(124,58,237,.12);border:1px solid rgba(124,58,237,.35);text-align:center;font-size:15px;line-height:2';
 box.innerHTML='📊 <b>إحصائيات التطبيق</b><br><span id="statsLine">عم نعدّ...</span>';
 document.body.appendChild(box);
 function count(rows){var s={};rows.forEach(function(r){s[r.device_id]=1;});return Object.keys(s).length;}
 async function load(){
  try{
   var start=new Date();start.setHours(0,0,0,0);
   var since=new Date(Date.now()-90000).toISOString();
   var q=function(f){return fetch(URL_+'?select=device_id&'+f,{headers:H}).then(function(r){return r.json();});};
   var visits=await q('event_type=eq.visit');
   var installs=await q('event_type=eq.install');
   var online=await q('event_type=eq.online&created_at=gte.'+since);
   document.getElementById('statsLine').textContent='👥 زاروا الموقع: '+count(visits)+' · 📲 ثبّتوا التطبيق: '+count(installs);
  }catch(e){document.getElementById('statsLine').textContent='👥 زاروا الموقع: '+count(visits)+' · 📲 ثبّتوا التطبيق: '+count(installs);}
 }
 load();setInterval(function(){if(!document.hidden)load();},60000);
}
})();
