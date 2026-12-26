import json, re, urllib.request, datetime
def fetch(url):
    req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'})
    return urllib.request.urlopen(req,timeout=30).read().decode('utf-8','ignore')
home=fetch('https://liraty.com/')
m=re.search(r'"usd":\{"sell":([0-9.]+),"buy":([0-9.]+)',home)
usd_sell,usd_buy=float(m.group(1)),float(m.group(2))
try_page=fetch('https://liraty.com/currency/try/idlib')
m2=re.search(r'مبيع ([0-9.]+) وشراء ([0-9.]+)',try_page)
try_sell,try_buy=float(m2.group(1)),float(m2.group(2))
months=['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول']
now=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3)))
try:
    old=json.load(open('rates.json'))
except Exception:
    old={}
data={
 "city":"إدلب",
 "source":"غولد ماستر GM تقريبياً (ليرتي +2)",
 "updated":f"{now.day} {months[now.month-1]} {now.year}",
 "updated_time":now.strftime("%H:%M"),
 "usd":{"buy":round(usd_buy+2,2),"sell":round(usd_sell+2,2)},
 "try":{"buy":round(try_buy,2),"sell":round(try_sell,2)},
 "official":old.get("official",{"usdBuy":134,"usdSell":135,"tryBuy":2.6,"trySell":2.63})
}
# normalize ints
for k in ('usd','try'):
    for kk in ('buy','sell'):
        if data[k][kk]==int(data[k][kk]): data[k][kk]=int(data[k][kk])
open('rates.json','w').write(json.dumps(data,ensure_ascii=False,indent=2)+"\n")
print(data)
