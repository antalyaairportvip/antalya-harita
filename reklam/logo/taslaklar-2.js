// Logo taslakları (2. tur). Çalıştır: node reklam/logo/taslaklar-2.js <cikti.png>
const G='#D9B36C', C='#F5F1E8', B='#0A0A0B', T='#3FB8AF';
const ucak=(x,y,s,r,f)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="${f}"><path d="M0 -20 C2 -20 3 -17 3 -14 L3 -5 L20 4 L20 8 L3 3 L3 12 L8 16 L8 19 L0 17 L-8 19 L-8 16 L-3 12 L-3 3 L-20 8 L-20 4 L-3 -5 L-3 -14 C-3 -17 -2 -20 0 -20 Z"/></g>`;
const kemer=(x,w,top,base)=>`M${x-w/2} ${base} V${top+w/2} A${w/2} ${w/2} 0 0 1 ${x+w/2} ${top+w/2} V${base}`;
const sembol={
 A:`<path d="${kemer(250,62,120,300)}" fill="none" stroke="${G}" stroke-width="14"/>
    <path d="${kemer(168,46,165,300)}" fill="none" stroke="${G}" stroke-width="12"/>
    <path d="${kemer(332,46,165,300)}" fill="none" stroke="${G}" stroke-width="12"/>
    <rect x="128" y="300" width="244" height="12" fill="${G}"/>${ucak(250,72,1.4,0,C)}`,
 B:`<path d="M150 320 L244 92 M350 320 L256 92" stroke="${G}" stroke-width="20" stroke-linecap="round"/>
    <path d="M250 320 V250 M250 190 V140" stroke="${C}" stroke-width="7" stroke-dasharray="16 14"/>
    ${ucak(250,215,2.6,0,C)}`,
 C:`<defs><clipPath id="cc"><circle cx="250" cy="205" r="118"/></clipPath></defs>
    <circle cx="250" cy="205" r="118" fill="#111"/>
    <g clip-path="url(#cc)"><circle cx="250" cy="232" r="72" fill="${G}"/>
    <rect x="120" y="232" width="260" height="120" fill="#0d2b33"/>
    <path d="M130 248 Q170 236 210 248 T290 248 T370 248" fill="none" stroke="${T}" stroke-width="7"/>
    <path d="M130 274 Q170 262 210 274 T290 274 T370 274" fill="none" stroke="${T}" stroke-width="6" opacity=".7"/>
    <path d="M130 300 Q170 288 210 300 T290 300 T370 300" fill="none" stroke="${T}" stroke-width="5" opacity=".45"/></g>
    <circle cx="250" cy="205" r="118" fill="none" stroke="${G}" stroke-width="6"/>${ucak(238,192,2.1,-30,B)}`,
 D:`<line x1="250" y1="250" x2="250" y2="330" stroke="${G}" stroke-width="10" stroke-linecap="round"/>
    <rect x="140" y="110" width="220" height="140" rx="18" fill="${G}" transform="rotate(-6 250 180)"/>
    <g transform="rotate(-6 250 180)"><text x="250" y="212" text-anchor="middle" font-family="Cormorant Garamond" font-weight="600" font-size="88" fill="${B}">VIP</text>
    <text x="250" y="236" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="15" fill="${B}" letter-spacing="5">WELCOME</text></g>
    ${ucak(372,92,1.3,35,C)}`
};
const yazi=(renk2)=>`<text x="250" y="400" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="31" fill="${C}" letter-spacing="5">ANTALYA AIRPORT</text>
 <text x="250" y="446" text-anchor="middle" font-family="Cormorant Garamond" font-weight="600" font-size="40" fill="${renk2||G}" letter-spacing="14">VIP</text>`;
const svg=(k,tam)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${tam?'0 0 500 500':'110 60 280 280'}"><rect x="0" y="0" width="500" height="500" fill="${B}"/>${sembol[k]}${tam?yazi(k==='C'?G:G):''}</svg>`;
const ac={A:['Antalya Kapısı','Hadrian Kapısı\'nın 3 kemeri + uçak. Antalya\'nın simgesi: "şehre giriş kapınız".'],
 B:['Pist "A"','Pist çizgileri A harfini, uçağın kanatları A\'nın ortasını yapıyor. Basit, akılda kalır.'],
 C:['Güneş ve deniz','Denizden doğan altın güneş, önünde uçak gölgesi. Turkuaz Akdeniz rengi eklendi.'],
 D:['Karşılama tabelası','Sizin imzanız: havalimanında isimle karşılama tabelası. "VIP WELCOME".']};
const fs=require('fs'), path=require('path');
for(const k in sembol){fs.writeFileSync(path.join(__dirname,`taslak2-${k}.svg`),svg(k,true));}
const html=`<html><head><link rel="stylesheet" href="file://${path.resolve(__dirname,'../fontlar/fontlar.css')}"><style>
body{margin:0;background:#1b1b1d;font-family:Montserrat;color:${C};width:1600px;padding:30px;box-sizing:border-box}
h1{font-size:30px;margin:0 0 6px}.alt{opacity:.75;margin:0 0 20px;font-size:18px}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}.k{text-align:center}.k>svg{width:100%;border-radius:8px}
.n{font-size:30px;font-weight:700;color:${G};margin:10px 0 2px}.d{font-size:17px;line-height:1.35;min-height:70px}
.r{display:flex;justify-content:center;gap:22px;align-items:center;margin-top:8px}.ig{width:110px;height:110px;border-radius:50%;overflow:hidden;border:2px solid #555}
.ig svg,.mini svg{width:100%;height:100%;display:block}.mini{width:40px;height:40px;border-radius:50%;overflow:hidden;border:1px solid #555}.s{font-size:13px;opacity:.65}
</style></head><body><h1>Yeni logo fikirleri — 2. tur</h1><p class="alt">Önce sembol akılda kalsın diye: her logonun sembolü tek başına da tanınıyor (alttaki yuvarlaklar = Instagram profil fotoğrafı ve küçük boy).</p><div class="g">
${Object.keys(sembol).map(k=>`<div class="k">${svg(k,true)}<div class="n">${k} · ${ac[k][0]}</div><div class="d">${ac[k][1]}</div>
<div class="r"><div class="ig">${svg(k,false).replace(/id="cc"/g,'id="cc'+k+'1"').replace(/url\(#cc\)/g,'url(#cc'+k+'1)')}</div><div class="mini">${svg(k,false).replace(/id="cc"/g,'id="cc'+k+'2"').replace(/url\(#cc\)/g,'url(#cc'+k+'2)')}</div></div><div class="s">profil · küçük</div></div>`).join('')}
</div></body></html>`;
const out=process.argv[2]||'logo-taslak-2.png';
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:2});
const tmp=require('path').join(require('os').tmpdir(),'logo-sayfa-'+process.pid+'.html');fs.writeFileSync(tmp,html);await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);await p.screenshot({path:out,fullPage:true});await b.close();})();
