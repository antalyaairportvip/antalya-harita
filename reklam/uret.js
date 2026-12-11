// Reklam görsellerini üretir (ücretsiz: tarayıcıda çizip PNG olarak kaydeder).
// Kullanım:  node reklam/uret.js            -> reklamlar/ klasöründeki hepsini üretir
//            node reklam/uret.js ornek-havalimani   -> sadece o reklamı üretir
// Çıktı: reklam/cikti/<reklam-adı>-kare.png, -dikey.png, -hikaye.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const KOK = __dirname;
const BOYUTLAR = [
  { ad: 'kare', w: 1080, h: 1080 },    // Instagram/Facebook gönderi
  { ad: 'dikey', w: 1080, h: 1350 },   // Instagram akışında en çok yer kaplayan boyut
  { ad: 'hikaye', w: 1080, h: 1920 },  // Story, Reels kapağı, TikTok
];

// Yerel görsel yolunu (gorseller/xxx.jpg) tarayıcının okuyabileceği hale getirir.
const yol = (p) => (!p || /^(https?:|data:)/.test(p)) ? p
  : 'data:image/' + path.extname(p).slice(1).replace('jpg', 'jpeg') + ';base64,' +
    fs.readFileSync(path.resolve(KOK, p)).toString('base64');

(async () => {
  const marka = JSON.parse(fs.readFileSync(path.join(KOK, 'marka.json'), 'utf8'));
  marka.logo = yol(marka.logo);
  const istenen = process.argv[2];
  const dosyalar = fs.readdirSync(path.join(KOK, 'reklamlar'))
    .filter(f => f.endsWith('.json') && (!istenen || f === istenen + '.json'));
  if (!dosyalar.length) { console.error('Reklam bulunamadı: ' + (istenen || 'reklamlar/ boş')); process.exit(1); }

  fs.mkdirSync(path.join(KOK, 'cikti'), { recursive: true });
  const tarayici = await chromium.launch();
  for (const f of dosyalar) {
    const reklam = JSON.parse(fs.readFileSync(path.join(KOK, 'reklamlar', f), 'utf8'));
    reklam.gorsel = yol(reklam.gorsel);
    for (const b of BOYUTLAR) {
      const sayfa = await tarayici.newPage({ viewport: { width: b.w, height: b.h } });
      await sayfa.goto('file://' + path.join(KOK, 'sablon', 'reklam.html'));
      await sayfa.evaluate(([m, r, bb]) => window.doldur(m, r, bb), [marka, reklam, b]);
      await sayfa.evaluate(() => document.fonts.ready);
      const cikti = path.join(KOK, 'cikti', `${path.basename(f, '.json')}-${b.ad}.png`);
      await sayfa.screenshot({ path: cikti });
      await sayfa.close();
      console.log('Hazır: ' + path.relative(path.dirname(KOK), cikti));
    }
  }
  await tarayici.close();
})();
