// Logo 5. tur: E1 düzenleme — taç "I"nın noktası gibi, kırmızı TÜRSAB bandı (altın yazı) VIP'ye bitişik, gösterişli yazı tipleri.
const fs=require('fs'),path=require('path');
const G='#D9B36C',C='#F5F1E8',B='#0A0A0B';
const fontlar={F1:["Cinzel Decorative",900,'Cinzel Decorative (en süslü)'],F2:["Cinzel",800,'Cinzel (Roma imparatorluk harfleri)'],F3:["Playfair Display SC",900,'Playfair Display (klasik, kalın)']};
const tac=`<path d="M-50 18 L-56 -22 L-30 0 L-14 -32 L0 -6 L14 -32 L30 0 L56 -22 L50 18 Z"/><rect x="-50" y="22" width="100" height="9" rx="3"/><circle cx="-56" cy="-26" r="6"/><circle cx="-14" cy="-36" r="6"/><circle cx="14" cy="-36" r="6"/><circle cx="56" cy="-26" r="6"/><circle cx="0" cy="-48" r="7"/>`;
const svg=(k,zemin,altyazi=true)=>{const [fam,w]=fontlar[k];const a=zemin==='acik';const id=k+zemin+(altyazi?'t':'p');
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${altyazi?'0 0 500 500':'95 40 310 310'}" data-k="${k}" data-id="${id}">
<defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DFA6"/><stop offset=".5" stop-color="${G}"/><stop offset="1" stop-color="#A9823F"/></linearGradient>
<linearGradient id="r${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A32626"/><stop offset="1" stop-color="#6E1212"/></linearGradient></defs>
<rect x="0" y="0" width="500" height="500" fill="${a?'#FFFFFF':B}"/>
<g class="tac" fill="url(#g${id})">${tac}</g>
<text class="vip" x="250" y="250" text-anchor="middle" font-family="${fam}" font-weight="${w}" font-size="140" fill="url(#g${id})">VIP</text>
<rect class="bant" x="150" y="250" width="200" height="40" fill="url(#r${id})" stroke="url(#g${id})" stroke-width="2"/>
<text class="bantyazi" x="250" y="277" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="19" fill="url(#g${id})" letter-spacing="4">TÜRSAB 13848</text>
${altyazi?`<text x="250" y="390" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="34" fill="${a?B:C}" letter-spacing="4">ANTALYA AIRPORT</text>
<text x="250" y="428" text-anchor="middle" font-family="Montserrat" font-weight="500" font-size="16" fill="${a?'#A9823F':G}" letter-spacing="9">VIP TRANSFER</text>`:''}</svg>`};
const duzenle=`for(const s of document.querySelectorAll('svg[data-k]')){
 const t=s.querySelector('.vip'); const bb=t.getBBox(); const iE=t.getExtentOfChar(1);
 const base=250; const ix=iE.x+iE.width/2; const stem=iE.width;
 // taç: I'nın üstünde, nokta gibi küçük; genişlik ≈ I genişliğinin 1.5 katı
 const capTop=base-t.getAttribute('font-size')*0.70; const sc=Math.max(0.42,stem*1.6/112);
 s.querySelector('.tac').setAttribute('transform','translate('+ix+' '+(capTop-5-31*sc)+') scale('+sc+')');
 const bant=s.querySelector('.bant'); const bw=bb.width+16; bant.setAttribute('x',250-bw/2); bant.setAttribute('width',bw); bant.setAttribute('y',base);
 const by=s.querySelector('.bantyazi'); by.setAttribute('y',base+27); const fs=Math.min(19,bw/9.2); by.setAttribute('font-size',fs);}`;
const html=`<html><head><link rel="stylesheet" href="file://${path.resolve(__dirname,'../fontlar/fontlar.css')}"><style>
body{margin:0;background:#1b1b1d;font-family:Montserrat;color:${C};width:1600px;padding:30px;box-sizing:border-box}
h1{font-size:30px;margin:0 0 6px}.alt{opacity:.75;margin:0 0 22px;font-size:18px}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:30px}.k{text-align:center}.ust{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ust svg{width:100%;border-radius:8px;display:block}
.n{font-size:28px;font-weight:700;color:${G};margin:12px 0 2px}.d{font-size:17px}
.r{display:flex;justify-content:center;gap:22px;align-items:center;margin-top:10px}.ig{width:130px;height:130px;border-radius:50%;overflow:hidden;border:2px solid #555}.ig svg,.mini svg{width:100%;height:100%;display:block}.mini{width:46px;height:46px;border-radius:50%;overflow:hidden;border:1px solid #555}.s{font-size:13px;opacity:.65}
</style></head><body><h1>Logo E1 — düzenleme: taç = I'nın noktası · kırmızı TÜRSAB bandı · bitişik</h1><p class="alt">3 farklı gösterişli yazı tipi. Her biri: koyu zemin · beyaz zemin · Instagram profili · küçük boy</p><div class="g">
${Object.keys(fontlar).map(k=>`<div class="k"><div class="ust">${svg(k,'koyu')}${svg(k,'acik')}</div><div class="n">${k}</div><div class="d">${fontlar[k][2]}</div>
<div class="r"><div class="ig">${svg(k,'koyu',false).replace(/data-id="([^"]+)"/,'data-id="$1a"').replace(/(g|r)(F\dkoyup)/g,'$1$2a')}</div><div class="mini">${svg(k,'koyu',false).replace(/(g|r)(F\dkoyup)/g,'$1$2b')}</div></div><div class="s">profil · küçük</div></div>`).join('')}
</div></body></html>`;
const out=process.argv[2]||'logo-taslak-5.png';
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:2});
const tmp=path.join(require('os').tmpdir(),'logo5-'+process.pid+'.html');fs.writeFileSync(tmp,html);await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.evaluate(duzenle);await p.waitForTimeout(200);await p.screenshot({path:out,fullPage:true});
const svgs=await p.evaluate(()=>[...document.querySelectorAll('.ust svg')].map(s=>[s.dataset.id,s.outerHTML]));
for(const [id,x] of svgs)fs.writeFileSync(path.join(__dirname,'taslak5-'+id+'.svg'),x);
await b.close();})();
