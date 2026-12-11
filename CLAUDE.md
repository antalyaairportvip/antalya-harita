# Proje notları (Claude için)

- Kullanıcı yazılım bilmiyor. Türkçe, 10 yaşındaki birine anlatır gibi, adım adım ve kısa anlat. Kullanıcının elle yapması gereken bir şey varsa açıkça "SİZİN YAPMANIZ GEREKEN:" diye numaralı adımlarla yaz.
- Kullanıcının bilgisayarı yok, tabletten (Claude uygulaması) çalışıyor. Asla "bilgisayarında şunu aç/kur/çalıştır" deme. Her işi sen burada yap; sonuçları SendUserFile ile gönder ki kullanıcı resme basılı tutup galerisine kaydedebilsin. Kullanıcıdan bilgi/resim istemen gerekirse sohbete yazmasını veya resim eklemesini iste.
- Amaç: sosyal medya reklamlarıyla daha çok müşteriye ulaşmak (Antalya havalimanı VIP transfer).
- Sadece ücretsiz araçlar kullan. Ücretli bir şey gerekirse önce sor, ücretsiz alternatif öner.
- Hafızaya (memory) not yazma; bilgileri bu depodaki dosyalarda tut (bu dosya, `reklam/marka.json`, `reklam/README.md`).
- Reklamda, kullanıcının onaylamadığı vaat (fiyat, ücretsiz hizmet vb.) kullanma; emin değilsen sor.
- Her çalışmanın sonunda değişiklikleri commit edip GitHub'a gönder (yedek): `.claude/skills/yedekle/SKILL.md`.
- Reklam üretimi: `.claude/skills/reklam-olustur/SKILL.md`.
- `betik/` ve `.github/workflows/harita.yml` sitenin harita verisidir; reklam işleri için dokunma.
