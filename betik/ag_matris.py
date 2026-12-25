#!/usr/bin/env python3
"""
Site için harita verisi (arama + mesafe) üretir.

Kullanım:
    python3 ag_matris.py ANTALYA.osm.pbf ANTALYA_VERI_KLASORU SITE_VERI_KLASORU [CAPA_SAYISI]

Girdi:
    ANTALYA.osm.pbf        – Antalya ilini içine alan OSM dosyası
    ANTALYA_VERI_KLASORU   – antalya_veri.py çıktısı (arama.json, sinirlar/ilceler.geojson)
Çıktı (SITE_VERI_KLASORU):
    ara.tsv     – arama listesi: id, ad, tür, ilçe, mahalle, enlem, boylam, seviye, ara_ad, ara_yer
    ara.idx     – her satırın ara.tsv içindeki bayt konumu (uint32, küçük endian)
    nokta.bin   – her kayıt için 20 × uint16: en yakın 3 çapa, her çapa için çapa→nokta (km×10, kemer km×10, dağ km×10, dk),
                  havalimanı↔nokta ortalaması (km×10, kemer km×10, dağ km×10, dk), yola uzaklık (m)
    matris.bin  – K×K × 4 × uint16: çapa i → çapa j (km×10, kemer km×10, dağ km×10, dk); 65535 = ulaşılamaz
    meta.json   – sürüm, tarih, sayılar, havalimanı kaydı, SHA-256 özetleri
Veri: © OpenStreetMap katkıda bulunanları, ODbL 1.0
"""
import sys, os, json, math, time, hashlib, struct
import numpy as np
import osmium
import shapely
from shapely.geometry import shape
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra, connected_components
from scipy.spatial import cKDTree
from scipy.cluster.vq import kmeans2
from multiprocessing import Pool
import numba

PBF, VERI, CIKTI = sys.argv[1], sys.argv[2], sys.argv[3]
K = int(sys.argv[4]) if len(sys.argv) > 4 else 700
os.makedirs(CIKTI, exist_ok=True)
T0 = time.time()


def log(*a):
    print('[%6.1fs]' % (time.time() - T0), *a, flush=True)


KEMER = {'Kemer'}
DAG = {'Kumluca', 'Finike', 'Demre', 'Kaş', 'Elmalı', 'Korkuteli', 'Akseki', 'İbradı', 'Gündoğmuş'}
HIZ = {'motorway': 100, 'motorway_link': 60, 'trunk': 80, 'trunk_link': 50, 'primary': 60, 'primary_link': 40,
       'secondary': 50, 'secondary_link': 35, 'tertiary': 40, 'tertiary_link': 30, 'unclassified': 35,
       'residential': 25, 'living_street': 15, 'service': 15, 'road': 30, 'track': 15}
BOLGE_TUR = {'Mahalle', 'Köy', 'Semt', 'Mahalle / semt', 'İlçe merkezi / kasaba', 'Şehir', 'Mezra', 'Mevki'}
YOK = 65535

# ---------------------------------------------------------------- yol ağı
idx, lat, lon = {}, [], []
src, dst, uz, sure = [], [], [], []


def nid(ref, la, lo):
    i = idx.get(ref)
    if i is None:
        i = idx[ref] = len(lat)
        lat.append(la)
        lon.append(lo)
    return i


def hav(a1, o1, a2, o2):
    p1, p2 = math.radians(a1), math.radians(a2)
    h = math.sin((p2 - p1) / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(math.radians(o2 - o1) / 2) ** 2
    return 2 * 6371000.0 * math.asin(math.sqrt(h))


for o in osmium.FileProcessor(PBF).with_locations():
    if not o.is_way():
        continue
    t = o.tags
    hw = t.get('highway')
    if hw not in HIZ or t.get('access') in ('no', 'private') or t.get('motor_vehicle') == 'no' or t.get('area') == 'yes':
        continue
    ow = t.get('oneway', '')
    ileri, geri = True, not (ow in ('yes', '1', 'true') or t.get('junction') in ('roundabout', 'circular') or hw == 'motorway')
    if ow == '-1':
        ileri, geri = False, True
    v = HIZ[hw] / 3.6
    try:
        ns = [(n.ref, n.lat, n.lon) for n in o.nodes]
    except Exception:
        continue
    for k in range(len(ns) - 1):
        i, j = nid(*ns[k]), nid(*ns[k + 1])
        d = hav(ns[k][1], ns[k][2], ns[k + 1][1], ns[k + 1][2])
        if ileri:
            src.append(i); dst.append(j); uz.append(d); sure.append(d / v)
        if geri:
            src.append(j); dst.append(i); uz.append(d); sure.append(d / v)

N = len(lat)
lat_a, lon_a = np.array(lat), np.array(lon)
src, dst = np.array(src, dtype=np.int64), np.array(dst, dtype=np.int64)
uz, sure = np.array(uz), np.array(sure)
del idx, lat, lon
log('yol ağı: %d düğüm, %d kenar' % (N, len(src)))


def csr(a, b, w):
    m = coo_matrix((w, (a, b)), shape=(N, N)).tocsr()
    m.sum_duplicates()
    return m


S = csr(src, dst, sure)          # süre (ileri)
U = csr(src, dst, uz)            # uzunluk (ileri)
ST = csr(dst, src, sure)         # süre (ters: X → havalimanı için)
UT = csr(dst, src, uz)

# bölge bayrakları
ilce = json.load(open(os.path.join(VERI, 'sinirlar/ilceler.geojson'), encoding='utf-8'))['features']
BK = np.zeros(N, dtype=np.bool_)
BD = np.zeros(N, dtype=np.bool_)
for ft in ilce:
    ad = ft['properties']['ad']
    if ad in KEMER or ad in DAG:
        m = shapely.contains_xy(shape(ft['geometry']), lon_a, lat_a)
        if ad in KEMER:
            BK |= m
        else:
            BD |= m
log('Kemer düğüm %d, dağ ilçeleri düğüm %d' % (BK.sum(), BD.sum()))

# en büyük güçlü bağlı bileşen (yakalanan her nokta her yöne ulaşabilsin)
nc, lab = connected_components(S, directed=True, connection='strong')
buyuk = np.bincount(lab).argmax()
OK = lab == buyuk
log('en büyük bileşen: %d düğüm (%%%.1f)' % (OK.sum(), 100 * OK.mean()))
kx = math.cos(math.radians(36.8))
ok_idx = np.nonzero(OK)[0]
tree = cKDTree(np.c_[lat_a[ok_idx], lon_a[ok_idx] * kx])


@numba.njit(cache=True)
def biriktir(sira, onc, indptr, indices, w, bk, bd):
    n = len(onc)
    km = np.zeros(n); vk = np.zeros(n); vd = np.zeros(n)
    for v in sira:
        p = onc[v]
        if p < 0:
            continue
        d = 0.0
        for e in range(indptr[p], indptr[p + 1]):
            if indices[e] == v:
                d = w[e]
                break
        km[v] = km[p] + d
        vk[v] = vk[p] + (d if (bk[p] and bk[v]) else 0.0)
        vd[v] = vd[p] + (d if (bd[p] and bd[v]) else 0.0)
    return km, vk, vd


def agac(kaynak, ters=False):
    """kaynak düğümden (ters=True ise kaynağa doğru) en hızlı yollar: km, kemer km, dağ km, dk (tüm düğümler)."""
    G, W = (ST, UT) if ters else (S, U)
    dist, onc = dijkstra(G, directed=True, indices=kaynak, return_predecessors=True)
    sira = np.argsort(dist, kind='stable')
    sira = sira[np.isfinite(dist[sira])]
    km, vk, vd = biriktir(sira, onc.astype(np.int64), W.indptr, W.indices, W.data, BK, BD)
    return km / 1000.0, vk / 1000.0, vd / 1000.0, dist / 60.0


def u16(x, carp):
    x = np.asarray(x, dtype=float) * carp
    x = np.where(np.isfinite(x), np.round(x), YOK)
    return np.clip(x, 0, YOK).astype(np.uint16)


# ---------------------------------------------------------------- kayıtlar
A = json.load(open(os.path.join(VERI, 'arama.json'), encoding='utf-8'))
KAY = A['kayitlar']  # [ad, tur, ilce, mahalle, lat, lon, mahalle_kaynagi, ek, ara]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from norm_tr import norm  # noqa: E402

# havalimanı kaydı
ap = [i for i, r in enumerate(KAY) if r[1] == 'Havalimanı' and 'antalya' in norm(r[0])]
if not ap:
    sys.exit('Antalya Havalimanı kaydı bulunamadı')
AP = ap[0]
KAY[AP][0] = 'Antalya Havalimanı (AYT)'
log('kayıt sayısı %d, havalimanı kaydı %d' % (len(KAY), AP))

P = np.array([[r[4], r[5] * kx] for r in KAY])
dd, ii = tree.query(P)
SNAP = ok_idx[ii]
SNAP_M = dd * 111000.0

# havalimanı ↔ her kayıt (iki yön ortalaması)
f = agac(SNAP[AP]); b = agac(SNAP[AP], ters=True)
ap_km = (f[0][SNAP] + b[0][SNAP]) / 2  # havalimanı mesafeleri tarifeyle aynı ölçüde: yola yakalanan noktalar arası
ap_vk = (f[1][SNAP] + b[1][SNAP]) / 2
ap_vd = (f[2][SNAP] + b[2][SNAP]) / 2
ap_dk = (f[3][SNAP] + b[3][SNAP]) / 2
log('havalimanı ağacı tamam')

# çapalar: kayıtların yoğunluğuna göre K nokta
np.random.seed(7)
cent, _ = kmeans2(P, K, minit='++', seed=7)
_, ci = tree.query(cent)
CAPA = np.unique(ok_idx[ci])
K = len(CAPA)
ctree = cKDTree(np.c_[lat_a[CAPA], lon_a[CAPA] * kx])
_, CK = ctree.query(P, k=3)       # her kaydın en yakın 3 çapası (site en kısa birleşimi seçer)
log('çapa sayısı %d' % K)

M = np.full((K, K, 4), YOK, dtype=np.uint16)
OFF = np.full((len(KAY), 3, 4), YOK, dtype=np.uint16)
uyeler = [[] for _ in range(K)]
for r in range(len(KAY)):
    for sl in range(3):
        uyeler[CK[r, sl]].append((r, sl))
uyeler = [np.array(x, dtype=np.int64).reshape(-1, 2) for x in uyeler]


def is_capa(c):
    km, vk, vd, dk = agac(CAPA[c])
    satir = np.stack([u16(km[CAPA], 10), u16(vk[CAPA], 10), u16(vd[CAPA], 10), u16(dk[CAPA], 1)], axis=1)
    u = uyeler[c][:, 0]
    off = np.stack([u16(km[SNAP[u]] + SNAP_M[u] / 1000.0, 10), u16(vk[SNAP[u]], 10), u16(vd[SNAP[u]], 10), u16(dk[SNAP[u]], 1)], axis=1)
    return c, satir, off


with Pool(int(os.environ.get('HARITA_ISCI', os.cpu_count() or 2))) as pool:
    for n, (c, satir, off) in enumerate(pool.imap_unordered(is_capa, range(K), chunksize=4)):
        M[c] = satir
        OFF[uyeler[c][:, 0], uyeler[c][:, 1]] = off
        if n % 100 == 0:
            log('çapa %d/%d' % (n, K))
log('matris tamam')

# ---------------------------------------------------------------- yaz
REC = np.zeros((len(KAY), 20), dtype=np.uint16)
REC[:, 0:3] = CK
REC[:, 3:15] = OFF.reshape(len(KAY), 12)
REC[:, 15] = u16(ap_km, 10); REC[:, 16] = u16(ap_vk, 10); REC[:, 17] = u16(ap_vd, 10); REC[:, 18] = u16(ap_dk, 1)
REC[:, 19] = u16(SNAP_M, 1)
REC.astype('<u2').tofile(os.path.join(CIKTI, 'nokta.bin'))
M.astype('<u2').tofile(os.path.join(CIKTI, 'matris.bin'))

with open(os.path.join(CIKTI, 'ara.tsv'), 'wb') as fa, open(os.path.join(CIKTI, 'ara.idx'), 'wb') as fi:
    for i, r in enumerate(KAY):
        fi.write(struct.pack('<I', fa.tell()))
        temiz = lambda s: str(s or '').replace('\t', ' ').replace('\n', ' ').replace('\r', ' ').strip()
        sev = 'bolge' if r[1] in BOLGE_TUR else 'tam'
        satir = '\t'.join([str(i), temiz(r[0]), temiz(r[1]), temiz(r[2]), temiz(r[3]), '%.6f' % r[4], '%.6f' % r[5], sev,
                           (norm(r[0]) + ' ' + (r[9] if len(r) > 9 else '')).strip(),       # otel_ek.py: diğer adlar
                           (norm('%s %s' % (r[3], r[2])) + ' ' + (r[10] if len(r) > 10 else '')).strip()]) + '\n'
        fa.write(satir.encode('utf-8'))


def sha(p):
    h = hashlib.sha256()
    with open(p, 'rb') as fh:
        for blk in iter(lambda: fh.read(1 << 20), b''):
            h.update(blk)
    return h.hexdigest()


meta = {'surum': 3, 'nokta_alan': 20, 'tarih': time.strftime('%Y-%m-%d'), 'kaynak': os.path.basename(PBF), 'kayit': len(KAY), 'capa': K,
        'havalimani': AP, 'lisans': '© OpenStreetMap katkıda bulunanları, ODbL 1.0', 'dosyalar': {}}
for fn in ('ara.tsv', 'ara.idx', 'nokta.bin', 'matris.bin'):
    p = os.path.join(CIKTI, fn)
    meta['dosyalar'][fn] = {'boyut': os.path.getsize(p), 'sha256': sha(p)}
json.dump(meta, open(os.path.join(CIKTI, 'meta.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
log('bitti:', {k: v['boyut'] for k, v in meta['dosyalar'].items()})
