import re, html, json, urllib.request, datetime

URL = "https://t.me/s/abuGaeth81"
req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0"})
page = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
blocks = re.split(r'class="tgme_widget_message ', page)[1:]
posts = []
for b in blocks:
    m = re.search(r'class="tgme_widget_message_text[^"]*"[^>]*>(.*?)</div>', b, re.S)
    dt = re.search(r'<time datetime="([^"]+)"', b)
    if not m:
        continue
    t = re.sub(r"<br\s*/?>", "\n", m.group(1))
    t = re.sub(r"<[^>]+>", "", t)
    t = html.unescape(t).strip()
    t = re.split(r"رابط صفحتنا الرسمية", t)[0].strip()
    # تخطي منشورات الروابط والترويج للحسابات، وإبقاء النشرات الجوية فقط
    if len(t) < 40 or "facebook.com/share" in t or "instagram.com" in t or "tiktok.com" in t:
        continue
    if not re.search(r"مطر|أمطار|منخفض|ضباب|صقيع|حرارة|رياح|ثلج|نشرة|تنبيه|جوي|طقس|غيوم|غائم|مشمس", t):
        continue
    posts.append({"date": dt.group(1) if dt else "", "text": t})
posts = posts[-5:][::-1]
out = {
    "source": "الراصد الجوي علاء الدين الإسماعيل",
    "channel": "https://t.me/abuGaeth81",
    "facebook": "https://www.facebook.com/share/15aZ1usv7n/",
    "updated": datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3))).strftime("%Y-%m-%d %H:%M"),
    "posts": posts,
}
# ===== وفيات حارم: فلترة إعلانات الوفيات من قناة مدينة حارم الإخبارية =====
deaths=[]
try:
    req2=urllib.request.Request("https://t.me/s/harimcity",headers={"User-Agent":"Mozilla/5.0"})
    page2=urllib.request.urlopen(req2,timeout=30).read().decode("utf-8","ignore")
    KEYS=r"في ذمة الله|انتقل إلى رحمة الله|انتقلت إلى رحمة الله|إنا لله وإنا إليه راجعون|انا لله وانا اليه راجعون|ننعى وفاة|ننعي وفاة|سجلت مدينة حارم وفاة|وفاة كل من|وفاة كلّ من"
    for b in re.split(r'class="tgme_widget_message ',page2)[1:]:
        m=re.search(r'class="tgme_widget_message_text[^"]*"[^>]*>(.*?)</div>',b,re.S)
        dt=re.search(r'<time datetime="([^"]+)"',b)
        lk=re.search(r'href="(https://t\.me/harimcity/\d+)"',b)
        if not m: continue
        t=re.sub(r"<br\s*/?>","\n",m.group(1)); t=re.sub(r"<[^>]+>","",t); t=html.unescape(t).strip()
        tn=re.sub(r"[\u064b-\u0652]","",t)
        if len(t)<20 or not re.search(KEYS,tn): continue
        deaths.append({"date":dt.group(1) if dt else "","text":t,"link":lk.group(1) if lk else "https://t.me/harimcity"})
    deaths=deaths[::-1][:30]
except Exception as e:
    print("deaths fetch failed",e)
if not deaths:
    # معاينة القناة معطّلة أو تعذّر الجلب: إبقاء الإعلانات السابقة دون مسح
    try:
        deaths=json.load(open("weather-source.json",encoding="utf-8")).get("deaths",[])
    except Exception:
        deaths=[]
out["deaths"]=deaths
out["deathsUpdated"]=out["updated"]
with open("weather-source.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print("posts", len(posts), posts[0]["date"] if posts else "")
