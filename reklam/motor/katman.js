// Hareketli grafik katmanı: HTML sayfasındaki window.ciz(t) fonksiyonunu her karede çağırır,
// arka planı saydam PNG kare dizisi üretir.  Kullanım: node katman.js <sayfa.html> <süre_sn> <çıktı_klasörü> [fps]
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
(async () => {
  const [html, sureS, dir, fpsS] = process.argv.slice(2);
  const sure = parseFloat(sureS), fps = parseInt(fpsS || '30', 10);
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(html));
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
  const n = Math.round(sure * fps);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => window.ciz(t), i / fps);
    await p.screenshot({ path: path.join(dir, String(i).padStart(5, '0') + '.png'), omitBackground: true });
    if (i % 60 === 0) process.stdout.write(`kare ${i}/${n}\r`);
  }
  await b.close(); console.log(`\n${n} kare hazır: ${dir}`);
})();
