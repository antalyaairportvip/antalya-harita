# Site SEO düzeltme talimatı (siteyi kuran Claude çalışması / geliştirici için)
Hazırlayan: SEO denetimi 2026-12-11 (bilgi/seo.md). Site derleme sistemiyle üretiliyor; değişiklikler DERLEYİCİDE (şablon + data.js) yapılmalı, üretilen .html dosyalarında değil.
Kullanım: Bu dosyanın tamamını siteyi kuran Claude sohbetine yapıştırın ve "bunları uygula" deyin.

## 1. Dil sürümleri (EN/DE/RU) — EN ÖNEMLİSİ
Şu an dil sadece JS ile değişiyor (assets/data.js → T sözlüğü, localStorage "lg2"). Google yalnızca Türkçeyi görüyor.
Yapılacak: derleme sırasında her sayfanın 4 dil sürümünü ayrı dosya olarak üret; metin HTML'in içinde hazır yazılı olsun (JS'e bırakma).
- Türkçe: mevcut adresler (/, /antalya-havalimani-belek-transfer.html …)
- İngilizce: /en/ , /en/antalya-airport-belek-transfer.html
- Almanca: /de/ , /de/flughafen-antalya-belek-transfer.html
- Rusça: /ru/ , /ru/transfer-aeroport-antalya-belek.html
- Her sürümde: <html lang="en|de|ru">, kendi canonical'ı, og:locale (en_GB, de_DE, ru_RU)
- Dil düğmeleri (TR/EN/DE/RU) aynı sayfanın diğer dil ADRESİNE link versin (<a href>), JS ile metin değiştirmesin.
- Tarayıcı dili ile otomatik YÖNLENDİRME YAPMA (Googlebot'u şaşırtır); en fazla "English version" önerisi göster.

Her sayfanın <head>'ine (4 dilde de aynı blok):
```html
<link rel="alternate" hreflang="tr" href="https://antalyaairportvip.com/antalya-havalimani-belek-transfer.html">
<link rel="alternate" hreflang="en" href="https://antalyaairportvip.com/en/antalya-airport-belek-transfer.html">
<link rel="alternate" hreflang="de" href="https://antalyaairportvip.com/de/flughafen-antalya-belek-transfer.html">
<link rel="alternate" hreflang="ru" href="https://antalyaairportvip.com/ru/transfer-aeroport-antalya-belek.html">
<link rel="alternate" hreflang="x-default" href="https://antalyaairportvip.com/en/antalya-airport-belek-transfer.html">
```
sitemap.xml: dil adreslerini ekle (xhtml:link alternate ile veya ayrı satır), lastmod derleme tarihi olsun.

Başlık/açıklama kalıpları (bölge sayfaları; {B}=bölge adı, {km}, {dk}, fiyatlar TL):
- EN title: Antalya Airport to {B} Transfer – Private VIP Transfer
  EN desc: Private VIP transfer from Antalya Airport (AYT) to {B}: ≈{km} km, ≈{dk} min. Fixed net price per vehicle, meet & greet, pay the driver in the car. TÜRSAB 13848.
- DE title: Transfer Flughafen Antalya – {B} | Privat & VIP
  DE desc: Privater VIP-Transfer vom Flughafen Antalya (AYT) nach {B}: ≈{km} km, ≈{dk} Min. Festpreis pro Fahrzeug, Abholung mit Namensschild, Zahlung beim Fahrer.
- RU title: Трансфер аэропорт Анталья – {B} | Индивидуальный VIP
  RU desc: Индивидуальный VIP трансфер из аэропорта Анталии в {B}: ≈{km} км, ≈{dk} мин. Фиксированная цена за автомобиль, встреча с табличкой, оплата водителю.
Ana sayfa:
- EN: "Antalya Airport Transfer – Private VIP Hotel Transfer | Antalya Airport VIP"
- DE: "Flughafentransfer Antalya – Privater VIP Hoteltransfer | Antalya Airport VIP"
- RU: "Трансфер из аэропорта Анталии – VIP трансфер в отель | Antalya Airport VIP"
Rusça bölge adları: Белек, Кемер, Сиде, Аланья, Лара, Кунду, Коньяалты, Манавгат, Махмутлар, Бельдиби, Гёйнюк, Кириш, Чамьюва, Текирова, Чолаклы, Кызылагач, Кызылот, Окурджалар, Авсаллар, Тюрклер, Конаклы, Каш, Калкан, Олимпос, Чиралы, Финике, Демре.
Not: Çeviriler makine kokmasın; DE ve RU metinleri bir kez ana dili konuşan birine okutmak iyi olur.

## 2. BreadcrumbList hatası (49 bölge sayfası)
Şu an: 3. öğe "item": "https://antalyaairportvip.com/" (ana sayfa) — YANLIŞ. 1. öğe /index.html.
Doğrusu:
```json
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
 {"@type":"ListItem","position":1,"name":"Anasayfa","item":"https://antalyaairportvip.com/"},
 {"@type":"ListItem","position":2,"name":"Popüler Transferler","item":"https://antalyaairportvip.com/populer-transferler.html"},
 {"@type":"ListItem","position":3,"name":"Belek","item":"https://antalyaairportvip.com/antalya-havalimani-belek-transfer.html"}]}
```
Ayrıca sitedeki "Anasayfa" linkleri index.html yerine "/" göstersin.

## 3. TravelAgency schema'yı tamamla (index.html)
```json
{"@context":"https://schema.org","@type":"TravelAgency","@id":"https://antalyaairportvip.com/#firma",
 "name":"Antalya Airport VIP","alternateName":"Adinden Turizm","url":"https://antalyaairportvip.com/",
 "logo":"https://antalyaairportvip.com/img/logo.png","image":"https://antalyaairportvip.com/img/slide-1.jpg",
 "telephone":"+905433442072","identifier":"TÜRSAB No: 13848","priceRange":"₺₺",
 "address":{"@type":"PostalAddress","addressLocality":"Antalya","addressCountry":"TR"},
 "areaServed":{"@type":"AdministrativeArea","name":"Antalya"},
 "availableLanguage":["tr","en","de","ru"],
 "openingHoursSpecification":{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],"opens":"00:00","closes":"23:59"},
 "sameAs":["https://www.instagram.com/antalyaairportv.i.p/","https://www.facebook.com/antalyaairportviptranfer/","https://t.me/Antalyaairportvip"]}
```
(Açık adres varsa streetAddress ekleyin; logo dosya adını sitedeki gerçek logoyla değiştirin. Bölge sayfalarındaki Service.provider bu @id'ye bağlansın.)

## 4. Ana sayfaya SSS (FAQPage) — 6–8 soru
Öneri soruları (cevaplar sadece onaylı bilgilerle, bilgi/onaylar.md):
- Fiyat kişi başı mı araç başı mı? (araç başı)
- Ödemeyi ne zaman yaparım? (araçta sürücüye)
- Uçağım rötar yaparsa? (ücretsiz bekleme)
- Havalimanında nasıl karşılanırım? (isimle tabela, ücretsiz)
- Bebek koltuğu var mı? (ilk koltuk ücretsiz)
- İptal edersem? (iptal-iade sayfasındaki kurala göre)
- Kaç kişiye kadar araç var? (Vito 1–6, Sprinter 7–11, midibüs 12–20)
- Hangi dillerde hizmet? (sürücüler TR/EN)

## 5. Bölge sayfalarını farklılaştır (%75 benzerlik)
- Her bölgeye 150–250 kelime ÖZGÜN metin: bölgenin karakteri, plajlar, yol üstü yerler (Belek→Aspendos, Side→Apollon Tapınağı/Manavgat Şelalesi, Kemer→Phaselis/Tahtalı teleferik, Alanya→kale/Damlataş), sezon trafiği, gece varış notu.
- "Ek seçenekler" (bira, Red Bull, çiçek, şampanya listesi) ve uzun form metnini sayfa altına al ya da tek bir ortak rezervasyon bölümüne indir; ilk ekranda bölgeye özel metin olsun.

## 6. Küçük düzeltmeler
- Slayt resimlerinde (data-src olanlar) alt metni doldur: "Antalya Havalimanı VIP transfer – Mercedes Vito iç mekân" vb.
- Google Fonts: <link rel="preload" … onload> ve ayrıca <link rel="stylesheet"> ikisi birden var → yalnız birini bırak (veya fontları siteye yükleyip font-display:swap).
- Ana sayfadaki tanıtım resimleri (class="promo") JPG olarak yükleniyor: img/gunluk-turlar.jpg 490 KB, img/turlar-liste.jpg 373 KB, img/karsilama.jpg 319 KB → WebP + srcset (400/800/1200) + loading="lazy" yap; slide-2…6.jpg (150–190 KB) de WebP sürümlerini kullansın. Kırık link/resim: yok (148 dosya kontrol edildi).
- populer-transferler.html başlığı: "Antalya Havalimanı Transfer Fiyatları 2026 – Tüm Bölgeler".
- Sitemap lastmod'u gerçek değişiklik tarihine bağla.

## 7. Hosting / bot koruması
LiteSpeed "One moment, please…" (reCAPTCHA/anti-bot) ekranı hızlı isteklerde açılıyor. LiteSpeed/cPanel ayarında doğrulanmış arama motoru botlarının (Googlebot, Bingbot, YandexBot) muaf olduğundan emin olun; Search Console → Ayarlar → Tarama istatistikleri'nde hata oranına bakın.

## 8. Yorumlar
Google İşletme Profili açıldıktan sonra gelen gerçek yorumlardan izinli 3–6 tanesini sitede göster. AggregateRating schema'yı SADECE sitedeki gerçek yorumlara dayanarak ekleyin (uydurma puan Google cezası getirir).
