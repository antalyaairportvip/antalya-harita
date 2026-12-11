# Proje notları (Claude için)

- Kullanıcı yazılım bilmiyor. Türkçe, 10 yaşındaki birine anlatır gibi, adım adım ve kısa anlat. Kullanıcının elle yapması gereken bir şey varsa açıkça "SİZİN YAPMANIZ GEREKEN:" diye numaralı adımlarla yaz.
- Kullanıcının bilgisayarı yok, tabletten (Claude uygulaması) çalışıyor. Asla "bilgisayarında şunu aç/kur/çalıştır" deme. Her işi sen burada yap; sonuçları SendUserFile ile gönder ki kullanıcı resme basılı tutup galerisine kaydedebilsin. Kullanıcıdan bilgi/resim istemen gerekirse sohbete yazmasını veya resim eklemesini iste.
- Amaç: sosyal medya reklamlarıyla daha çok müşteriye ulaşmak (Antalya havalimanı VIP transfer).
- Sadece ücretsiz araçlar kullan. Ücretli bir şey gerekirse önce sor, ücretsiz alternatif öner.
- Reklamda, kullanıcının onaylamadığı vaat (fiyat, ücretsiz hizmet vb.) kullanma; emin değilsen sor.
- Her çalışmanın sonunda değişiklikleri commit edip GitHub'a gönder (yedek): `.claude/skills/yedekle/SKILL.md`.
- Reklam üretimi (resim): `.claude/skills/reklam-olustur/SKILL.md`; Reels/Story videosu: `.claude/skills/reels-olustur/SKILL.md`.
- İletişim bilgileri SABİT: WhatsApp/Telegram +90 543 344 20 72, Telegram @Antalyaairportvip, Instagram @antalyaairportv.i.p, antalyaairportvip.com. Başka numara kullanma.
- `betik/` ve `.github/workflows/harita.yml` sitenin harita verisidir; reklam işleri için dokunma.

- Her yeni çalışmanın BAŞINDA `bilgi/yapilacaklar.md` içindeki "HATIRLAT" maddelerini kullanıcıya kısaca hatırlat.

## Bilgi dizini (her şeyi aramak yerine önce buraya bak)
Claude hafızasına (memory) not yazma. Öğrenilen her bilgiyi aşağıdaki başlıklı dosyalardan doğru olanına yaz; yeni bir konu çıkarsa `bilgi/` içine yeni dosya aç ve bu listeye ekle.

| Ne arıyorsun? | Dosya |
|---|---|
| Firma, telefon, Instagram, logo, renkler, FİYAT TABLOSU, önceki çalışmaların linkleri | `bilgi/firma.md` |
| Reklamda hangi vaatler kullanılabilir | `bilgi/onaylar.md` |
| Daha önce hangi reklamlar yapıldı, Instagram/Facebook paylaşım kuralları, etiketler | `bilgi/reklam-gecmisi.md` |
| Bekleyen işler ve kullanıcı kararları | `bilgi/yapilacaklar.md` |
| Fotoğraf/video listesi (anlamlı adlar ↔ Drive ID, başlıklara göre: araç, iç mekân, bölge, video…), Drive klasörü | `bilgi/medya.md` |
| Logo çalışması ve taslaklar | `bilgi/logo.md` |
| Instagram/Facebook'a paylaşım (hikaye, reels) kurulumu | `bilgi/paylasim.md` |
| Reklamdaki renk/iletişim ayarları | `reklam/marka.json` |
| SEO: rakipler, anahtar kelimeler, site denetimi, yapılacaklar | `bilgi/seo.md` (ajanlar `.claude/agents/seo-*`, akış `.claude/skills/seo-analiz`) |
