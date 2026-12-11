# Instagram / Facebook paylaşımı
Kullanıcı kararı (2026-12-11): Reklamlar Claude aracılığıyla Instagram ve Facebook'ta HİKAYE ve REELS olarak paylaşılacak.
Her paylaşımdan önce kullanıcıya dosya + açıklama gösterilir, "paylaş" onayı alınmadan paylaşılmaz.

## Ücretsiz yol: Meta Graph API (resmi, ücretsiz)
Instagram Content Publishing API: Reels ve Hikaye (Story) paylaşabilir; Facebook Sayfası da Reels/Hikaye alır.
Gerekenler (kullanıcının yapacakları):
1. Instagram hesabı "Profesyonel" (İşletme/İçerik üreticisi) olmalı ve bir Facebook SAYFASINA bağlı olmalı.
2. developers.facebook.com'da ücretsiz bir uygulama + uzun süreli erişim anahtarı (token).
3. Anahtar sohbete YAZILMAZ: Claude'un açtığı güvenli formla graph.facebook.com için kaydedilir (request_credential).
Durum (2026-12-11): Madde 1 TAMAM — Instagram ve Facebook işletme hesapları birbirine bağlı.
Kullanıcı yetki verdi: Claude etiketleri + reklam metnini hazırlar, ONAY ister; onaydan sonra Meta'ya bağlanıp paylaşır.
Şifre İSTENMEZ, sohbete yazdırılmaz; sadece erişim anahtarı (token) güvenli formla kaydedilir.
Sıradaki: kullanıcı anahtarı alacak (adımlar aşağıda), sonra Claude: ayrı bir ortam (environment) önerir + request_credential(graph.facebook.com).

## Deneme 1 (2026-12-11, 18:14) — YARIDA KALDI
- developers.facebook.com geliştirici kaydı, "İletişim bilgileri" adımında takıldı:
  - Yeni açılan Gmail ile: "Şu anda bu değişikliği yapamazsınız" (Meta yeni/alışılmamış cihaz güvenliği).
  - Eski Gmail ile: "çok fazla deneme, daha sonra deneyin" / "E-posta gönderilemiyor".
- Sonraki denemede: en az 1–2 gün bekle, arka arkaya deneme yapma. Facebook hesabında ZATEN kayıtlı olan e-postayı seç
  (yeni e-posta ekleme) veya telefonla doğrula. Tabletle Facebook'u normal kullanmaya devam etmek "tanıdık cihaz" yapar.
- Kurulum bitene kadar: Claude dosya + açıklama + etiket hazırlar, kullanıcı Meta Business Suite uygulamasından paylaşır.

## Anahtar alma adımları (tabletten, tarayıcıda)
1. developers.facebook.com → Facebook hesabıyla giriş → "Uygulamalarım" → "Uygulama oluştur" → kullanım: "Diğer" → tür: "İşletme" → ad: Antalya Airport VIP Paylasim.
2. Araçlar → "Graph API Gezgini" → sağda uygulamayı seç → "Kullanıcı erişim anahtarı al".
3. İzinler: pages_show_list, pages_read_engagement, pages_manage_posts, instagram_basic, instagram_content_publish, business_management → "Generate Access Token" → Sayfa + Instagram hesabını seç, izin ver.
4. Anahtarı kopyala → developers.facebook.com/tools/debug/accesstoken → yapıştır → "Hata Ayıkla" → en altta "Erişim Anahtarını Uzat" → çıkan UZUN anahtarı kopyala (yaklaşık 60 gün geçerli; bitince yenilenir).
5. Claude'a "anahtar hazır" yaz → Claude güvenli kutuyu açar, anahtar oraya yapıştırılır.

## Teknik not
- Video Instagram'a herkese açık bir URL'den verilir: bitmiş mp4 Drive'a yüklenip "bağlantıya sahip herkes" yapılabilir (paylaşım sonrası kapatılır).
- Uygulama "Geliştirme" modunda kalabilir; yönetici kendi hesaplarına paylaşabilir.

## Bilinen sınırlar
- API ile hikayeye tıklanabilir link çıkartması (link sticker) eklenemez → hikayede site yazı olarak yazılır; Instagram biyografisinde site linki olmalı.
- Müzik API ile eklenemez (telif); video sessiz gider veya telifsiz müzik gömülür.
- Ara çözüm (kurulum bitene kadar): Claude dosya + açıklamayı hazırlar, kullanıcı tabletten ücretsiz "Meta Business Suite" uygulamasıyla IG+FB'ye tek seferde paylaşır/zamanlar.
