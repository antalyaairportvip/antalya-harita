// Logo 6. tur: F1 (Cinzel Decorative) seçildi. TÜRSAB yerine site adresi, arka plan yok (şeffaf).
// Çıktı: logo-F1-seffaf.png (şeffaf), logo-F1-seffaf.svg, önizleme sayfası (argv[2]).
const fs=require('fs'),path=require('path');
const SITE='ANTALYAAIRPORTVIP.COM';
const tac=`<path d="M-50 18 L-56 -22 L-30 0 L-14 -32 L0 -6 L14 -32 L30 0 L56 -22 L50 18 Z"/><rect x="-50" y="22" width="100" height="9" rx="3"/><circle cx="-56" cy="-26" r="6"/><circle cx="-14" cy="-36" r="6"/><circle cx="14" cy="-36" r="6"/><circle cx="56" cy="-26" r="6"/><circle cx="0" cy="-48" r="7"/>`;
let n=0;
const svg=(altyazi=true)=>{const id='L'+(n++);
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${altyazi?'40 55 420 360':'45 -10 410 410'}" data-id="${id}">
<defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DFA6"/><stop offset=".5" stop-color="#D9B36C"/><stop offset="1" stop-color="#A9823F"/></linearGradient>
<linearGradient id="r${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A32626"/><stop offset="1" stop-color="#6E1212"/></linearGradient></defs>
<g class="tac" fill="url(#g${id})">${tac}</g>
<text class="vip" x="250" y="250" text-anchor="middle" font-family="Cinzel Decorative" font-weight="900" font-size="140" fill="url(#g${id})">VIP</text>
<rect class="bant" x="150" y="250" width="200" height="40" fill="url(#r${id})" stroke="url(#g${id})" stroke-width="2"/>
<text class="bantyazi" x="250" y="277" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="14" fill="url(#g${id})" letter-spacing="1.5">${SITE}</text>
${altyazi?`<text x="250" y="350" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="30" fill="url(#g${id})" letter-spacing="3">ANTALYA AIRPORT</text>
<text x="250" y="388" text-anchor="middle" font-family="Montserrat" font-weight="600" font-size="16" fill="url(#g${id})" letter-spacing="9">VIP TRANSFER</text>`:''}</svg>`};
const duzenle=`for(const s of document.querySelectorAll('svg[data-id]')){
 const t=s.querySelector('.vip'); const bb=t.getBBox(); const iE=t.getExtentOfChar(1);
 const base=250; const ix=iE.x+iE.width/2; const stem=iE.width;
 const capTop=base-140*0.70; const sc=Math.max(0.42,stem*1.6/112);
 s.querySelector('.tac').setAttribute('transform','translate('+ix+' '+(capTop-5-31*sc)+') scale('+sc+')');
 const bw=bb.width+16; const bant=s.querySelector('.bant'); bant.setAttribute('x',250-bw/2); bant.setAttribute('width',bw); bant.setAttribute('y',base);
 const by=s.querySelector('.bantyazi'); const L=by.getComputedTextLength(); const f=14*(bw-18)/L; by.setAttribute('font-size',f); by.setAttribute('letter-spacing',1.5*f/14); by.setAttribute('y',base+20+f*0.36);}`;
const dama='background-color:#fff;background-image:linear-gradient(45deg,#ccc 25%,transparent 25%,transparent 75%,#ccc 75%),linear-gradient(45deg,#ccc 25%,transparent 25%,transparent 75%,#ccc 75%);background-size:24px 24px;background-position:0 0,12px 12px';
const kutu=(st,ic)=>`<div class="kt" style="${st}">${ic}</div>`;
const html=`<html><head><link rel="stylesheet" href="file://${path.resolve(__dirname,'../fontlar/fontlar.css')}"><style>
body{margin:0;background:#1b1b1d;font-family:Montserrat;color:#F5F1E8;width:1600px;padding:30px;box-sizing:border-box}
h1{font-size:30px;margin:0 0 6px}.alt{opacity:.75;margin:0 0 22px;font-size:18px}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.kt{border-radius:10px;padding:18px;aspect-ratio:1;display:flex;align-items:center;justify-content:center}.kt svg{width:100%}
.e{text-align:center;font-size:16px;opacity:.8;margin-top:6px}.r{display:flex;gap:40px;align-items:center;margin-top:28px}
.ig{width:200px;height:200px;border-radius:50%;overflow:hidden;background:#0A0A0B;border:2px solid #555}.ig svg{width:100%;height:100%;display:block}
#tek{position:absolute;left:0;top:2000px;width:1140px;height:858px;background:transparent}#tek svg{width:100%;height:100%;display:block}
</style></head><body><h1>Logo F1 — TÜRSAB yerine site adresi · arka plan yok (şeffaf)</h1><p class="alt">Aynı şeffaf logo, farklı zeminlerin üstünde nasıl görünür</p>
<div class="g"><div>${kutu(dama,svg())}<div class="e">şeffaf (damalı = boşluk)</div></div><div>${kutu('background:#0A0A0B',svg())}<div class="e">siyah zemin</div></div><div>${kutu('background:#fff',svg())}<div class="e">beyaz zemin</div></div><div>${kutu('background:linear-gradient(160deg,#2c4a63,#8a6d4a)',svg())}<div class="e">renkli / fotoğraf üstü</div></div></div>
<div class="r"><div class="ig">${svg(false)}</div><div style="font-size:18px;opacity:.8">Instagram / Facebook profil resmi<br>(yuvarlak içinde siyah zemin)</div></div>
<div id="tek">${svg()}</div></body></html>`;
const out=process.argv[2]||'logo-taslak-6.png';
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:2});
const tmp=path.join(require('os').tmpdir(),'logo6-'+process.pid+'.html');fs.writeFileSync(tmp,html);await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.evaluate(duzenle);await p.waitForTimeout(200);
await p.screenshot({path:out,clip:{x:0,y:0,width:1600,height:860}});
await p.evaluate(()=>{document.documentElement.style.background='transparent';document.body.style.background='transparent'});await p.locator('#tek').screenshot({path:path.join(__dirname,'logo-F1-seffaf.png'),omitBackground:true});
fs.writeFileSync(path.join(__dirname,'logo-F1-seffaf.svg'),await p.evaluate(()=>document.querySelector('#tek svg').outerHTML));
await b.close();})();
