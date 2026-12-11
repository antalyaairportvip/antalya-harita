// Logo 3. tur: D (Karşılama tabelası) geliştirme. node reklam/logo/taslaklar-3.js <cikti.png>
const fs=require('fs'),path=require('path');
const G='#D9B36C',G2='#B8914A',C='#F5F1E8',B='#0A0A0B';
const ucak=(x,y,s,r,f)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="${f}"><path d="M0 -20 C2 -20 3 -17 3 -14 L3 -5 L20 4 L20 8 L3 3 L3 12 L8 16 L8 19 L0 17 L-8 19 L-8 16 L-3 12 L-3 3 L-20 8 L-20 4 L-3 -5 L-3 -14 C-3 -17 -2 -20 0 -20 Z"/></g>`;
const grad=id=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9C98A"/><stop offset=".55" stop-color="${G}"/><stop offset="1" stop-color="${G2}"/></linearGradient></defs>`;
// semboller (250x250 kutu: 125..375 x, 60..310 y civarı)
const S={
 D1:(id,ucakRenk)=>`${grad(id)}<g transform="rotate(-7 250 175)">
   <rect x="236" y="240" width="28" height="80" rx="8" fill="url(#${id})"/>
   <rect x="140" y="105" width="220" height="145" rx="20" fill="url(#${id})"/>
   <rect x="152" y="117" width="196" height="121" rx="12" fill="none" stroke="${B}" stroke-width="2.5" opacity=".55"/>
   <text x="250" y="205" text-anchor="middle" font-family="Cormorant Garamond" font-weight="600" font-size="92" fill="${B}" letter-spacing="2">VIP</text>
   <text x="250" y="228" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="14" fill="${B}" letter-spacing="7">WELCOME</text></g>
   <path d="M96 150 Q150 70 262 58" fill="none" stroke="${ucakRenk}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity=".9"/>
   ${ucak(290,56,1.35,78,ucakRenk)}`,
 D2:(id,ucakRenk)=>`${grad(id)}
   <path d="M150 112 H350 A18 18 0 0 1 368 130 V160 A16 16 0 0 0 368 192 V222 A18 18 0 0 1 350 240 H150 A18 18 0 0 1 132 222 V192 A16 16 0 0 0 132 160 V130 A18 18 0 0 1 150 112 Z" fill="url(#${id})"/>
   <line x1="300" y1="126" x2="300" y2="226" stroke="${B}" stroke-width="2.5" stroke-dasharray="6 6" opacity=".55"/>
   <text x="218" y="196" text-anchor="middle" font-family="Cormorant Garamond" font-weight="600" font-size="80" fill="${B}">VIP</text>
   <text x="218" y="222" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="12" fill="${B}" letter-spacing="6">WELCOME</text>
   ${ucak(334,176,1.25,90,B)}
   <rect x="238" y="240" width="24" height="72" rx="7" fill="url(#${id})"/>`,
 D3:(id,ucakRenk)=>`${grad(id)}
   <circle cx="250" cy="185" r="128" fill="none" stroke="${G}" stroke-width="4"/>
   ${ucak(250,57,1.2,90,ucakRenk)}
   <rect x="160" y="125" width="180" height="112" rx="16" fill="url(#${id})"/>
   <text x="250" y="198" text-anchor="middle" font-family="Cormorant Garamond" font-weight="600" font-size="76" fill="${B}">VIP</text>
   <text x="250" y="222" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="11" fill="${B}" letter-spacing="6">WELCOME</text>
   <rect x="239" y="237" width="22" height="66" rx="6" fill="url(#${id})"/>`
};
const yazi=(r1,r2)=>`<text x="250" y="402" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="31" fill="${r1}" letter-spacing="5">ANTALYA AIRPORT</text>
 <text x="250" y="440" text-anchor="middle" font-family="Montserrat" font-weight="500" font-size="17" fill="${r2}" letter-spacing="9">VIP TRANSFER</text>`;
const tam=(k,zemin)=>{const kara=zemin==='acik';const bg=kara?'#FFFFFF':B;const id=k+(kara?'a':'k');
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><rect width="500" height="500" fill="${bg}"/>${S[k](id,kara?B:C)}${yazi(kara?B:C,kara?G2:G)}</svg>`};
const profil=(k,n)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="95 40 310 310"><rect x="0" y="0" width="500" height="500" fill="${B}"/>${S[k](k+'p'+n,C)}</svg>`;
const ac={D1:'Eğik tabela + uçağın noktalı rotası. Hareketli, "hoş geldiniz" hissi.',D2:'Tabela + biniş kartı (boarding pass) birleşimi: kenarda kesik, yırtma çizgisi, uçak.',D3:'Yuvarlak rozet içinde tabela, üstte uçak. Profil fotoğrafına en uygun.'};
for(const k in S){fs.writeFileSync(path.join(__dirname,`taslak3-${k}.svg`),tam(k,'koyu'));}
const html=`<html><head><link rel="stylesheet" href="file://${path.resolve(__dirname,'../fontlar/fontlar.css')}"><style>
body{margin:0;background:#1b1b1d;font-family:Montserrat;color:${C};width:1600px;padding:30px;box-sizing:border-box}
h1{font-size:30px;margin:0 0 6px}.alt{opacity:.75;margin:0 0 22px;font-size:18px}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:28px}.k{text-align:center}.k svg{display:block}
.ust{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ust svg{width:100%;border-radius:8px}
.n{font-size:30px;font-weight:700;color:${G};margin:12px 0 2px}.d{font-size:17px;line-height:1.35;min-height:48px}
.r{display:flex;justify-content:center;gap:22px;align-items:center;margin-top:8px}.ig{width:120px;height:120px;border-radius:50%;overflow:hidden;border:2px solid #555}.ig svg,.mini svg{width:100%;height:100%}.mini{width:44px;height:44px;border-radius:50%;overflow:hidden;border:1px solid #555}.s{font-size:13px;opacity:.65}
</style></head><body><h1>Logo D — 3. tur: karşılama tabelası, 3 farklı çizim</h1><p class="alt">Her biri: koyu zemin · açık (beyaz) zemin · Instagram profil yuvarlağı · küçük boy</p><div class="g">
${Object.keys(S).map((k,i)=>`<div class="k"><div class="ust">${tam(k,'koyu')}${tam(k,'acik')}</div><div class="n">${k}</div><div class="d">${ac[k]}</div>
<div class="r"><div class="ig">${profil(k,1)}</div><div class="mini">${profil(k,2)}</div></div><div class="s">profil · küçük</div></div>`).join('')}
</div></body></html>`;
const out=process.argv[2]||'logo-taslak-3.png';
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:2});
const tmp=path.join(require('os').tmpdir(),'logo3-'+process.pid+'.html');fs.writeFileSync(tmp,html);await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);await p.screenshot({path:out,fullPage:true});await b.close();})();
