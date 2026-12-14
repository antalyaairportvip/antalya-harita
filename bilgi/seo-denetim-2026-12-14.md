# SEO denetimi — 2026-12-14 (canlı site + Search Console + GA4)
Araçlar: OpenRush (audit_site, Search Console, GA4), 216 sitemap adresinin tamamı elle tarandı.

## Sonuç: teknik olarak sağlıklı
- 216/216 adres 200; canonical doğru; hreflang (tr/en/de/ru + x-default) doğru; tek H1; JSON-LD geçerli (TravelAgency, WebSite, FAQPage); resimlerde alt metin var; başlık/açıklama tekrarı yok; OpenRush on-page skoru 99.6.
- YANLIŞ ALARM: OpenRush /ru/o-nas.html için "98 kelime, içerik az" dedi; sayfa gerçekte 745 kelime (araç Kiril metni yanlış sayıyor). Düzeltme gerekmiyor.

## Asıl sorun: Google'da görünürlük (site 1 haftalık)
- Search Console son 3 ay: 8 tıklama, 141 gösterim, ort. sıra 57,6. Neredeyse hepsi ana sayfadan.
- "antalya airport vip" 7. sırada (2 tıklama); genel kelimeler ("vip transfer antalya") 70–110. sırada.
- www adresi hâlâ ayrı satırda (35 gösterim); yönlendirme doğru, zamanla düzelir.
- GA4 son 28 günde 1 oturum (GA4 2026-12-14'te kuruldu, normal).
- Yapılacak: dizin isteği (kullanıcı 2026-12-13'te yaptı), İşletme Profili onayı (bekliyor), dış bağlantılar/pazar yeri ilanları (bilgi/seo-siralama.md), 10 bölge sayfasına özgün metin (seo-site-duzeltme.md F).

## Düzeltilenler (zip: yukle/antalya-baslik-aciklama-duzeltme.zip, 2026-12-14)
56 sayfada başlık ≤60, açıklama ≤160 karaktere indirildi (title/description/og:title/og:description). Yalnızca <head> satırları değişti.
- Başlık kısaltılanlar: en city-centre (70→53), en titreyen-gol (63→54), en dosemealti (61→52), en cancellation-policy (61→52), de stadtzentrum (64→56), de stornierungsbedingungen (62→48), ru centr-goroda (62→46), tr hakkimizda (61→52).
- Açıklama kısaltılanlar: 4 iletişim sayfası (TR/EN/DE/RU), de/datenschutz, de/beliebte-transfers, ve 40+ bölge sayfası ("ödeme araçta sürücüye" → "ödeme araçta", "pay the driver in the car" → "pay in the car").
- Kullanıcı zip'i public_html'e açıp yükleyecek; yükleyince canlı kontrol edilecek (OpenRush audit_site + uzunluk taraması).

## Bekleyen
- .htaccess güvenlik başlıkları (site-teknik.md'deki blok) — kullanıcı HTC/hosting panelinden ekleyecek.
- Derleyiciye "3. TUR" notu (seo-site-duzeltme.md) yapıştırılmazsa bir sonraki derlemede kısaltmalar eskiye dönebilir.
