import json, re, urllib.request, datetime

MONTHS = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران',
          'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول']


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    return urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'ignore')


def norm(v):
    v = round(float(v), 2)
    return int(v) if v == int(v) else v


def clean_rates(r):
    """Return {'usd': {'buy':..,'sell':..}, 'try': {...}} or None if unusable."""
    try:
        return {
            'usd': {'buy': norm(r['usd']['buy']), 'sell': norm(r['usd']['sell'])},
            'try': {'buy': norm(r['try']['buy']), 'sell': norm(r['try']['sell'])},
        }
    except Exception:
        return None


def compute_previous(old, new_rates, updated, updated_time):
    """previous = آخر سعر مختلف فعلاً عن السعر الحالي.

    - إذا تغيّر السعر عن آخر تحديث: previous هو سعر آخر تحديث (كان كذا).
    - إذا لم يتغيّر: نبقي previous القديم كما هو حتى لا يختفي السهم.
    - إذا لا يوجد تاريخ أصلاً: previous = الحالي (يعرض «بدون تغيير»).
    """
    old_rates = clean_rates(old) if isinstance(old, dict) else None
    if old_rates and old_rates != new_rates:
        prev = dict(old_rates)
        prev['updated'] = old.get('updated', updated)
        if old.get('updated_time'):
            prev['updated_time'] = old['updated_time']
        return prev
    old_prev = old.get('previous') if isinstance(old, dict) else None
    if isinstance(old_prev, dict) and clean_rates(old_prev):
        prev = clean_rates(old_prev)
        prev['updated'] = old_prev.get('updated', updated)
        if old_prev.get('updated_time'):
            prev['updated_time'] = old_prev['updated_time']
        return prev
    prev = dict(new_rates)
    prev['updated'] = updated
    prev['updated_time'] = updated_time
    return prev


def build_data(old, usd_buy, usd_sell, try_buy, try_sell, now):
    updated = f"{now.day} {MONTHS[now.month - 1]} {now.year}"
    updated_time = now.strftime("%H:%M")
    new_rates = {
        'usd': {'buy': norm(usd_buy + 2), 'sell': norm(usd_sell + 2)},
        'try': {'buy': norm(try_buy), 'sell': norm(try_sell)},
    }
    return {
        "city": "إدلب",
        "source": "غولد ماستر GM تقريبياً (ليرتي +2)",
        "updated": updated,
        "updated_time": updated_time,
        "usd": new_rates['usd'],
        "try": new_rates['try'],
        "previous": compute_previous(old, new_rates, updated, updated_time),
        "official": (old or {}).get("official",
                                     {"usdBuy": 134, "usdSell": 135, "tryBuy": 2.6, "trySell": 2.63}),
    }


def main():
    home = fetch('https://liraty.com/')
    m = re.search(r'"usd":\{"sell":([0-9.]+),"buy":([0-9.]+)', home)
    usd_sell, usd_buy = float(m.group(1)), float(m.group(2))
    try_page = fetch('https://liraty.com/currency/try/idlib')
    m2 = re.search(r'مبيع ([0-9.]+) وشراء ([0-9.]+)', try_page)
    try_sell, try_buy = float(m2.group(1)), float(m2.group(2))
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3)))
    try:
        old = json.load(open('rates.json'))
    except Exception:
        old = {}
    data = build_data(old, usd_buy, usd_sell, try_buy, try_sell, now)
    open('rates.json', 'w').write(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    print(data)


if __name__ == '__main__':
    main()
