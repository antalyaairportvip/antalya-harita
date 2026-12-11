// Logo 4. tur: taçlı VIP + TÜRSAB 13848 (kullanıcının eski Canva logosunun tarifi) ve tabela ile birleşimi.
const fs=require('fs'),path=require('path');
const G='#D9B36C',G2='#B8914A',C='#F5F1E8',B='#0A0A0B';
const grad=id=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F0D69C"/><stop offset=".5" stop-color="${G}"/><stop offset="1" stop-color="${G2}"/></linearGradient></defs>`;
const tac=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${f}">
 <path d="M-50 18 L-56 -22 L-30 0 L-14 -32 L0 -6 L14 -32 L30 0 L56 -22 L50 18 Z"/>
 <rect x="-50" y="22" width="100" height="9" rx="3"/>
 <circle cx="-56" cy="-26" r="6"/><circle cx="-14" cy="-36" r="6"/><circle cx="14" cy="-36" r="6"/><circle cx="56" cy="-26" r="6"/><circle cx="0" cy="-48" r="7"/>
 <path d="M0 -44 L0 -10" stroke="${f}" stroke-width="0"/></g>`;
const ucak=(x,y,s,r,f)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="${f}"><path d="M0 -20 C2 -20 3 -17 3 -14 L3 -5 L20 4 L20 8 L3 3 L3 12 L8 16 L8 19 L0 17 L-8 19 L-8 16 L-3 12 L-3 3 L-20 8 L-20 4 L-3 -5 L-3 -14 C-3 -17 -2 -20 0 -20 Z"/></g>`;
// E1: taç + büyük altın VIP + TÜRSAB 13848 dekupe bant
const E1=(id,zemin)=>{const ic=zemin==='acik'?'#FFFFFF':B;return `${grad(id)}
 ${tac(250,92,1.05,`url(#${id})`)}
 <text x="250" y="232" text-anchor="middle" font-family="Cormorant Garamond" font-weight="600" font-size="150" fill="url(#${id})" letter-spacing="4">VIP</text>
 <rect x="150" y="250" width="200" height="34" rx="4" fill="url(#${id})"/>
 <text x="250" y="274" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="17" fill="${ic}" letter-spacing="4">TÜRSAB 13848</text>`};
// E2: karşılama tabelası + taç + TÜRSAB
const E2=(id,zemin)=>{const ic=zemin==='acik'?'#FFFFFF':B;return `${grad(id)}
 ${tac(250,74,0.72,`url(#${id})`)}
 <rect x="236" y="250" width="28" height="62" rx="8" fill="url(#${id})"/>
 <rect x="138" y="104" width="224" height="150" rx="20" fill="url(#${id})"/>
 <rect x="150" y="116" width="200" height="126" rx="12" fill="none" stroke="${B}" stroke-width="2.5" opacity=".5"/>
 <text x="250" y="198" text-anchor="middle" font-family="Cormorant Garamond" font-weight="600" font-size="90" fill="${B}" letter-spacing="2">VIP</text>
 <rect x="172" y="210" width="156" height="24" rx="3" fill="${B}"/>
 <text x="250" y="227" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="12.5" fill="url(#${id})" letter-spacing="3">TÜRSAB 13848</text>`};
const S={E1,E2};
const yazi=(r1,r2)=>`<text x="250" y="402" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="31" fill="${r1}" letter-spacing="5">ANTALYA AIRPORT</text>
 <text x="250" y="440" text-anchor="middle" font-family="Montserrat" font-weight="500" font-size="17" fill="${r2}" letter-spacing="9">VIP TRANSFER</text>`;
const tam=(k,z)=>{const a=z==='acik';return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><rect width="500" height="500" fill="${a?'#FFFFFF':B}"/>${S[k](k+z,z)}${yazi(a?B:C,a?G2:G)}</svg>`};
const profil=(k,n)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="90 25 320 320"><rect x="0" y="0" width="500" height="500" fill="${B}"/>${S[k](k+'p'+n,'koyu')}</svg>`;
const ac={E1:'Eski Canva logonuzun tarifi: taç, altın VIP, altında TÜRSAB 13848 bandı.',E2:'Seçtiğiniz karşılama tabelası + taç + tabelada TÜRSAB 13848.'};
for(const k in S)fs.writeFileSync(path.join(__dirname,`taslak4-${k}.svg`),tam(k,'koyu'));
const html=`<html><head><link rel="stylesheet" href="file://${path.resolve(__dirname,'../fontlar/fontlar.css')}"><style>
body{margin:0;background:#1b1b1d;font-family:Montserrat;color:${C};width:1600px;padding:30px;box-sizing:border-box}
h1{font-size:30px;margin:0 0 6px}.alt{opacity:.75;margin:0 0 22px;font-size:18px}
.g{display:grid;grid-template-columns:1fr 1fr;gap:40px}.k{text-align:center}.ust{display:grid;grid-template-columns:1fr 1fr;gap:12px}.ust svg{width:100%;border-radius:8px;display:block}
.n{font-size:30px;font-weight:700;color:${G};margin:12px 0 2px}.d{font-size:18px;line-height:1.35}
.r{display:flex;justify-content:center;gap:22px;align-items:center;margin-top:10px}.ig{width:130px;height:130px;border-radius:50%;overflow:hidden;border:2px solid #555}.ig svg,.mini svg{width:100%;height:100%;display:block}.mini{width:46px;height:46px;border-radius:50%;overflow:hidden;border:1px solid #555}.s{font-size:13px;opacity:.65}
</style></head><body><h1>Logo — 4. tur: taçlı VIP + TÜRSAB 13848</h1><p class="alt">Koyu zemin · beyaz zemin · Instagram profil yuvarlağı · küçük boy</p><div class="g">
${Object.keys(S).map(k=>`<div class="k"><div class="ust">${tam(k,'koyu')}${tam(k,'acik')}</div><div class="n">${k}</div><div class="d">${ac[k]}</div><div class="r"><div class="ig">${profil(k,1)}</div><div class="mini">${profil(k,2)}</div></div><div class="s">profil · küçük</div></div>`).join('')}
</div></body></html>`;
const out=process.argv[2]||'logo-taslak-4.png';
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:2});
const tmp=path.join(require('os').tmpdir(),'logo4-'+process.pid+'.html');fs.writeFileSync(tmp,html);await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);await p.screenshot({path:out,fullPage:true});await b.close();})();
