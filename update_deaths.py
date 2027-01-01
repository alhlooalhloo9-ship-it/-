import re, html, json, os, urllib.request, datetime
URL="https://t.me/s/harimcity"
KEYS=r"في ذمة الله|انتقل إلى رحمة الله|انتقلت إلى رحمة الله|إنا لله وإنا إليه راجعون|انا لله وانا اليه راجعون|ننعى وفاة|ننعي وفاة|سجلت مدينة حارم وفاة|وفاة كل من|وفاة كلّ من"

def _death_name(t):
    tn=re.sub(r"[\u064b-\u0652]","",t)
    lines=[l.strip(" .،:") for l in tn.splitlines() if l.strip()]
    for i,l in enumerate(lines):
        m=re.search(r"(?:في ذمة الله|انتقلت? إلى رحمة الله(?: تعالى)?|ننعى وفاة|ننعي وفاة)[:\s]*(.*)$",l)
        if m:
            rest=m.group(1).strip(" .،:")
            if rest and len(rest)>2: return rest.split("،")[0].strip()
            if i+1<len(lines): return lines[i+1].split("،")[0].strip()
    return lines[0].split("،")[0].strip() if lines else ""
def _death_dua(t):
    if re.search(r"رحمها|انتقلت|المرحومة|الفقيدة",t):
        return "🤲 اللهم اغفر لها وارحمها، وعافها واعفُ عنها، وأكرم نُزلها ووسّع مدخلها، واجعل قبرها روضةً من رياض الجنة، وألهم أهلها وذويها الصبر والسلوان. إنا لله وإنا إليه راجعون."
    return "🤲 اللهم اغفر له وارحمه، وعافه واعفُ عنه، وأكرم نُزله ووسّع مدخله، واجعل قبره روضةً من رياض الجنة، وألهم أهله وذويه الصبر والسلوان. إنا لله وإنا إليه راجعون."
def _fresh(date_str):
    # يبقى المنشور 5 أيام فقط ثم يختفي لتخفيف الذاكرة
    try:
        dt=datetime.datetime.fromisoformat(date_str.replace("Z","+00:00"))
        if dt.tzinfo is None: dt=dt.replace(tzinfo=datetime.timezone(datetime.timedelta(hours=3)))
        return datetime.datetime.now(datetime.timezone.utc)-dt <= datetime.timedelta(days=5)
    except Exception:
        return False

def _localize_death_photos(posts):
    # روابط صور تيليجرام (telesco.pe) تنتهي خلال ساعات، فتختفي الصورة عند من لا يملكها في ذاكرة هاتفه.
    # الحل: تنزيل الصورة وقت التحديث وتضمينها مضغوطة داخل ملف البيانات نفسه (data URI)،
    # لأن سير العمل المجدول لا يثبّت إلا weather-source.json. يبقى رابط تيليجرام الطازج في photoUrl للمشاركة.
    import base64, io
    for p in posts:
        ph=p.get("photo","")
        if ph.startswith("data:"):
            continue
        if not ph.startswith("http"):
            continue
        try:
            req=urllib.request.Request(ph,headers={"User-Agent":"Mozilla/5.0"})
            data=urllib.request.urlopen(req,timeout=30).read()
            if len(data)<=1000 or data[:3]!=b"\xff\xd8\xff":
                continue
            try:
                from PIL import Image
                im=Image.open(io.BytesIO(data)).convert("RGB")
                if im.width>400:
                    im=im.resize((400,int(im.height*400/im.width)))
                buf=io.BytesIO(); im.save(buf,"JPEG",quality=70,optimize=True)
                data=buf.getvalue()
            except Exception:
                pass
            p["photoUrl"]=ph
            p["photo"]="data:image/jpeg;base64,"+base64.b64encode(data).decode()
        except Exception as e:
            print("photo embed failed",p.get("link"),e)
    return posts

posts=[]
try:
    page=""
    for _try in range(3):
        try:
            req=urllib.request.Request(URL,headers={"User-Agent":"Mozilla/5.0"})
            page=urllib.request.urlopen(req,timeout=30).read().decode("utf-8","ignore")
            if "tgme_widget_message" in page: break
        except Exception:
            page=""
    for b in re.split(r'class="tgme_widget_message ',page)[1:]:
        m=re.search(r'class="tgme_widget_message_text[^"]*"[^>]*>(.*?)</div>',b,re.S)
        dt=re.search(r'<time datetime="([^"]+)"',b)
        lk=re.search(r'href="(https://t\.me/harimcity/\d+)"',b)
        if not m: continue
        t=re.sub(r"<br\s*/?>","\n",m.group(1)); t=re.sub(r"<[^>]+>","",t); t=html.unescape(t).strip()
        tn=re.sub(r"[\u064b-\u0652]","",t)
        if len(t)<20 or not re.search(KEYS,tn): continue
        ph=re.search(r'tgme_widget_message_photo_wrap[^>]*background-image:url\(\'([^\']+)\'\)',b)
        posts.append({"date":dt.group(1) if dt else "","text":t,"name":_death_name(t),"photo":ph.group(1) if ph else "","dua":_death_dua(t),"link":lk.group(1) if lk else "https://t.me/harimcity"})
except Exception as e:
    print("fetch failed",e)
old=[]
if os.path.exists("deaths.json"):
    try: old=json.load(open("deaths.json",encoding="utf-8")).get("posts",[])
    except Exception: old=[]
# دمج دون تكرار، الأحدث أولاً؛ إن تعذّر الجلب (معاينة القناة معطّلة) تبقى المنشورات السابقة
seen=set(); merged=[]
for p in posts[::-1]+old:
    k=re.sub(r"[\u064b-\u0652\s]","",p.get("text",""))[:60]
    if k in seen: continue
    seen.add(k); merged.append(p)
merged=[p for p in merged if _fresh(p.get("date",""))][:30]
merged=_localize_death_photos(merged)
out={"source":"مدينة حارم الإخبارية - سورية","channel":"https://t.me/harimcity",
 "updated":datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3))).strftime("%Y-%m-%d %H:%M"),
 "posts":merged}
json.dump(out,open("deaths.json","w",encoding="utf-8"),ensure_ascii=False,indent=1)
print("deaths",len(merged))
