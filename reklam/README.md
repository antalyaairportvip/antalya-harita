# Reklam görselleri

Tamamen ücretsiz: görseller bilgisayarda bir tarayıcıyla çizilip PNG olarak kaydedilir.

- `marka.json` → firma adı, telefon, renkler, logo (bir kez doldurulur)
- `reklamlar/` → her reklamın yazıları (bir dosya = bir reklam)
- `gorseller/` → kullanılacak fotoğraflar ve logo
- `sablon/reklam.html` → tasarım
- `cikti/` → hazır PNG'ler (GitHub'dan indirilebilir)

Üretmek için: `node reklam/uret.js` (hepsi) veya `node reklam/uret.js ornek-havalimani` (tek reklam).

Video (Reels/Story): `node reklam/video.js ornek-karsilama` → `reels/` içindeki tarifi okur, `cikti/` içine MP4 yazar. Fotoğraf/videolar `medya/` içinde (asılları Google Drive'da).
