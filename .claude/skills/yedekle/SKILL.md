---
name: yedekle
description: Yapılan işi GitHub'a yedekler (commit + push). Her çalışma oturumunun sonunda ya da kullanıcı "yedekle", "kaydet" dediğinde kullan.
---

# GitHub'a yedekleme

1. Bu oturumda öğrenilen yeni bilgileri `CLAUDE.md` içindeki bilgi dizinindeki doğru başlık dosyasına yaz (yoksa yeni başlık dosyası aç, dizine ekle).
2. `git status` ile değişen dosyalara bak. Şifre, anahtar, kişisel müşteri bilgisi içeren dosya varsa EKLEME, kullanıcıyı uyar.
3. `git add -A && git commit -m "[başlık] <kısa Türkçe açıklama>"` — başlık: firma, onaylar, reklam, yapilacaklar, sablon veya ayar (ör. `[reklam] Yaz kampanyası TR/EN eklendi`). Sonradan `git log --grep='\[reklam\]'` ile konuya göre bulunur.
4. `git push -u origin <çalışılan dal>`; ağ hatasında 2, 4, 8, 16 saniye bekleyip en fazla 4 kez tekrar dene.
5. Kullanıcıya tek cümleyle söyle: "İşler GitHub'a yedeklendi." Hata olursa ne olduğunu basitçe anlat.
