// Story / Reels videosu üretir (ücretsiz: Playwright + ffmpeg).
// Kullanım:  node reklam/video.js <reels-adı>     -> reklam/reels/<reels-adı>.json okunur
// Çıktı:     reklam/cikti/<reels-adı>-reels.mp4 (1080x1920, 30 fps, sessiz ses izi; müziği Instagram'da ekleyin)
//
// reels JSON örneği:
// { "sahneler": [
//     { "medya": "medya/karsilama.jpg", "sure": 3, "baslik": "Kapıda *isminizle*", "alt": "Şoförünüz sizi bekliyor" },
//     { "medya": "medya/vito.mp4", "baslangic": 2, "sure": 4, "baslik": "Mercedes Vito" },
//     { "kapanis": true, "sure": 3, "baslik": "Antalya Havalimanı *VIP Transfer*", "buton": "WhatsApp ile rezervasyon" } ] }
// medya boşsa marka renginde düz arka plan kullanılır. Fotoğraflar yavaşça yakınlaşır (Ken Burns).
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const KOK = __dirname;
const W = 1080, H = 1920, FPS = 30;
const ad = process.argv[2];
if (!ad) { console.error('Kullanım: node reklam/video.js <reels-adı>'); process.exit(1); }
const tanim = JSON.parse(fs.readFileSync(path.join(KOK, 'reels', ad + '.json'), 'utf8'));
const marka = JSON.parse(fs.readFileSync(path.join(KOK, 'marka.json'), 'utf8'));
const gecici = fs.mkdtempSync(path.join(require('os').tmpdir(), 'reels-'));
const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' });

(async () => {
  const tarayici = await chromium.launch();
  const parcalar = [];
  for (const [i, s] of tanim.sahneler.entries()) {
    const sure = s.sure || 3;
    // 1) Yazı katmanını saydam PNG olarak çiz
    const sayfa = await tarayici.newPage({ viewport: { width: W, height: H } });
    await sayfa.goto('file://' + path.join(KOK, 'sablon', 'sahne.html'));
    await sayfa.evaluate(async ([m, ss]) => { await window.doldur(m, ss); }, [marka, s]);
    await sayfa.evaluate(() => document.fonts.ready);
    const katman = path.join(gecici, `k${i}.png`);
    await sayfa.screenshot({ path: katman, omitBackground: !s.kapanis });
    await sayfa.close();

    // 2) Arka planı hazırla ve katmanı üstüne bindir
    const cikti = path.join(gecici, `p${i}.mp4`);
    const kirp = `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},setsar=1`;
    const solma = `fade=t=in:st=0:d=0.3,fade=t=out:st=${sure - 0.3}:d=0.3`;
    const sessiz = ['-f', 'lavfi', '-t', String(sure), '-i', 'anullsrc=r=44100:cl=stereo'];
    const kodla = ['-map', '[v]', '-map', '2:a', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-preset', 'medium', '-crf', '20', '-c:a', 'aac', '-shortest', '-t', String(sure), cikti];
    const medya = s.medya && !s.kapanis ? path.resolve(KOK, s.medya) : null;
    if (medya && /\.(mp4|mov|m4v|webm)$/i.test(medya)) {
      ff(['-ss', String(s.baslangic || 0), '-t', String(sure), '-i', medya, '-loop', '1', '-i', katman, ...sessiz,
        '-filter_complex', `[0:v]${kirp},fps=${FPS}[a];[a][1:v]overlay=0:0,${solma}[v]`, ...kodla]);
    } else if (medya) {
      const kare = Math.round(sure * FPS);
      ff(['-loop', '1', '-i', medya, '-loop', '1', '-i', katman, ...sessiz,
        '-filter_complex', `[0:v]scale=${W * 2}:${H * 2}:force_original_aspect_ratio=increase,crop=${W * 2}:${H * 2},zoompan=z='min(zoom+0.0008,1.12)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${kare}:s=${W}x${H}:fps=${FPS},setsar=1[a];[a][1:v]overlay=0:0,${solma}[v]`, ...kodla]);
    } else {
      // Medya yoksa: kapanış kartı zaten dolu; diğerlerinde marka renginde zemin
      ff(['-f', 'lavfi', '-i', `color=c=${marka.renk_ana}:s=${W}x${H}:r=${FPS}`, '-loop', '1', '-i', katman, ...sessiz,
        '-filter_complex', `[0:v][1:v]overlay=0:0,${solma}[v]`, ...kodla]);
    }
    parcalar.push(cikti);
    console.log(`Sahne ${i + 1}/${tanim.sahneler.length} hazır`);
  }
  await tarayici.close();

  // 3) Sahneleri birleştir
  const liste = path.join(gecici, 'liste.txt');
  fs.writeFileSync(liste, parcalar.map(p => `file '${p}'`).join('\n'));
  fs.mkdirSync(path.join(KOK, 'cikti'), { recursive: true });
  const son = path.join(KOK, 'cikti', `${ad}-reels.mp4`);
  ff(['-f', 'concat', '-safe', '0', '-i', liste, '-c', 'copy', '-movflags', '+faststart', son]);
  // Önizleme için kapak resmi (ilk sahnenin 1. saniyesi)
  ff(['-ss', '1', '-i', son, '-frames:v', '1', path.join(KOK, 'cikti', `${ad}-reels-kapak.jpg`)]);
  fs.rmSync(gecici, { recursive: true, force: true });
  console.log('Hazır: ' + path.relative(path.dirname(KOK), son));
})();
