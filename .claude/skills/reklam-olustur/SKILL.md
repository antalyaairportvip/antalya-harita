---
name: reklam-olustur
description: Antalya Airport VIP için Instagram/Facebook/TikTok reklam görseli (kare, dikey, hikaye PNG) üretir. Kullanıcı "reklam yap", "gönderi hazırla", "story hazırla", "kampanya görseli" dediğinde kullan.
---

# Reklam görseli oluşturma (ücretsiz)

1. `bilgi/firma.md`, `bilgi/onaylar.md` ve `reklam/marka.json` dosyalarını oku. Sadece ONAYLI vaatleri kullan. Telefon hâlâ `5XX` gibi yer tutucuysa kullanıcıyı uyar ve gerçek numarayı iste.
2. Kullanıcıdan şunları kısaca öğren (bilmiyorsa sen öner, onaya sun): hedef kitle ve dil (TR, EN, DE, RU...), ana mesaj, varsa kampanya. FİYAT YOK: tüm reklamlar fiyatsız (`fiyat` alanı boş, metinde € rakamı yok; üzerinde fiyat yazan görseli kullanma ya da fiyatı kırp). Buton/kapanış insanları siteye yönlendirir: antalyaairportvip.com. Side, Çolaklı, Evrenseki, Ilıca, Kumköy tek "Side" reklamıdır. Öncelik: hikaye (1080x1920) ve reels. Onaylanmamış vaat yazma.
3. `reklam/reklamlar/<kisa-ad>.json` dosyası oluştur (örnek: `reklam/reklamlar/ornek-havalimani.json`). Alanlar: ust_yazi, baslik (en fazla ~6 kelime), alt_baslik, maddeler (en fazla 3), fiyat (boş bırakılabilir), buton, gorsel (`gorseller/` içindeki dosya veya boş).
4. Çalıştır: `node reklam/uret.js <kisa-ad>` → `reklam/cikti/` altına `-kare` (1080x1080), `-dikey` (1080x1350), `-hikaye` (1080x1920) PNG'leri çıkar.
5. En az bir görseli Read ile açıp kontrol et (taşan yazı, Türkçe karakter). Sorun varsa metni kısalt, yeniden üret.
6. Görselleri SendUserFile ile kullanıcıya gönder (kullanıcı tablette: resme basılı tutup "Kaydet" diyerek galeriye alabileceğini hatırlat). Yanına tabletten kolayca kopyalanacak şekilde, her dil ayrı kod bloğunda, hazır gönderi metni (caption) ve 5-10 hashtag yaz, istenen dillerde.
7. `bilgi/reklam-gecmisi.md` tablosuna satır ekle, sonra yedekle skill'i ile GitHub'a gönder.

Notlar:
- Birden çok dil istenirse her dil için ayrı JSON (ör. `yaz-kampanya-en.json`, `yaz-kampanya-de.json`).
- Fotoğraf gerekiyorsa: kullanıcının kendi araç fotoğrafları en iyisi; yoksa ücretsiz ve ticari kullanıma izinli kaynaklar (Pexels, Unsplash) öner, lisansını belirt.
- Tasarım değişikliği gerekirse `reklam/sablon/reklam.html` düzenlenir.
- LOGO: Bütün tasarımlarda yeni logo kullanılır (`reklam/logo/logo-son-seffaf.png`, reklam boyu `logo-son-reklam.png`). `reklam/marka.json` "logo" alanı dolu olduğu için şablonlar onu kendiliğinden koyar; elle başka logo/yazı ekleme. Ayrıntı: `bilgi/logo.md`.
