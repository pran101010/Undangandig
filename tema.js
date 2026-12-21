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
 bawaan:['Ornamen bawaan tema',{'':'Tampilkan',off:'Sembunyikan'}],
 hujan:['Efek jatuh',{'':'Sesuai tema',off:'Mati','🌸':'Bunga','❄':'Salju','❤':'Hati','✦':'Bintang'}]};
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
 if(g.bawaan==='off')s+='.orn.cn,.hs{display:none!important}';
 if(g.hujan==='off')s+='.pts{display:none}';else if(g.hujan&&O.hujan[1][g.hujan])s+=`.pts b::before{content:"${g.hujan}"!important}`;
 return s}
const svg=p=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>${p}</svg>`)}")`;
const BENTUK={bunga:['Bunga',[0,60,120,180,240,300].map(a=>`<ellipse cx='50' cy='27' rx='13' ry='23' transform='rotate(${a} 50 50)'/>`).join('')],daun:['Daun',"<path d='M5 95C5 40 40 5 95 5 95 60 60 95 5 95z'/>"],bintang:['Bintang',"<path d='M50 3 62 37 98 38 69 60 80 95 50 74 20 95 31 60 2 38 38 37z'/>"],hati:['Hati',"<path d='M50 92C-25 45 20-10 50 27 80-10 125 45 50 92z'/>"],sudut:['Bingkai sudut',"<path d='M2 2h96v8H10v88H2zM18 18h50v4H22v46h-4z'/>"],cincin:['Cincin',"<path fill-rule='evenodd' d='M35 20a30 30 0 1 0 .1 0zm0 7a23 23 0 1 1-.1 0zM65 20a30 30 0 1 0 .1 0zm0 7a23 23 0 1 1-.1 0z'/>"]};
const POS={'0,0':'Kiri atas','50,0':'Atas tengah','100,0':'Kanan atas','0,50':'Kiri tengah','50,50':'Tengah','100,50':'Kanan tengah','0,100':'Kiri bawah','50,100':'Bawah tengah','100,100':'Kanan bawah'};
window.pasangOrn=L=>{document.querySelectorAll('.tor').forEach(e=>e.remove());
 if(!document.getElementById('torCss'))document.head.insertAdjacentHTML('beforeend','<style id="torCss">.tor{pointer-events:none}.tor>*{display:block;width:100%}.tor i{aspect-ratio:1;background:var(--ac)}@media(prefers-reduced-motion:no-preference){.g-goyang>*{animation:tg 4s ease-in-out infinite alternate}.g-layang>*{animation:tl 3s ease-in-out infinite alternate}.g-putar>*{animation:tp 14s linear infinite}.g-datar>*{animation:xdatar var(--t) ease-in-out infinite alternate}.g-tegak>*{animation:xtegak var(--t) ease-in-out infinite alternate}.g-serong>*{animation:xserong var(--t) linear infinite alternate}.g-lintaska>*{animation:xlintaska calc(var(--t)*3) linear infinite}.g-lintaski>*{animation:xlintaski calc(var(--t)*3) linear infinite}.g-lintasm>*{animation:xlintasm calc(var(--t)*3) linear infinite}.g-jatuh>*{animation:xjatuh calc(var(--t)*3) linear infinite}.g-terbang>*{animation:xterbang calc(var(--t)*3) linear infinite}.g-zigzag>*{animation:xzigzag calc(var(--t)*2) linear infinite}.g-orbit>*{animation:xorbit var(--t) linear infinite}.g-denyut>*{animation:xdenyut var(--t) ease-in-out infinite}.g-kedip>*{animation:xkedip var(--t) ease-in-out infinite}.g-ayun>*{animation:xayun var(--t) ease-in-out infinite alternate;transform-origin:50% 0}.g-balik>*{animation:xbalik var(--t) linear infinite}.g-getar>*{animation:xgetar .25s linear infinite}.g-muncul>*{animation:xmuncul var(--t) ease-in-out infinite}}@keyframes xdatar{from{translate:calc(var(--j)*-1) 0}to{translate:var(--j) 0}}@keyframes xtegak{from{translate:0 calc(var(--j)*-1)}to{translate:0 var(--j)}}@keyframes xserong{from{translate:calc(var(--j)*-1) var(--j)}to{translate:var(--j) calc(var(--j)*-1)}}@keyframes xlintaska{from{translate:-110vw 0}to{translate:110vw 0}}@keyframes xlintaski{from{translate:110vw 0}to{translate:-110vw 0}}@keyframes xlintasm{from{translate:-110vw 60vh}to{translate:110vw -60vh}}@keyframes xjatuh{from{translate:0 -110vh}to{translate:0 110vh}}@keyframes xterbang{from{translate:0 110vh}to{translate:0 -110vh}}@keyframes xzigzag{0%,100%{translate:calc(var(--j)*-1) 0}25%{translate:calc(var(--j)*-.5) calc(var(--j)*-1)}50%{translate:var(--j) 0}75%{translate:calc(var(--j)*.5) var(--j)}}@keyframes xorbit{from{transform:rotate(0) translateX(var(--j)) rotate(0)}to{transform:rotate(360deg) translateX(var(--j)) rotate(-360deg)}}@keyframes xdenyut{50%{scale:1.25}}@keyframes xkedip{50%{opacity:.1}}@keyframes xayun{from{rotate:-20deg}to{rotate:20deg}}@keyframes xbalik{to{transform:perspective(600px) rotateY(360deg)}}@keyframes xgetar{25%{translate:-3px 2px}75%{translate:3px -2px}}@keyframes xmuncul{0%,100%{scale:.2;opacity:0}50%{scale:1;opacity:1}}@keyframes tg{from{rotate:-7deg}to{rotate:7deg}}@keyframes tl{to{translate:0 -12px}}@keyframes tp{to{rotate:360deg}}</style>');
 (L||[]).forEach(o=>{const b=BENTUK[o.j];if(!b&&!url(o.src))return;const e=document.createElement('div'),[h,v]=(POS[o.p]?o.p:'0,0').split(',');
  e.className='tor g-'+o.g;e.style.cssText=`position:${o.t==='semua'?'fixed':'absolute'};z-index:${o.t==='semua'?4:1};left:calc(${h}% + ${+o.x||0}%);top:calc(${v}% + ${+o.y||0}%);translate:-${h}% -${v}%;width:calc(min(100vw,600px)*${(+o.s||30)/100});--t:${+o.d||4}s;--j:${+o.k||40}px;rotate:${+o.r||0}deg;scale:${o.f==='1'?'-1':'1'} 1`;
  const c=document.createElement(b?'i':'img');if(b){c.style.mask=c.style.webkitMask=svg(b[1])+' center/contain no-repeat'}else{c.src=o.src;c.alt=''}
  e.appendChild(c);(o.t==='semua'?document.body:document.getElementById('cover')).appendChild(e)})};
// halaman tamu
window.pakaiTema=D=>{const g=D.gaya;if(!g)return;const L=D.lux=D.lux||{};if(!L.bg)L.bg=g.cover;if(!L.orn)L.orn=g.orn;window.GULIR=+g.cepat||2;const e=document.createElement('style');e.textContent=css(g);document.body.appendChild(e);pasangOrn(g.orns)};
// panel master
let T=[],ORI;
const ref=()=>FB.db.collection('setting').doc('tema');
const asli=()=>ORI||(ORI={...TH});
const daftar=()=>{asli();Object.assign(TH,ORI);Object.keys(TH).filter(k=>k.startsWith('k_')).forEach(k=>delete TH[k]);T.forEach(t=>{const b=ORI[t.g.base]||ORI.putih;TH[t.id]={n:ORI[t.id]?ORI[t.id].n+' *':t.n+' (Kustom)',bg:t.g.bg||b.bg,ink:t.g.ink||b.ink,ac:t.g.ac||b.ac,on:t.g.on||b.on,gaya:t.g}});themes()};
window.temaMuat=async()=>{try{if(FB.cloud){const d=await ref().get();T=d.exists?d.data().list||[]:[]}else T=JSON.parse(localStorage.getItem('tema-kustom')||'[]')}catch(e){toast('Gagal memuat tema')}daftar()};
const simpan=async L=>{if(FB.cloud)await ref().set({list:L});else localStorage.setItem('tema-kustom',JSON.stringify(L));T=L;daftar()};
window.temaEditor=()=>{
 const box=document.createElement('div');$('themes').after(box);
 box.innerHTML='<div class="row" style="margin-top:10px"><button type="button" class="ghost" id="tBuka">Buat / ubah tema</button><button type="button" id="tCek">Preview tema terpilih</button></div><div class="card hide" id="tEd" style="margin-top:10px"></div><div id="tPv"></div>';
 const ed=$('tEd');let id='';
 const opsi=(o,v)=>(Array.isArray(o)?o.map((x,i)=>[i?x:'',x]):Object.entries(o)).map(([k,l])=>`<option value="${k}"${k===(v||'')?' selected':''}>${l}</option>`).join('');
 const baca=()=>{const g={};ed.querySelectorAll('[data-g]').forEach(e=>g[e.dataset.g]=e.value);const b=ORI[g.base]||ORI.putih;g.orns=bacaOrn();Object.keys(C).forEach(k=>{if(g[k]&&g[k].toLowerCase()===b[k].toLowerCase())g[k]=''});return g};
 const bacaOrn=()=>[...ed.querySelectorAll('.kol')].map(r=>Object.fromEntries([...r.querySelectorAll('[data-o]')].map(e=>[e.dataset.o,e.value])));
 const barisOrn=o=>{const d=document.createElement('div');d.className='kol';const sl=(k,l,m,a,z,v)=>`<label>${l}<input type="range" data-o="${k}" min="${a}" max="${z}" value="${o[k]??v}"></label>`,pl=(k,l,p)=>`<label>${l}<select data-o="${k}">${opsi(p,o[k])}</select></label>`;
  d.innerHTML=pl('j','Jenis ornamen',{...Object.fromEntries(Object.entries(BENTUK).map(([k,v])=>[k,v[0]])),png:'PNG sendiri'})+`<label>Link PNG<input type="url" data-o="src" value="${esc(o.src||'')}"></label><label class="mut">Upload PNG<input type="file" accept="image/png" data-png></label>`+pl('p','Posisi',POS)+sl('s','Ukuran','',5,100,30)+sl('x','Geser kiri / kanan','',-50,50,0)+sl('y','Geser atas / bawah','',-50,50,0)+sl('r','Putar','',-180,180,0)+pl('f','Balik',{'':'Tidak',1:'Cermin'})+pl('t','Tampil di',{'':'Sampul saja',semua:'Semua halaman'})+pl('g','Gerak',{'':'Diam',goyang:'Goyang',layang:'Melayang',putar:'Berputar',datar:'Kiri-kanan bolak-balik',tegak:'Atas-bawah bolak-balik',serong:'Miring bolak-balik',lintaska:'Melintas ke kanan',lintaski:'Melintas ke kiri',lintasm:'Melintas miring',jatuh:'Jatuh berulang',terbang:'Terbang ke atas',zigzag:'Zigzag',orbit:'Mengorbit',denyut:'Denyut',kedip:'Kedip',ayun:'Ayunan gantung',balik:'Balik 3D',getar:'Getar',muncul:'Muncul-hilang membesar'})+sl('d','Lama satu gerakan (detik)','',1,20,4)+sl('k','Jarak gerak','',5,200,40)+'<button type="button" class="sm ghost" data-buang>Hapus ornamen</button>';
  $('tOrn').appendChild(d)};
 const hidup=()=>{const f=$('tPv').querySelector('iframe');if(f&&f.contentWindow.pasangOrn)f.contentWindow.pasangOrn(bacaOrn())};
 const lihat=g=>{const x={jenis:'Pernikahan',versi:'islam'};F_ISI(x);x.gaya=g;x.tema=theme;
  $('tPv').innerHTML=`<iframe title="Preview tema" style="width:100%;height:640px;border:1px solid var(--line);border-radius:16px;margin-top:12px" src="${(S.page||'index-tamu.html')}?d=${b64(JSON.stringify(toInv(x)))}"></iframe>`};
 const isi=(g,n)=>{asli();const b=ORI[g.base]||ORI.putih;
  ed.innerHTML=`<label>Nama tema<input id="tNama" value="${esc(n)}"></label><label>Dasar tema<select data-g="base">${Object.entries(ORI).filter(([k])=>!k.startsWith('k_')).map(([k,t])=>`<option value="${k}"${k===g.base?' selected':''}>${t.n}</option>`).join('')}</select></label>`
  +Object.entries(C).map(([k,l])=>`<label>${l}<input type="color" data-g="${k}" value="${g[k]||b[k]}" style="height:44px"></label>`).join('')
  +Object.entries(O).map(([k,[l,o]])=>`<label>${l}<select data-g="${k}">${opsi(o,g[k])}</select></label>`).join('')
  +Object.entries(IMG).map(([k,l])=>`<label>${l}<input data-g="${k}" type="url" value="${esc(g[k]||'')}" placeholder="https://..."></label><label class="mut">Upload dari galeri HP<input type="file" data-to="${k}" accept="${k==='orn'?'image/png':'image/*'}"></label>`).join('')
  +'<h3 style="margin-top:18px">Ornamen</h3><div id="tOrn"></div><button type="button" class="sm" id="tTambah" style="margin-top:8px">Tambah ornamen</button>'
  +'<div class="row" style="margin-top:14px"><button type="button" id="tLihat">Preview</button><button type="button" id="tSim">Simpan tema</button><button type="button" class="ghost" id="tBaru">Simpan sebagai baru</button><button type="button" class="ghost" id="tHapus">'+(ORI[id]?'Kembalikan bawaan':'Hapus tema')+'</button></div>';(g.orns||[]).forEach(barisOrn)};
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
  for(const k of [...Object.keys(d),'cover','galeri','foto1','foto2','musik','acara2']){const el=$('f_'+k);x[k]=(el&&el.value.trim())||d[k]||''}};
 temaMuat()};
})();
