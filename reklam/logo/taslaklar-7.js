// Logo 7. tur: F1'e benzer kombinasyonlar (V1–V6). Hepsi Cinzel Decorative, şeffaf, bantta site adresi.
const fs=require('fs'),path=require('path');
const SITE='ANTALYAAIRPORTVIP.COM';
const tacA=`<path d="M-50 18 L-56 -22 L-30 0 L-14 -32 L0 -6 L14 -32 L30 0 L56 -22 L50 18 Z"/><rect x="-50" y="22" width="100" height="9" rx="3"/><circle cx="-56" cy="-26" r="6"/><circle cx="-14" cy="-36" r="6"/><circle cx="14" cy="-36" r="6"/><circle cx="56" cy="-26" r="6"/><circle cx="0" cy="-48" r="7"/>`;
const tacB=(id)=>`<path d="M-52 16 L-60 -26 L-36 -4 L-26 -36 L-12 -8 L0 -44 L12 -8 L26 -36 L36 -4 L60 -26 L52 16 Z"/><rect x="-54" y="16" width="108" height="15" rx="3"/>
<circle cx="-60" cy="-30" r="5.5"/><circle cx="-26" cy="-40" r="5.5"/><circle cx="26" cy="-40" r="5.5"/><circle cx="60" cy="-30" r="5.5"/>
<rect x="-3" y="-66" width="6" height="18" rx="1"/><rect x="-8.5" y="-60" width="17" height="6" rx="1"/>
<g fill="url(#r${id})" stroke="#F6DFA6" stroke-width="1"><circle cx="-34" cy="23.5" r="4.5"/><circle cx="0" cy="23.5" r="5"/><circle cx="34" cy="23.5" r="4.5"/><ellipse cx="0" cy="-14" rx="5" ry="7"/></g>`;
const defne=(id)=>{let o='';const P0=[118,248],P1=[74,200],P2=[100,128];
 const Q=(t)=>[(1-t)*(1-t)*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)*(1-t)*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];
 const D=(t)=>[2*(1-t)*(P1[0]-P0[0])+2*t*(P2[0]-P1[0]),2*(1-t)*(P1[1]-P0[1])+2*t*(P2[1]-P1[1])];
 let yap='';for(let i=0;i<7;i++){const t=0.06+i*0.14;const [x,y]=Q(t);const [dx,dy]=D(t);const th=Math.atan2(dy,dx)*180/Math.PI;const sz=1-i*0.05;
  for(const k of [-1,1])yap+=`<ellipse cx="0" cy="-11" rx="${(4.8*sz).toFixed(1)}" ry="${(11*sz).toFixed(1)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(th+90+k*38).toFixed(1)})"/>`;}
 const [ux,uy]=Q(1);yap+=`<ellipse cx="0" cy="-10" rx="4.5" ry="10" transform="translate(${ux} ${uy}) rotate(${(Math.atan2(D(1)[1],D(1)[0])*180/Math.PI+90).toFixed(1)})"/>`;
 const dal=`<path d="M${P0} Q${P1} ${P2}" fill="none" stroke="url(#g${id})" stroke-width="2.5"/>`+yap;
 return `<g class="defne" fill="url(#g${id})">${dal}<g transform="translate(500 0) scale(-1 1)">${dal}</g></g>`;};
const V={
 V1:{ad:'Mevcut hâli (karşılaştırma için)',tac:'A'},
 V2:{ad:'Kurdele bant (uçları çatallı)',tac:'A',kurdele:1},
 V3:{ad:'Yeni taç: kırmızı taşlı, haçlı, daha görkemli',tac:'B'},
 V4:{ad:'Defne dalları (zafer çelengi)',tac:'A',defne:1},
 V5:{ad:'Hepsi bir arada: yeni taç + kurdele + defne',tac:'B',kurdele:1,defne:1},
 V6:{ad:'Kabartma parlak altın + yeni taç + kurdele',tac:'B',kurdele:1,kabartma:1},
};
let n=0;
const svg=(k,altyazi=true)=>{const v=V[k];const id=k+'_'+(n++);const g=`url(#g${id})`;
 const kab=v.kabartma?` stroke="#7A5A22" stroke-width="1.6" filter="url(#f${id})"`:'';
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${altyazi?'20 45 460 375':'40 -20 420 420'}" data-k="${k}">
<defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1">${v.kabartma?'<stop offset="0" stop-color="#FFF3C4"/><stop offset=".45" stop-color="#E8C46F"/><stop offset=".55" stop-color="#C99A3E"/><stop offset="1" stop-color="#F0D28A"/>':'<stop offset="0" stop-color="#F6DFA6"/><stop offset=".5" stop-color="#D9B36C"/><stop offset="1" stop-color="#A9823F"/>'}</linearGradient>
<linearGradient id="r${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A32626"/><stop offset="1" stop-color="#6E1212"/></linearGradient>
<linearGradient id="k${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7E1A1A"/><stop offset="1" stop-color="#4A0C0C"/></linearGradient>
<filter id="f${id}" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="3" stdDeviation="2" flood-color="#000" flood-opacity=".45"/></filter></defs>
${v.defne?defne(id):''}
<g class="tac" fill="${g}"${v.kabartma?` filter="url(#f${id})"`:''}>${v.tac==='B'?tacB(id):tacA}</g>
<text class="vip" x="250" y="250" text-anchor="middle" font-family="Cinzel Decorative" font-weight="900" font-size="140" fill="${g}"${kab}>VIP</text>
${v.kurdele?`<path class="kL" fill="url(#k${id})" stroke="${g}" stroke-width="1.5"/><path class="kR" fill="url(#k${id})" stroke="${g}" stroke-width="1.5"/>`:''}
<rect class="bant" x="150" y="250" width="200" height="40" fill="url(#r${id})" stroke="${g}" stroke-width="2"/>
<text class="bantyazi" x="250" y="277" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="14" fill="${g}" letter-spacing="1.5">${SITE}</text>
${altyazi?`<text x="250" y="${v.kurdele?356:350}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="30" fill="${g}" letter-spacing="3">ANTALYA AIRPORT</text>
<text x="250" y="${v.kurdele?394:388}" text-anchor="middle" font-family="Montserrat" font-weight="600" font-size="16" fill="${g}" letter-spacing="9">VIP TRANSFER</text>`:''}</svg>`};
const duzenle=`for(const s of document.querySelectorAll('svg[data-k]')){
 const t=s.querySelector('.vip'); const bb=t.getBBox(); const iE=t.getExtentOfChar(1);
 const base=250; const ix=iE.x+iE.width/2; const stem=iE.width;
 const capTop=base-140*0.70; const sc=Math.max(0.42,stem*1.6/112);
 s.querySelector('.tac').setAttribute('transform','translate('+ix+' '+(capTop-5-31*sc)+') scale('+sc+')');
 const bw=bb.width+16; const x0=250-bw/2,x1=250+bw/2; const bant=s.querySelector('.bant'); bant.setAttribute('x',x0); bant.setAttribute('width',bw); bant.setAttribute('y',base);
 const kL=s.querySelector('.kL'); if(kL){const y=base+10,h=40,w=34;
  kL.setAttribute('d','M'+(x0+6)+' '+y+' L'+(x0-w)+' '+y+' L'+(x0-w+12)+' '+(y+h/2)+' L'+(x0-w)+' '+(y+h)+' L'+(x0+6)+' '+(y+h)+' Z');
  s.querySelector('.kR').setAttribute('d','M'+(x1-6)+' '+y+' L'+(x1+w)+' '+y+' L'+(x1+w-12)+' '+(y+h/2)+' L'+(x1+w)+' '+(y+h)+' L'+(x1-6)+' '+(y+h)+' Z');}
 const by=s.querySelector('.bantyazi'); const L=by.getComputedTextLength(); const f=14*(bw-18)/L; by.setAttribute('font-size',f); by.setAttribute('letter-spacing',1.5*f/14); by.setAttribute('y',base+20+f*0.36);}`;
const html=`<html><head><link rel="stylesheet" href="file://${path.resolve(__dirname,'../fontlar/fontlar.css')}"><style>
body{margin:0;background:#1b1b1d;font-family:Montserrat;color:#F5F1E8;width:1600px;padding:30px;box-sizing:border-box}
h1{font-size:30px;margin:0 0 6px}.alt{opacity:.75;margin:0 0 22px;font-size:18px}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:28px 30px}.ust{display:grid;grid-template-columns:1fr 1fr 70px;gap:8px;align-items:center}.ust>div{border-radius:8px;padding:8px}.ust svg{width:100%;display:block}
.ig{width:70px;height:70px;border-radius:50%;overflow:hidden;background:#0A0A0B;border:1px solid #555;padding:0!important}.ig svg{width:100%;height:100%}
.n{font-size:26px;font-weight:700;color:#D9B36C;margin:10px 0 0;text-align:center}.d{font-size:16px;text-align:center}
</style></head><body><h1>F1'e benzer seçenekler — V1 … V6</h1><p class="alt">Hepsinde aynı yazı tipi, bantta site adresi, arka plan yok. Her biri: siyah zemin · beyaz zemin · profil resmi</p><div class="g">
${Object.keys(V).map(k=>`<div><div class="ust"><div style="background:#0A0A0B">${svg(k)}</div><div style="background:#fff">${svg(k)}</div><div class="ig">${svg(k,false)}</div></div><div class="n">${k}</div><div class="d">${V[k].ad}</div></div>`).join('')}
</div></body></html>`;
const out=process.argv[2]||'logo-taslak-7.png';
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:2});
const tmp=path.join(require('os').tmpdir(),'logo7-'+process.pid+'.html');fs.writeFileSync(tmp,html);await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.evaluate(duzenle);await p.waitForTimeout(200);await p.screenshot({path:out,fullPage:true});await b.close();})();
