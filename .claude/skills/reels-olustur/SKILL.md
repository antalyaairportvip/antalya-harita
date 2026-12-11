---
name: reels-olustur
description: Instagram/Facebook Reels ve Story videosu (1080x1920 MP4) üretir; fotoğraf/videoları Google Drive'daki reklam klasöründen alır. Kullanıcı "reels", "story videosu", "hikaye videosu", "video reklam" dediğinde kullan.
---

# Reels / Story videosu (ücretsiz: Playwright + ffmpeg)

1. `bilgi/firma.md`, `bilgi/onaylar.md`, `bilgi/medya.md` ve `reklam/marka.json` dosyalarını oku. İletişim bilgileri HER ZAMAN marka.json'daki (WhatsApp/Telegram +90 543 344 20 72, Telegram @Antalyaairportvip, Instagram @antalyaairportv.i.p).
2. Hangi medyayı kullanacağını `bilgi/medya.md` kataloğundan SEÇ (başlıklara göre: arac/, ic-mekan/, bolge/, video/…; adında KULLANMA olanı alma; TÜM reels FİYATSIZ: € rakamı yazma, fiyatlı görseli kullanma; kapanış insanları antalyaairportvip.com sitesine yönlendirir; Side/Çolaklı/Evrenseki/Ilıca/Kumköy tek Side reklamı). Dosya `reklam/medya/<ad>` yolunda yoksa (yeni oturum) tablodaki Drive ID ile `download_file_content` yapıp o ada kopyala (video `.bin` iner → `.mp4`). Yeni medya var mı da bak: Google Drive `search_files` → `parentId = '1BCk54_Z_N8Y0iMx3bNcnQTgYKH7_CwE0'`. `bilgi/medya.md` tablosunda olmayanları `download_file_content` ile indir, inen dosyayı `reklam/medya/<anlamli-ad>.<uzantı>` olarak kopyala, resmi Read ile açıp ne gösterdiğine bak, katalogda doğru başlığa satır ekle. Kişiler görünüyorsa yüzlerin kullanılmasına izin var mı kullanıcıya sor.
3. `reklam/reels/<kisa-ad>.json` yaz (örnek: `reklam/reels/ornek-karsilama.json`). 3–5 sahne, her biri 2.5–4 sn, toplam 10–20 sn. Son sahne `"kapanis": true`. Başlıkta `*kelime*` altın renk olur. Sadece ONAYLI vaatler.
4. `node reklam/video.js <kisa-ad>` → `reklam/cikti/<kisa-ad>-reels.mp4` ve `-reels-kapak.jpg`.
5. Kontrol: `ffmpeg -ss <sn> -i ... -frames:v 1` ile 2–3 kare çıkar, Read ile bak (taşan yazı, Türkçe harf, yüz üstüne gelen yazı).
6. SendUserFile ile MP4'ü ve kapağı gönder. Kullanıcıya hatırlat: müziği Instagram/Facebook'ta yüklerken eklesin (uygulamanın müzik kütüphanesi ücretsiz ve telif sorunsuz). Reels açıklama metni ve etiketleri ayrı kod bloklarında ver (`bilgi/reklam-gecmisi.md` kuralları).
7. `bilgi/reklam-gecmisi.md` ve `bilgi/medya.md` ("Nerede kullanıldı") güncelle, sonra yedekle skill'i.

Notlar:
- Story = 1080x1920, en fazla 60 sn/parça. Reels = aynı boyut; ilk 2 saniye en dikkat çekici sahne olsun.
- Yazılar alt üçte birde; üst 150 px ve alt 300 px'e önemli yazı koyma (Instagram düğmeleri orada).
- GitHub'a sadece `cikti/` içindeki bitmiş videolar gider; 100 MB'ı geçen dosya gönderilemez (geçerse CRF'yi yükselt).
- LOGO: Bütün tasarımlarda yeni logo kullanılır (`reklam/logo/logo-son-seffaf.png`, reklam boyu `logo-son-reklam.png`). `reklam/marka.json` "logo" alanı dolu olduğu için şablonlar onu kendiliğinden koyar; elle başka logo/yazı ekleme. Ayrıntı: `bilgi/logo.md`.
