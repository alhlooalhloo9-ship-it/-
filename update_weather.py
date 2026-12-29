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
with open("weather-source.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print("posts", len(posts), posts[0]["date"] if posts else "")
