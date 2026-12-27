(()=>{
const F=['Bawaan','Playfair Display','Cormorant Garamond','Cinzel','Great Vibes','Dancing Script','Poppins','Baloo 2','Lora'];
const O={
 fj:['Bentuk huruf judul',F],fi:['Bentuk huruf isi',F],
 uj:['Ukuran judul',{'':'Normal',k:'Kecil',b:'Besar'}],ui:['Ukuran teks',{'':'Normal',k:'Kecil',b:'Besar'}],
 jam:['Bentuk jam hitung mundur',{'':'Bawaan',bulat:'Lingkaran',garis:'Garis saja',kaca:'Kaca',blok:'Blok warna'}],
 acara:['Bentuk kotak akad/resepsi',{'':'Bawaan',bingkai:'Bingkai ganda',lengkung:'Kubah',polos:'Polos garis',miring:'Sudut potong'}],
 amplop:['Bentuk amplop',{'':'Bawaan',atm:'Kartu ATM',putus:'Garis putus',kaca:'Kaca',surat:'Amplop surat'}],
 galeri:['Bentuk galeri',{'':'Bawaan',dua:'2 kolom',geser:'Geser samping',bulat:'Lingkaran',polaroid:'Polaroid'}],
 tombol:['Bentuk tombol',{'':'Bulat',kotak:'Kotak',halus:'Sudut halus',garis:'Garis saja'}],
 muncul:['Gerak saat digulir',{'':'Naik',zoom:'Zoom',kiri:'Dari kiri',pudar:'Pudar',diam:'Tanpa gerak'}],
 gulir:['Cara gulir',{'':'Bebas',snap:'Per bagian'}],
 cepat:['Kecepatan gulir otomatis',{'':'Normal',1:'Pelan',4:'Cepat'}],
 bawaan:['Hiasan pojok sampul bawaan tema',{'':'Tampilkan',off:'Sembunyikan'}],
 hujan:['Efek jatuh',{'':'Sesuai tema',off:'Mati','🌸':'Bunga','❄':'Salju','❤':'Hati','✦':'Bintang'}]};
const TLAB={'':'Sampul saja',semua:'Semua halaman (layar penuh)',kotak:'Semua kotak',pembuka:'Bagian pembuka',mempelai:'Kotak Mempelai',akad:'Kotak Akad',resepsi:'Kotak Resepsi dan acara lain',kisah:'Kotak Kisah cinta',rundown:'Kotak Rundown',dress:'Kotak Dress code',rsvp:'Kotak Konfirmasi hadir',amplop:'Kotak Amplop digital',penutup:'Bagian penutup'};
const IMG={cover:'Background sampul',hal:'Background halaman',orn:'Hiasan PNG pojok'};
const C={bg:'Warna latar',ink:'Warna tulisan',ac:'Warna aksen',on:'Tulisan di tombol'};
const url=u=>/^https:\/\/[^\s"')]+$/.test(u||'')?u:'';
const hex=v=>/^#[0-9a-f]{6}$/i.test(v||'')?v:'';
function css(g){let s='',v='';
 Object.keys(C).forEach(k=>{if(hex(g[k]))v+=`--${k}:${g[k]}!important;`});
 if(hex(g.bg))v+=`--bg2:color-mix(in srgb,${g.bg} 88%,var(--ac))!important;--bgi:${g.bg}!important;--deco:none!important;`;
 if(hex(g.ink))v+=`--mut:${g.ink}!important;`;
 const fonts=[g.fj,g.fi].filter(f=>F.indexOf(f)>0);
 if(fonts.length){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?'+fonts.map(f=>'family='+f.replace(/ /g,'+')).join('&');document.head.appendChild(l)}
 if(F.indexOf(g.fj)>0)v+=`--d:'${g.fj}'!important;--dn:'${g.fj}'!important;--dw:400!important;`;
 s+=`html[data-th]{${v}}`;
 if(F.indexOf(g.fi)>0)s+=`body,body .btn,input,textarea{font-family:'${g.fi}',sans-serif!important}`;
 if(g.ui)s+=`body{font-size:${g.ui==='k'?15:19}px!important}`;
 if(g.uj)s+=`h1{font-size:${g.uj==='k'?'2.4rem':'min(21vw,6.6rem)'}!important}h2{font-size:${g.uj==='k'?1.7:2.9}rem!important}`;
 s+={bulat:'.cd div{border-radius:50%!important;aspect-ratio:1;display:flex;flex-direction:column;justify-content:center}.cd b{font-size:1.6rem!important}',garis:'.cd div{background:none!important;border:0!important;border-bottom:2px solid var(--ac)!important;border-radius:0!important;box-shadow:none!important}',kaca:'.cd div{background:#ffffff26!important;backdrop-filter:blur(8px);border:1px solid #ffffff66!important}',blok:'.cd div{background:var(--ac)!important;color:var(--on)!important;border-radius:8px!important}'}[g.jam]||'';
 s+={bingkai:'.ev{border:6px double var(--ac)!important;border-radius:6px!important}',lengkung:'.ev{border-radius:160px 160px 24px 24px!important}.ev .evl{display:none}.evb{padding-top:40px}',polos:'.ev{background:none!important;box-shadow:none!important;border:1px solid var(--ac)!important;border-radius:0!important}',miring:'.ev{border-radius:0!important;clip-path:polygon(24px 0,100% 0,100% calc(100% - 24px),calc(100% - 24px) 100%,0 100%,0 24px)}'}[g.acara]||'';
 s+={atm:'.rk{aspect-ratio:1.6;justify-content:center;max-width:340px;background:linear-gradient(135deg,var(--ac),var(--ink))!important;color:var(--bg)!important}.rk .mut{color:var(--bg)!important}',putus:'.rk{border:2px dashed var(--ac)!important;border-radius:4px!important}',kaca:'.rk{background:#ffffff26!important;backdrop-filter:blur(10px);box-shadow:0 10px 30px #0003}',surat:'.rk{padding-top:56px!important;background:linear-gradient(to bottom right,transparent 49%,var(--bg2) 50%) left top/50% 46px no-repeat,linear-gradient(to bottom left,transparent 49%,var(--bg2) 50%) right top/50% 46px no-repeat!important;border-radius:6px!important}'}[g.amplop]||'';
 s+={dua:'.gal{grid-template-columns:1fr 1fr!important}',geser:'.gal{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory}.gal .tile{flex:0 0 75%;scroll-snap-align:center}',bulat:'.gal .tile{border-radius:50%!important;aspect-ratio:1!important}',polaroid:'.gal{grid-template-columns:1fr 1fr!important;gap:14px!important}.gal .tile{background:#fff!important;border:8px solid #fff!important;border-bottom-width:30px!important;border-radius:2px!important;rotate:-2deg}.gal .tile:nth-child(even){rotate:2deg}'}[g.galeri]||'';
 s+={kotak:'.btn{border-radius:0!important}',halus:'.btn{border-radius:12px!important}',garis:'.btn{background:none!important;color:var(--ac)!important;box-shadow:none!important}'}[g.tombol]||'';
 const m={zoom:'scale(.8)',kiri:'translateX(-60px)',pudar:'none'}[g.muncul];
 if(m)s+=`@media(prefers-reduced-motion:no-preference){.rev{opacity:0!important;transform:${m}!important;transition:opacity 1s,transform 1s!important}.rev.in{opacity:1!important;transform:none!important}}`;
 if(g.muncul==='diam')s+='.rev{opacity:1!important;transform:none!important;transition:none!important}';
 if(g.gulir==='snap')s+='html{scroll-snap-type:y proximity}.cover,.sec{scroll-snap-align:start}';
 if(url(g.hal))s+=`body{background:url("${g.hal}") center/cover fixed!important}`;
 if(g.bawaan==='off')s+='.orn.cn{display:none!important}';
 if(g.hujan==='off')s+='.pts{display:none}';else if(g.hujan&&O.hujan[1][g.hujan])s+=`.pts b::before{content:"${g.hujan}"!important}`;
 return s+String(g.css||'').slice(0,6000).replace(/<|@import|url\((?!\s*["']?(https:|data:image))/gi,'')}
const svg=p=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>${p}</svg>`)}")`;
const BENTUK={bunga:['Bunga',[0,60,120,180,240,300].map(a=>`<ellipse cx='50' cy='27' rx='13' ry='23' transform='rotate(${a} 50 50)'/>`).join('')],daun:['Daun',"<path d='M5 95C5 40 40 5 95 5 95 60 60 95 5 95z'/>"],bintang:['Bintang',"<path d='M50 3 62 37 98 38 69 60 80 95 50 74 20 95 31 60 2 38 38 37z'/>"],hati:['Hati',"<path d='M50 92C-25 45 20-10 50 27 80-10 125 45 50 92z'/>"],sudut:['Bingkai sudut',"<path d='M2 2h96v8H10v88H2zM18 18h50v4H22v46h-4z'/>"],cincin:['Cincin',"<path fill-rule='evenodd' d='M35 20a30 30 0 1 0 .1 0zm0 7a23 23 0 1 1-.1 0zM65 20a30 30 0 1 0 .1 0zm0 7a23 23 0 1 1-.1 0z'/>"]};
const POS={'0,0':'Kiri atas','50,0':'Atas tengah','100,0':'Kanan atas','0,50':'Kiri tengah','50,50':'Tengah','100,50':'Kanan tengah','0,100':'Kiri bawah','50,100':'Bawah tengah','100,100':'Kanan bawah'};
window.pasangOrn=L=>{document.querySelectorAll('.tor').forEach(e=>e.remove());window._sek=[];
 if(!document.getElementById('torCss'))document.head.insertAdjacentHTML('beforeend','<style id="torCss">.tor{pointer-events:none}.tor>*{display:block;width:100%}.tor i{aspect-ratio:1;background:var(--ac)}@media(prefers-reduced-motion:no-preference){.g-goyang>*{animation:tg 4s ease-in-out infinite alternate}.g-layang>*{animation:tl 3s ease-in-out infinite alternate}.g-putar>*{animation:tp 14s linear infinite}.g-datar>*{animation:xdatar var(--t) ease-in-out infinite alternate}.g-tegak>*{animation:xtegak var(--t) ease-in-out infinite alternate}.g-serong>*{animation:xserong var(--t) linear infinite alternate}.g-lintaska>*{animation:xlintaska calc(var(--t)*3) linear infinite}.g-lintaski>*{animation:xlintaski calc(var(--t)*3) linear infinite}.g-lintasm>*{animation:xlintasm calc(var(--t)*3) linear infinite}.g-jatuh>*{animation:xjatuh calc(var(--t)*3) linear infinite}.g-terbang>*{animation:xterbang calc(var(--t)*3) linear infinite}.g-zigzag>*{animation:xzigzag calc(var(--t)*2) linear infinite}.g-orbit>*{animation:xorbit var(--t) linear infinite}.g-denyut>*{animation:xdenyut var(--t) ease-in-out infinite}.g-kedip>*{animation:xkedip var(--t) ease-in-out infinite}.g-ayun>*{animation:xayun var(--t) ease-in-out infinite alternate;transform-origin:50% 0}.g-balik>*{animation:xbalik var(--t) linear infinite}.g-getar>*{animation:xgetar .25s linear infinite}.g-muncul>*{animation:xmuncul var(--t) ease-in-out infinite}}@keyframes xdatar{from{translate:calc(var(--j)*-1) 0}to{translate:var(--j) 0}}@keyframes xtegak{from{translate:0 calc(var(--j)*-1)}to{translate:0 var(--j)}}@keyframes xserong{from{translate:calc(var(--j)*-1) var(--j)}to{translate:var(--j) calc(var(--j)*-1)}}@keyframes xlintaska{from{translate:-110vw 0}to{translate:110vw 0}}@keyframes xlintaski{from{translate:110vw 0}to{translate:-110vw 0}}@keyframes xlintasm{from{translate:-110vw 60vh}to{translate:110vw -60vh}}@keyframes xjatuh{from{translate:0 -110vh}to{translate:0 110vh}}@keyframes xterbang{from{translate:0 110vh}to{translate:0 -110vh}}@keyframes xzigzag{0%,100%{translate:calc(var(--j)*-1) 0}25%{translate:calc(var(--j)*-.5) calc(var(--j)*-1)}50%{translate:var(--j) 0}75%{translate:calc(var(--j)*.5) var(--j)}}@keyframes xorbit{from{transform:rotate(0) translateX(var(--j)) rotate(0)}to{transform:rotate(360deg) translateX(var(--j)) rotate(-360deg)}}@keyframes xdenyut{50%{scale:1.25}}@keyframes xkedip{50%{opacity:.1}}@keyframes xayun{from{rotate:-20deg}to{rotate:20deg}}@keyframes xbalik{to{transform:perspective(600px) rotateY(360deg)}}@keyframes xgetar{25%{translate:-3px 2px}75%{translate:3px -2px}}@keyframes xmuncul{0%,100%{scale:.2;opacity:0}50%{scale:1;opacity:1}}@keyframes tg{from{rotate:-7deg}to{rotate:7deg}}@keyframes tl{to{translate:0 -12px}}@keyframes tp{to{rotate:360deg}}</style>');
 (L||[]).forEach(o=>{const b=BENTUK[o.j];if(!b&&!url(o.src))return;if(o.t&&o.t!=='semua'){window._sek.push(o);return}const e=document.createElement('div'),[h,v]=(POS[o.p]?o.p:'0,0').split(',');
  e.className='tor g-'+o.g;e.style.cssText=`position:${o.t==='semua'?'fixed':'absolute'};z-index:${o.t==='semua'?4:1};left:calc(${h}% + ${+o.x||0}%);top:calc(${v}% + ${+o.y||0}%);translate:-${h}% -${v}%;width:calc(min(100vw,600px)*${(+o.s||30)/100});--t:${+o.d||4}s;--j:${+o.k||40}px;rotate:${+o.r||0}deg;scale:${o.f==='1'?'-1':'1'} 1`;
  const c=document.createElement(b?'i':'img');if(b){c.style.mask=c.style.webkitMask=svg(b[1])+' center/contain no-repeat'}else{c.src=(/res\.cloudinary\.com\/[^/]+\/image\/upload\/(?![a-z]{1,3}_[^/]*\/)/.test(o.src)?o.src.replace('/upload/','/upload/f_auto,q_auto,c_limit,w_600/'):o.src);c.alt=''}
  e.appendChild(c);(o.t==='semua'?document.body:document.getElementById('cover')).appendChild(e)});window.sekOrn()};
window.sekOrn=()=>{const L=window._sek||[],T=window.targetDekor;if(!T||!L.length)return;
 L.forEach((o,i)=>{const b=BENTUK[o.j],[h,v]=(POS[o.p]?o.p:'0,0').split(',');
  T(o.t).forEach(t=>{if(!t||t.querySelector(':scope>.tor[data-i="'+i+'"]'))return;if(getComputedStyle(t).position==='static')t.style.position='relative';
   const e=document.createElement('div');e.className='tor g-'+o.g;e.dataset.i=i;
   e.style.cssText=`position:absolute;z-index:1;left:calc(${h}% + ${+o.x||0}%);top:calc(${v}% + ${+o.y||0}%);translate:-${h}% -${v}%;width:min(${(+o.s||30)}%,160px);--t:${+o.d||4}s;--j:${+o.k||40}px;rotate:${+o.r||0}deg;scale:${o.f==='1'?'-1':'1'} 1`;
   const c=document.createElement(b?'i':'img');if(b){c.style.mask=c.style.webkitMask=svg(b[1])+' center/contain no-repeat'}else{c.src=(/res\.cloudinary\.com\/[^/]+\/image\/upload\/(?![a-z]{1,3}_[^/]*\/)/.test(o.src)?o.src.replace('/upload/','/upload/f_auto,q_auto,c_limit,w_600/'):o.src);c.alt=''}
   e.appendChild(c);t.appendChild(e)})})};
{let tt;const ob=()=>new MutationObserver(()=>{clearTimeout(tt);tt=setTimeout(()=>window.sekOrn(),300)}).observe(document.body,{childList:true,subtree:true});document.body?ob():addEventListener('DOMContentLoaded',ob)}
const RATU={base:'putih',skin:'ratu',bg:'#04150f',ink:'#f6ecd4',ac:'#d9b45f',on:'#1a1204',bawaan:'off',hujan:'off',muncul:'zoom'};
function ratu(){const G='linear-gradient(105deg,#8a6a24 0%,#f9e7a8 25%,#c99b3f 45%,#fff3c4 60%,#a87f2e 80%,#f3da8c 100%)',P='html[data-th] ';
 document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cinzel:wght@500;700&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&display=swap">');
 const kipas="url(\"data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='80' height='40' fill='none' stroke='#d9b45f' stroke-opacity='.13'><circle cx='40' cy='40' r='38'/><circle cx='40' cy='40' r='28'/><circle cx='40' cy='40' r='18'/><circle cx='0' cy='20' r='18'/><circle cx='80' cy='20' r='18'/></svg>")+"\")";
 const e=document.createElement('style');e.textContent=`
 ${P}body{background:${kipas},radial-gradient(ellipse at 50% 0,#12503a,#04150f 55%,#020b08) fixed!important;font-family:'Cormorant Garamond',serif!important;font-size:19px!important}
 ${P}h1{font-family:'Pinyon Script',cursive!important;font-weight:400!important;line-height:1.15;padding:0 .15em;background:${G} 0 0/250% 100%!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent;animation:kilau 6s linear infinite!important}
 ${P}h2{font-family:Cinzel,serif!important;font-size:1.7rem!important;letter-spacing:.14em;text-transform:uppercase;color:var(--ac)}
 @keyframes kilau{to{background-position:-250% 0}}
 ${P}.cover::after{content:""!important;display:block!important;position:absolute;inset:12px!important;height:auto!important;border:1px solid var(--ac)!important;outline:1px solid #d9b45f77;outline-offset:-8px;border-radius:180px 180px 14px 14px!important;background:none!important;box-shadow:0 0 40px #d9b45f22 inset!important;pointer-events:none}
 ${P}.arch{border:3px solid var(--ac);border-radius:999px 999px 18px 18px;box-shadow:0 0 0 7px #04150f,0 0 0 8px var(--ac),0 0 60px #d9b45f55!important;color:var(--ac)}
 ${P}.eyebrow{font-family:Cinzel,serif;letter-spacing:.35em;color:var(--ac)}
 ${P}.gcard,${P}.card,${P}.msg{background:linear-gradient(160deg,#0d3b2bee,#061d15ee)!important;border:1px solid #d9b45f88!important;border-radius:6px!important;box-shadow:0 0 0 5px #061d15,0 0 0 6px #d9b45f55,0 24px 50px #0008!important}
 ${P}.btn{background:${G} 0 0/250% 100%!important;border:0!important;color:#1a1204!important;font-family:Cinzel,serif!important;letter-spacing:.08em;border-radius:3px!important;box-shadow:0 10px 28px #d9b45f44!important;animation:kilau 5s linear infinite}
 ${P}.btn.ghost{background:none!important;border:1px solid var(--ac)!important;color:var(--ac)!important;animation:none}
 ${P}.cd div{border:1px solid var(--ac)!important;border-radius:50%!important;aspect-ratio:1;background:radial-gradient(circle,#12503a,#04150f)!important;box-shadow:0 0 0 4px #04150f,0 0 0 5px #d9b45f66!important;display:flex;flex-direction:column;justify-content:center}
 ${P}.cd b{font:700 1.7rem Cinzel,serif!important;color:var(--ac)}
 ${P}.ev{border:1px solid var(--ac)!important;border-radius:170px 170px 8px 8px!important;background:linear-gradient(#0d3b2b,#05180f)!important;box-shadow:0 0 0 6px #05180f,0 0 0 7px #d9b45f66,0 30px 60px #0009!important;margin-bottom:34px;text-align:center}
 ${P}.ev .evl{display:none}${P}.evb{padding-top:14px}${P}.evb img{width:calc(100% - 28px);margin:0 auto 18px;border-radius:160px 160px 4px 4px}${P}.evb>.evd{justify-content:center;padding-top:30px}${P}.evb .row{justify-content:center}
 ${P}.tile{border:1px solid var(--ac)!important;border-radius:999px 999px 4px 4px!important;box-shadow:0 0 0 4px #04150f,0 0 0 5px #d9b45f55!important}
 ${P}.rk{aspect-ratio:1.6;justify-content:center;max-width:340px;background:linear-gradient(135deg,#1b1b1b,#050505 60%,#2a2210)!important;border:1px solid var(--ac)!important;border-radius:16px!important;box-shadow:0 20px 40px #000a}
 ${P}.rk .no{font:700 1.4rem Cinzel,serif;letter-spacing:.12em;color:var(--ac)}
 ${P}input,${P}textarea{background:#04150f!important;color:var(--ink)!important;border:1px solid #d9b45f77!important}
 .pintu{position:fixed;top:0;bottom:0;width:50.2%;z-index:20;pointer-events:none;background:${kipas},linear-gradient(90deg,#03110c,#0f4433);transition:transform 1.6s cubic-bezier(.7,0,.2,1) .25s,visibility 0s 2s}
 .pintu.l{left:0;border-right:3px solid #d9b45f;transform:translateX(-101%);visibility:hidden}.pintu.r{right:0;border-left:3px solid #d9b45f;transform:translateX(101%);visibility:hidden}
 .pintu.tutup{transform:none;visibility:visible;transition:none}
 .debu{position:fixed;inset:0;z-index:5;pointer-events:none;overflow:hidden}.debu i{position:absolute;bottom:-10px;border-radius:50%;background:#ffe9a8;box-shadow:0 0 8px 2px #d9b45f;animation:naik linear infinite}
 @keyframes naik{0%{opacity:0}20%{opacity:.9}100%{transform:translate(40px,-105vh);opacity:0}}
 @media(prefers-reduced-motion:reduce){.debu,.pintu{display:none}}`;document.body.appendChild(e);
 const d=document.createElement('div');d.className='debu';for(let i=0;i<22;i++){const p=document.createElement('i'),n=Math.random,w=2+n()*3;p.style.cssText=`left:${n()*100}%;width:${w}px;height:${w}px;animation-duration:${9+n()*12}s;animation-delay:-${n()*20}s`;d.appendChild(p)}document.body.appendChild(d);
 const pintu=['l','r'].map(k=>{const p=document.createElement('div');p.className='pintu '+k;document.body.appendChild(p);return p});
 document.getElementById('open').addEventListener('click',()=>{pintu.forEach(p=>p.classList.add('tutup'));setTimeout(()=>pintu.forEach(p=>p.classList.remove('tutup')),60)})}
const SULTAN={base:'putih',skin:'sultan',bg:'#09080a',ink:'#f4efe6',ac:'#e3c27a',on:'#150f06',bawaan:'off',hujan:'off',muncul:'zoom'};
function sultan(D){const G='linear-gradient(100deg,#9c7a3c,#fff1c9 28%,#c9a15a 50%,#fffaf0 68%,#a8843f)',P='html[data-th] ';
 document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Italiana&family=Great+Vibes&family=Cormorant+Garamond:wght@500;700&display=swap">');
 const urat="url(\"data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' fill='none' stroke='#e3c27a'><path stroke-opacity='.28' d='M0 90C90 130 120 60 210 140S320 300 430 280 540 380 600 370M180 0C200 80 150 150 210 140M430 280C390 390 470 450 420 600'/><path stroke='#fff' stroke-opacity='.08' stroke-width='3' d='M0 420C110 390 150 500 260 470S380 560 470 600M600 110C520 130 500 60 420 0'/></svg>")+"\")";
 const e=document.createElement('style');e.textContent=`
 ${P}body{background:${urat},radial-gradient(ellipse at 50% 20%,#1d1a1f,#09080a 70%) fixed!important;font-family:'Cormorant Garamond',serif!important;font-size:19px!important}
 ${P}h1{font-family:'Great Vibes',cursive!important;font-weight:400!important;line-height:1.2;padding:0 .2em;background:${G} 0 0/250% 100%!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent;animation:emas 7s linear infinite!important}
 ${P}h2{font-family:Italiana,serif!important;font-size:2.2rem!important;letter-spacing:.1em;color:var(--ac)}
 @keyframes emas{to{background-position:-250% 0}}
 ${P}.cover::after{content:""!important;display:block!important;position:absolute;inset:14px!important;height:auto!important;border:1px solid #e3c27a99!important;border-radius:0!important;background:none!important;box-shadow:0 0 0 5px #09080a inset,0 0 0 6px #e3c27a55 inset!important;pointer-events:none}
 ${P}.arch{border-radius:50%;width:180px;height:180px;border:2px solid var(--ac);box-shadow:0 0 0 8px #09080a,0 0 0 9px #e3c27a88,0 0 70px #e3c27a66!important;color:var(--ac)}
 ${P}.eyebrow{font-family:Italiana,serif;letter-spacing:.45em;color:var(--ac)}
 ${P}.gcard,${P}.card,${P}.msg,${P}.ev,${P}.cd div{background:linear-gradient(145deg,#ffffff14,#ffffff05)!important;backdrop-filter:blur(8px);border:1px solid #e3c27a77!important;border-radius:2px!important;box-shadow:0 30px 60px #000c,0 1px 0 #fff3 inset!important}
 ${P}.ev .evl{display:none}${P}.evb{padding:30px 0;text-align:center}${P}.evb>.evd,${P}.evb .row{justify-content:center}
 ${P}.cd b{font-family:Italiana,serif!important;color:var(--ac)}
 ${P}.btn{background:${G} 0 0/250% 100%!important;border:0!important;color:#150f06!important;border-radius:0!important;letter-spacing:.14em;text-transform:uppercase;font-size:.85rem!important;animation:emas 6s linear infinite}
 ${P}.btn.ghost{background:none!important;border:1px solid var(--ac)!important;color:var(--ac)!important;animation:none}
 ${P}.gal{grid-template-columns:1fr 1fr!important;gap:16px!important}${P}.tile{border:8px solid #f4efe6!important;border-radius:0!important;box-shadow:0 20px 40px #000c!important}
 ${P}.rk{aspect-ratio:1.6;justify-content:center;max-width:340px;background:linear-gradient(135deg,#f7e3ad,#b8914a 50%,#f1d896)!important;color:#150f06!important;border-radius:16px!important}${P}.rk .mut,${P}.rk .no{color:#150f06!important}
 ${P}input,${P}textarea{background:#0009!important;color:var(--ink)!important;border:1px solid #e3c27a66!important}
 .amp{position:fixed;inset:0;z-index:30;display:grid;place-content:center;justify-items:center;gap:30px;background:${urat},#09080a;perspective:1200px;transition:opacity .8s 1.9s,visibility 0s 2.7s;text-align:center}
 .amp.buka{opacity:0;visibility:hidden}
 .sur{position:relative;width:min(84vw,360px);aspect-ratio:1.5;transform-style:preserve-3d;filter:drop-shadow(0 30px 40px #000)}
 .sur>*{position:absolute;inset:0}
 .blk{background:#17141a;border:1px solid #e3c27a66}
 .srt{inset:10px 16px!important;background:#f6f0e2;color:#6d5426;display:grid;place-content:center;font:2.4rem 'Great Vibes',cursive;transition:transform 1s 1s}
 .dpn{background:linear-gradient(#262229,#1c191f);clip-path:polygon(0 0,50% 55%,100% 0,100% 100%,0 100%);z-index:2}
 .ttp{height:62%;bottom:auto!important;background:linear-gradient(#2c2731,#1a171d);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .9s .35s,z-index 0s .8s;z-index:3}
 .sgl{inset:auto!important;left:50%!important;top:62%!important;translate:-50% -50%;width:92px;height:92px;border-radius:50%;border:0;z-index:4;cursor:pointer;background:radial-gradient(circle at 35% 30%,#fbe6ad,#b58c3f 60%,#7a5a22);box-shadow:0 0 0 6px #a8823a,0 8px 20px #000a,0 0 40px #e3c27a88;color:#2b1d05;font:700 1.5rem Italiana,serif;animation:napas 2s ease-in-out infinite;transition:opacity .4s,scale .4s}
 @keyframes napas{50%{scale:1.08}}
 .buka .sgl{opacity:0;scale:1.8;animation:none}.buka .ttp{transform:rotateX(180deg);z-index:0}.buka .srt{transform:translateY(-70%);z-index:1}
 .amp p{font:1.1rem Italiana,serif;letter-spacing:.3em;color:#e3c27a;margin:0}
 @media(prefers-reduced-motion:reduce){.amp,.amp *{transition:none!important;animation:none!important}}`;document.body.appendChild(e);
 const a=document.createElement('div');a.className='amp';a.innerHTML='<p>UNTUK</p><p class="nm"></p><div class="sur"><div class="blk"></div><div class="srt"></div><div class="dpn"></div><div class="ttp"></div><button class="sgl" aria-label="Buka amplop"></button></div><p>SENTUH SEGEL</p>';
 a.querySelector('.nm').textContent=new URLSearchParams(window.QS||location.search).get('to')||'Tamu Kehormatan';
 const i=[D.n1,D.n2].filter(Boolean).map(n=>n[0]);a.querySelector('.sgl').textContent=i.join(' & ');a.querySelector('.srt').textContent=[D.n1,D.n2].filter(Boolean).join(' & ');
 a.querySelector('.sgl').onclick=()=>a.classList.add('buka');document.body.appendChild(a);
 const miring=ev=>{const c=ev.target.closest&&ev.target.closest('.ev,.card,.tile');if(!c)return;const b=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateY(${((ev.clientX-b.left)/b.width-.5)*10}deg) rotateX(${(.5-(ev.clientY-b.top)/b.height)*10}deg)`};
 addEventListener('pointerdown',miring);addEventListener('pointerup',()=>setTimeout(()=>document.querySelectorAll('.ev,.card,.tile').forEach(c=>c.style.transform=''),500))}
const MOTIF={
kawung:"<g><ellipse cx='20' cy='20' rx='9' ry='18' transform='rotate(45 20 20)'/><ellipse cx='60' cy='20' rx='9' ry='18' transform='rotate(-45 60 20)'/><ellipse cx='20' cy='60' rx='9' ry='18' transform='rotate(-45 20 60)'/><ellipse cx='60' cy='60' rx='9' ry='18' transform='rotate(45 60 60)'/><circle cx='40' cy='40' r='4'/></g>",
parang:"<path d='M-10 30Q20 0 40 40T90 50M-10 70Q20 40 40 80T90 90M-10-10Q20-40 40 0T90 10' stroke-width='5'/>",
truntum:"<path d='M20 8v24M8 20h24M12 12l16 16M28 12 12 28M60 48v24M48 60h24M52 52l16 16M68 52 52 68'/>",
mega:"<path d='M5 50c0-15 20-20 28-9 4-14 30-14 31 4 14-2 16 18 2 18H14c-6 0-9-6-9-13zM15 52c2-8 14-9 18-1 6-10 20-8 20 3'/>",
bambu:"<path d='M20 0v80M20 25h8M20 55h-8M60 0v80M60 40c12-4 16-14 18-22-12 2-17 10-18 22z'/>",
songket:"<path d='M40 4 76 40 40 76 4 40zM40 18 62 40 40 62 18 40zM40 32l8 8-8 8-8-8zM0 0l8 8M80 0l-8 8M0 80l8-8M80 80l-8-8'/>",
ulos:"<path d='M0 10h80M0 16h80M0 64h80M0 70h80M0 45l10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10'/>",
deco:"<path d='M2 80a38 38 0 0 1 76 0M14 80a26 26 0 0 1 52 0M26 80a14 14 0 0 1 28 0M-38 40a38 38 0 0 1 76 0M42 40a38 38 0 0 1 76 0'/>",
damas:"<path d='M40 6c14 14 14 22 0 34C26 28 26 20 40 6zM40 74c-14-14-14-22 0-34 14 12 14 20 0 34zM6 40c14-14 22-14 34 0-12 14-20 14-34 0zM74 40c-14 14-22 14-34 0 12-14 20-14 34 0z'/>",
garis:"<path d='M0 80 80 0M-20 60 20 20M60 100l40-40'/>"};
const LAMBANG={gunungan:"M50 3C60 25 88 45 82 72L62 74 66 97H34l4-23-20-2C12 45 40 25 50 3z",
siger:"M5 80 12 40 24 60 30 25 40 52 50 5 60 52 70 25 76 60 88 40 95 80Q50 66 5 80z",
gonjong:"M2 15Q22 62 38 45L50 20 62 45Q78 62 98 15 92 60 84 70V95H16V70Q8 60 2 15z",
mahkota:"M10 80 5 28 28 50 50 12 72 50 95 28 90 80zM12 86h76v9H12z",
bunga:"M50 5C70 25 62 40 50 48 38 40 30 25 50 5zM95 50C75 70 60 62 52 50 60 38 75 30 95 50zM50 95C30 75 38 60 50 52 62 60 70 75 50 95zM5 50C25 30 40 38 48 50 40 62 25 70 5 50z"};
// [nama, latar, latar2, aksen, tulisan, motif, lambang, pembukaan, huruf judul, sudut kartu]
const EKS={
jw1:['Keraton Solo (Adat Jawa)','#1c0f08','#3d2314','#d8ad4e','#f7e9c8','kawung','gunungan','gerbang','Great Vibes','160px 160px 8px 8px'],
jw2:['Paku Alam Jogja (Adat Jawa)','#07150f','#12382a','#d4af5a','#f3ecd2','parang','gunungan','tirai','Pinyon Script','4px'],
jw3:['Truntum Ayu (Adat Jawa)','#f3ead8','#fffaf0','#7a4a1e','#3b2614','truntum','gunungan','lingkar','Great Vibes','60px 4px'],
sd1:['Parahyangan (Adat Sunda)','#eaf3ee','#ffffff','#1f6b52','#153a2d','mega','siger','tirai','Dancing Script','40px'],
sd2:['Siger Kencana (Adat Sunda)','#23090f','#4a1520','#e6c06a','#fbeed0','bambu','siger','gerbang','Great Vibes','120px 120px 12px 12px'],
sm1:['Rumah Gadang (Adat Minang)','#3b070b','#671219','#e9bd4f','#fff0cc','songket','gonjong','gerbang','Cinzel','2px'],
sm2:['Ulos Batak (Adat Batak)','#120b0b','#4a0f12','#d9d0c0','#f8f2e8','ulos','bunga','tirai','Cinzel','2px'],
sm3:['Songket Sriwijaya (Adat Palembang)','#2a0624','#561146','#efc765','#fdf0d5','songket','mahkota','lingkar','Pinyon Script','24px'],
lx1:['Onyx (Luxury)','#08080a','#1b1b20','#c9ccd4','#f4f5f7','deco','bunga','lingkar','Italiana','0'],
lx2:['Champagne (Luxury)','#f7f0e6','#fffcf7','#9a7440','#3a3026','garis','bunga','tirai','Pinyon Script','200px 200px 0 0'],
lx3:['Royal Navy (Luxury)','#050b1f','#10204a','#d9bc78','#eef1fb','deco','mahkota','gerbang','Italiana','8px'],
vt1:['Surat Lama (Vintage)','#e8d9b8','#f6ecd2','#7b3f22','#3d2a18','damas','bunga','lingkar','Dancing Script','3px'],
vt2:['Victoria (Vintage)','#25181c','#40282f','#cfa58a','#f4e4da','damas','mahkota','tirai','Great Vibes','100px 12px'],
st1:['Sultan Merah Delima (Spek Sultan)','#26030a','#5a0a1a','#f0cc6e','#fff3d6','songket','mahkota','gerbang','Pinyon Script','180px 180px 6px 6px'],
st2:['Sultan Safir (Spek Sultan)','#02101f','#063a5c','#e8d29a','#f1f8ff','kawung','mahkota','lingkar','Great Vibes','30px']};
const EKS_TH=()=>Object.fromEntries(Object.entries(EKS).map(([k,t])=>[k,{n:t[0],bg:t[1],ink:t[4],ac:t[3],on:t[1],gaya:{base:'putih',skin:k,bg:t[1],ink:t[4],ac:t[3],on:t[1],bawaan:'off',hujan:'off',muncul:'zoom'}}]));
function eks(D,id){const [,,b2,,,m,l,buka,huruf,sudut]=EKS[id],P='html[data-th] ';
 document.head.insertAdjacentHTML('beforeend',`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${huruf.replace(/ /g,'+')}&family=Cormorant+Garamond:wght@500;700&display=swap">`);
 const uri=x=>`url("data:image/svg+xml,${encodeURIComponent(x)}")`,NS="xmlns='http://www.w3.org/2000/svg'";
 const pola=uri(`<svg ${NS} width='80' height='80' fill='none' stroke='#000' stroke-width='1.5'>${MOTIF[m]}</svg>`),lam=uri(`<svg ${NS} viewBox='0 0 100 100'><path d='${LAMBANG[l]}'/></svg>`);
 const e=document.createElement('style');e.textContent=`
 ${P}body{background:radial-gradient(ellipse at 50% 0,${b2},var(--bg) 65%) fixed!important;font-family:'Cormorant Garamond',serif!important;font-size:19px!important}
 .motif{position:fixed;inset:0;z-index:-1;pointer-events:none;background:var(--ac);opacity:.14;-webkit-mask:${pola} 0 0/80px;mask:${pola} 0 0/80px}
 ${P}h1{font-family:'${huruf}',serif!important;font-weight:400!important;line-height:1.2;padding:0 .2em;background:linear-gradient(100deg,var(--ac) 30%,var(--ink) 50%,var(--ac) 70%) 0 0/250% 100%!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent;animation:eks 7s linear infinite!important}
 @keyframes eks{to{background-position:-250% 0}}
 ${P}h2{font-family:'${huruf}',serif!important;color:var(--ac)}
 ${P}.cover::after{content:""!important;display:block!important;position:absolute;inset:12px!important;height:auto!important;border:4px double var(--ac)!important;border-radius:${sudut}!important;background:none!important;box-shadow:none!important;pointer-events:none}
 ${P}.cover::before{content:"";display:block!important;position:absolute!important;inset:auto!important;top:20px!important;left:50%!important;translate:-50% 0;width:48px!important;height:48px!important;border-radius:0!important;background:var(--ac);-webkit-mask:${lam} center/contain no-repeat;mask:${lam} center/contain no-repeat}
 ${P}.arch{width:130px;height:160px;border-radius:${sudut};border:3px double var(--ac);color:var(--ac)}
 ${P}.gcard,${P}.card,${P}.msg,${P}.ev,${P}.cd div,${P}.rk{background:${b2}!important;border:1px solid var(--ac)!important;border-radius:${sudut}!important;box-shadow:0 0 0 5px var(--bg),0 0 0 6px var(--ac),0 20px 40px #0005!important}
 ${P}.cd div{border-radius:${sudut==='0'||sudut==='2px'?'0':'50%'}!important;aspect-ratio:1;display:flex;flex-direction:column;justify-content:center}
 ${P}.card,${P}.rk{border-radius:min(24px,${sudut.split(' ')[0]})!important}
 ${P}.ev{margin-bottom:32px;text-align:center}${P}.ev .evl{display:none}${P}.evb{padding:44px 0 26px}${P}.evb>.evd,${P}.evb .row{justify-content:center}
 ${P}.tile{border:2px solid var(--ac)!important;border-radius:${sudut}!important}
 ${P}.btn{background:var(--ac)!important;color:var(--on)!important;border-color:var(--ac)!important;border-radius:min(30px,${sudut.split(' ')[0]})!important}
 ${P}.btn.ghost{background:none!important;color:var(--ac)!important}
 ${P}input,${P}textarea{background:var(--bg)!important;color:var(--ink)!important;border:1px solid var(--ac)!important}
 .awal{position:fixed;inset:0;z-index:30;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center;color:var(--ink);transition:visibility 0s 1.8s}
 .awal>i{position:absolute;inset:0;z-index:-1;background:radial-gradient(circle,${b2},var(--bg));transition:transform 1.4s cubic-bezier(.7,0,.2,1) .3s,clip-path 1.4s .3s}
 .awal>.gerbang{right:50%;border-right:3px solid var(--ac)}.awal>.gerbang+.gerbang{right:0;left:50%;border:0;border-left:3px solid var(--ac)}
 .awal>.lingkar{clip-path:circle(150%)}
 .awal>.isi{display:flex;flex-direction:column;align-items:center;gap:18px;padding:20px;transition:opacity .4s}
 .awal .lb2{width:120px;height:120px;background:var(--ac);-webkit-mask:${lam} center/contain no-repeat;mask:${lam} center/contain no-repeat}
 .awal b{font:400 3rem '${huruf}',serif;color:var(--ac)}
 .awal.buka{visibility:hidden}.awal.buka>.isi{opacity:0}
 .awal.buka>.gerbang{transform:translateX(-102%)}.awal.buka>.gerbang+.gerbang{transform:translateX(102%)}
 .awal.buka>.tirai{transform:translateY(-102%)}.awal.buka>.lingkar{clip-path:circle(0)}`;document.body.appendChild(e);
 const mt=document.createElement('div');mt.className='motif';document.body.appendChild(mt);
 const a=document.createElement('div');a.className='awal';a.innerHTML=`<i class="${buka}"></i>`+(buka==='gerbang'?'<i class="gerbang"></i>':'')+'<div class="isi"><div class="lb2"></div><b></b><span></span><button class="btn">Masuk</button></div>';
 a.querySelector('b').textContent=[D.n1,D.n2].filter(Boolean).join(' & ');a.querySelector('span').textContent='Kepada Yth. '+(new URLSearchParams(window.QS||location.search).get('to')||'Tamu undangan');
 a.querySelector('button').onclick=()=>a.classList.add('buka');document.body.appendChild(a)}
// paket tema: bentuk kotak, pembatas, hiasan samping, ornamen gerak (SVG tampil sebagai gambar, tanpa skrip)
function paket(g,pk){const P=g.paket;if(!P)return;pk=pk||{};const u=s=>'data:image/svg+xml,'+encodeURIComponent(String(s));
 let c='@keyframes pkAyun{from{rotate:-7deg}to{rotate:7deg}}@keyframes pkNaik{from{translate:0 0}to{translate:0 -14px}}.pk{position:fixed;pointer-events:none;z-index:3}';
 const R={kubah:'150px 150px 12px 12px',kotak:'4px',membulat:'28px',daun:'60px 8px'}[P.kotak];if(R)c+=`html[data-th] .card,html[data-th] .ev{border-radius:${R}!important}`;
 if(P.pembatas&&pk.b!==0)c+=`html[data-th] .sec::after{content:"";display:block;height:34px;margin:18px -20px 0;background:url("${u(P.pembatas)}") repeat-x center/auto 100%}`;
 const e=document.createElement('style');e.textContent=c;document.body.appendChild(e);
 const taruh=(el,css)=>{el.className='pk';el.style.cssText=css;document.body.appendChild(el)};
 if(P.samping&&pk.s!==0)['left:0','right:0;scale:-1 1'].forEach(p=>taruh(document.createElement('div'),`top:0;bottom:0;width:22px;${p};background:url("${u(P.samping)}") repeat-y center top/100% auto`));
 if(pk.g!==0)(P.gerak||[]).slice(0,4).forEach(o=>{const i=new Image;i.alt='';i.src=u(o.gambar);i.style.opacity=.85;const [v,h]=String(o.posisi||'bawah-kiri').split('-');
  taruh(i,`width:${Math.min(40,+o.lebar||24)}vw;max-width:150px;${v==='atas'?'top':'bottom'}:${v==='atas'?0:'84px'};${h==='kanan'?'right:4px;scale:-1 1':'left:4px'};opacity:.85;transform-origin:50% 100%;animation:${o.efek==='naik'?'pkNaik':'pkAyun'} 3s ease-in-out infinite alternate`)})}
// halaman tamu
window.pakaiTema=D=>{const g=D.gaya;if(!g)return;setTimeout(()=>paket(g,D.pk),0);const L=D.lux=D.lux||{};if(!L.bg)L.bg=g.cover;if(!L.orn)L.orn=g.orn;window.GULIR=+g.cepat||2;const e=document.createElement('style');e.textContent=css(g);document.body.appendChild(e);pasangOrn(g.orns);if(g.skin==='ratu')ratu();if(g.skin==='sultan')sultan(D);if(EKS[g.skin])eks(D,g.skin)};
// panel master
let T=[],ORI;
const ref=()=>FB.db.collection('setting').doc('tema');
const asli=()=>ORI||(ORI={...TH,ratu:{n:'Ratu Zamrud (Platinum)',bg:RATU.bg,ink:RATU.ink,ac:RATU.ac,on:RATU.on,gaya:RATU},sultan:{n:'Sultan Mahakarya (Eksklusif)',bg:SULTAN.bg,ink:SULTAN.ink,ac:SULTAN.ac,on:SULTAN.on,gaya:SULTAN},...EKS_TH()});
const daftar=()=>{asli();Object.assign(TH,ORI);Object.keys(TH).filter(k=>k.startsWith('k_')).forEach(k=>delete TH[k]);T.forEach(t=>{const b=ORI[t.g.base]||ORI.putih;TH[t.id]={n:ORI[t.id]?ORI[t.id].n+' *':t.n+' (Kustom)',bg:t.g.bg||b.bg,ink:t.g.ink||b.ink,ac:t.g.ac||b.ac,on:t.g.on||b.on,gaya:t.g}});themes()};
window.temaMuat=async()=>{try{if(FB.cloud){const d=await ref().get();T=d.exists?d.data().list||[]:[]}else T=JSON.parse(localStorage.getItem('tema-kustom')||'[]')}catch(e){toast('Gagal memuat tema')}daftar()};
const simpan=async L=>{if(FB.cloud)await ref().set({list:L});else localStorage.setItem('tema-kustom',JSON.stringify(L));T=L;daftar()};
const INFO={nama:'Nama di daftar tema. Maks. 25 huruf.',base:'Tema awal yang akan diubah.',bg:'Warna dasar halaman.',ink:'Warna semua teks. Pilih yang kontras dengan latar.',ac:'Warna tombol, garis, dan angka hiasan.',on:'Warna huruf di dalam tombol.',
fj:'Dipakai pada nama dan judul bagian.',fi:'Dipakai pada paragraf dan keterangan.',uj:'Besar judul.',ui:'Besar paragraf.',jam:'Kotak hari, jam, menit, detik.',acara:'Kotak di bagian Waktu dan tempat.',amplop:'Kartu rekening di Amplop digital.',galeri:'Susunan foto di Galeri.',tombol:'Berlaku untuk semua tombol.',muncul:'Gerak tiap bagian saat tamu menggulir.',gulir:'Bebas, atau berhenti di tiap bagian.',cepat:'Kecepatan saat gulir otomatis.',bawaan:'Hiasan pojok sampul asli tema dasar. Ornamen bergerak diatur di menu Ornamen pada form undangan.',
cover:'Latar halaman sampul. Ukuran 1080×1920 px.',hal:'Latar isi undangan. Ukuran 1080×1920 px.',orn:'Hiasan di pojok. PNG transparan 600×600 px.'};
const INFO_O={j:'Gambar hiasan yang dipakai.',src:'PNG transparan, sekitar 600×600 px.',p:'Letak hiasan di layar.',s:'Geser kanan untuk memperbesar.',x:'Geser mendatar.',y:'Geser tegak.',r:'Kemiringan.',f:'Mencerminkan gambar.',t:'Bagian undangan tempat hiasan muncul.',g:'Animasi hiasan.',d:'Makin besar, makin lambat.',k:'Seberapa jauh bergerak.'};
const beri=(el,t)=>{if(el&&t)el.insertAdjacentHTML('beforebegin','<small class="mut" style="display:block">'+t+'</small>')};
// menu tema: upload, favorit, ganti nama, hapus, tab editor
const PERINTAH=`Buat 1 tema undangan digital. Balas HANYA JSON: {"n":"nama tema","g":{"base":"putih","bg":"#rrggbb","ink":"#rrggbb","ac":"#rrggbb","on":"#rrggbb","css":"..."}}
Aturan css: maks 6000 karakter, setiap selector diawali html[data-th] dan pakai !important. Bagian: body h1 h2 .cover .sec .eyebrow .arch .card .gcard .msg .ev .evb .evd .gal .tile .rk .btn .cd
Warna hanya var(--bg) var(--ink) var(--ac) var(--on). Responsif untuk HP 360-430px (%, vw, clamp, flex, grid; gambar max-width:100%). Jangan sentuh .tor (ornamen). Tanpa @import dan JavaScript.
Gaya yang saya mau: `;
function menu(){
 let M={fav:{},hide:[],nama:{}},F='',tab='Warna';
 const mref=()=>FB.db.collection('setting').doc('temamenu');
 const tulis=async()=>{try{if(FB.cloud)await mref().set(M);else localStorage.setItem('tema-menu',JSON.stringify(M))}catch(e){toast('Gagal menyimpan')}themes()};
 const bar=document.createElement('div'),aksi=document.createElement('div');bar.className=aksi.className='row';aksi.style.marginTop='10px';
 $('themes').before(bar);$('themes').after(aksi);
 const tb=(a,l,on)=>`<button type="button" class="sm${on?'':' ghost'}" data-a="${a}">${esc(l)}</button>`;
 const asal=themes;
 window.themes=()=>{Object.entries(TH).forEach(([k,t])=>{t.n0=t.n0||t.n;t.nm0=t.nm0||t.nm;t.n=M.nama[k]||t.n0;t.nm=M.nama[k]||t.nm0});asal();
  $('themes').querySelectorAll('[data-t]').forEach(c=>{const k=c.dataset.t;const lama=ORI&&ORI[k]&&k!=='ratu'&&!T.some(t=>t.id===k);c.style.display=!lama&&(F==='#'?M.hide.includes(k):!M.hide.includes(k)&&(!F||(M.fav[F]||[]).includes(k)))?'':'none'});
  bar.innerHTML=tb('f:','Semua',!F)+Object.keys(M.fav).map(n=>tb('f:'+n,'☆ '+n,F===n)).join('')+tb('baru','+ Kategori')+(M.hide.length?tb('f:#','Tersembunyi',F==='#'):'')+(M.fav[F]?tb('kn','Ganti nama kategori')+tb('kh','Hapus kategori'):'');
  aksi.innerHTML=tb('unduh','⬇ Unduh .json')+tb('fav','☆ Favorit')+tb('nama','Ganti nama')+tb('hapus',M.hide.includes(theme)?'Munculkan':'Hapus')+'<div id="tFav" style="width:100%"></div>'};
 const klik=async e=>{const a=e.target.dataset.a;if(!a)return;
  if(a==='unduh'){const x=TH[theme],l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify({n:x.n.replace(/ \((Kustom|Platinum)\)| \*$/g,''),g:x.gaya||{base:theme}},null,1)],{type:'application/json'}));l.download='tema-'+theme+'.json';l.click();return}const nm=()=>(prompt('Nama:')||'').trim().slice(0,25);
  if(a.startsWith('f:')){F=a.slice(2);return themes()}
  if(a==='baru'){const n=nm();if(n&&n!=='#'&&!M.fav[n]){M.fav[n]=[];tulis()}}
  if(a==='kn'){const n=nm();if(n&&n!=='#'&&!M.fav[n]){M.fav[n]=M.fav[F];delete M.fav[F];F=n;tulis()}}
  if(a==='kh'&&confirm('Hapus kategori '+F+'? Temanya tetap ada.')){delete M.fav[F];F='';tulis()}
  if(a==='fav'){const L=Object.keys(M.fav);$('tFav').innerHTML=L.length?L.map(n=>`<label><input type="checkbox" style="width:auto" data-k="${esc(n)}"${M.fav[n].includes(theme)?' checked':''}> ${esc(n)}</label>`).join(''):'Tambah kategori dulu (+ Kategori).'}
  if(a==='nama'){const n=prompt('Nama baru (kosongkan untuk nama asli):',TH[theme].nm||TH[theme].n);if(n===null)return;M.nama[theme]=n.trim().slice(0,25);if(!M.nama[theme])delete M.nama[theme];tulis()}
  if(a==='hapus'){if(M.hide.includes(theme)){M.hide=M.hide.filter(k=>k!==theme);return tulis()}
   const buatan=theme.startsWith('k_');if(!confirm(buatan?'Hapus permanen tema ini?':'Sembunyikan tema bawaan ini?'))return;
   if(buatan){try{await simpan(T.filter(t=>t.id!==theme))}catch(x){return toast('Gagal menghapus')}Object.values(M.fav).forEach(L=>{const i=L.indexOf(theme);if(i>=0)L.splice(i,1)});delete M.nama[theme];theme='putih';$('tEd').classList.add('hide')}else M.hide.push(theme);
   await tulis();pv()}};
 bar.onclick=aksi.onclick=klik;
 aksi.onchange=e=>{const n=e.target.dataset.k;if(!n)return;M.fav[n]=M.fav[n].filter(k=>k!==theme);if(e.target.checked)M.fav[n].push(theme);tulis()};
 $('tBuka').textContent='Edit';$('tCek').textContent='Preview';
 $('tCek').parentNode.insertAdjacentHTML('beforeend','<button type="button" class="ghost" id="tUp">Upload tema</button><div id="tUpBox" class="row hide" style="width:100%"><button type="button" class="sm" id="tSalin">Salin perintah AI</button><label>Pilih file tema<input type="file" id="tFile" accept=".json,.txt"></label></div>');
 $('tUp').onclick=()=>$('tUpBox').classList.toggle('hide');
 $('tSalin').onclick=()=>navigator.clipboard.writeText(PERINTAH).then(()=>toast('Perintah tersalin'),()=>prompt('Salin perintah ini:',PERINTAH));
 $('tFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const x=JSON.parse((await f.text()).replace(/^\s*```(json)?|```\s*$/g,''));if(!x.n||!x.g)throw 0;if((x.g.css||'').length>6000)return toast('CSS terlalu panjang (maks 6000)');
   const nama=String(x.n).slice(0,25),ada=T.find(t=>t.n===nama),timpa=ada&&confirm('Tema "'+nama+'" sudah ada.\nOK = Timpa. Batal = simpan sebagai tema baru.\nUndangan yang sudah jadi baru berubah setelah disimpan ulang.');
   const nid=timpa?ada.id:'k_'+Date.now();await simpan([...T.filter(t=>t.id!==nid),{id:nid,n:ada&&!timpa?(nama.slice(0,22)+' 2'):nama,g:{...x.g,base:ORI[x.g.base]?x.g.base:'putih'}}]);theme=nid;F='';themes();pv();$('tCek').click();toast('Tema ditambahkan')}catch(x){toast('File tema tidak bisa dibaca')}e.target.value=''};
 const ed=$('tEd'),G={bg:'Warna',ink:'Warna',ac:'Warna',on:'Warna',fj:'Warna',fi:'Warna',uj:'Warna',ui:'Warna',base:'Warna',cover:'Gambar',hal:'Gambar',orn:'Gambar',muncul:'Gerak',gulir:'Gerak',cepat:'Gerak',hujan:'Gerak'};
 const tampil=()=>{[...ed.children].forEach(el=>{if(el.dataset.tab)el.style.display=el.dataset.tab===tab?'':'none'});ed.querySelectorAll('[data-tb]').forEach(b=>b.classList.toggle('ghost',b.dataset.tb!==tab));
  const f=$('tfoto');if(f)f.style.display=!ed.classList.contains('hide')&&tab==='Gambar'?'':'none'};
 new MutationObserver(()=>{if($('tTab')||!$('tNama'))return tampil();
  let kecil=[];[...ed.children].forEach(el=>{if(el.tagName==='SMALL')return kecil.push(el);const i=el.querySelector('[data-g],[data-to]');let t='';
   if(el.id==='tOrn'||el.id==='tTambah'||el.tagName==='H3')t='Ornamen';else if(i&&!el.querySelector('#tNama')&&!el.classList.contains('row'))t=G[i.dataset.g||i.dataset.to]||'Bentuk';
   if(t)[el,...kecil].forEach(x=>x.dataset.tab=t);kecil=[]});
  const r=$('tLihat').parentNode;r.style.cssText='position:sticky;bottom:0;background:var(--bg,#fff);padding:10px 0;z-index:5';
  ed.insertAdjacentHTML('afterbegin','<div class="row" id="tTab">'+['Warna','Bentuk','Gambar','Ornamen','Gerak'].map(n=>`<button type="button" class="sm" data-tb="${n}">${n==='Warna'?'Warna & huruf':n}</button>`).join('')+'</div>');
  $('tTab').onclick=e=>{const n=e.target.dataset.tb;if(n){tab=n;tampil()}};tampil()}).observe(ed,{childList:true,attributes:true,attributeFilter:['class']});
 tampil();
 const muat=async()=>{try{const d=FB.cloud?(await mref().get()).data():JSON.parse(localStorage.getItem('tema-menu')||'null');M={fav:{},hide:[],nama:{},...d}}catch(e){}themes()};
 muat();if(FB.auth)FB.auth.onAuthStateChanged(u=>{if(u&&!u.isAnonymous){FB.cloud=true;muat()}});
}
window.temaEditor=()=>{
 const box=document.createElement('div');$('themes').after(box);
 box.innerHTML='<div class="row" style="margin-top:10px"><button type="button" class="ghost" id="tBuka">Buat / ubah tema</button><button type="button" id="tCek">Preview tema terpilih</button></div><div class="card hide" id="tEd" style="margin-top:10px"></div><div id="tPv"></div>';
 const ed=$('tEd');let id='';
 const opsi=(o,v)=>(Array.isArray(o)?o.map((x,i)=>[i?x:'',x]):Object.entries(o)).map(([k,l])=>`<option value="${k}"${k===(v||'')?' selected':''}>${l}</option>`).join('');
 const baca=()=>{const g={};ed.querySelectorAll('[data-g]').forEach(e=>g[e.dataset.g]=e.value);const b=ORI[g.base]||ORI.putih;g.orns=bacaOrn();Object.keys(C).forEach(k=>{if(g[k]&&g[k].toLowerCase()===b[k].toLowerCase())g[k]=''});return g};
 const bacaOrn=()=>[...ed.querySelectorAll('.kol')].map(r=>Object.fromEntries([...r.querySelectorAll('[data-o]')].map(e=>[e.dataset.o,e.value])));
 const barisOrn=o=>{const d=document.createElement('div');d.className='kol';const sl=(k,l,m,a,z,v)=>`<label>${l}<input type="range" data-o="${k}" min="${a}" max="${z}" value="${o[k]??v}"></label>`,pl=(k,l,p)=>`<label>${l}<select data-o="${k}">${opsi(p,o[k])}</select></label>`;
  d.innerHTML=pl('j','Jenis ornamen',{...Object.fromEntries(Object.entries(BENTUK).map(([k,v])=>[k,v[0]])),png:'PNG sendiri'})+`<label>Link PNG<input type="url" data-o="src" value="${esc(o.src||'')}"></label><label class="mut">Upload PNG<input type="file" accept="image/png" data-png></label>`+pl('p','Posisi',POS)+sl('s','Ukuran','',5,100,30)+sl('x','Geser kiri / kanan','',-50,50,0)+sl('y','Geser atas / bawah','',-50,50,0)+sl('r','Putar','',-180,180,0)+pl('f','Balik',{'':'Tidak',1:'Cermin'})+pl('t','Tampil di',TLAB)+pl('g','Gerak',{'':'Diam',goyang:'Goyang',layang:'Melayang',putar:'Berputar',datar:'Kiri-kanan bolak-balik',tegak:'Atas-bawah bolak-balik',serong:'Miring bolak-balik',lintaska:'Melintas ke kanan',lintaski:'Melintas ke kiri',lintasm:'Melintas miring',jatuh:'Jatuh berulang',terbang:'Terbang ke atas',zigzag:'Zigzag',orbit:'Mengorbit',denyut:'Denyut',kedip:'Kedip',ayun:'Ayunan gantung',balik:'Balik 3D',getar:'Getar',muncul:'Muncul-hilang membesar'})+sl('d','Lama satu gerakan (detik)','',1,20,4)+sl('k','Jarak gerak','',5,200,40)+'<button type="button" class="sm ghost" data-buang>Hapus ornamen</button>';
  $('tOrn').appendChild(d);d.querySelectorAll('[data-o]').forEach(e=>beri(e,INFO_O[e.dataset.o]))};
 const hidup=()=>{const f=$('tPv').querySelector('iframe');if(f&&f.contentWindow.pasangOrn)f.contentWindow.pasangOrn(bacaOrn())};
 const lihat=g=>{const x={jenis:'Pernikahan',versi:'islam'};F_ISI(x);x.gaya=g;x.tema=theme;
  $('tPv').innerHTML=`<iframe title="Preview tema" style="width:100%;height:640px;border:1px solid var(--line);border-radius:16px;margin-top:12px" src="${(S.page||'index-tamu.html')}?d=${b64(JSON.stringify(toInv(x)))}"></iframe>`};
 const isi=(g,n)=>{asli();const b=ORI[g.base]||ORI.putih;
  ed.innerHTML=`<input type="hidden" data-g="skin" value="${g.skin||''}"><input type="hidden" data-g="css" value="${esc(g.css||'')}"><label>Nama tema<input id="tNama" value="${esc(n)}"></label><label>Dasar tema<select data-g="base">${Object.entries(ORI).filter(([k,t])=>!k.startsWith('k_')&&!t.gaya).map(([k,t])=>`<option value="${k}"${k===g.base?' selected':''}>${t.n}</option>`).join('')}</select></label>`
  +Object.entries(C).map(([k,l])=>`<label>${l}<input type="color" data-g="${k}" value="${g[k]||b[k]}" style="height:44px"></label>`).join('')
  +Object.entries(O).map(([k,[l,o]])=>`<label>${l}<select data-g="${k}">${opsi(o,g[k])}</select></label>`).join('')
  +Object.entries(IMG).map(([k,l])=>`<label>${l}<input data-g="${k}" type="url" value="${esc(g[k]||'')}" placeholder="https://..."></label><label class="mut">Upload dari galeri HP<input type="file" data-to="${k}" accept="${k==='orn'?'image/png':'image/*'}"></label>`).join('')
  +'<h3 style="margin-top:18px">Ornamen</h3><div id="tOrn"></div><button type="button" class="sm" id="tTambah" style="margin-top:8px">Tambah ornamen</button>'
  +'<div class="row" style="margin-top:14px"><button type="button" id="tLihat">Preview</button><button type="button" id="tSim">Simpan tema</button><button type="button" class="ghost" id="tBaru">Simpan sebagai baru</button><button type="button" class="ghost" id="tHapus">'+(ORI[id]?'Kembalikan bawaan':'Hapus tema')+'</button></div>';(g.orns||[]).forEach(barisOrn);beri($('tNama'),INFO.nama);ed.querySelectorAll('[data-g]:not([type=hidden])').forEach(e=>beri(e,INFO[e.dataset.g]))};
 $('tBuka').onclick=()=>{if(!ed.classList.toggle('hide')){asli();const c=TH[theme];id=theme;isi(c.gaya||{base:theme},c.n.replace(/ \(Kustom\)| \*$/g,''))}};
 $('tCek').onclick=()=>{lihat(TH[theme].gaya||null);$('tPv').scrollIntoView({behavior:'smooth'})};
 ed.oninput=e=>{if(e.target.dataset.o)hidup()};
 ed.onchange=async e=>{const f=e.target.files&&e.target.files[0],k=e.target.dataset.to;
  if('png' in e.target.dataset){const c=cld(),row=e.target.closest('.kol');if(!f)return;if(!c.cn||!c.up)return toast('Isi Cloudinary di Setting dulu');
   toast('Mengupload...');try{row.querySelector('[data-o="src"]').value=await upOne(f,c);row.querySelector('[data-o="j"]').value='png';toast('Terupload');hidup()}catch(x){toast('Gagal: '+x.message)}return}
  if(e.target.dataset.o)return hidup();
  if(e.target.dataset.g==='base'){const g=baca();Object.keys(C).forEach(x=>delete g[x]);return isi(g,$('tNama').value)}
  if(!k||!f)return;const c=cld();if(!c.cn||!c.up)return toast('Isi Cloudinary di Setting dulu');
  toast('Mengupload...');try{ed.querySelector(`[data-g="${k}"]`).value=await upOne(f,c);toast('Terupload')}catch(x){toast('Gagal: '+x.message)}};
 ed.onclick=async e=>{const a=e.target.id;
  if(a==='tTambah'){barisOrn({j:'bunga'});hidup()}
  if('buang' in e.target.dataset){e.target.closest('.kol').remove();hidup()}
  if(a==='tLihat'){lihat(baca());$('tPv').scrollIntoView({behavior:'smooth'})}
  if(a==='tSim'||a==='tBaru'){const n=$('tNama').value.trim();if(!n)return toast('Isi nama tema');const nid=a==='tSim'&&id?id:'k_'+Date.now();
   try{await simpan([...T.filter(t=>t.id!==nid),{id:nid,n,g:baca()}]);id=theme=nid;themes();pv();toast('Tema tersimpan')}catch(x){toast('Gagal menyimpan tema')}}
  if(a==='tHapus'&&id){if(!e.target.dataset.sure){e.target.dataset.sure=1;e.target.textContent='Yakin?';return}
   try{await simpan(T.filter(t=>t.id!==id));if(!ORI[id])theme='putih';id='';themes();pv();ed.classList.add('hide')}catch(x){toast('Gagal menghapus')}}};
 const F_ISI=x=>{const d={nama:'Budi & Sinta',tanggal:'2027-02-14',mulai:'10:00',tempat:'Gedung Melati',alamat:'Bandung',rekening:'BCA|1234567890|Budi Santoso'};
  const fm=window.readForm?window.readForm():{};Object.keys(fm).forEach(k=>{if(k!=='tema'&&k!=='gaya')x[k]=fm[k]});for(const k of [...Object.keys(d),'cover','galeri','foto1','foto2','musik','acara2']){x[k]=x[k]||d[k]||''}};
 menu();temaMuat()};
})();
