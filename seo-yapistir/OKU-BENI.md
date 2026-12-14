# Yapıştırma rehberi (Hayatım)

Hosting panelinde: **Dosya Yöneticisi → public_html**. Her adımdan önce eski dosyanın yedeğini alın: dosyaya sağ tık → **Kopyala** (adı sonuna `-yedek` olsun).

## SİZİN YAPMANIZ GEREKEN:
1. **favicon.svg** (yeni dosya): public_html içinde **+ Dosya** → adı `favicon.svg` → içine `favicon.svg` dosyasının tamamını yapıştırın → Kaydet.
2. **llms.txt** (yeni dosya): aynı şekilde `llms.txt` oluşturun, içine `llms.txt` dosyasının tamamını yapıştırın.
3. **Ana sayfalar** (var olan dosyaları değiştirir, önce yedek alın):
   - `anasayfa-TR.html` → `public_html/index.html`
   - `anasayfa-EN.html` → `public_html/en/index.html`
   - `anasayfa-DE.html` → `public_html/de/index.html`
   - `anasayfa-RU.html` → `public_html/ru/index.html`
   Dosyayı Düzenle ile açın, içindekilerin hepsini silin, yeni dosyanın tamamını yapıştırın, Kaydet.
4. **.htaccess** (www yönlendirmesi): ayarlardan "Gizli dosyaları göster"i açın, `.htaccess` dosyasının yedeğini alın, açın, `htaccess-www-yonlendirme.txt` içindeki satırları EN ÜSTE ekleyin, Kaydet. Site açılmazsa yedeği geri koyun.
5. Bitince bana **"yaptım"** yazın. Canlı siteyi ben kontrol ederim.

## Değişenler (ana sayfalarda)
- Başlıklar 60 karakter altına, açıklamalar 160 altına indi (Google artık kesmeyecek).
- Telegram adresi firma şemasına eklendi.
- Favicon artık gerçek bir dosya (`/favicon.svg`).

## Dikkat
Site bir derleyiciyle üretiliyorsa, bir sonraki derlemede bu değişiklikler eski haline dönebilir. Böyle olursa `bilgi/seo-site-duzeltme.md` içindeki "3. TUR" notunu siteyi kuran çalışmaya yapıştırırız.
Google'da hâlâ görünmeniz zaman alır; siteniz bir haftalık, bu normal.
