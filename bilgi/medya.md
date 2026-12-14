# Medya kataloğu (fotoğraf ve videolar)

**FİYAT KURALI (kullanıcı kararı, 2026-12-11):** Görsellerin üzerinde yazan fiyatlar reklamda KULLANILMAZ; o fiyatlar silinir/kırpılır ya da aynı bölgenin yazısız fotoğrafı (`bolge/`) kullanılır. Her yeni reklamın fiyatını kullanıcı o reklam için yeniden verir; fiyat verilmezse reklam fiyatsız hazırlanır.

## Nerede?
- **Asıllar Google Drive'da** (kullanıcının klasörü): "Antalya Airport VIP - Reklam Medya"
  - Klasör ID: `1BCk54_Z_N8Y0iMx3bNcnQTgYKH7_CwE0`
  - Link: https://drive.google.com/drive/folders/1BCk54_Z_N8Y0iMx3bNcnQTgYKH7_CwE0
  - (Aynı adlı BOŞ bir klasör daha var, Claude açmıştı: `1e2qRqXkywYOYjEaqoWlpvIN5mAu4IDsq` — kullanılmıyor.)
- Drive'daki dosya adları anlamsız (IMG-2026…, lv_…). Drive bağlantısı başkasının yüklediği dosyanın adını DEĞİŞTİREMİYOR.
  Bu yüzden **anlamlı adlar bu listede**: her satır "anlamlı ad ↔ Drive ID" eşleşmesidir.
- Oturum içinde dosyalar `reklam/medya/<klasör>/<ad>` olarak durur. Bu klasör GitHub'a GÖNDERİLMEZ (.gitignore, 60 MB).
  **Yeni oturumda dosya yoksa:** `download_file_content(fileId=<Drive ID>)` ile indir → tool-results'taki dosyayı
  tablodaki ada kopyala (videolar `.bin` olarak iner, `.mp4` yap). Sadece lazım olanı indir, hepsini değil.

## Nasıl aranır?
- Araç lazım → "arac/" ; iç mekân → "ic-mekan/" ; bölge reklamı → "bolge/<yer>" ; video → "video/".
- Adlarda Türkçe harf yok (ş→s, ğ→g, ı→i, ö→o, ü→u, ç→c).
- Adında **KULLANMA** olan dosya reklamda kullanılmaz.

## Yeni medya gelince
Kullanıcı Drive klasörüne yükler → `search_files` ile `parentId = '1BCk54_Z_N8Y0iMx3bNcnQTgYKH7_CwE0'` ara →
bu listede olmayan ID'leri indir, bak, anlamlı ad ver, ilgili başlığa satır ekle, yedekle.
Not: Drive'da 2019–2020'den kişisel fotoğraflar da var; bunlar reklamda KULLANILMAZ.


## Araç fotoğrafları (Vito / Sprinter, dış) — 9 dosya

| Ad (`reklam/medya/`) | Drive ID | Drive'daki adı | Ne gösteriyor / not |
|---|---|---|---|
| `arac/vito-maybach-on-ve-kirmizi-ic-kolaj.jpg` | `1_5v60LmJMOFLBOc9SzvJwuXEOCm0Vfou` | IMG-20260626-WA0005.jpg | Kolaj (kare): siyah Vito Maybach ızgaralı stüdyo önden + 2 kırmızı ışıklı iç mekân |
| `arac/vito-maybach-dag-nehir-kare.png` | `1ln7H2NAnvoNpeCVWhvXPfn7EGqzYxbv_` | 1782937991069.png | Kare (YZ düzenlemeli): siyah Vito, kapı açık kırmızı iç, dağ ve nehir manzarası — çok şık |
| `arac/vito-maybach-dag-nehir-yatay.jpg` | `1D1p7XUn2dl5aoaN8uDJW7fe7CY8cAoIB` | IMG-20261202-WA0000.jpg | Aynı sahne yatay: siyah Vito, kapı açık, nehir |
| `arac/KULLANMA-sprinter-internetten.jpg` | `1WcFSYmYK8tKf_FxG7xB3k8i61j_4zpzp` | 8f2f9195….jpg | Siyah Sprinter VIP, bej koltuklar — İNTERNETTEN alınmış (kullanıcı söyledi), firmanın aracı değil: KULLANMA |
| `arac/vito-kapadokya-balonlar.jpg` | `1AYsXGFqQ_Z96Yry12lJI7mLYm8a6hnYq` | 20250428_061419.jpg | Gerçek foto (yatay): Vito, Kapadokya'da gün doğumu ve balonlar |
| `arac/vito-otel-onu-aksam.jpg` | `1u5wxu2yIGg59ByIrAfXJnCitBdFeZqU-` | VideoCapture_20250518-153324.jpg | Videodan kare (yatay): siyah Vito 07 ABE 248, palmiyeli otel önü akşam |
| `arac/vito-yan-otel-bahcesi.jpg` | `1Ox09uvYEvq_Y9JBqBmr7V-Ik_86hCuKs` | IMG_20250521-155228.jpg | Gerçek foto (yatay): siyah Vito yandan, çamlı otel bahçesi |
| `arac/vito-otel-onu-ve-kirmizi-ic-kolaj.jpg` | `18FvXZ-6liJNM10fmM7ij6cYnPonk3I6w` | 20260530_094135.jpg | Kolaj (kare): otel önünde Vito (eski ızgara) + 2 kırmızı iç mekân |
| `arac/vito-maybach-nehir-ic-on-kolaj.jpg` | `17o6STum4E0kLvfql_iXsqJeY9x_OucT0` | 20260702_013722-COLLAGE.jpg | Kolaj (kare): nehir manzaralı Vito + kırmızı iç mekân ekranlı + önden Maybach ızgara, camda TÜRSAB/Adinden |

## Araç iç mekânı — 1 dosya

| Ad (`reklam/medya/`) | Drive ID | Drive'daki adı | Ne gösteriyor / not |
|---|---|---|---|
| `ic-mekan/vito-kirmizi-isik-ekran-su.jpg` | `10JSHUfouwwBPW3x8i-di7CdSp2Bp9MdJ` | 20260702_011705.jpg | Gerçek foto (yatay): kırmızı ışıklı iç mekân, karşılıklı koltuk, TV ekranı, su şişeleri — EN İYİ iç mekân |

## Havalimanı — 1 dosya

| Ad (`reklam/medya/`) | Drive ID | Drive'daki adı | Ne gösteriyor / not |
|---|---|---|---|
| `havalimani/welcome-to-antalya-tabela-gece.jpg` | `1kzacsVfU6KkQ819TxkTWA-CnwUbZ7dVx` | 20250602_025119.jpg | Gerçek foto (yatay): havalimanı "WELCOME TO ANTALYA" ışıklı tabela, gece, boş peronlar |

## Videolar — 6 dosya

| Ad (`reklam/medya/`) | Drive ID | Drive'daki adı | Ne gösteriyor / not |
|---|---|---|---|
| `video/vito-otel-onu-aksam-8sn-yatay.mp4` | `1zuaevoLio8zg2PkaMsT6iaUs6k6ZRGzW` | 2025-05-20 (video) | VİDEO 8 sn yatay 1280x720: siyah Vito palmiyeli otel önünde akşam — EN İYİ klip |
| `video/hazir-reels-dunya-havalimani-vito-15sn.mp4` | `1d6ZdaG5vpBuLVCLVsl76aZ41MyWLV8np` | 2025-05-27 (video) | VİDEO 15 sn dikey: dünyadan yakınlaşma → Welcome to Antalya tabelası → otel önü Vito → numaralı kolaj (hazır reels) |
| `video/hazir-reels-mavi-efekt-vito-ic-17sn.mp4` | `1Hw2qu_ZeiXomrcwAoPDAjz757tvNZ2V-` | 2025-05-18-125020 (video) | VİDEO 17 sn dikey: CapCut mavi parçacık efekti, daire içinde Vito, kırmızı iç mekân |
| `video/eski-afis-animasyon-5sn.mp4` | `1zvbEfQkeNNsfEJux-kJJOBCnPg7O9CKr` | 2025-06-03 (video) | VİDEO 5 sn 1080x1350: eski mavi/turuncu "Antalya Vip transfer" animasyonlu afiş |
| `video/KULLANMA-cizgi-film-tom-jerry-8sn.mp4` | `1EaAKi4L_0VMdlgaJsNl-cSATkJ2ZFsJ8` | 2025-05-23 (video) | VİDEO 8 sn: Tom & Jerry çizgi filmi + kırmızı iç mekân — TELİF: reklamda KULLANMA |
| `video/KULLANMA-pixar-tarzi-cocuk-7sn.mp4` | `1XXuzQgWVGzhZufHvRu6SbKaEdD0jBBJu` | lv_7448… (video) | VİDEO 7 sn: Pixar tarzı çocuk karakter, tablette Vito — TELİF riski: KULLANMA |

## Hazır ilanlar (üzerinde yazı/fiyat VAR — fiyatlı haliyle KULLANMA, aşağıdaki fiyat kuralına bak) — 11 dosya

| Ad (`reklam/medya/`) | Drive ID | Drive'daki adı | Ne gösteriyor / not |
|---|---|---|---|
| `hazir-ilan/bolge-camyuva-60eur.jpg` | `1_CqEvllmc77ej87GDoId6knKAXwSrx0i` | IMG-20260329-WA0007.jpg | Hazır ilan (yapay zekâ görseli): Çamyuva sahili, "VIP transfer, prices from €60" etiketi |
| `hazir-ilan/bolge-tekirova-75eur.jpg` | `1HsZ7AWfuCaNzYlYcJ4chwN0rnR9yYUc-` | IMG-20260329-WA0006.jpg | Hazır ilan (YZ): Tekirova gün batımı, €75 |
| `hazir-ilan/bolge-kemer-55eur.jpg` | `128CEZ55uBGX7vWpunm83EMGRtQ0FQruM` | IMG-20260329-WA0004.jpg | Hazır ilan (YZ): Kemer marina ve saat kulesi, €55 |
| `hazir-ilan/bolge-alanya-100eur.jpg` | `1bR3hQViQHpHkz18-Ub7rQiBOayiPZgFK` | IMG-20260329-WA0003.jpg | Hazır ilan (YZ): Alanya kalesi, €100 — DİKKAT sitede Alanya 85 € |
| `hazir-ilan/bolge-kaleici-40eur.jpg` | `1CPXeSB22goXNHlYB1vAfoYweC3zWYmIp` | IMG-20260329-WA0000.jpg | Hazır ilan (YZ): Kaleiçi sokak ve Yivli Minare, €40 |
| `hazir-ilan/bolge-side-55eur.jpg` | `1jvX49jcKl9bklxW1_YUxiD0hBMrUBEFO` | IMG-20260329-WA0001.jpg | Hazır ilan (YZ): Side Apollon tapınağı gün batımı, €55 |
| `hazir-ilan/bolge-belek-50eur.jpg` | `18fMkeT9EhqRdzez3RvQ4I2FWer8DQDlq` | IMG-20260329-WA0002.jpg | Hazır ilan (YZ): Belek golf ve Land of Legends, €50 |
| `hazir-ilan/havalimani-aile-vito-wifi.jpg` | `11_v2LnQaV1bvULjVufGtTVTmRN0Yy-3i` | IMG-20260329-WA0008.jpg | Hazır ilan (YZ, İngilizce): havalimanında siyah Vito, şoför ve aile; "Free WiFi, soft drinks & snacks, meet & greet, fixed price" — WiFi/ikram ONAYLI (2026-12-11) |
| `hazir-ilan/bolge-evrenseki-50eur.jpg` | `1xmFRToQ1_Z-qPyaFUhNZ082TjrjpW_U6` | IMG-20260329-WA0010.jpg | Hazır ilan (YZ): Evrenseki plajı, gri Vito, €50 — Evrenseki sitede yok |
| `hazir-ilan/kolaj-transfer-book-now-story.jpg` | `1yy2bdjUeYcQZ_FAIisxsuiJDnduTHaPj` | IMG-20260406-WA0000.jpg | Hazır Story ilanı (dikey): kırmızı iç mekân + "Welcome to Antalya" + otel önü Vito, "TRANSFER / BOOK NOW", doğru numara ve site |
| `hazir-ilan/canva-airport-transfer-en-mavi.jpg` | `1tU6l8UW3ITU_RrjTDdORoX-jVrWcqQTk` | Screenshot_20260623_102945_Canva.jpg | Eski Canva ilanı (İngilizce, mavi): isimle karşılama, profesyonel şoför, araçta ödeme, doğru numara, TÜRSAB 13848 — ekran görüntüsü |

## Bölge / tatil yeri fotoğrafları (yazısız, internetten — fiyat tablosundaki bölgeler) — 32 dosya

| Ad (`reklam/medya/`) | Drive ID | Drive'daki adı | Ne gösteriyor / not |
|---|---|---|---|
| `bolge/alanya-kizilkule-deniz.jpg` | `1Jtjqa6z2ryYZXK9XM6HLfIg3scpn3YnR` | alanya.jpg | Alanya Kızılkule ve surlar, berrak deniz |
| `bolge/adrasan-koy-tekneler.jpg` | `151zdWh1LvzYxHkHxYMLBMpG7a65qVB8t` | adrasan.jpg | Adrasan koyu, yeşil dağlar, tekneler |
| `bolge/evrenseki-plaj-sezlong.jpg` | `15c42mGVpfXeKWShOeO_19iOUlteYIIYP` | evrenseki.jpg | Evrenseki plajı, şezlonglar, oteller |
| `bolge/denizyaka-otel-havuz-gece.jpg` | `1G7eMo493nswTVCTalYKdfH6vwZEr8Y3z` | denizyaka.jpg | Denizyaka: otel havuzu akşam ışıkları |
| `bolge/demre-myra-kaya-mezarlari.jpg` | `1sIGFTOTxbYv0g4Zx-GnG83jOydm32OkQ` | demre.jpg | Demre: Myra kaya mezarları |
| `bolge/dalaman-koylar-havadan.jpg` | `1qBuMkFwI1xEltH4KKASP3WX70pfCS8FA` | dalaman.jpeg | Dalaman/Göcek koyları havadan, tekneler |
| `bolge/camyuva-sahil-havadan.jpg` | `1tE_hMMsHOT8mulnbnnEX4zcZHxsXMeP-` | camyuva.jpg | Çamyuva sahili havadan, otel ve iskeleler |
| `bolge/bogazkent-kanal-oteller.jpg` | `1c3Q9YjqXhvMWaPJIWUbQuTQrQI6LJgBP` | boğazkent.jpg | Boğazkent: kanal, plaj ve oteller havadan |
| `bolge/bodrum-beyaz-evler-begonvil.jpg` | `1eZsH3R3tnIFUTzIMS84ZAO75ZwithsOY` | bodrum.jpg | Bodrum: beyaz evler, begonviller |
| `bolge/kas-carsi-sokak.jpg` | `1HtDhku4YlvFYF2Vl87hrcXk4dRcxDxVE` | kaş.jpg | Kaş: çarşı sokağı, halılar, begonvil |
| `bolge/kemer-saat-kulesi.jpg` | `1sXyIndo_S8wLHiS2M4ODSCiTYEShEfUY` | kemer.jpg | Kemer saat kulesi (küçük, düşük kalite) |
| `bolge/avsallar-otel-iskele-gece.jpg` | `1DE-cbr6FGgFYuJYJMDELbKcMlBb-y0Xq` | avsallar.jpg | Avsallar: otel iskele ve havuzlar akşam |
| `bolge/beldibi-otel-iskele.jpg` | `1eLMrciowTG3vXIwPIBw6U8ROFjeybIZk` | beldibi.jpg | Beldibi: otel ve deniz iskelesi havadan (küçük) |
| `bolge/belek-land-of-legends-havadan.jpg` | `1v8R6OG53DUcjipnjjXoLvUV0XwY46zhy` | belek.jpg | Belek: Land of Legends havadan, gece |
| `bolge/kalkan-koy-palmiye.jpg` | `1zpRqikH4n1dQ5A-zbimXIn3EhVQfE4qW` | kalkan.jpg | Kalkan koyu, palmiyeler, turkuaz deniz |
| `bolge/gundogdu-otel-havuz.jpg` | `1KmMvzFgcwfhjfwB1G-ZoUx3JdqCQOsXN` | gündoğdu.jpg | Gündoğdu: otel havuzu yukarıdan |
| `bolge/gocek-marina-koy.jpg` | `1KLsdYXjukUZo56OajWb8C8woyMaYQHmB` | göcek.jpg | Göcek marina ve koy, yeşil dağlar |
| `bolge/goynuk-giris-kapisi-dag.jpg` | `18nI3P2D4oEwDmdfhdJhEQ7uTS_5JYXKY` | göynük.jpg | Göynük giriş kapısı, bayrak, Toros dağları |
| `bolge/finike-koy-tekneler.jpg` | `1QfkwNHw47Os1kDLtvtQGAZlaYu4z8o0O` | finike.jpg | Finike: kayalık koy, tekneler, yüzenler |
| `bolge/fethiye-marina-aksam.jpg` | `1sx6I03a6dRPl1CHFiJOIlqMcvNPwpwYu` | fethiye.jpg | Fethiye marina ve antik tiyatro, akşam |
| `bolge/manavgat-selale.jpg` | `1Evwn3sww73o5WvkAjqmlByrt1hq1Wds5` | Manavgat.jpg | Manavgat şelalesi |
| `bolge/kundu-kremlin-otel-gece.jpg` | `1foF6yrnHU3UD22XQp8WlEcepujB4WK6F` | kundu.jpg | Kundu: Kremlin tarzı otel ve havuz, akşam |
| `bolge/kumkoy-otel-havuz-deniz.jpg` | `1IKr4ovZzoy0iHCl88Y7JMfNq_sO1rZz0` | kumköy.jpg | Kumköy: büyük otel havuzu ve deniz, yüksek kalite |
| `bolge/konyaalti-sahil-havadan.jpg` | `1E9EJApdURKI4iFcOT2YVyf_R42bjrPzX` | konyaaltı.jpg | Konyaaltı sahili ve şehir havadan |
| `bolge/kiris-otel-plaj-havadan.jpg` | `1yIdyOeiSVFAVNFv5On8a95iYJkq-z0RF` | kiriş.jpg | Kiriş: otel ve plaj havadan |
| `bolge/side-apollon-tapinagi.jpg` | `1cifohJkFKX3c6liNCM_unj2jIDkacHMz` | side.jpg | Side Apollon tapınağı, mavi gökyüzü |
| `bolge/tekirova-gunbatimi-plaj.jpg` | `1zFqhHMqze3t0uoJi0zPX26A3J9AlJxpF` | Tekirova.jpg | Tekirova: gün doğumu/batımı, plaj ve çamlar, yüksek kalite |
| `bolge/sorgun-otel-iskele-havadan.jpg` | `1VORKPlT73iWwSfPk-7dqFMHIab7tiN85` | Sorgun.jpg | Sorgun: otel, iskeleler, deniz havadan, yüksek kalite |
| `bolge/turkler-saray-otel.jpg` | `1wrKT6JRz4FSgrakCsRqs9Vxg1MBTEAtO` | türkler.jpg | Türkler: saray tarzı otel ve havuzlar |
| `bolge/okurcalar-otel-havuz.jpg` | `1TKxfdlErcJYxfHEvYIZZZDNAezuizQTW` | okurcalar.jpg | Okurcalar: kubbe otel, havuz, deniz |
| `bolge/olimpos-antik-kent-kopru.jpg` | `1DVkTUtxG2-DZKMKEIsf21LhXkputu8BJ` | olimpos.jpg | Olimpos antik kent, tahta köprü — köşede "Türkiye Kültür Portalı" filigranı |
| `bolge/merkez-hadrian-kapisi.jpg` | `1T1BtOezj5zUy6pXCRVg0cL_FsNHTlJTV` | merkez.jpg | Antalya merkez: Hadrian Kapısı — köşede "gezipedia" filigranı |

## Tur reklamı görselleri — 1 dosya

| Ad (`reklam/medya/`) | Drive ID | Drive'daki adı | Ne gösteriyor / not |
|---|---|---|---|
| `tur/antalya-tarihi-kolaj-gunbatimi.jpg` | `1iykvdTBSIrJL-Prh0teQtWMOzJ757T1w` | günlük turlar.jpg | YZ manzara: Kaleiçi evleri, Alanya kalesi/Kızılkule, antik sütunlar, gün batımı (tur reklamı için) |

## Gezilecek yerler (gerçek foto) — 1 dosya

| Ad (`reklam/medya/`) | Drive ID | Drive'daki adı | Ne gösteriyor / not |
|---|---|---|---|
| `gezi/belek-land-of-legends-gece.jpg` | `1rXPe3-_84IFVoJFAbRhssazx8nq0NtLk` | IMG-20261204-WA0054.jpg | Gerçek foto (dikey): Land of Legends şatosu gece ışıklı |

## Logo — 1 dosya

| Ad (`reklam/medya/`) | Drive ID | Drive'daki adı | Ne gösteriyor / not |
|---|---|---|---|
| `logo/logo-ava-konum-pin-altin.jpg` | `1jfiNLVe_fVjN_PsRRhk1uXGsAj795R2A` | Screenshot_20261210_165346_Claude.jpg | LOGO taslağı: siyah konum iğnesi, altın çerçeve, "AVA" harfleri + uçak, altında ANTALYA AIRPORT VIP (Claude ekran görüntüsü) — kullanıcının içine sinmedi, yeni logo yapılacak |

## Belgeler / rozetler — 1 dosya

| Ad (`reklam/medya/`) | Drive ID | Drive'daki adı | Ne gösteriyor / not |
|---|---|---|---|
| `belge/tursab-dogrulama-rozeti.jpg` | `156zzc0A98hi2vmyjoCypNRuBxtWkjhaw` | IMG-20260329-WA0009.jpg | TÜRSAB dijital doğrulama rozeti, belge no 13848 |

## Drive'da var ama İNDİRİLEMEDİ (10 MB'tan büyük videolar) — 4 dosya
Drive bağlantısı en fazla 10 MB indirebiliyor. Kullanıcıdan daha küçük (sıkıştırılmış/kısaltılmış) halleri istendi.

| Drive ID | Drive'daki adı | Boyut |
|---|---|---|
| `1lmvZNHMpcB89qCWS6D46_Gl_xXJh5eAC` | lv_7340… | 27 MB |
| `1Y0QNzy9qytNqRDOGfLfqLI9Xbcu84BGb` | lv_7490… | 21 MB |
| `1e-0-Tm2DKO5MtUjkYc3qiF4p5D191Vlu` | lv_7381… | 12 MB |
| `1a0h_7wrcscpDSVYsRX4K1k5Ve_YOtclT` | 2025-05-18-135441 | 11.8 MB |

## Dikkat edilecekler (kullanıcıya soruldu)
- Hazır ilanlardaki fiyatlar kullanılmaz (fiyat kuralı). Fiyatlı bölge ilanları yerine `bolge/` klasöründeki yazısız fotoğrafları kullan.
- Bölge fotoğrafları internetten; ikisinde başka sitenin filigranı var (olimpos, merkez). Bunlarda filigranlı köşeyi kırp ya da kullanma.
- Firmanın gerçek aracı: siyah Mercedes Vito, plaka 07 ABE 248, Maybach tarzı ızgara, kırmızı ışıklı VIP iç mekân, TV ekranı.

## Nerede kullanıldı
| Dosya | Reklam |
|---|---|
| `havalimani/welcome-to-antalya-tabela-gece.jpg` | Reels havalimani-karsilama (2026-12-11) |
| `video/vito-otel-onu-aksam-8sn-yatay.mp4` | Reels havalimani-karsilama |
| `ic-mekan/vito-kirmizi-isik-ekran-su.jpg` | Reels havalimani-karsilama |
| `arac/vito-maybach-dag-nehir-yatay.jpg` | Reels havalimani-karsilama |

