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
})();
