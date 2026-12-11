// SON LOGO (2026-12-11): W1 tasarımı + W7'nin kırmızı taşlı tacı (haçsız), şeffaf zemin, bantta site adresi.
// Çıktı: logo-son-seffaf.png (şeffaf, yüksek çözünürlük), logo-son.svg, önizleme (argv[2]).
const fs=require('fs'),path=require('path');
const SITE='antalyaairportvip.com';
const tac=(id)=>`<path d="M-52 16 L-60 -26 L-36 -4 L-26 -36 L-12 -8 L0 -44 L12 -8 L26 -36 L36 -4 L60 -26 L52 16 Z"/><rect x="-54" y="16" width="108" height="15" rx="3"/>
<circle cx="-60" cy="-30" r="5.5"/><circle cx="-26" cy="-40" r="5.5"/><circle cx="26" cy="-40" r="5.5"/><circle cx="60" cy="-30" r="5.5"/><circle cx="0" cy="-49" r="6.5"/>
<g fill="url(#r${id})" stroke="#F6DFA6" stroke-width="1"><circle cx="-34" cy="23.5" r="4.5"/><circle cx="0" cy="23.5" r="5"/><circle cx="34" cy="23.5" r="4.5"/><ellipse cx="0" cy="-14" rx="5" ry="7"/></g>`;
let n=0;
const svg=()=>{const id='S'+(n++);const g=`url(#g${id})`;
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="95 70 310 232" data-s="1">
<defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DFA6"/><stop offset=".5" stop-color="#D9B36C"/><stop offset="1" stop-color="#A9823F"/></linearGradient>
<linearGradient id="r${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A32626"/><stop offset="1" stop-color="#6E1212"/></linearGradient></defs>
<g class="tac" fill="${g}">${tac(id)}</g>
<text class="vip" x="250" y="250" text-anchor="middle" font-family="Cinzel Decorative" font-weight="900" font-size="140" fill="${g}">VIP</text>
<rect class="bant" x="150" y="250" width="200" height="40" fill="url(#r${id})" stroke="${g}" stroke-width="2"/>
<text class="bantyazi" x="250" y="277" text-anchor="middle" font-family="Cormorant Garamond" font-weight="600" font-size="14" fill="${g}" letter-spacing="1">${SITE}</text></svg>`};
const duzenle=`for(const s of document.querySelectorAll('svg[data-s]')){
 const t=s.querySelector('.vip'); const bb=t.getBBox(); const iE=t.getExtentOfChar(1);
 const base=250; const ix=iE.x+iE.width/2; const stem=iE.width;
 const capTop=base-140*0.70; const sc=Math.max(0.42,stem*1.6/112);
 s.querySelector('.tac').setAttribute('transform','translate('+ix+' '+(capTop-5-31*sc)+') scale('+sc+')');
 const bw=bb.width+16; const bant=s.querySelector('.bant'); bant.setAttribute('x',250-bw/2); bant.setAttribute('width',bw); bant.setAttribute('y',base);
 const by=s.querySelector('.bantyazi'); const L=by.getComputedTextLength(); const f=Math.min(30,14*(bw-22)/L); by.setAttribute('font-size',f); by.setAttribute('letter-spacing',f/14); by.setAttribute('y',base+20+f*0.27);
 const b=s.getBBox(),p=6; s.setAttribute('viewBox',(b.x-p)+' '+(b.y-p)+' '+(b.width+2*p)+' '+(b.height+2*p));}`;
const dama='background-color:#fff;background-image:linear-gradient(45deg,#ccc 25%,transparent 25%,transparent 75%,#ccc 75%),linear-gradient(45deg,#ccc 25%,transparent 25%,transparent 75%,#ccc 75%);background-size:24px 24px;background-position:0 0,12px 12px';
const kutu=(st,e)=>`<div><div class="kt" style="${st}">${svg()}</div><div class="e">${e}</div></div>`;
const html=`<html><head><link rel="stylesheet" href="file://${path.resolve(__dirname,'../fontlar/fontlar.css')}"><style>
body{margin:0;background:#1b1b1d;font-family:Montserrat;color:#F5F1E8;width:1600px;padding:30px;box-sizing:border-box}
h1{font-size:30px;margin:0 0 6px}.alt{opacity:.75;margin:0 0 22px;font-size:18px}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.kt{border-radius:10px;padding:40px 28px;aspect-ratio:1;display:flex;align-items:center;justify-content:center;box-sizing:border-box}.kt svg{width:100%}
.e{text-align:center;font-size:16px;opacity:.8;margin-top:6px}
#tek{position:absolute;left:0;top:1500px;width:1500px}#tek svg{width:100%;display:block}
</style></head><body><h1>Son logo — W1 + W7'nin tacı (artısız) · zemin yok</h1><p class="alt">Aynı şeffaf logo farklı zeminlerde (reklamın içine böyle yerleşecek)</p>
<div class="g">${kutu(dama,'şeffaf (damalı = boşluk)')}${kutu('background:#0A0A0B','siyah zemin')}${kutu('background:#fff','beyaz zemin')}${kutu('background:linear-gradient(160deg,#2c4a63,#8a6d4a)','renkli / fotoğraf üstü')}</div>
<div id="tek">${svg()}</div></body></html>`;
const out=process.argv[2]||'logo-son-onizleme.png';
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:2});
const tmp=path.join(require('os').tmpdir(),'logoson-'+process.pid+'.html');fs.writeFileSync(tmp,html);await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.evaluate(duzenle);await p.waitForTimeout(200);
await p.screenshot({path:out,clip:{x:0,y:0,width:1600,height:600}});
await p.evaluate(()=>{document.documentElement.style.background='transparent';document.body.style.background='transparent'});
await p.locator('#tek').screenshot({path:path.join(__dirname,'logo-son-seffaf.png'),omitBackground:true});
fs.writeFileSync(path.join(__dirname,'logo-son.svg'),await p.evaluate(()=>document.querySelector('#tek svg').outerHTML));
await b.close();})();
