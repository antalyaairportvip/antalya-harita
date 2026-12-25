# Antalya harita verisi

antalyaairportvip.com rezervasyon formundaki adres araması ve km'ye göre fiyat hesabı için Antalya harita verisi.

- **Kaynak:** OpenStreetMap (Geofabrik Türkiye özeti, Antalya ili ve çevresi).
- **Lisans:** Veri © OpenStreetMap katkıda bulunanları, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/). Betikler bu depoda açıktır.
- **Güncelleme:** `.github/workflows/harita.yml` her ayın 1'inde çalışır: veriyi indirir, `betik/` içindeki betiklerle arama listesini ve yol mesafelerini hazırlar, `betik/dogrula.py` ile kontrol eder ve `veri` dalına koyar. Site yeni sürümü kendisi indirir, boyut ve sha256 ile doğrular; sorun olursa eski veriyle çalışmaya devam eder.

- **Oteller:** `betik/otel_ek.py` otellere arama kolaylığı ekler ("otel/hotel", bölge adı, haritadaki eski adlar) ve `betik/oteller.json` içindeki elle doğrulanmış listeyi uygular: güncel / eski adlar ve haritada olmayan oteller. Yeni otel ya da ad değişikliği bu dosyaya yazılır.

`veri` dalındaki dosyalar: `ara.tsv` (yerler), `ara.idx`, `nokta.bin` (havalimanına ve en yakın çapalara yol mesafeleri), `matris.bin` (çapalar arası yol mesafeleri), `meta.json` (tarih, boyutlar, sha256).

Bu depoda gizli bilgi (şifre, anahtar) bulunmaz.
