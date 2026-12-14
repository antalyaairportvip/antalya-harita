/* Antalya Airport VIP – ortak betik (tüm sayfalar) */
/* SOSYAL MEDYA ADRESLERİ: değiştirmek için tırnakların içindeki adresi düzenleyin – tüm sayfalarda otomatik geçerli olur. */
var SOCIAL={instagram:"https://www.instagram.com/antalyaairportv.i.p/",facebook:"https://www.facebook.com/antalyaairportviptranfer/"};

var L="tr",$=function(i){return document.getElementById(i)};
var LIVE=!/claude/i.test(location.hostname),HM="/harita.php";
/* Google Haritası ilk sayfa yüklemesini yavaşlatmasın: kullanıcı sayfayla etkileşime girip form görünür olunca yüklenir */
var mapOn=false,mapVis=false,mapInter=false;
function mapTry(){if(mapOn||!mapInter||!mapVis)return;mapOn=true;if(window.hesap&&$("gmap"))hesap()}
/* Araçlar: [en az yolcu, en çok yolcu]. Fiyatlar sunucuda (aav-harita.php): Vito 1-3 / 4-6 kişi, Sprinter 7-11 kişi; Midibüs: fiyat sorunuz */
var VEH={vito:[1,6],sprinter:[7,11],midi:[12,20]},VNAME={vito:"Mercedes Vito",sprinter:"Mercedes Sprinter",midi:"Midib\u00fcs"};
function veh(){var r=document.querySelector("input[name=veh]:checked");return r&&VEH[r.value]?r.value:"vito"}
function paxOpts(){var s=$("kisi");if(!s)return;var v=VEH[veh()],cur=+s.value,t=T[L],h="",i;
  for(i=v[0];i<=v[1];i++)h+='<option value="'+i+'">'+i+(t&&t.pp?" "+t.pp:"")+"</option>";
  s.innerHTML=h;s.value=(cur>=v[0]&&cur<=v[1])?cur:v[0]}
function vehSec(){paxOpts();hesap()}
var FIELDS=["nf","nt","ad","y2","y3","y4","y5","y6","tel","eposta","ucus","tarih","saat","rtar","rsaat"];

/* Telefon ülke kodları (ülke adı seçili dilde görünür). Yeni ülke eklemek için satıra  XX:kod  ekleyin. */
var CC={TR:90,DE:49,RU:7,GB:44,NL:31,PL:48,UA:380,KZ:7,BY:375,CZ:420,SK:421,AT:43,CH:41,FR:33,BE:32,SE:46,NO:47,DK:45,FI:358,IT:39,ES:34,RO:40,BG:359,HU:36,AZ:994,GE:995,US:1,CA:1,IL:972,SA:966,AE:971,IE:353,PT:351,GR:30,HR:385,RS:381,SI:386,BA:387,LT:370,LV:371,EE:372,MD:373,AM:374,UZ:998,KG:996,KW:965,QA:974,EG:20,IR:98,IQ:964,LB:961,JO:962,CN:86,IN:91,AU:61,NZ:64,BR:55,LU:352,IS:354,MT:356,CY:357};
function varsayilanUlke(){var r=((navigator.language||"").split("-")[1]||"").toUpperCase();return CC[r]?r:"TR"}
function kodlar(){
  var s=$("tkod");if(!s)return;
  var cur=s.value||varsayilanUlke(),dn=null;
  try{dn=new Intl.DisplayNames([L],{type:"region"})}catch(e){}
  var a=Object.keys(CC).map(function(k){var n=k;try{if(dn)n=dn.of(k)||k}catch(e){}return[k,n]});
  a.sort(function(x,y){return x[0]==="TR"?-1:y[0]==="TR"?1:x[1].localeCompare(y[1],L)});
  s.innerHTML=a.map(function(x){return'<option value="'+x[0]+'">+'+CC[x[0]]+" "+x[1]+"</option>"}).join("");
  s.value=cur}
/* Girilen numarayı uluslararası biçime çevirir (yalnızca rakamlar, başında + yok) */
function telNo(){
  var raw=$("tel").value.trim(),d=raw.replace(/\D/g,""),c=String(CC[$("tkod").value]||"");
  if(!d)return"";
  if(raw.charAt(0)==="+")return d;
  if(d.slice(0,2)==="00")return d.slice(2);
  d=d.replace(/^0+/,"");
  if(c&&d.indexOf(c)===0&&d.length>=c.length+10)return d;
  return c+d}

function tl(n){n=Math.round(+n||0);return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,".")+" TL"}
function bugun(){var n=new Date();return n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0")}

/* Ek seçenekler: [onay kutusu, adet seçimi, sunucuya giden alan, kısa ad anahtarı]. Fiyatlar EXP'ten gelir (yönetim panelindeki Fiyat ayarları) */
var EXT=[["ebk","ebkn","baby","xbk"],["ebr","ebrn","beer","xbr"],["erb","erbn","redbull","xrb"],["efl","efln","flower","xfl"],["esh","eshn","champ","xsh"]];
function exFiyat(k){var e=(window.EXP||{})[k];return e?[+e[0]||0,+e[1]||0]:[0,0]}
function exData(){var a=[],tot=0;
  EXT.forEach(function(x){var c=$(x[0]);if(!c||!c.checked)return;var n=+$(x[1]).value||1,f=exFiyat(x[2]),cost=Math.max(0,n-f[1])*f[0];tot+=cost;a.push({id:x[0],key:x[2],lab:x[3],n:n,cost:cost})});
  return{items:a,total:tot}}
function exQty(){var o={};EXT.forEach(function(x){var c=$(x[0]);o[x[2]]=c&&c.checked?(+$(x[1]).value||1):0});return o}
/* gidiş-dönüşte dönüş transferindeki bebek koltuğu (gidişteki sayı kopyalanır, değiştirilebilir); ilk koltuk her transferde ücretsiz */
function bebek2(){var g=$("gd"),s=$("rbk");return g&&g.checked&&s?(+s.value||0):0}
function bebek2Ucret(){var f=exFiyat("baby");return Math.max(0,bebek2()-f[1])*f[0]}
function exLab(){var t=T[L];document.querySelectorAll("[data-tp]").forEach(function(e){var k=e.dataset.tp;EXT.forEach(function(x){if(x[0]===k&&t[k])e.textContent=t[k].replace("{p}",tl(exFiyat(x[2])[0]))})})}
/* WhatsApp bağlantısı: Android'de yüklü uygulamayı (WhatsApp ya da WhatsApp Business) doğrudan açar; iPhone ve bilgisayarda bağlantı simgeleri önce uygulamayı dener, açılmazsa web'e düşer; rezervasyon/iletişim formu mesajı bilgisayarda WhatsApp Web ile gider (masaüstü uygulamasına geçişte emoji simgeleri ? olarak bozuluyor) */
function waUrl(num,q){
  var ua=navigator.userAgent||"",mob=/Android|iPhone|iPad|iPod|Mobile|Opera Mini|IEMobile/i.test(ua)||(navigator.maxTouchPoints>1&&/Macintosh/.test(ua));
  return mob?"https://wa.me/"+num+"?text="+q:"https://web.whatsapp.com/send?phone="+num+"&text="+q}
var UA0=navigator.userAgent||"",INAPP0=/FBAN|FBAV|FB_IAB|Instagram|Line\/|MicroMessenger|Snapchat|musical_ly|TikTok|Twitter|Pinterest|; wv\)/i.test(UA0),
  ANDR=/Android/i.test(UA0)&&!INAPP0,IOS=/iPhone|iPad|iPod/i.test(UA0)||(navigator.maxTouchPoints>1&&/Macintosh/.test(UA0));
function waIntent(num,q){return"intent://send?phone="+num+(q?"&text="+q:"")+"#Intent;scheme=whatsapp;S.browser_fallback_url="+encodeURIComponent("https://wa.me/"+num+(q?"?text="+q:""))+";end"}
function waOpen(num,q){if(ANDR){location.href=waIntent(num,q);return}window.open(waUrl(num,q),"_blank")}
/* iPhone ve bilgisayar: önce yüklü uygulamayı (whatsapp://) dener; sayfa odağı/görünürlüğü değişmezse (uygulama açılmadı) web'e düşer */
function goWeb(u){var w=null;try{w=window.open(u,"_blank")}catch(x){}if(!w)location.href=u}
function waApp(num,q,web){
  var done=false,t;
  function off(){window.removeEventListener("blur",ok);window.removeEventListener("pagehide",ok);document.removeEventListener("visibilitychange",vis)}
  function ok(){if(done)return;done=true;clearTimeout(t);off()}
  function vis(){if(document.hidden)ok()}
  window.addEventListener("blur",ok);window.addEventListener("pagehide",ok);document.addEventListener("visibilitychange",vis);
  t=setTimeout(function(){if(done)return;off();if(document.hasFocus&&!document.hasFocus())return;goWeb(web)},2200);
  var u="whatsapp://send?phone="+num+(q?"&text="+q:"");
  if(IOS){location.href=u}else{var f=document.createElement("iframe");f.style.display="none";f.src=u;document.body.appendChild(f);setTimeout(function(){if(f.parentNode)f.parentNode.removeChild(f)},4000)}}
document.addEventListener("click",function(e){
  var a=e.target&&e.target.closest?e.target.closest("a[href^='https://wa.me/']"):null;
  if(!a||INAPP0||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey)return;
  var m=/^https:\/\/wa\.me\/(\d{8,15})(?:\?text=(.*))?$/.exec(a.getAttribute("href")||"");
  if(!m)return;
  e.preventDefault();var n=m[1],q=m[2]||"";
  if(ANDR){location.href=waIntent(n,q);return}
  waApp(n,q,IOS?"https://wa.me/"+n+(q?"?text="+q:""):"https://web.whatsapp.com/send?phone="+n+(q?"&text="+q:""))});
function rpSet(){var b=$("rpb"),f=$("rpf");if(!b||!f)return;var t=T[L],on=!f.hidden;b.textContent=t[on?"rpx":"rpb"];b.setAttribute("aria-expanded",on?"true":"false");$("rpl").textContent=t.rpl}
function rpToggle(){var f=$("rpf");f.hidden=!f.hidden;if(f.hidden)saatYaz("rpick","");else $("rpick_s").focus();rpSet()}

/* ---------- Nereden / Nereye (harita.php: kendi OpenStreetMap verimizden arama ve km'ye göre TL fiyat) ---------- */
var PA=null,PB=null,FY={},FYB={},FQ=null,rbkEl=false;
/* SOFT: alandaki yer varsayılan (Antalya Havalimanı / Lara / bölge sayfasının bölgesi); yazı yerine yer tutucu olarak gösterilir,
   misafir dokunup yazmaya başlayınca silmesi gerekmez. Alan boş bırakılırsa varsayılan geri gelir. */
var SOFT={nf:false,nt:false},DEF={nf:null,nt:null};
function alanGoster(k){var i=$(k),p=k==="nf"?PA:PB;if(!i)return;
  if(p&&SOFT[k]){i.value="";i.placeholder=p.lab;i.classList.add("soft")}
  else{i.placeholder=T[L].pnf;i.classList.remove("soft");if(p)i.value=p.lab}}
function aytNokta(){return{id:"ayt",lab:T[L].ayt}}
function haVar(p){return!!p&&p.id==="ayt"}
function bolgeNokta(i){var r=R[i];return{id:"b:"+r[1],lab:r[0]}}
function noktaAyarla(k,p,soft){if(k==="nf")PA=p;else PB=p;SOFT[k]=!!(p&&soft);if(p&&soft)DEF[k]=p;var i=$(k);if(i&&!soft)i.value=p?p.lab:"";alanGoster(k);isaret(k,false);hesap()}
function yonDegis(){var a=PA,b=PB,va=$("nf").value,vb=$("nt").value,s=SOFT.nf,d=DEF.nf;
  PA=b;PB=a;SOFT.nf=SOFT.nt;SOFT.nt=s;DEF.nf=DEF.nt;DEF.nt=d;
  $("nf").value=PA?"":vb;$("nt").value=PB?"":va;alanGoster("nf");alanGoster("nt");hesap()}
function fiyatAl(a,b){var k=a+"|"+b;if(FY[k]||FYB[k])return;FYB[k]=1;
  fetch(HM+"?islem=fiyat&a="+encodeURIComponent(a)+"&b="+encodeURIComponent(b))
  .then(function(r){return r.json()})
  .then(function(j){delete FYB[k];FY[k]=j&&j.ok&&j.km!==undefined?j:{hata:1};fiyatGeldi()})
  .catch(function(){delete FYB[k];FY[k]={hata:1,gecici:1};fiyatGeldi()})}
function fiyatGeldi(){hesap();if(gonder.bekle){gonder.bekle=0;gonder()}}
function acKur(k){
  var inp=$(k),ul=$(k+"l"),act=-1,res=[],resQ=null,tm=null,ctl=null,seq=0;
  if(!inp||!ul)return;
  function aytMi(q){q=q.toLowerCase();return/^(ayt|hava|airp|flug|\u0430\u044d\u0440\u043e)/.test(q)||/havaliman|airport|flughafen|\u0430\u044d\u0440\u043e\u043f\u043e\u0440\u0442/.test(q)}
  function ek(x){var y=[];if(x.mahalle&&x.mahalle!==x.ad)y.push(x.mahalle);if(x.ilce&&x.ilce!==x.ad&&x.ilce!==x.mahalle)y.push(x.ilce);return y.join(", ")}
  function ayt(){return{id:"ayt",lab:T[L].ayt,alt:"AYT",ayt:1}}
  var YER={"K\u00f6y":1,"Semt":1,"Mahalle":1,"Mahalle / semt":1,"\u0130l\u00e7e merkezi / kasaba":1,"\u015eehir":1,"Mevki":1,"Eklenen yer":1};
  function cevir(a,q){var o=[],var1=false,gor={};
    (a||[]).forEach(function(x){
      if(x.tur==="Havaliman\u0131"&&/antalya/i.test(x.ad)){if(!var1){var1=true;o.unshift(ayt())}return}
      var e=ek(x),al=(YER[x.tur]||!x.tur?"":x.tur+(e?" \u00b7 ":""))+e,k=x.ad+"|"+al;
      if(gor[k])return;gor[k]=1;
      o.push({id:String(x.id),ad:x.ad,lab:x.ad+(e?" ("+e+")":""),alt:al})});
    if(!var1&&aytMi(q))o.unshift(ayt());
    return o}
  function hide(){ul.hidden=true;inp.setAttribute("aria-expanded","false");inp.removeAttribute("aria-activedescendant");act=-1}
  function show(){if(!res.length){hide();return}
    ul.innerHTML=res.map(function(h,i){return'<li role="option" id="'+k+'o'+i+'" data-i="'+i+'" aria-selected="false"'+(h.ayt?' class="ayt"':"")+"><span>"+xe(h.ad||h.lab)+"</span>"+(h.alt?"<small>"+xe(h.alt)+"</small>":"")+"</li>"}).join("");
    ul.hidden=false;inp.setAttribute("aria-expanded","true");act=-1}
  function mark(){[].forEach.call(ul.children,function(li,i){li.setAttribute("aria-selected",i===act)});
    if(act>=0){inp.setAttribute("aria-activedescendant",k+"o"+act);ul.children[act].scrollIntoView({block:"nearest"})}}
  function not(g){var e=$("onote");if(!e)return;if(g){e.textContent=T[L].nf;e.dataset.k=k;e.hidden=false}else if(e.dataset.k===k)e.hidden=true}
  function pick(h){hide();not(false);noktaAyarla(k,{id:h.id,lab:h.lab},false);if(document.activeElement===inp)inp.blur()} // klavye kapan\u0131r; tekrar dokununca do\u011frudan yaz\u0131l\u0131r
  function ara(q,cb){
    if(ctl)try{ctl.abort()}catch(e){}
    ctl=window.AbortController?new AbortController():null;var my=++seq;
    fetch(HM+"?islem=ara&q="+encodeURIComponent(q),ctl?{signal:ctl.signal}:{})
    .then(function(r){return r.json()})
    .then(function(j){if(my===seq)cb(cevir(j&&j.s,q))})
    .catch(function(e){if(my===seq&&!(e&&e.name==="AbortError"))cb(null)})}
  /* alanda yazı var ama listeden seçilmediyse: en uygun (ilk) sonuç seçilir */
  function coz(cb){
    var sel=k==="nf"?PA:PB,q=inp.value.trim();
    if(sel){cb(true);return}
    if(!q&&DEF[k]){noktaAyarla(k,DEF[k],true);cb(true);return} // bo\u015f b\u0131rak\u0131ld\u0131: varsay\u0131lan yer geri gelir
    if(q.length<2){cb(false);return}
    if(resQ===q&&res.length){pick(res[0]);cb(true);return}
    ara(q,function(a){if(a&&a.length&&inp.value.trim()===q){pick(a[0]);cb(true)}else{if(a&&!a.length)not(true);cb(false)}})}
  window["coz_"+k]=coz;
  inp.addEventListener("input",function(){
    if(k==="nf")PA=null;else PB=null;SOFT[k]=false;inp.classList.remove("soft");inp.placeholder=T[L].pnf;hesap();
    var q=inp.value.trim();clearTimeout(tm);
    if(q.length<2){not(false);res=!q||aytMi(q)?[ayt()]:[];resQ=q;show();return}
    tm=setTimeout(function(){ara(q,function(a){if(a===null||inp.value.trim()!==q)return;res=a;resQ=q;not(!a.length);if(document.activeElement===inp)show()})},220)});
  inp.addEventListener("focus",function(){
    var sel=k==="nf"?PA:PB;
    if(sel&&!SOFT[k]){SOFT[k]=true;DEF[k]=sel;alanGoster(k)} // se\u00e7ili yer yer tutucuya ge\u00e7er: misafir silmeden yazar, bo\u015f b\u0131rak\u0131rsa ayn\u0131 yer kal\u0131r
    if(!inp.value.trim()){res=[ayt()];resQ="";show()}});
  inp.addEventListener("keydown",function(e){
    if(e.key==="ArrowDown"&&res.length){e.preventDefault();if(ul.hidden)show();act=(act+1)%res.length;mark()}
    else if(e.key==="ArrowUp"&&res.length){e.preventDefault();act=(act<=0?res.length:act)-1;mark()}
    else if(e.key==="Enter"&&!ul.hidden&&res.length){e.preventDefault();pick(res[act>=0?act:0])}
    else if(e.key==="Escape")hide()});
  inp.addEventListener("blur",function(){setTimeout(function(){if(document.activeElement===inp)return;hide();coz(function(){})},180)});
  ul.addEventListener("mousedown",function(e){e.preventDefault()});
  ul.addEventListener("click",function(e){var li=e.target.closest("li");if(li)pick(res[+li.dataset.i])});
  document.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest(".ac"))hide()})}

function build(){
  paxOpts();kodlar();
  var pr=document.body.getAttribute("data-region")||"Lara",bi=-1; // Nereye: b\u00f6lge sayfas\u0131nda o b\u00f6lge, di\u011fer sayfalarda Lara
  R.forEach(function(r,i){if(r[0]===pr)bi=i});
  noktaAyarla("nf",aytNokta(),true);if(bi>=0)noktaAyarla("nt",bolgeNokta(bi),true);
  acKur("nf");acKur("nt");["saat","rsaat","rpick"].forEach(saatKur);
  $("rbk").addEventListener("change",function(){rbkEl=true;hesap()});
  FIELDS.forEach(function(id){var e=$(id);if(e)e.addEventListener("input",function(){isaret(id,false)})})}

/* Fiyat kutusu: her transferin ücreti ayrı (o transferde sürücüye ödenir), en altta toplam */
function hesap(){
  if(!$("frm"))return;
  yolcu();
  var t=T[L],gd=$("gd").checked,vv=veh(),q=vv==="midi",n=+$("kisi").value||1,aH=haVar(PA),bH=haVar(PB);
  $("ls").textContent=t[aH?"lsa":"lsp"];
  $("lrsl").textContent=t[aH?"lrs":bH?"lrs2":"lrs3"];
  $("rpw").hidden=!aH;if(!aH){$("rpf").hidden=true;saatYaz("rpick","")}
  rpSet();
  $("ucw").hidden=!(aH||bH);
  $("yon").textContent=t[gd?"rt":"ow"];
  $("rd").hidden=!gd;$("pfn2").hidden=!gd;$("exh").hidden=!gd;$("rbkw").hidden=!gd;
  var bk=$("ebk").checked?(+$("ebkn").value||1):0;
  if(!rbkEl)$("rbk").value=String(Math.min(bk,4));
  $("ra").textContent=PA?PA.lab:"\u2013";$("rb").textContent=PB?PB.lab:"\u2013";
  var f=null,ayni=PA&&PB&&PA.id===PB.id;
  if(PA&&PB&&!ayni){f=FY[PA.id+"|"+PB.id];if(!f)fiyatAl(PA.id,PB.id)}
  var fe=$("fiyat"),xn=$("exn");
  fe.classList.toggle("q",q);if($("vqn"))$("vqn").hidden=!q;
  if(!f||f.hata){FQ=null;$("rmin").textContent="\u2013";$("rkm").textContent="";fe.textContent=(PA&&PB&&!ayni&&!f)?"\u2026":"\u2013";xn.hidden=true;
    if(f&&f.hata&&PA&&PB){xn.textContent=t.ferr;xn.hidden=false}
    return}
  $("rmin").textContent="\u2248 "+f.dk+" "+t.um;$("rkm").textContent=String(f.km).replace(".",",")+" "+t.uk;
  var ex=exData(),b2=bebek2Ucret(),base=vv==="sprinter"?f.psp:(n>3?f.p46:f.p13),l1=base+ex.total,l2=base+b2,top=l1+(gd?l2:0);
  FQ={base:base,l1:l1,l2:l2,top:top,ex:ex,b2:b2,f:f};
  if(q){fe.textContent=t.vq;xn.hidden=true}
  else{fe.textContent=tl(top);
    var s=gd?t.l1s+": "+tl(l1)+" \u00b7 "+t.l2s+": "+tl(l2):(ex.total?t.trf+" "+tl(base)+" + "+t.ek+" "+tl(ex.total):"");
    xn.textContent=s;xn.hidden=!s}
  if(LIVE){var g=$("gmap"),u="https://maps.google.com/maps?hl="+L+"&saddr="+f.alat+","+f.alon+"&daddr="+f.blat+","+f.blon+"&output=embed";
    g.dataset.u=u;
    if(mapOn){if(g.getAttribute("src")!==u)g.src=u;g.hidden=false;document.querySelector(".map").hidden=true}}}

/* Sayfa açılınca güncel fiyatlar (yönetim panelindeki Fiyat ayarları değişmiş olabilir) */
function canliFiyat(){
  var el=document.querySelectorAll("[data-fb]");if(!el.length||!window.fetch)return;
  var ad={},ids=[],ix={};[].forEach.call(el,function(e){ad[e.dataset.fb]=1});
  R.forEach(function(r,i){if(ad[r[0]]){ids.push("b:"+r[1]);ix["b:"+r[1]]=i}});
  if(!ids.length)return;
  fetch(HM+"?islem=liste&ids="+encodeURIComponent(ids.join(","))).then(function(x){return x.json()}).then(function(j){
    if(!j||!j.f)return;
    Object.keys(j.f).forEach(function(id){var i=ix[id],y=j.f[id];if(i===undefined||!y)return;R[i][2]=y.p13;R[i][3]=y.p46;R[i][4]=y.psp});
    [].forEach.call(el,function(e){var r=null;R.forEach(function(x){if(x[0]===e.dataset.fb)r=x});if(!r)return;
      var k=e.dataset.fk,m=/x2$/.test(k)?2:1,v={p13:r[2],p46:r[3],psp:r[4]}[k.replace("x2","")];if(v)e.textContent=tl(v*m)})}).catch(function(){})}
function ayarAl(){if(!$("frm")||!window.fetch)return;
  fetch(HM+"?islem=ayar").then(function(x){return x.json()}).then(function(j){if(j&&j.ekstra){window.EXP=j.ekstra;exLab();hesap()}}).catch(function(){})}

function xe(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
/* 2+ yolcu seçildiğinde diğer yolcuların ad soyad alanlarını gösterir (isteğe bağlı; yalnızca 1. yolcu zorunlu).
   6'dan fazla yolcuda (Sprinter / Midibüs) tek bir isteğe bağlı kutu gösterilir. */
function yolcu(){
  if(!$("ypx")||!$("kisi"))return;
  var t=T[L],n=+$("kisi").value||1,i,w,la=document.querySelector('label[for="ad"]'),big=n>6;
  $("ypx").hidden=n<2;
  for(i=2;i<=6;i++){
    w=$("yw"+i);w.hidden=big||i>n;
    w.querySelector("label").textContent=t.yn.replace("{n}",i);$("y"+i).placeholder=t.py}
  if($("yxw"))$("yxw").hidden=!big;
  if(la)la.textContent=n>=2?t.y1:t.la}
/* diğer yolcuların dolu olan adları (sırayla) */
function digerYolcular(np){
  var a=[],i,x;
  if(np>6){($("yx").value||"").split(/[\n,;]+/).forEach(function(z){z=z.trim();if(z.length>=2)a.push(z.slice(0,80))})}
  else for(i=2;i<=np;i++){x=$("y"+i).value.trim();if(x.length>=2)a.push(x.slice(0,80))}
  return a.slice(0,np-1)}

function soc(){document.querySelectorAll("a[data-soc]").forEach(function(a){var u=SOCIAL[a.dataset.soc];if(u)a.href=u})}

function dil(d){
  var t=T[d];L=d;document.documentElement.lang=d;
  document.querySelectorAll("[data-t]").forEach(function(e){if(t[e.dataset.t])e.textContent=t[e.dataset.t]});
  document.querySelectorAll("[data-ta]").forEach(function(e){if(t[e.dataset.ta])e.setAttribute("aria-label",t[e.dataset.ta])});
  document.querySelectorAll(".kwl a").forEach(function(a){a.textContent=a.dataset[d]||a.dataset.tr});
  document.querySelectorAll(".pp").forEach(function(e){e.textContent=t.pp});document.querySelectorAll(".um").forEach(function(e){e.textContent=t.um});document.querySelectorAll(".uk").forEach(function(e){e.textContent=t.uk});
  document.querySelectorAll(".lg[data-l]").forEach(function(b){if(b.dataset.l===d)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current")});
  if($("hb"))$("hb").setAttribute("aria-label",t.mb);
  if($("frm")){
    document.querySelectorAll("#kisi option").forEach(function(e){e.textContent=e.value+" "+t.pp});
    kodlar();$("tkod").setAttribute("aria-label",t.lc);EXT.forEach(function(x){$(x[1]).setAttribute("aria-label",t.adt)});
    ["nf","nt"].forEach(function(k){var p=k==="nf"?PA:PB;if(p&&p.id==="ayt")p.lab=t.ayt;if(DEF[k]&&DEF[k].id==="ayt")DEF[k].lab=t.ayt;alanGoster(k)});exLab();$("eposta").placeholder=t.pe;$("ad").placeholder=t.pa;$("tel").placeholder=t.ph;$("ucus").placeholder="TK 2314";if(window.slLab)slLab();
    hesap()}
  if($("cmsg")){$("cad").placeholder=t.pa;$("cem").placeholder=t.pe}
}
/* Her dilin kendi adresi var (/en/, /de/, /ru/): dil seçimi o dildeki aynı sayfaya gider */
function dilSec(d){var a=document.querySelector('a.lg[data-l="'+d+'"]');try{localStorage.setItem("lg2",d)}catch(e){}if(a&&d!==L)location.href=a.getAttribute("href");else dil(d)}

function sec(i){noktaAyarla("nf",aytNokta(),true);noktaAyarla("nt",bolgeNokta(i),true);$("rezervasyon").scrollIntoView({behavior:"smooth"})}
function tr(s){return s?s.split("-").reverse().join("."):"-"}
function yeni(){$("ok").hidden=true;$("frm").hidden=false}
function adetGoster(){EXT.forEach(function(x){var c=$(x[0]),q=$(x[0]+"q");if(c&&q)q.hidden=!c.checked})}
(function(){EXT.forEach(function(x){var c=$(x[0]),n=$(x[1]);if(c)c.addEventListener("change",function(){adetGoster();hesap()});if(n)n.addEventListener("change",hesap)});adetGoster()})();

function isaret(id,kotu){var e=$(id);if(!e)return;if(e.type==="hidden"&&$(id+"_w"))e=$(id+"_w");e.classList.toggle("bad",kotu);if(kotu)e.setAttribute("aria-invalid","true");else e.removeAttribute("aria-invalid")}
function etiket(id){var l=document.querySelector('label[for="'+id+'"]')||document.querySelector('label[for="'+id+'_s"]');return l?l.textContent.trim():id}
/* Saat seçimi: saat ve dakika iki ayrı listeden seçilir; değer gizli alanda SS:DD olarak tutulur */
function saatYaz(id,v){var m=/^(\d\d):(\d\d)$/.exec(v||""),h=$(id+"_s"),d=$(id+"_d");if(!h)return;h.value=m?m[1]:"";d.value=m?m[2]:"";$(id).value=m?v:""}
function saatKur(id){var h=$(id+"_s"),d=$(id+"_d"),x=$(id);if(!h||!d)return;
  function yaz(){if(h.value&&!d.value)d.value="00";x.value=h.value&&d.value?h.value+":"+d.value:"";isaret(id,false);if(window.hesap)hesap()}
  h.addEventListener("change",yaz);d.addEventListener("change",yaz)}

function gonder(){
  var t=T[L];
  /* yazılıp listeden seçilmemiş yerler önce çözülür (en uygun sonuç seçilir) */
  ["nf","nt"].forEach(function(k){var s=k==="nf"?PA:PB;if(!s&&!$(k).value.trim()&&DEF[k])noktaAyarla(k,DEF[k],true)});
  if(!gonder.c){var bek=0,son=function(){if(--bek===0){gonder.c=1;try{gonder()}finally{gonder.c=0}}};
    ["nf","nt"].forEach(function(k){var s=k==="nf"?PA:PB;if(!s&&$(k).value.trim().length>=2&&window["coz_"+k])bek++});
    if(bek){["nf","nt"].forEach(function(k){var s=k==="nf"?PA:PB;if(!s&&$(k).value.trim().length>=2&&window["coz_"+k])window["coz_"+k](son)});return}}
  var gd=$("gd").checked,miss=[],bad=[],ex=[],v=function(id){return $(id).value.trim()},aH=haVar(PA),bH=haVar(PB);
  FIELDS.forEach(function(id){isaret(id,false)});
  function chk(id,ok){if(!ok){isaret(id,true);miss.push(id);bad.push(id)}}
  function flag(id,msg){isaret(id,true);if(bad.indexOf(id)<0)bad.push(id);if(ex.indexOf(msg)<0)ex.push(msg)}
  chk("nf",!!PA);chk("nt",!!PB);
  if(PA&&PB&&PA.id===PB.id)flag("nt",t.nsame);
  chk("ad",v("ad").length>=2);
  var np=+$("kisi").value||1;
  chk("tel",telNo().length>=8&&telNo().length<=15);
  chk("eposta",v("eposta").length<=120&&/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("eposta")));
  if(aH||bH)chk("ucus",v("ucus").length>=3&&/\d/.test(v("ucus")));
  chk("tarih",!!v("tarih"));chk("saat",!!v("saat"));
  if(gd){chk("rtar",!!v("rtar"));chk("rsaat",!!v("rsaat"))}
  if(v("tarih")&&v("tarih")<bugun())flag("tarih",t.errd);
  if(gd&&v("rtar")&&v("tarih")){
    if(v("rtar")<v("tarih"))flag("rtar",t.errr);
    else if(v("rtar")===v("tarih")&&v("rsaat")&&v("saat")&&v("rsaat")<=v("saat"))flag("rsaat",t.errr)}
  if(bad.length){
    var msg=miss.length?t.err+" "+FIELDS.filter(function(id){return miss.indexOf(id)>=0}).map(etiket).join(", ")+".":"";
    if(ex.length)msg+=(msg?" ":"")+ex.join(" ");
    $("err").textContent=msg;
    var f0=FIELDS.filter(function(id){return bad.indexOf(id)>=0})[0];if(f0)($(f0+"_s")||$(f0)).focus();
    return}
  var fk=PA.id+"|"+PB.id,fy=FY[fk];
  if(!fy){gonder.bekle=1;$("err").textContent="\u2026";fiyatAl(PA.id,PB.id);return}
  if(fy.hata){if(fy.gecici)delete FY[fk];$("err").textContent=t.ferr;return}
  hesap();
  $("err").textContent="";
  var Q=FQ,vv=veh(),q2=vv==="midi",a=$("ad"),num=telNo(),nb2=bebek2(),
  no="AAV-"+Math.floor(10000+Math.random()*90000),ln="\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501",
  km=String(fy.km).replace(".",","),yl=digerYolcular(np),xd=exData(),ekl=[],ekT=[];
  xd.items.forEach(function(x){var nt=x.cost?" (+"+tl(x.cost)+")":x.id==="ebk"?" (\u00fccretsiz)":"",ns=x.cost?" (+"+tl(x.cost)+")":x.id==="ebk"?" ("+t.fr+")":"";
    ekl.push(T.tr[x.lab]+" \u00d7 "+x.n+nt);ekT.push(t[x.lab]+" \u00d7 "+x.n+ns)});
  var m=[ln,"\ud83d\ude96 *ANTALYA AIRPORT VIP*","\ud83d\udccb *REZERVASYON FORMU*",ln,"\ud83d\udd16 *Rezervasyon No:* "+no,"\ud83c\udf10 *Dil:* "+L.toUpperCase(),
    "\ud83d\udd01 *Yolculuk:* "+(gd?"Gidi\u015f-D\u00f6n\u00fc\u015f (2 transfer)":"Tek Y\u00f6n"),"\ud83d\ude98 *Ara\u00e7:* "+VNAME[vv],"\ud83d\udc65 *Ki\u015fi Say\u0131s\u0131:* "+np,"",
    "*1. TRANSFER \u2013 G\u0130D\u0130\u015e*","\ud83d\udccd *Al\u0131\u015f:* "+PA.lab,"\ud83c\udfc1 *Var\u0131\u015f:* "+PB.lab,
    "\ud83d\udcc5 *Tarih:* "+tr(v("tarih"))+"  \ud83d\udd50 *"+(aH?"\u0130ni\u015f":"Al\u0131n\u0131\u015f")+" Saati:* "+v("saat")];
  if(aH||bH)m.push("\u2708\ufe0f *U\u00e7u\u015f No:* "+v("ucus"));
  m.push("\ud83d\udee3\ufe0f *Yol:* ~"+km+" km / \u2248"+fy.dk+" dk");
  if(ekl.length)m.push("\ud83e\uddfe *Ek Se\u00e7enekler:* "+ekl.join(", "));
  if(!q2)m.push("\ud83d\udcb6 *\u00dccret:* "+tl(Q.l1));
  if(gd){m.push("","*2. TRANSFER \u2013 D\u00d6N\u00dc\u015e*","\ud83d\udccd *Al\u0131\u015f:* "+PB.lab,"\ud83c\udfc1 *Var\u0131\u015f:* "+PA.lab,
      "\ud83d\udcc5 *Tarih:* "+tr(v("rtar"))+"  \ud83d\udd50 *"+(aH?"D\u00f6n\u00fc\u015f U\u00e7u\u015fu Kalk\u0131\u015f":bH?"D\u00f6n\u00fc\u015f U\u00e7u\u015fu \u0130ni\u015f":"Al\u0131n\u0131\u015f")+" Saati:* "+v("rsaat"));
    if(aH&&v("rpick"))m.push("\ud83d\ude90 *Al\u0131n\u0131\u015f Saati:* "+v("rpick"));
    if(nb2)m.push("\ud83d\udc76 *Bebek Koltu\u011fu:* \u00d7 "+nb2+(Q.b2?" (+"+tl(Q.b2)+")":" (\u00fccretsiz)"));
    if(!q2)m.push("\ud83d\udcb6 *\u00dccret:* "+tl(Q.l2))}
  if(v("adr"))m.push("","\ud83c\udfe0 *Adres Ayr\u0131nt\u0131s\u0131:* "+v("adr"));
  m.push("","\ud83d\udc64 *Ad Soyad:* "+a.value.trim());
  if(yl.length){m.push("\ud83d\udc65 *Yolcular ("+np+"):*","   1. "+a.value.trim()+" (irtibat)");yl.forEach(function(x,k){m.push("   "+(k+2)+". "+x)})}
  m.push("\ud83d\udcde *\u0130rtibat:* +"+num,"\ud83d\udce7 *E-posta:* "+v("eposta"),"");
  if(q2)m.push("\ud83d\udcb6 *\u00dccret:* Fiyat sorunuz (Midib\u00fcs \u2013 fiyat teklifi bekleniyor)");
  else{m.push("\ud83d\udcb6 *TOPLAM:* "+tl(Q.top)+(gd?" (gidi\u015fte "+tl(Q.l1)+", d\u00f6n\u00fc\u015fte "+tl(Q.l2)+")":""));m.push("\ud83d\udcb3 \u00d6deme her transferde ara\u00e7ta s\u00fcr\u00fcc\u00fcye yap\u0131l\u0131r.")}
  m.push(ln);
  var qq=encodeURIComponent(m.join("\n")),u=waUrl("905433442072",qq);
  var P={ref:no,lang:L,veh:vv,a:PA.id,b:PB.id,alab:PA.lab,blab:PB.lab,adr:v("adr"),gd:gd?1:0,name:a.value.trim(),pax:np,others:yl,tel:"+"+num,email:v("eposta"),
    flight:(aH||bH)?v("ucus"):"",date:v("tarih"),time:v("saat"),rdate:gd?v("rtar"):"",rtime:gd?v("rsaat"):"",rpick:(gd&&aH)?v("rpick"):"",
    baby:exQty().baby,beer:exQty().beer,redbull:exQty().redbull,flower:exQty().flower,champ:exQty().champ,baby2:nb2,fiyat:q2?0:Q.top,web:$("web").value};
  var ml=$("okmail");ml.textContent=t.em1.replace("{e}",P.email);
  function mlSet(ok,k){ml.textContent=T[L][ok?"em2":"em3"].replace("{e}",P.email)+(ok||!k?"":" ["+k+"]")}
  try{fetch("/rezervasyon.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(P),keepalive:true})
    .then(function(x){var st=x.status;return x.json().then(function(j){return{st:st,j:j}},function(){return{st:st,j:null}})})
    .then(function(o){var ok=!!(o.j&&o.j.guest);mlSet(ok,ok?"":(o.j&&o.j.hata?o.j.hata+" "+o.st:"HTTP "+o.st))})
    .catch(function(){mlSet(false,"ag")})}catch(e){mlSet(false,"js")}
  adsEv("book",q2?{transaction_id:no}:{value:Q.top,currency:"TRY",transaction_id:no});
  waOpen("905433442072",qq);
  $("okno").textContent=no;
  var rows=[[t.leg1,PA.lab+" \u2192 "+PB.lab],[t.lt,tr(v("tarih"))+" "+v("saat")]];
  if(gd)rows.push([t.leg2,PB.lab+" \u2192 "+PA.lab],[t.lt,tr(v("rtar"))+" "+v("rsaat")]);
  rows.push([t.lv.split(" (")[0],VNAME[vv]],[t.lk,np+" "+t.pp]);
  if(yl.length)rows.push([t.yd,[a.value.trim()].concat(yl).join(", ")]);
  if(ekT.length)rows.push([t.ek,ekT.join(", ")]);
  if(nb2)rows.push([t.rbk,String(nb2)]);
  rows.push([t.np,q2?t.vq:tl(Q.top)+(gd?" ("+t.l1s+" "+tl(Q.l1)+" \u00b7 "+t.l2s+" "+tl(Q.l2)+")":"")]);
  $("oksum").innerHTML=rows.map(function(x){return"<div><span>"+xe(x[0])+"</span><b>"+xe(x[1])+"</b></div>"}).join("");
  $("okme").href=waUrl(num,qq);$("okn").textContent="+"+num;$("okwa").href=u;
  $("frm").hidden=true;$("ok").hidden=false;$("rezervasyon").scrollIntoView({behavior:"smooth"})}

/* ---------- Menü (açılır liste + mobil menü) ---------- */
(function(){
  var hd=$("hdr"),hb=$("hb"),dd=document.querySelector(".dd"),db=$("ddb"),hov=false,tm=null;
  if(!hd||!hb||!dd||!db)return;
  var WD=window.matchMedia("(min-width:960px)");
  function setDD(o){dd.classList.toggle("open",o);db.setAttribute("aria-expanded",o?"true":"false");if(!o)hov=false}
  function setM(o){hd.classList.toggle("mopen",o);hb.setAttribute("aria-expanded",o?"true":"false");if(!o)setDD(false)}
  db.addEventListener("click",function(){if(hov){hov=false;return}setDD(!dd.classList.contains("open"))});
  hb.addEventListener("click",function(){setM(!hd.classList.contains("mopen"))});
  dd.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse"&&WD.matches){clearTimeout(tm);if(!dd.classList.contains("open")){setDD(true);hov=true}}});
  dd.addEventListener("pointerleave",function(e){if(e.pointerType==="mouse"&&WD.matches){tm=setTimeout(function(){setDD(false)},180)}});
  dd.addEventListener("focusout",function(e){if(e.relatedTarget&&!dd.contains(e.relatedTarget))setDD(false)});
  document.addEventListener("click",function(e){if(!e.target.closest(".dd"))setDD(false);if(!e.target.closest("header"))setM(false)});
  document.addEventListener("keydown",function(e){if(e.key!=="Escape")return;
    if(dd.classList.contains("open")){setDD(false);db.focus()}else if(hd.classList.contains("mopen")){setM(false);hb.focus()}});
  if(WD.addEventListener)WD.addEventListener("change",function(e){if(e.matches)hd.classList.remove("mopen")})
})();

/* ---------- Slayt (yalnızca anasayfa) ---------- */
(function(){
  if(!$("sl"))return;
  var s=document.querySelectorAll("#sl .slide"),dt=$("dots"),N=s.length,i=0,tm=null,paused=false,over=false,x0=null,k,b;
  var PA='<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="3.6" height="12"/><rect x="8.4" y="1" width="3.6" height="12"/></svg>',PL='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1l10 6-10 6z"/></svg>';
  for(k=0;k<N;k++){b=document.createElement("button");b.type="button";b.dataset.i=k;dt.appendChild(b)}
  function ens(q){var m=s[q];if(m&&m.dataset.src){if(m.dataset.srcset)m.srcset=m.dataset.srcset;m.src=m.dataset.src;delete m.dataset.src;delete m.dataset.srcset}}
  function go(n){i=(n+N)%N;ens(i);if(i>0)ens((i+1)%N);for(var q=0;q<N;q++){s[q].classList.toggle("on",q===i);s[q].setAttribute("aria-hidden",q!==i);dt.children[q].setAttribute("aria-current",q===i)}}
  function stop(){clearInterval(tm);tm=null}
  function ready(q){var m=s[q];return !m.dataset.src&&m.complete&&m.naturalWidth>1}
  function run(){stop();if(!paused&&!over&&!document.hidden)tm=setInterval(function(){if(ready((i+1)%N))go(i+1)},3000)}
  window.slLab=function(){var t=T[L];$("sprev").setAttribute("aria-label",t.sb);$("snext").setAttribute("aria-label",t.sn);
    $("spause").setAttribute("aria-label",paused?t.sy:t.sp);$("spause").innerHTML=paused?PL:PA;
    for(var q=0;q<N;q++)dt.children[q].setAttribute("aria-label",(q+1)+" / "+N)};
  $("sprev").onclick=function(){go(i-1);run()};
  $("snext").onclick=function(){go(i+1);run()};
  $("spause").onclick=function(){paused=!paused;slLab();run()};
  dt.onclick=function(e){if(e.target.dataset&&e.target.dataset.i!==undefined){go(+e.target.dataset.i);run()}};
  var sl=$("sl");
  sl.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse"){over=true;stop()}});
  sl.addEventListener("pointerleave",function(e){if(e.pointerType==="mouse"){over=false;run()}});
  sl.addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});
  sl.addEventListener("touchend",function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>40){go(i+(d<0?1:-1));run()}});
  document.addEventListener("visibilitychange",run);
  go(0);slLab();run();
  /* kalan slaytlar: ilk boyama/LCP'den çok sonra (yüklemeden ~7 sn sonra) ya da ilk etkileşimde, sırayla yüklenir */
  (function(){var q=1,on=false;function nxt(){if(q>=N)return;var m=s[q];ens(q);q++;if(m.complete)setTimeout(nxt,400);else m.addEventListener("load",function(){setTimeout(nxt,400)},{once:true})}
    function start(){if(on)return;on=true;nxt()}
    ["pointerdown","keydown","touchstart","wheel","scroll","mousemove"].forEach(function(ev){window.addEventListener(ev,function f(){setTimeout(start,800);window.removeEventListener(ev,f)},{passive:true})});
    function arm(){setTimeout(start,7000)}
    if(document.readyState==="complete")arm();else window.addEventListener("load",arm)})()})();

/* ---------- Rezervasyon formu ---------- */
if($("frm")){build()}

/* ---------- İletişim sayfası: WhatsApp ya da e-posta ile mesaj gönderme ---------- */
(function(){
  var b=$("csend"),mb=$("cmail");if(!b)return;
  ["cad","cmsg","cem"].forEach(function(id){$(id).addEventListener("input",function(){isaret(id,false);$("cok").hidden=true})});
  function kontrol(eposta){
    var t=T[L],bad=[];
    ["cad","cmsg"].forEach(function(id){var k=!$(id).value.trim();isaret(id,k);if(k)bad.push(id)});
    var em=$("cem").value.trim(),kk=eposta?!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)||em.length>120:false;
    isaret("cem",kk);if(kk)bad.push("cem");
    $("cok").hidden=true;
    if(bad.length){$("cerr").textContent=t.err+" "+bad.map(etiket).join(", ")+".";$(bad[0]).focus();return false}
    $("cerr").textContent="";return true}
  b.onclick=function(){
    if(!kontrol(false))return;
    adsEv("wa");
    waOpen("905433442072",encodeURIComponent("Merhaba, ben "+$("cad").value.trim()+".\n\n"+$("cmsg").value.trim()))};
  if(mb)mb.onclick=function(){
    if(!kontrol(true))return;
    var t=T[L],y=$("cok");mb.disabled=true;
    fetch("/rezervasyon.php",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({type:"contact",lang:L,name:$("cad").value.trim(),email:$("cem").value.trim(),msg:$("cmsg").value.trim(),web:$("cweb").value})})
    .then(function(x){return x.json().then(function(j){return!!(j&&j.ok)},function(){return false})})
    .catch(function(){return false})
    .then(function(ok){mb.disabled=false;
      if(ok){adsEv("mail");$("cmsg").value="";$("cerr").textContent="";y.textContent=t.cok;y.hidden=false}
      else{$("cerr").textContent=t.cfail}})}
})();

/* ---------- Çerez izni (Google Consent Mode v2) + Google Ads etiketi ----------
   ADS (assets/data.js içinde, kaynağı ads.json): kimlik boşsa hiçbir Google kodu yüklenmez ve çerez bandı görünmez.
   Google etiketi YALNIZCA ziyaretçi "Kabul et" derse yüklenir; "Reddet" ya da hiç seçim yoksa Google'a istek gitmez. */
var ADS=window.ADS||{id:"",etiket:{}},adsOn=false,adsLd=false,CKK="aavck";
function ckGet(){try{var j=JSON.parse(localStorage.getItem(CKK)||"null");if(j&&(j.v===0||j.v===1)&&Date.now()-j.t<15552000000)return j.v}catch(e){}return null}
function ckSet(v){try{localStorage.setItem(CKK,JSON.stringify({v:v,t:Date.now()}))}catch(e){}}
function ckWipe(){
  var h=location.hostname.split("."),dm=[""],i;for(i=0;i<h.length-1;i++){dm.push(";domain="+h.slice(i).join("."));dm.push(";domain=."+h.slice(i).join("."))}
  document.cookie.split(";").forEach(function(c){var n=c.split("=")[0].trim();
    if(/^(_gcl_|_gac_|_ga|_gid|IDE$)/.test(n))dm.forEach(function(d){document.cookie=n+"=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/"+d})})}
function adsGrant(g){
  if(!ADS.id)return;
  window.dataLayer=window.dataLayer||[];if(!window.gtag)window.gtag=function(){dataLayer.push(arguments)};
  var s=g?"granted":"denied";
  if(!adsLd){if(!g)return;gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied"})}
  gtag("consent","update",{ad_storage:s,ad_user_data:s,ad_personalization:s,analytics_storage:s});
  if(g&&!adsLd){gtag("js",new Date());gtag("config",ADS.id);gtag("config","G-2TH6YSXYTF");
    var sc=document.createElement("script");sc.async=true;sc.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(ADS.id);document.head.appendChild(sc);adsLd=true}
  adsOn=g;if(!g)ckWipe()}
/* Dönüşüm olayı: k = book (rezervasyon), wa, tg, mail, tel. Etiket tanımlı değilse ya da izin yoksa hiçbir şey gönderilmez. */
function adsEv(k,x){
  if(!adsOn||!ADS.id||!ADS.etiket||!ADS.etiket[k])return;
  var o={send_to:ADS.id+"/"+ADS.etiket[k]},i;if(x)for(i in x)o[i]=x[i];
  try{gtag("event","conversion",o)}catch(e){}}
(function(){
  if(!ADS.id)return;
  var b=$("ck"),y=$("cky"),n=$("ckn");
  function karar(v){ckSet(v);adsGrant(v===1);if(b)b.hidden=true}
  if(y)y.addEventListener("click",function(){karar(1)});
  if(n)n.addEventListener("click",function(){karar(0)});
  document.querySelectorAll(".ckp").forEach(function(a){a.hidden=false;a.addEventListener("click",function(e){e.preventDefault();if(b){b.hidden=false;if(y)y.focus()}})});
  var s=ckGet();
  if(s===null){if(b)b.hidden=false}else adsGrant(s===1)})();
/* İletişim kanalı tıklamaları (WhatsApp, Telegram, e-posta, telefon); rezervasyon onay kutusundaki bağlantılar rezervasyon sayılır */
document.addEventListener("click",function(e){
  var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;
  if(!a||!adsOn||a.closest("#ok,.pv"))return;
  var h=a.getAttribute("href")||"";
  if(/^https:\/\/wa\.me\//.test(h))adsEv("wa");
  else if(/^https:\/\/t\.me\//.test(h))adsEv("tg");
  else if(/^mailto:/i.test(h))adsEv("mail");
  else if(/^tel:/i.test(h))adsEv("tel")},true);

/* ---------- Başlangıç ---------- */
(function(){
  var sv=null;
  if($("tarih")){$("tarih").min=bugun();$("rtar").min=bugun()}
  soc();
  if($("gmap")){var rt=document.querySelector(".route");
    ["pointerdown","keydown","touchstart","wheel","scroll","mousemove"].forEach(function(ev){window.addEventListener(ev,function f(){mapInter=true;mapTry();window.removeEventListener(ev,f)},{passive:true})});
    if("IntersectionObserver"in window&&rt){new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){mapVis=true;mapTry()}})},{rootMargin:"200px"}).observe(rt)}else{mapVis=true}}
  /* Sayfanın dili <html lang> ile gelir; tarayıcı diline göre otomatik yönlendirme yapılmaz (arama motorları için).
     Bağlantıda açıkça ?lang=tr|en|de|ru varsa o dildeki aynı sayfaya geçilir. */
  var pl=(document.documentElement.lang||"tr").slice(0,2);if(!T[pl])pl="tr";
  var qp="";try{qp=(new URLSearchParams(location.search).get("lang")||"").toLowerCase().slice(0,2)}catch(e){}
  if(qp&&T[qp]&&qp!==pl){var al=document.querySelector('a.lg[data-l="'+qp+'"]');if(al){location.replace(al.getAttribute("href"));return}}
  dil(pl);
  /* güncel fiyatlar ve ek hizmet ücretleri: ilk boyamadan sonra */
  function canli(){setTimeout(function(){canliFiyat();ayarAl()},300)}
  if(document.readyState==="complete")canli();else window.addEventListener("load",canli)})();
