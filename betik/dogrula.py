# -*- coding: utf-8 -*-
"""Hazırlanan site verisini yayınlamadan önce kontrol eder: dosya boyutları, sha256, kayıt sayısı ve
bilinen yerlerin havalimanına uzaklığı. Bir sorun varsa hata koduyla çıkar (bozuk veri siteye gönderilmez)."""
import sys, os, json, hashlib, struct
D = sys.argv[1]
m = json.load(open(os.path.join(D, "meta.json"), encoding="utf-8"))
hata = []
for f, b in m["dosyalar"].items():
    p = os.path.join(D, f)
    if not os.path.exists(p): hata.append("eksik: " + f); continue
    if os.path.getsize(p) != b["boyut"]: hata.append("boyut: " + f)
    if hashlib.sha256(open(p, "rb").read()).hexdigest() != b["sha256"]: hata.append("sha256: " + f)
n, k, alan = m["kayit"], m["capa"], m["nokta_alan"]
if n < 20000: hata.append("kayıt sayısı az: %d" % n)
if os.path.getsize(os.path.join(D, "nokta.bin")) != n * alan * 2: hata.append("nokta.bin yapısı")
if os.path.getsize(os.path.join(D, "ara.idx")) != n * 4: hata.append("ara.idx yapısı")
if os.path.getsize(os.path.join(D, "matris.bin")) != k * k * 8: hata.append("matris.bin yapısı")
# bilinen yerler: (ad, tür, ilçe) → havalimanına beklenen km aralığı
BEKLENEN = [("Lara", "Mevki", "Muratpaşa", 8, 22), ("Belek", "Semt", "Serik", 25, 45), ("Kemer", "İlçe merkezi / kasaba", "Kemer", 50, 72),
            ("Side", "Köy", "Manavgat", 58, 80), ("Alanya", "İlçe merkezi / kasaba", "Alanya", 115, 140), ("Kaş", "İlçe merkezi / kasaba", "Kaş", 185, 225)]
bul = {}
for satir in open(os.path.join(D, "ara.tsv"), encoding="utf-8"):
    p = satir.rstrip("\n").split("\t")
    key = (p[1], p[2], p[3])
    if key not in bul: bul[key] = int(p[0])
nb = open(os.path.join(D, "nokta.bin"), "rb").read()
for ad, tur, ilce, a, b in BEKLENEN:
    i = bul.get((ad, tur, ilce))
    if i is None: hata.append("bulunamadı: " + ad); continue
    v = struct.unpack_from("<%dH" % alan, nb, i * alan * 2)
    km = v[15] / 10.0
    print("%-8s %6.1f km" % (ad, km))
    if not (a <= km <= b): hata.append("%s mesafesi beklenmedik: %.1f km" % (ad, km))
# otel_ek.py: güncel adlar aranınca bulunuyor mu, elle eklenen otellerin mesafesi komşularıyla uyumlu mu
from norm_tr import norm
KONAK = {"Otel", "Tatil köyü", "Apart", "Pansiyon", "Hostel", "Motel", "Bungalov"}
kayit = [s.rstrip("\n").split("\t") for s in open(os.path.join(D, "ara.tsv"), encoding="utf-8")]
otel = [p for p in kayit if p[2] in KONAK]
def ara(q): return [p for p in otel if all(any(w.startswith(t) for w in (p[8] + " " + p[9]).split()) for t in norm(q).split())]
for q in ("titanic deluxe", "titanik", "titanic mardan palace", "mardan palace hotel", "ela excellence", "aska lara", "nickelodeon", "maxx royal hotel"):
    if not ara(q): hata.append("aramada yok: " + q)
def ap_km(i): return struct.unpack_from("<%dH" % alan, nb, int(i) * alan * 2)[15] / 10.0
for y in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "oteller.json"), encoding="utf-8"))["yeni"]:
    for p in otel:
        if p[1] != y["ad"] or abs(float(p[5]) - y["lat"]) > 1e-5 or abs(float(p[6]) - y["lon"]) > 1e-5: continue
        kom = sorted((((float(q[5]) - y["lat"]) * 111) ** 2 + ((float(q[6]) - y["lon"]) * 89) ** 2, ap_km(q[0])) for q in otel if q is not p)[:5]
        orta = sorted(k for _, k in kom)[2]
        if abs(ap_km(p[0]) - orta) > max(4.0, orta * 0.12): print("DİKKAT mesafe komşulardan farklı:", y["ad"], ap_km(p[0]), "km, komşular", orta)
if str(m.get("havalimani", "")) == "" : hata.append("havalimanı yok")
if hata:
    print("HATA:", "; ".join(hata)); sys.exit(1)
print("Veri doğrulandı: %d yer, %d çapa, tarih %s" % (n, k, m["tarih"]))
