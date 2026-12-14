# SEO (Google'da üst sıralara çıkma)
Son tam denetim: 2026-12-11, CANLI site antalyaairportvip.com (54 sayfa) + 12 rakip sayfa açılarak.
Ajanlar: `.claude/agents/seo-*.md` · Akış: `.claude/skills/seo-analiz/SKILL.md` · Sitedeki düzeltme talimatı: `bilgi/seo-site-duzeltme.md`
Ağ: "antalya-harita" ortamında siteye ve rakiplere erişim var (kullanıcı izni 2026-12-11).

## Sitenin durumu (özet)
Site bir YÖNETİM PANELİ + DERLEME (build) sistemiyle üretiliyor (hosting: LiteSpeed, PHP: yonetim.php, harita.php, rezervasyon.php…).
Sayfalar elle düzeltilirse bir sonraki derlemede ESKİYE DÖNER → düzeltmeler sitenin kaynak kodunda (derleyicide) yapılmalı.
Kaynak kod bu depoda değil; siteyi kuran Claude çalışmasında / hosting'de. Talimat dosyası: `bilgi/seo-site-duzeltme.md`.

Zaten İYİ olanlar ✔
- Başlık "Antalya Havalimanı Transfer – VIP Otel Transfer | Antalya Airport VIP", iyi meta açıklama, canonical, Open Graph, robots.txt, sitemap.xml (54 adres)
- 49 bölge sayfası (antalya-havalimani-<bölge>-transfer.html): her birinde H1, km/süre, fiyat, otel listesi, görülecek yerler, SSS
- Schema: TravelAgency, Service+Offer (TRY), FAQPage, BreadcrumbList, ItemList, ContactPage
- Resimler WebP + srcset + tembel yükleme; Vito, Sprinter, midibüs kartları; TÜRSAB doğrulama görseli
- Hakkımızda, İletişim, İptal-İade, Gizlilik/KVKK sayfaları

## Bulunan HATA ve EKSİKLER (önem sırasıyla)
| # | Sorun | Önem | Kanıt |
|---|---|---|---|
| 1 | EN/DE/RU sadece JavaScript ile değişiyor (data.js içindeki T sözlüğü). Ayrı adres yok, hreflang yok → Google siteyi SADECE Türkçe biliyor. Yabancı turist aramalarında (antalya airport transfer, Flughafen Antalya Transfer, трансфер аэропорт Анталья) hiç çıkamazsınız. | ÇOK YÜKSEK | Tüm sayfalarda hreflang=0; rakiplerin hepsinde de/en/ru/tr + x-default var |
| 2 | Bölge sayfalarındaki "sayfa yolu" (BreadcrumbList) 3. adım ANA SAYFAYI gösteriyor (ör. "Belek" → https://antalyaairportvip.com/). 1. adım /index.html (canonical "/" ile çelişiyor). Google bu veriyi hatalı sayar. | YÜKSEK | 49 bölge sayfasının hepsi |
| 3 | Hosting'in bot koruması (LiteSpeed "One moment, please…") hızlı arka arkaya isteklerde sayfa yerine bekleme ekranı veriyor. Googlebot'a da verirse sayfalar dizinden düşer. | YÜKSEK (kontrol gerekli) | Denetimde 8 sayfa ilk istekte bu ekranı döndü |
| 4 | Bölge sayfaları birbirine %75–78 benzer (form, ek seçenekler, şablon metin). Google "ince/kopya içerik" sayabilir. Her bölgeye özgü metin az. | ORTA-YÜKSEK | Belek–Kemer %75, Belek–Serik %78 aynı |
| 5 | Müşteri yorumu / puan yok (sitede ve schema'da). Rakiplerde "Customer Reviews", "Was Reisende sagen", "Отзывы" bölümleri var. | ORTA | — |
| 6 | TravelAgency schema eksik: adres, logo, sameAs (Instagram, Facebook, Telegram), availableLanguage, priceRange, openingHours (7/24) yok. | ORTA | index.html JSON-LD |
| 7 | Ana sayfada "SSS" (FAQPage) yok; SSS sadece bölge sayfalarında. | ORTA | index.html |
| 8 | Blog / rehber yazısı yok (rakipler: "Antalya Airport VIP Transfer 2026 Guide", "Side transferi + Apollon Tapınağı"). | ORTA | — |
| 9 | Sitemap'te lastmod hepsi 2026-12-04, dil sürümleri yok; Search Console'a gönderilip gönderilmediği bilinmiyor. | DÜŞÜK-ORTA | sitemap.xml |
| 10 | Slayttaki 3 resimde alt metin boş (yer tutucu GIF). | DÜŞÜK | her sayfada 3 |
| 11 | Google Fonts iki kez yükleniyor (preload + stylesheet) → küçük hız kaybı. | DÜŞÜK | <head> |
| 12 | Ana sayfa tanıtım resimleri büyük JPG (490+373+319 KB) → mobilde yavaş. Kırık link yok (148 dosya kontrol edildi). | ORTA | img/*.jpg |
| 13 | Hızlı test (PageSpeed) bu ortamdan çalıştırılamadı (Google kota). Kullanıcı tablette pagespeed.web.dev'de bakabilir. | ? | — |

## Rakipler (sayfaları açılarak, 2026-12-11)
| Rakip | Başlık kalıbı | Diller (hreflang) | Schema | Not |
|---|---|---|---|---|
| kingsworldtransfer.com | "Antalya VIP Transfer from €60 \| Mercedes S-Class, BMW 7" | tr,en,de,ru,fr,es + x-default | TravelAgency, Service, FAQPage, Breadcrumb | Fiyat başlıkta; "VIP Transfer Prices 2026"; araç sınıfları; FAQ; 2.500 kelimelik rehber blog |
| rentotransfer.com | "Antalya VIP Transfers (2026) \| Luxury Vito & Private Chauffeur" | en | Breadcrumb, WebPage | "Why VIP instead of taxi", "Who should book" |
| suntransfers.com | "Transfer Flughafen Antalya (AYT) – Privattaxi…" / "Transfer from Antalya airport to Belek" | 12 dil | Product, Breadcrumb | "Meistgebuchte Strecken", yorumlar, SSS |
| daytrip.com | "Antalya Airport AYT to Belek Transfer \| Daytrip" | en,de,es,fr,pt | Product, TouristTrip | Yol üstü gezi durakları (Aspendos) |
| kiwitaxi.com | "Taxi & Transfer from Belek to Antalya" | 12 dil (ru dahil) | TaxiService, Product | "How to get from Belek to Antalya" (otobüs/taksi/transfer karşılaştırması), çocukla/evcil hayvanla transfer |
| sputnik8.com (RU) | "ВИП трансфер из аэропорта Анталии … цена $58, отзывы" | ru | Product, FAQPage | Başlıkta fiyat + "отзывы"; çok yorum |
| antalyatransfer.taxi | "Side Transferi 2026 \| Apollon Tapınağı ve Plajlar" | tr,en,de,ru | LocalBusiness, TaxiService | Bölge + gezi rehberi |
| vc.ru (RU makale) | "Трансфер из аэропорта Анталии … ТОП-10 сервисов" | — | Article | Rusça "en iyi 10 firma" listesi → listeye girilirse ziyaretçi + bağlantı |
| ulasimtransfer.com | açılamadı (Vercel güvenlik ekranı) | — | — | Arama sonuçlarına göre otel bazlı sayfalar |

Rakiplerde olup bizde olmayanlar: dil adresleri + hreflang, yorumlar, "taksi mi transfer mi" karşılaştırması, yıl içeren başlık ("2026"), başlıkta fiyat ("from €60"), rehber blog, yol üstü gezi önerileri.
Bizim avantajımız: 49 bölge sayfası (rakiplerin çoğundan fazla), TL net fiyat, TÜRSAB doğrulama, Sprinter/midibüs, ek seçenekler (çiçek, şampanya).

## Anahtar kelimeler
Öncelik: A = ana sayfa, B = bölge sayfası, C = SSS/blog.
| Dil | Kelime | Öncelik | Sayfa |
|---|---|---|---|
| TR | antalya havalimanı transfer, antalya havalimanı vip transfer | A | / (var ✔) |
| TR | antalya havalimanı <bölge> transfer | B | bölge sayfaları (var ✔) |
| TR | antalya havalimanı transfer fiyatları 2026 | A | /populer-transferler.html başlığına "Fiyatları 2026" |
| TR | antalya havalimanı taksi mi transfer mi, gece transfer, bebek koltuklu transfer | C | blog / SSS |
| EN | antalya airport transfer, antalya airport vip transfer, private transfer antalya airport | A | /en/ (YOK ✘) |
| EN | antalya airport to <belek/side/kemer/alanya/lara> | B | /en/antalya-airport-<bölge>-transfer.html (YOK ✘) |
| EN | how far is side/belek/alanya from antalya airport; antalya airport taxi price | C | /en/ SSS |
| DE | Antalya Flughafen Transfer, Privattransfer Flughafen Antalya | A | /de/ (YOK ✘) |
| DE | Transfer Flughafen Antalya nach Belek/Side/Alanya/Kemer | B | /de/… (YOK ✘) |
| RU | трансфер аэропорт Анталья, индивидуальный трансфер Анталья, VIP трансфер | A | /ru/ (YOK ✘) |
| RU | трансфер Анталья Кемер/Белек/Сиде/Аланья | B | /ru/… (YOK ✘) |
Zorluk: ana kelimelerde pazar yerleri güçlü; en hızlı kazanç B (bölge) kelimeleri. Türkçe bölge sayfaları hazır; EN/DE/RU bölge sayfaları açılınca rakiplerle doğrudan yarışılır.

## Yapılacaklar (sırayla)
SİTE KODUNDA (siteyi kuran çalışmada, talimat: `bilgi/seo-site-duzeltme.md`):
1. /en/, /de/, /ru/ dil sayfaları + hreflang + dil sitemap'i
2. Breadcrumb hatasını düzelt
3. TravelAgency schema'yı tamamla; ana sayfaya SSS
4. Bölge sayfalarına bölgeye özgü 150–250 kelime ek metin (sezon, plaj, yol üstü durak)
5. Slayt alt metinleri, font çift yükleme
6. Yorumlar bölümü (Google yorumlarından, izinle)
KULLANICI:
7. Google Search Console: site ekle, sitemap gönder, "Tarama istatistikleri"nde engellenen istek var mı bak
8. Hosting panelinde (LiteSpeed/reCAPTCHA) Googlebot'un engellenmediğinden emin ol
9. Google İşletme Profili + her transferden sonra yorum linki
10. Tripadvisor kaydı; vc.ru tipi Rusça "TOP-10" listelerine eklenme talebi
CLAUDE (içerik):
11. Ayda 2 blog yazısı (TR+EN+DE+RU): "Antalya Havalimanı'ndan Belek'e nasıl gidilir", "Taksi mi özel transfer mi" vb.
