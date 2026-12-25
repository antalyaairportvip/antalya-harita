#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Konaklama yerlerinin formdaki aramada daha kolay bulunmasını sağlar. antalya_veri.py ile ag_matris.py arasında çalışır.

    python3 betik/otel_ek.py VERI_KLASORU        (arama.json dosyasını yerinde günceller)

1) Otel kayıtlarına görünmeyen arama kelimeleri ekler: "otel / hotel / resort", tatil bölgesinin adı (Lara, Kundu, Belek, Side...),
   haritadaki eski / diğer adlar (alt_name, old_name, name:en ...).
2) betik/oteller.json içindeki elle doğrulanmış listeyi uygular: güncel ad, eski adlar, haritada olmayan oteller.
Konumu bilinen kayıtların yeri değişmez; fiyat, koordinattan hesaplanmaya devam eder.
"""
import json, math, os, sys

BURASI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BURASI)
from norm_tr import norm  # noqa: E402

KONAK = {'Otel', 'Tatil köyü', 'Apart', 'Pansiyon', 'Hostel', 'Motel', 'Bungalov'}
ORTAK = ' and ve by antalya turkey turkiye'
GENEL = {'Otel': 'otel oteli hotel hotels resort resorts spa', 'Tatil köyü': 'otel oteli hotel hotels resort resorts spa', 'Apart': 'apart apartments otel hotel',
         'Pansiyon': 'pansiyon pension otel hotel', 'Hostel': 'hostel otel hotel', 'Motel': 'motel otel hotel', 'Bungalov': 'bungalov bungalow otel hotel'}
# mahalle (norm) → misafirlerin kullandığı tatil bölgesi adları
BOLGE = {'guzeloba mahalle': 'lara', 'kemeragzi mahalle': 'lara kundu', 'kundu mahalle': 'lara kundu', 'sirinyali mahalle': 'lara', 'fener mahalle': 'lara',
         'caglayan mahalle': 'lara', 'kadriye mahalle': 'belek', 'bogazkent mahalle': 'belek', 'belek mahalle': 'belek',
         'kumkoy': 'side', 'yali': 'side', 'selimiye': 'side', 'side': 'side', 'colakli': 'side', 'sorgun': 'side', 'kizilagac': 'side', 'kizilot': 'side',
         'evrenseki': 'side', 'gundogdu': 'side', 'kemer': 'side',
         'incebel': 'kalkan', 'ulugol': 'kalkan', 'akbel': 'kalkan', 'gelemis': 'patara'}
BOLGE_ILCE = {'kemer': {'Manavgat'}, 'yali': {'Manavgat'}, 'side': {'Manavgat'}, 'selimiye': {'Manavgat'}, 'kumkoy': {'Manavgat'}, 'sorgun': {'Manavgat'},
              'caglayan mahalle': {'Muratpaşa'}, 'fener mahalle': {'Muratpaşa'},
              'incebel': {'Kaş'}, 'ulugol': {'Kaş'}, 'akbel': {'Kaş'}, 'gelemis': {'Kaş'}}


def km(a, b, c, d):
    return math.hypot((a - c) * 111.0, (b - d) * 89.0)


def yazim(r, koy):
    """Aynı adın farklı yazılışları: "Queen's" = "queens", "deluxe" = "de luxe"."""
    for w in r[0].split():
        if any(c in w for c in "'’`´"):
            koy(r, w.translate({ord(c): None for c in "'’`´"}))
    n = norm(r[0])
    if 'deluxe' in n.split():
        koy(r, 'de luxe')
    if ' de luxe' in ' ' + n:
        koy(r, 'deluxe')


def uygula(kay, liste, diger=None):
    """kay: [ad, tur, ilce, mahalle, lat, lon, mahalle_kaynagi, ek, ara]; sonuna iki alan eklenir: 10. adla birlikte aranan diğer adlar,
    11. bölge alanında aranan genel kelimeler. Rapor döner."""
    rapor = {'kelime': 0, 'cift': 0, 'ad': 0, 'eklendi': 0, 'zaten_var': 0, 'bulunamadi': []}
    diger = diger or {}
    kon = [r for r in kay if r[1] in KONAK]
    elle = set()  # adı elle doğrulanan kayıtlar
    ek, es = {}, {}  # id(kayıt) → genel kelimeler / diğer adlar

    def koy(r, s):
        ek.setdefault(id(r), []).extend(norm(s).split())

    def adi(r, s):
        # adla ortak kelimesi varsa genel alana (sıralama bozulmaz); hiç ortak kelimesi yoksa adla birlikte aranan alana
        w = norm(s).split()
        (ek if set(w) & set(r[8].split()) else es).setdefault(id(r), []).extend(w)
        elle.add(id(r))

    for r in kon:
        m = norm(r[3])
        koy(r, GENEL[r[1]] + ORTAK)
        yazim(r, koy)
        if m in BOLGE and r[2] in BOLGE_ILCE.get(m, {r[2]}):
            koy(r, BOLGE[m])
        for a in diger.get('%s|%.5f|%.5f' % (norm(r[0]), r[4], r[5]), []):
            adi(r, a)
    # doğrulanmış ad düzeltmeleri: harita adı + konum birlikte tutmalı
    for d in liste.get('adlar', []):
        uy = [r for r in kon if norm(r[0]) in [norm(x) for x in d['harita']] and km(r[4], r[5], d['lat'], d['lon']) < d.get('km', 1.0)]
        guncel = [r for r in kon if norm(r[0]) == norm(d['ad']) and km(r[4], r[5], d['lat'], d['lon']) < 1.0]
        if not uy and not guncel:
            rapor['bulunamadi'].append(d['ad'])
        for r in {id(x): x for x in uy + guncel}.values():
            onceki = r[0]
            r[0] = d['ad']; r[8] = norm(d['ad'])
            for a in [onceki] + d.get('eski', []):
                adi(r, a)
            rapor['ad'] += 1
    # haritada olmayan oteller: aynı yerde aynı adlı kayıt varsa eklenmez (harita sonradan tamamlanmış olabilir)
    genel = set('otel oteli hotel hotels resort resorts spa and the de luxe deluxe by club beach'.split())
    for y in liste.get('yeni', []):
        oz = set(norm(y['ad']).split()) - genel
        var = [r for r in kon if km(r[4], r[5], y['lat'], y['lon']) < 1.0 and oz <= set(r[8].split()) | set(ek.get(id(r), [])) | set(es.get(id(r), []))]
        if var:
            rapor['zaten_var'] += 1
            for r in var:
                for a in [y['ad']] + y.get('eski', []):
                    adi(r, a)
            continue
        yk = min((r for r in kay if r[2]), key=lambda r: km(r[4], r[5], y['lat'], y['lon']))
        tur = y.get('tur', 'Otel')
        r = [y['ad'], tur, yk[2], yk[3], y['lat'], y['lon'], 'yakin', '', norm(y['ad'])]
        kay.append(r); kon.append(r)
        koy(r, GENEL[tur] + ORTAK); yazim(r, koy); m = norm(r[3])
        if m in BOLGE and r[2] in BOLGE_ILCE.get(m, {r[2]}):
            koy(r, BOLGE[m])
        for a in y.get('eski', []):
            adi(r, a)
        rapor['eklendi'] += 1
    # otelle aynı adı taşıyan başka yer (ör. "Titanic" adlı restoran) aramada otelin önüne geçmesin
    for d in liste.get('diger_yerler', []):
        for r in kay:
            if r[1] == d['tur'] and norm(r[0]) == norm(d['harita']) and km(r[4], r[5], d['lat'], d['lon']) < 1.0:
                r[0] = d['ad']; r[8] = norm(d['ad'])
    # ad düzeltmesinden sonra aynı otelin iki kaydı kaldıysa (300 m içinde aynı ad) biri yeter
    gor, sil = {}, set()
    for r in kon:
        if id(r) not in elle:
            continue
        es_kayit = gor.setdefault(norm(r[0]), [])
        if any(km(r[4], r[5], q[4], q[5]) < 0.3 for q in es_kayit):
            sil.add(id(r))
        else:
            es_kayit.append(r)
    kay[:] = [r for r in kay if id(r) not in sil]
    rapor['cift'] = len(sil)
    for r in kay:
        ad = set(r[8].split())
        a = [w for w in dict.fromkeys(es.get(id(r), [])) if w not in ad]
        yer = ad | set(a) | set(norm('%s %s' % (r[3], r[2])).split())
        e = [w for w in dict.fromkeys(ek.get(id(r), [])) if w not in yer]
        r[9:] = [' '.join(a), ' '.join(e)]
        rapor['kelime'] += bool(a or e)
    return rapor


if __name__ == '__main__':
    yol = os.path.join(sys.argv[1], 'arama.json')
    A = json.load(open(yol, encoding='utf-8'))
    dy = os.path.join(sys.argv[1], 'diger_adlar.json')
    diger = json.load(open(dy, encoding='utf-8')) if os.path.exists(dy) else {}
    liste = json.load(open(os.path.join(BURASI, 'oteller.json'), encoding='utf-8'))
    n = len(A['kayitlar'])
    rp = uygula(A['kayitlar'], liste, diger)
    A['alanlar'] = A['alanlar'][:9] + ['diger_adlar', 'genel_kelimeler']
    json.dump(A, open(yol, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('otel_ek: kayıt %d → %d | arama kelimesi eklenen %d | adı düzeltilen %d | yeni otel %d (haritada zaten olan %d) | çift kayıt silinen %d | eşleşmeyen: %s' % (
        n, len(A['kayitlar']), rp['kelime'], rp['ad'], rp['eklendi'], rp['zaten_var'], rp['cift'], ', '.join(rp['bulunamadi']) or 'yok'))
