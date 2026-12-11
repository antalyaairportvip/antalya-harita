# Instagram / Facebook paylaşımı
Kullanıcı kararı (2026-12-11): Reklamlar Claude aracılığıyla Instagram ve Facebook'ta HİKAYE ve REELS olarak paylaşılacak.
Her paylaşımdan önce kullanıcıya dosya + açıklama gösterilir, "paylaş" onayı alınmadan paylaşılmaz.

## Ücretsiz yol: Meta Graph API (resmi, ücretsiz)
Instagram Content Publishing API: Reels ve Hikaye (Story) paylaşabilir; Facebook Sayfası da Reels/Hikaye alır.
Gerekenler (kullanıcının yapacakları):
1. Instagram hesabı "Profesyonel" (İşletme/İçerik üreticisi) olmalı ve bir Facebook SAYFASINA bağlı olmalı.
2. developers.facebook.com'da ücretsiz bir uygulama + uzun süreli erişim anahtarı (token).
3. Anahtar sohbete YAZILMAZ: Claude'un açtığı güvenli formla graph.facebook.com için kaydedilir (request_credential).
Durum: kurulmadı. Kullanıcıdan madde 1'in cevabı bekleniyor.

## Bilinen sınırlar
- API ile hikayeye tıklanabilir link çıkartması (link sticker) eklenemez → hikayede site yazı olarak yazılır; Instagram biyografisinde site linki olmalı.
- Müzik API ile eklenemez (telif); video sessiz gider veya telifsiz müzik gömülür.
- Ara çözüm (kurulum bitene kadar): Claude dosya + açıklamayı hazırlar, kullanıcı tabletten ücretsiz "Meta Business Suite" uygulamasıyla IG+FB'ye tek seferde paylaşır/zamanlar.
