---
name: yedekle
description: Yapılan işi GitHub'a yedekler (commit + push). Her çalışma oturumunun sonunda ya da kullanıcı "yedekle", "kaydet" dediğinde kullan.
---

# GitHub'a yedekleme

1. `git status` ile değişen dosyalara bak. Şifre, anahtar, kişisel müşteri bilgisi içeren dosya varsa EKLEME, kullanıcıyı uyar.
2. `git add -A && git commit -m "<ne yapıldığını anlatan kısa Türkçe mesaj>"`
3. `git push -u origin <çalışılan dal>`; ağ hatasında 2, 4, 8, 16 saniye bekleyip en fazla 4 kez tekrar dene.
4. Kullanıcıya tek cümleyle söyle: "İşler GitHub'a yedeklendi." Hata olursa ne olduğunu basitçe anlat.
