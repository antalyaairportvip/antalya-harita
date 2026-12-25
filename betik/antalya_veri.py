#!/usr/bin/env python3
"""
Antalya il verisi üretici (OpenStreetMap → arama ve sınır dosyaları)

Kullanım:
    python3 antalya_veri.py GIRDI.osm.pbf CIKTI_KLASORU

Girdi: Antalya ilini tamamen içine alan bir OSM .pbf dosyası (ör. BBBike kesiti
29.03,35.70 – 32.92,37.88 ya da Geofabrik Türkiye dosyası).
Çıktı:
    sinirlar/il.geojson, sinirlar/ilceler.geojson, sinirlar/mahalleler.geojson
    arama.json        – öneri kutusu için tek dosya (her kayıt bir satır dizisi)
    arama.csv         – aynı veri, Excel'de açmak için
    ozet.json         – sayılar ve ilçe bazında kapsam
Veri: © OpenStreetMap katkıda bulunanları, ODbL 1.0
"""
import sys, os, json, csv, re, math, unicodedata, collections, time

import osmium
import shapely
from shapely import wkb as swkb
from shapely.geometry import Point, mapping
from shapely.strtree import STRtree
from shapely.prepared import prep

ANTALYA_REL = 223132           # Antalya ili (admin_level 4)

GIRDI, CIKTI = sys.argv[1], sys.argv[2]
os.makedirs(os.path.join(CIKTI, 'sinirlar'), exist_ok=True)
T0 = time.time()


def log(*a):
    print('[%5.1fs]' % (time.time() - T0), *a, flush=True)


# ---------------------------------------------------------------- metin
TR_LOWER = str.maketrans({'I': 'ı', 'İ': 'i'})
ASCII = str.maketrans({'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u'})
KISALT = [
    (r'\b(sokagi|sokak|sok|sk)\b', 'sokak'),
    (r'\b(caddesi|cadde|cad|cd)\b', 'cadde'),
    (r'\b(bulvari|bulvar|bulv|blv|blvd)\b', 'bulvar'),
    (r'\b(mahallesi|mahalle|mah|mh)\b', 'mahalle'),
    (r'\b(yolu)\b', 'yol'),
]


def norm(s):
    """Arama anahtarı: Türkçe küçük harf, aksansız, noktalama yok, kısaltmalar birleşik."""
    s = (s or '').translate(TR_LOWER).lower().translate(ASCII)
    s = unicodedata.normalize('NFKD', s)
    s = ''.join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r'(\d)\.(?=\s|$)', r'\1', s)          # "870." → "870"
    s = re.sub(r'[^a-z0-9]+', ' ', s)
    for a, b in KISALT:
        s = re.sub(a, b, s)
    return re.sub(r'\s+', ' ', s).strip()


# ---------------------------------------------------------------- türler
YOL_TIP = {'motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential',
           'living_street', 'service', 'pedestrian', 'track', 'road',
           'motorway_link', 'trunk_link', 'primary_link', 'secondary_link', 'tertiary_link'}

KAT = {  # (anahtar, değer) → Türkçe tür; değer None = o anahtarın tümü
    ('shop', 'supermarket'): 'Market', ('shop', 'convenience'): 'Bakkal / market', ('shop', 'greengrocer'): 'Manav',
    ('shop', 'bakery'): 'Fırın', ('shop', 'butcher'): 'Kasap', ('shop', 'kiosk'): 'Büfe', ('shop', 'mall'): 'AVM',
    ('shop', 'department_store'): 'Mağaza', ('shop', 'clothes'): 'Giyim', ('shop', 'hairdresser'): 'Kuaför',
    ('shop', None): 'Dükkân',
    ('amenity', 'pharmacy'): 'Eczane', ('amenity', 'hospital'): 'Hastane', ('amenity', 'clinic'): 'Klinik',
    ('amenity', 'doctors'): 'Doktor', ('amenity', 'dentist'): 'Diş hekimi', ('amenity', 'school'): 'Okul',
    ('amenity', 'kindergarten'): 'Anaokulu', ('amenity', 'university'): 'Üniversite', ('amenity', 'college'): 'Okul',
    ('amenity', 'place_of_worship'): 'İbadethane', ('amenity', 'restaurant'): 'Restoran', ('amenity', 'cafe'): 'Kafe',
    ('amenity', 'fast_food'): 'Fast food', ('amenity', 'bar'): 'Bar', ('amenity', 'pub'): 'Pub',
    ('amenity', 'fuel'): 'Akaryakıt', ('amenity', 'bank'): 'Banka', ('amenity', 'post_office'): 'PTT',
    ('amenity', 'police'): 'Polis / jandarma', ('amenity', 'townhall'): 'Belediye / muhtarlık',
    ('amenity', 'bus_station'): 'Otogar', ('amenity', 'marketplace'): 'Pazar yeri', ('amenity', 'parking'): 'Otopark',
    ('amenity', 'car_rental'): 'Araç kiralama', ('amenity', 'ferry_terminal'): 'İskele',
    ('amenity', None): 'Tesis',
    ('tourism', 'hotel'): 'Otel', ('tourism', 'apartment'): 'Apart', ('tourism', 'guest_house'): 'Pansiyon',
    ('tourism', 'hostel'): 'Hostel', ('tourism', 'motel'): 'Motel', ('tourism', 'camp_site'): 'Kamp',
    ('tourism', 'chalet'): 'Bungalov', ('tourism', 'museum'): 'Müze', ('tourism', 'attraction'): 'Gezilecek yer',
    ('tourism', 'viewpoint'): 'Seyir yeri', ('tourism', 'information'): None,  # bilgi panoları alınmaz
    ('tourism', None): 'Turistik yer',
    ('leisure', 'park'): 'Park', ('leisure', 'beach_resort'): 'Plaj tesisi', ('leisure', 'water_park'): 'Su parkı',
    ('leisure', 'golf_course'): 'Golf', ('leisure', 'marina'): 'Marina', ('leisure', 'stadium'): 'Stadyum',
    ('leisure', 'sports_centre'): 'Spor tesisi', ('leisure', 'resort'): 'Tatil köyü', ('leisure', None): 'Eğlence / spor',
    ('healthcare', None): 'Sağlık', ('office', None): 'Ofis', ('craft', None): 'Atölye',
    ('historic', None): 'Tarihi yer', ('natural', 'beach'): 'Plaj', ('natural', 'peak'): 'Tepe',
    ('aeroway', 'aerodrome'): 'Havalimanı', ('aeroway', 'terminal'): 'Terminal',
    ('railway', 'station'): 'İstasyon', ('public_transport', 'station'): 'Durak / istasyon',
    ('building', 'apartments'): 'Apartman / site', ('building', 'hotel'): 'Otel',
    ('landuse', 'residential'): 'Site / konut alanı',
}
KAT_SIRA = ('aeroway', 'tourism', 'shop', 'amenity', 'healthcare', 'leisure', 'office', 'craft', 'historic',
            'natural', 'railway', 'public_transport', 'building', 'landuse')
YER_TIP = {'city': 'Şehir', 'town': 'İlçe merkezi / kasaba', 'village': 'Köy', 'suburb': 'Semt', 'neighbourhood': 'Mahalle / semt',
           'quarter': 'Semt', 'hamlet': 'Mezra', 'locality': 'Mevki', 'isolated_dwelling': 'Mevki', 'island': 'Ada', 'square': 'Meydan'}


def kategori(t):
    for k in KAT_SIRA:
        if k in t:
            v = t[k]
            if (k, v) in KAT:
                return KAT[(k, v)]
            if (k, None) in KAT and k not in ('building', 'landuse', 'natural', 'aeroway', 'railway', 'public_transport'):
                return KAT[(k, None)]
    return None


def ad_al(t):
    return (t.get('name') or t.get('name:tr') or '').strip()


# ---------------------------------------------------------------- okuma
fab = osmium.geom.WKBFactory()
adm = {4: [], 6: [], 8: []}      # (ad, geom, osm id)
yollar = []                       # (ad, tip, geom)
yerler = []                       # (ad, kategori, point, osmref)
yerlesim = []                     # (ad, place tip, point)
adresler = []                     # (sokak, no, ad, point)
hata = collections.Counter()


DIGER_AD = ('alt_name', 'old_name', 'official_name', 'short_name', 'name:tr', 'name:en', 'name:de')
KONAK = {'Otel', 'Tatil köyü', 'Apart', 'Pansiyon', 'Hostel', 'Motel', 'Bungalov'}
diger_adlar = {}  # otel_ek.py için: konaklama yerinin haritadaki eski / diğer adları


def kaydet_yer(t, geom, ref):
    ad = ad_al(t)
    k = kategori(t) if ad else None
    if ad and k:
        yerler.append((ad, k, geom, ref))
        if k in KONAK:
            d = [x.strip() for a in DIGER_AD for x in (t.get(a) or '').split(';') if x.strip() and norm(x) != norm(ad)]
            if d:
                diger_adlar['%s|%.5f|%.5f' % (norm(ad), geom.y, geom.x)] = d
    if 'addr:housenumber' in t and ('addr:street' in t or 'addr:place' in t):
        adresler.append((t.get('addr:street') or t.get('addr:place'), t['addr:housenumber'], ad, geom))


fp = (osmium.FileProcessor(GIRDI)
      .with_locations()
      .with_areas(osmium.filter.KeyFilter('name', 'addr:housenumber', 'boundary')))
for o in fp:
    t = o.tags
    try:
        if o.is_node():
            if not len(t):
                continue
            p = Point(o.location.lon, o.location.lat)
            if 'place' in t and ad_al(t) and t['place'] in YER_TIP:
                yerlesim.append((ad_al(t), t['place'], p))
            kaydet_yer(t, p, 'n%d' % o.id)
        elif o.is_way():
            if 'highway' in t and t['highway'] in YOL_TIP and ad_al(t):
                g = swkb.loads(fab.create_linestring(o), hex=True)
                yollar.append((ad_al(t), t['highway'], g))
            elif not o.is_closed() and (ad_al(t) or 'addr:housenumber' in t):
                # kapalı olmayan isimli/adresli çizgiler (nadir): orta nokta
                if kategori(t) or 'addr:housenumber' in t:
                    g = swkb.loads(fab.create_linestring(o), hex=True)
                    kaydet_yer(t, g.interpolate(0.5, normalized=True), 'w%d' % o.id)
        elif o.is_area():
            g = swkb.loads(fab.create_multipolygon(o), hex=True)
            if t.get('boundary') == 'administrative' and not o.from_way():
                lv = t.get('admin_level')
                if lv in ('4', '6', '8'):
                    adm[int(lv)].append((ad_al(t), g, o.orig_id()))
                continue
            if 'highway' in t:
                continue
            kaydet_yer(t, g.representative_point(), ('w%d' if o.from_way() else 'r%d') % o.orig_id())
    except Exception as e:  # eksik konum vb.
        hata[type(e).__name__] += 1

log('okundu: yol parçası', len(yollar), '| yer', len(yerler), '| yerleşim', len(yerlesim), '| adres', len(adresler),
    '| sınır il/ilçe/mahalle', len(adm[4]), len(adm[6]), len(adm[8]), '| hata', dict(hata))

# ---------------------------------------------------------------- Antalya sınırları
il = [g for (ad, g, i) in adm[4] if i == ANTALYA_REL]
if not il:
    sys.exit('Antalya il sınırı (relation %d) bulunamadı' % ANTALYA_REL)
IL = il[0]
IL_P = prep(IL)
ilceler = [(ad, g, i) for (ad, g, i) in adm[6] if IL.contains(g.representative_point())]
mahalleler = []
ilce_tree = STRtree([g for (_, g, _) in ilceler])


def ilce_bul(p):
    for j in ilce_tree.query(p, predicate='within'):
        return ilceler[j][0]
    # sınır çizgisi üstü / küçük boşluk: en yakın ilçe
    j = ilce_tree.nearest(p)
    return ilceler[j][0] if j is not None and ilceler[j][1].distance(p) < 0.01 else ''


for (ad, g, i) in adm[8]:
    rp = g.representative_point()
    if IL_P.contains(rp):
        mahalleler.append((ad, g, i, ilce_bul(rp)))
mah_tree = STRtree([g for (_, g, _, _) in mahalleler])
log('Antalya: %d ilçe, %d mahalle sınırı' % (len(ilceler), len(mahalleler)))

# yerleşim noktaları (köy/semt): sınırı olmayan yerlerde mahalle tahmini için
yer_nok = [(ad, tip, p) for (ad, tip, p) in yerlesim if IL_P.contains(p)]
yer_tree = STRtree([p for (_, _, p) in yer_nok]) if yer_nok else None
MAH_TIPLER = {'village', 'suburb', 'neighbourhood', 'quarter', 'hamlet'}
yer_nok_mah = [(ad, tip, p) for (ad, tip, p) in yer_nok if tip in MAH_TIPLER]
yer_tree_mah = STRtree([p for (_, _, p) in yer_nok_mah]) if yer_nok_mah else None


def mahalle_bul(p):
    """(mahalle adı, kaynak) – kaynak: 'sinir' (mahalle sınırı içinde) ya da 'yakin' (en yakın köy/semt noktası)"""
    for j in mah_tree.query(p, predicate='within'):
        return mahalleler[j][0], 'sinir'
    if yer_tree_mah is not None:
        j = yer_tree_mah.nearest(p)
        if j is not None:
            ad, tip, q = yer_nok_mah[j]
            d = q.distance(p) * 111.0  # yaklaşık km
            if d <= 3.0:
                return ad, 'yakin'
    return '', ''


# ---------------------------------------------------------------- kayıtlar
KAYIT = []   # [ad, tur, ilce, mahalle, lat, lon, kaynak, ek]


def ekle(ad, tur, p, ek=''):
    if not IL_P.contains(p):
        return
    ilce = ilce_bul(p)
    mah, kay = mahalle_bul(p)
    KAYIT.append([ad, tur, ilce, mah, round(p.y, 6), round(p.x, 6), kay, ek])


# yollar: aynı ad + aynı mahalle parçaları birleştirilir
gr = collections.defaultdict(list)
for ad, tip, g in yollar:
    mp = g.interpolate(0.5, normalized=True)
    if not IL_P.contains(mp):
        continue
    ilce = ilce_bul(mp)
    mah, kay = mahalle_bul(mp)
    gr[(norm(ad), ilce, mah)].append((ad, tip, g, kay))
YOL_AD = {'motorway': 'Otoyol', 'trunk': 'Ana yol', 'primary': 'Ana yol', 'secondary': 'Cadde / yol', 'tertiary': 'Cadde / yol'}
for (n, ilce, mah), parcalar in gr.items():
    ad = collections.Counter(x[0] for x in parcalar).most_common(1)[0][0]
    tip = parcalar[0][1]
    birlesik = shapely.line_merge(shapely.union_all([x[2] for x in parcalar]))
    p = birlesik.interpolate(0.5, normalized=True) if birlesik.geom_type == 'LineString' else max(
        (x[2] for x in parcalar), key=lambda g: g.length).interpolate(0.5, normalized=True)
    uz = sum(x[2].length for x in parcalar) * 111.0 * math.cos(math.radians(p.y))
    tur = 'Sokak / cadde' if tip not in YOL_AD else YOL_AD[tip]
    KAYIT.append([ad, tur, ilce, mah, round(p.y, 6), round(p.x, 6), parcalar[0][3], '%.1f km' % uz if uz >= 0.05 else ''])
n_yol = len(KAYIT)

for ad, k, p, ref in yerler:
    ekle(ad, k, p)
n_yer = len(KAYIT) - n_yol

for ad, tip, p in yer_nok:
    ilce = ilce_bul(p)
    KAYIT.append([ad, YER_TIP[tip], ilce, ad if tip in MAH_TIPLER else '', round(p.y, 6), round(p.x, 6), 'nokta', ''])
n_yerlesim = len(KAYIT) - n_yol - n_yer

for (ad, g, i, ilce) in mahalleler:
    p = g.representative_point()
    KAYIT.append([ad, 'Mahalle', ilce, ad, round(p.y, 6), round(p.x, 6), 'sinir', ''])

adr_say = 0
for sokak, no, ad, p in adresler:
    if IL_P.contains(p):
        etiket = '%s No:%s' % (sokak, no) + (' (%s)' % ad if ad else '')
        ilce = ilce_bul(p)
        mah, kay = mahalle_bul(p)
        KAYIT.append([etiket, 'Adres', ilce, mah, round(p.y, 6), round(p.x, 6), kay, ''])
        adr_say += 1

# aynı ad + tür + yakın konum tekrarlarını at (node + bina aynı yer gibi)
gor, son = set(), []
for r in KAYIT:
    if r[1] == 'Adres':  # aynı adres etiketli bitişik binalar tek kayıt
        k = (norm(r[0]), r[1], r[2], round(r[4], 2), round(r[5], 2))
    else:
        k = (norm(r[0]), r[1], round(r[4], 3), round(r[5], 3))
    if k in gor:
        continue
    gor.add(k)
    son.append(r)
KAYIT = son
# aynı ad ve türde, birbirine 250 m'den yakın yerler (ör. otelin noktası + binası) tek kayıt
TEK_TUR = {'Sokak / cadde', 'Cadde / yol', 'Ana yol', 'Otoyol', 'Adres', 'Mahalle'}
gru, son = collections.defaultdict(list), []
for r in KAYIT:
    if r[1] in TEK_TUR:
        son.append(r)
        continue
    liste = gru[(norm(r[0]), r[1])]
    if any(math.hypot((r[4] - q[4]) * 111.0, (r[5] - q[5]) * 89.0) < 0.25 for q in liste):
        continue
    liste.append(r)
    son.append(r)
KAYIT = son
log('kayıt: yol %d, yer %d, yerleşim %d, mahalle %d, adres %d → toplam (tekrarsız) %d' % (
    n_yol, n_yer, n_yerlesim, len(mahalleler), adr_say, len(KAYIT)))

# ---------------------------------------------------------------- yaz
def geojson(yol, ozellikler):
    with open(yol, 'w', encoding='utf-8') as f:
        json.dump({'type': 'FeatureCollection', 'features': ozellikler}, f, ensure_ascii=False, separators=(',', ':'))


def sade(g):
    g = shapely.set_precision(shapely.simplify(g, 0.00003, preserve_topology=True), 0.000001)
    return mapping(g)


geojson(os.path.join(CIKTI, 'sinirlar/il.geojson'), [{'type': 'Feature', 'properties': {'ad': 'Antalya', 'osm': 'r%d' % ANTALYA_REL}, 'geometry': sade(IL)}])
geojson(os.path.join(CIKTI, 'sinirlar/ilceler.geojson'),
        [{'type': 'Feature', 'properties': {'ad': ad, 'osm': 'r%d' % i}, 'geometry': sade(g)} for (ad, g, i) in sorted(ilceler)])
geojson(os.path.join(CIKTI, 'sinirlar/mahalleler.geojson'),
        [{'type': 'Feature', 'properties': {'ad': ad, 'ilce': ilce, 'osm': 'r%d' % i}, 'geometry': sade(g)}
         for (ad, g, i, ilce) in sorted(mahalleler, key=lambda x: (x[3], x[0]))])

KAYIT.sort(key=lambda r: (r[2], r[3], r[1], norm(r[0])))
with open(os.path.join(CIKTI, 'arama.json'), 'w', encoding='utf-8') as f:
    f.write('{"alanlar":["ad","tur","ilce","mahalle","lat","lon","mahalle_kaynagi","ek","ara"],\n'
            '"kaynak":"© OpenStreetMap katkıda bulunanları, ODbL 1.0","kayitlar":[\n')
    for j, r in enumerate(KAYIT):
        f.write(('' if j == 0 else ',\n') + json.dumps(r + [norm(r[0])], ensure_ascii=False, separators=(',', ':')))
    f.write('\n]}\n')
with open(os.path.join(CIKTI, 'arama.csv'), 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f, delimiter=';')
    w.writerow(['Ad', 'Tür', 'İlçe', 'Mahalle', 'Enlem', 'Boylam', 'Mahalle kaynağı', 'Ek', 'Harita'])
    for r in KAYIT:
        w.writerow(r + ['https://www.google.com/maps?q=%s,%s' % (r[4], r[5])])

with open(os.path.join(CIKTI, 'diger_adlar.json'), 'w', encoding='utf-8') as f:
    json.dump(diger_adlar, f, ensure_ascii=False)

# özet
ozet = {'uretim': time.strftime('%Y-%m-%d %H:%M'), 'girdi': os.path.basename(GIRDI), 'toplam_kayit': len(KAYIT),
        'tur': dict(collections.Counter(r[1] for r in KAYIT).most_common()),
        'ilce': {}, 'mahalle_kaynagi': dict(collections.Counter(r[6] or 'yok' for r in KAYIT))}
for ad, g, i in sorted(ilceler):
    rs = [r for r in KAYIT if r[2] == ad]
    ozet['ilce'][ad] = {'kayit': len(rs), 'sokak': sum(1 for r in rs if r[1] == 'Sokak / cadde'),
                        'yer': sum(1 for r in rs if r[1] not in ('Sokak / cadde', 'Adres', 'Mahalle')),
                        'adres': sum(1 for r in rs if r[1] == 'Adres'),
                        'mahalle_siniri': sum(1 for m in mahalleler if m[3] == ad)}
with open(os.path.join(CIKTI, 'ozet.json'), 'w', encoding='utf-8') as f:
    json.dump(ozet, f, ensure_ascii=False, indent=1)
log('bitti')
