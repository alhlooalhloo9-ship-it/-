import re, html, json, os, urllib.request, datetime
URL="https://t.me/s/harimcity"
KEYS=r"في ذمة الله|انتقل إلى رحمة الله|انتقلت إلى رحمة الله|إنا لله وإنا إليه راجعون|انا لله وانا اليه راجعون|ننعى وفاة|ننعي وفاة|سجلت مدينة حارم وفاة|وفاة كل من|وفاة كلّ من"
posts=[]
try:
    req=urllib.request.Request(URL,headers={"User-Agent":"Mozilla/5.0"})
    page=urllib.request.urlopen(req,timeout=30).read().decode("utf-8","ignore")
    for b in re.split(r'class="tgme_widget_message ',page)[1:]:
        m=re.search(r'class="tgme_widget_message_text[^"]*"[^>]*>(.*?)</div>',b,re.S)
        dt=re.search(r'<time datetime="([^"]+)"',b)
        lk=re.search(r'href="(https://t\.me/harimcity/\d+)"',b)
        if not m: continue
        t=re.sub(r"<br\s*/?>","\n",m.group(1)); t=re.sub(r"<[^>]+>","",t); t=html.unescape(t).strip()
        tn=re.sub(r"[\u064b-\u0652]","",t)
        if len(t)<20 or not re.search(KEYS,tn): continue
        posts.append({"date":dt.group(1) if dt else "","text":t,"link":lk.group(1) if lk else "https://t.me/harimcity"})
except Exception as e:
    print("fetch failed",e)
old=[]
if os.path.exists("deaths.json"):
    try: old=json.load(open("deaths.json",encoding="utf-8")).get("posts",[])
    except Exception: old=[]
# دمج دون تكرار، الأحدث أولاً؛ إن تعذّر الجلب (معاينة القناة معطّلة) تبقى المنشورات السابقة
seen=set(); merged=[]
for p in posts[::-1]+old:
    k=(p.get("link") or "")+"|"+p.get("text","")[:120]
    if k in seen: continue
    seen.add(k); merged.append(p)
merged=merged[:30]
out={"source":"مدينة حارم الإخبارية - سورية","channel":"https://t.me/harimcity",
 "updated":datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3))).strftime("%Y-%m-%d %H:%M"),
 "posts":merged}
json.dump(out,open("deaths.json","w",encoding="utf-8"),ensure_ascii=False,indent=1)
print("deaths",len(merged))
