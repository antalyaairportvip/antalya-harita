# 3. TUR (2026-12-14) — derleyiciye uygulanacak (şablon + data.js)
Canlı sitede elle (zip ile) düzeltildi; derleyici aynı değişikliği yapmazsa bir sonraki derlemede ESKİYE DÖNER. Kurallar: başlık ≤60, açıklama ≤160 karakter (title, meta description, og:title, og:description aynı olsun).
- Bölge sayfası açıklama şablonu: TR "...ödeme araçta." (eski: "ödeme araçta sürücüye."); EN "...pay in the car." (eski: "pay the driver in the car.").
- EN/DE/RU "şehir merkezi" sayfaları: EN title "Antalya Airport to City Centre Transfer – Private VIP"; DE "Transfer Flughafen Antalya – Stadtzentrum | Privat & VIP"; RU "Трансфер аэропорт Анталья – Центр города | VIP".
- EN bölge başlığı >60 olursa " – Private VIP Transfer" → " – Private VIP".
- İletişim sayfaları (TR/EN/DE/RU) açıklaması: "...<WhatsApp>, info@antalyaairportvip.com. Adinden Turizm, TÜRSAB No 13848. <Transfer için bize yazın>." (≤160).
- Ayrıntılı 56 sayfalık liste: bilgi/seo-denetim-2026-12-14.md

# Site SEO düzeltme talimatı (siteyi kuran Claude çalışması / geliştirici için)
Site derleme sistemiyle üretiliyor; değişiklikler DERLEYİCİDE (şablon + data.js) yapılmalı, üretilen .html dosyalarında değil.
Kullanım: "2. TUR" bölümünün tamamını siteyi kuran Claude sohbetine yapıştırın ve "bunları uygula" deyin.

# 2. TUR (denetim 2026-12-12, canlı site 216 adres)
1. turdaki işlerin hepsi YAPILMIŞ ✔ (EN/DE/RU adresleri + hreflang, breadcrumb, TravelAgency schema, ana sayfa SSS, AVIF/WebP görseller, alt metinler, font). Lighthouse mobil: Hız 99, Erişilebilirlik 100, En İyi Uygulamalar 100, SEO 100. Bot koruması artık engellemiyor.
Kalan işler:

## A. Arama motoru doğrulama etiketleri (ÇOK ÖNEMLİ — site henüz hiçbir arama dizininde yok)
Yönetim paneline, her sayfanın <head>'ine eklenecek 3 doğrulama etiketi için alan açın (kullanıcı kodları Search Console / Bing / Yandex'ten alıp yapıştıracak):
```html
<meta name="google-site-verification" content="GOOGLE_KODU">
<meta name="msvalidate.01" content="BING_KODU">
<meta name="yandex-verification" content="YANDEX_KODU">
```
(Google için DNS doğrulaması yapılırsa ilk etikete gerek kalmaz.)

## B. IndexNow (Bing + Yandex'e yeni/değişen sayfaları anında bildirme, ücretsiz)
- Rastgele 32 karakterlik bir anahtar üretin, `https://antalyaairportvip.com/<ANAHTAR>.txt` dosyasına sadece anahtarı yazın.
- Her derlemeden sonra değişen adresleri gönderin:
  `POST https://api.indexnow.org/indexnow` gövde: {"host":"antalyaairportvip.com","key":"<ANAHTAR>","keyLocation":"https://antalyaairportvip.com/<ANAHTAR>.txt","urlList":[...]}
- Sitemap lastmod yalnızca gerçekten değişen sayfada güncellensin (şu an hepsi derleme tarihi).

## C. Ana sayfa başlık ve açıklamaları uzun (Google keser)
| Sayfa | Şu an | Öneri (≤60 / ≤160) |
|---|---|---|
| / (TR) | 69 kr | "Antalya Havalimanı VIP Transfer – Otel Transferi \| AYT" |
| /en/ | 75 kr | "Antalya Airport Transfer – Private VIP Hotel Transfers" |
| /de/ | 76 kr | "Flughafentransfer Antalya – Privater VIP Hoteltransfer" |
| /ru/ | 74 kr | "Трансфер из аэропорта Анталии – VIP трансфер в отель" |
| /en/antalya-airport-city-centre-transfer.html, /de/flughafen-antalya-stadtzentrum-transfer.html | >65 kr | aynı kalıpla kısalt |
Açıklamalar (4 ana sayfa + 2 şehir merkezi sayfası) 172–200 karakter → 150–158'e indirin. Örnek TR: "Antalya Havalimanı'ndan otelinize özel Mercedes Vito ile VIP transfer. Araç başı net fiyat, isimle karşılama, ödeme araçta. TÜRSAB 13848. 7/24."

## D. Firma schema (TravelAgency) küçük ekler
- "logo": "https://antalyaairportvip.com/<gerçek logo dosyası>.png" (yeni taçlı logo; kare, en az 112x112)
- sameAs'e ekleyin: "https://t.me/Antalyaairportvip"; Google İşletme Profili ve Tripadvisor onaylanınca onların adresleri de.
- İşletme Profili onaylanınca: "hasMap": "<Google Haritalar linki>".

## E. Rehber (blog) bölümü
Hazır yazılar depoda `seo/blog/` (TR/EN/DE/RU). Talimat `seo/blog/README.md`:
- /rehber/, /en/guide/, /de/ratgeber/, /ru/gid/ bölümleri; her yazı hreflang ile 4 dile bağlı, sitemap'e ekli.
- Ana sayfa alt kısmına ve ilgili bölge sayfalarına "Rehber" linkleri.

## F. Bölge sayfası benzerliği
1. turda %75–78 idi, şimdi %39–54 (iyi). Belek, Side, Kemer, Alanya, Lara, Kundu, Konyaaltı gibi en çok aranan 10 bölgeye 150 kelime daha özgün metin (otel bölgeleri, plaj, sezon trafiği, yol üstü durak) eklenirse bu sayfalar daha hızlı yükselir.

## G. Yorumlar (İşletme Profili açılınca)
Gerçek Google/Tripadvisor yorumlarından izinli 3–6 tanesini göster; AggregateRating'i SADECE sitedeki gerçek yorumlara göre ekle.

## H. Küçük
- Bölge sayfalarında "render-blocking" CSS: kritik CSS'i satır içine al, kalanını ertele (puan zaten 99, acil değil).
- JS küçültme (minify).

## I. DÖNÜŞÜM — Avrupalı müşteri siteye gelince rezervasyon yapsın (denetim 2026-12-12)
Mevcut iyi yanlar ✔: anlık fiyat hesaplama, araç seçimi, uçuş no, gidiş-dönüş, bebek koltuğu, e-postaya PDF voucher, TÜRSAB.
Eksikler (önem sırasıyla):
1. **Fiyat sadece TL** (EN/DE/RU sayfalarında da). Avrupalı € / £ ile düşünür, TL rakamı (1.800 TL) ona "pahalı mı ucuz mu" bilgisini vermez; rakiplerin hepsi € gösteriyor. → Para birimi seçici (EUR / GBP / TRY; RU sayfasında EUR/RUB/TRY). EN/DE varsayılan EUR, İngiltere ziyaretçisinde GBP. Hangi € fiyatların kullanılacağı KULLANICI KARARI (sabit € fiyat listesi mi, günlük kurla TL'den çevrilip yuvarlanmış mı) — `bilgi/yapilacaklar.md` SORU maddesine bakın. Schema Offer'a da EUR fiyatı ekleyin.
2. **Rezervasyon WhatsApp'a bağlı.** WhatsApp açılmazsa / müşteri "Gönder"e basmazsa rezervasyon kaybolur. → Form gönderilince rezervasyon ÖNCE sunucuya kaydedilsin (rezervasyon.php), müşteriye anında e-posta onayı + voucher gitsin, firmaya bildirim düşsün; WhatsApp sadece ek kanal olsun ("WhatsApp'sız rezervasyonu tamamla" düğmesi). Teşekkür sayfası ayrı adreste olsun (/en/thank-you.html) → Google Ads dönüşüm takibi için gerekli.
3. **Ödeme bilgisi belirsiz:** "pay the driver" yazıyor ama hangi para birimi? Avrupalı "€ nakit / kart kabul ediliyor mu" diye sorar. → Kullanıcının onayına göre "Ödeme: araçta €, £, ₺ nakit veya kart" satırı (SORULACAK).
4. **Güven bloğu** formun hemen üstünde: "Ücretsiz iptal", "Uçuşunuz takip edilir, rötarda ücretsiz bekleme", "İsim tabelasıyla karşılama", "Ön ödeme yok", "TÜRSAB 13848", gerçek araç fotoğrafı, (yorumlar gelince) Google puanı.
5. **Form çok uzun görünüyor** (6 yolcu adı + ekstralar ilk ekranda). → Adım adım: 1) nereden-nereye-tarih-kişi → fiyat görünür, 2) iletişim + uçuş, 3) ekstralar (kapalı açılır bölüm). Mobilde daha çok rezervasyon getirir.
6. **İptal kuralı süresi** (ör. 24 saat öncesine kadar ücretsiz) net yazılsın — kullanıcıdan cevap bekleniyor.
7. Her sayfada sabit (sticky) alt çubuk mobilde: "Fiyat al / Book now" + WhatsApp.
8. Dil seçici + Lehçe (PL) ve Hollandaca (NL) sürümleri: `bilgi/avrupa-pazari.md`'deki öneriye göre.

## J. Otel sayfaları (en hızlı kazanılan "uzun kuyruk" aramalar)
Avrupalı çoğunlukla otelinin adıyla arar: "Antalya airport to Rixos Premium Belek", "Transfer Flughafen Antalya Maxx Royal". Bölge sayfalarında otel listesi var ama ayrı sayfa yok.
- En bilinen 40 otel için 4 dilde ayrı sayfa: /en/antalya-airport-to-<otel-slug>-transfer.html vb. Her sayfada: otelin bölgesi, havalimanına km/dk (sitenin harita verisinden gerçek hesap), o otele ait fiyat, otelin bölge sayfasına link, 3–4 otel-özel soru (otel girişinde nereden alınırım, gece varış). "Resmi bağlantımız yoktur" notu korunsun.
- 40'tan fazlasını AÇMAYIN (ince içerik riski); performansa göre genişletin.

---
# 1. TUR (2026-12-11) — TAMAMLANDI ✔ (kayıt için duruyor)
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
