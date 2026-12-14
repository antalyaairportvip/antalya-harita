# Site teknik bilgileri (antalyaairportvip.com)
Son güncelleme: 2026-12-14

## Nasıl çalışıyoruz
- Kullanıcı tabletten çalışır; siteyi hosting panelinde (Dosya Yöneticisi → public_html) zip açarak veya kopyala-yapıştırla günceller. Bilgisayar yok.
- Sitenin kaynak kodu bu depoda YOK. Site bir yönetim paneli + derleyici ile üretiliyor (yonetim.php, harita.php, rezervasyon.php…). Elle düzeltilen sayfalar bir sonraki derlemede eskiye dönebilir → kalıcı düzeltme derleyicide yapılmalı (bkz. seo-site-duzeltme.md "3. TUR").
- Canlı sitenin son hali her zaman `https://antalyaairportvip.com/sitemap.xml` içindeki adreslerden çekilebilir (216 adres: TR + /en/ /de/ /ru/). Düzeltme zip'leri CANLI dosyadan üretilir, yalnızca değişen satırlar farklı olur.
- ZIP KURALI: zip içinde yalnızca sitede çalışacak dosyalar olur, public_html ile aynı klasör yapısında. Okubeni/talimat dosyası KOYMA; talimatlar sohbete yazılır. Hazır zip'ler `yukle/` klasöründe.

## Kimlikler ve bağlantılar
- Hosting: LiteSpeed. Güvenlik başlıkları (HSTS vb.) 2026-12-14 itibarıyla yok → .htaccess ile eklenecek (aşağıda).
- Search Console: alan (domain) özelliği bağlı; OpenRush aracından okunur. Dizin istekleri kullanıcı tarafından 2026-12-13'te yapıldı.
- GA4: ölçüm kimliği G-2TH6YSXYTF, mülk 567546874; /assets/app.js içinde yüklü, çerez onayı (consent mode, analytics_storage dahil) doğru. 2026-12-14'te kuruldu; onay vermeyen ziyaretçi görünmez (yasal ve doğru).
- Google Ads: AW-18615953880 (/assets/data.js), hesap 886-647-3133 (TRY) OpenRush'ta bağlı.
- Google İşletme Profili: onay bekliyor (2026-12-14). Onaylanınca schema sameAs/hasMap eklenecek.
- OpenRush web sitesi kimliği: 37586a4a-9ddc-4c37-bf18-03d574154de3

## robots.txt / sitemap (2026-12-14'te doğrulandı)
- robots.txt: her şeye izin; /rezervasyon.php /harita.php /yonetim.php /surucu.php /muhasebe.php /sofor.php kapalı; Sitemap tanımlı.
- sitemap.xml: 216 adres, hepsi 200 döner, canonical/hreflang doğru. llms.txt var.
- http→https, www→www'suz (301), /en → /en/ yönlendirmeleri doğru; 404 sayfası 404 döner.

## Eklenecek güvenlik başlıkları (.htaccess dosyasının EN SONUNA, önce yedek al)
```
<IfModule mod_headers.c>
Header always set Strict-Transport-Security "max-age=31536000"
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set X-Frame-Options "SAMEORIGIN"
Header always set Permissions-Policy "camera=(), microphone=()"
</IfModule>
```
Not: CSP bilerek eklenmedi (Google etiketlerini bozabilir). Eklendikten sonra siteyi ve rezervasyon formunu aç; sorun olursa yedeği geri koy. Sonra başlıkların geldiği `curl -I` ile kontrol edilir.

## Ana sayfa resimleri hakkında (2026-12-14 düzeltmesi)
Ana sayfadaki 6 "slide" görseli: ilk slayt LCP resmi (fetchpriority=high, eager kalmalı); 2–6 sitenin kendi JS'iyle zaten geç yükleniyor (data-src). Diğer resimlerin hepsinde loading="lazy" var. Yani "lazy ekle" işi YOK; dokunma.
