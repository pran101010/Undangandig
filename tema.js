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
 if(g.hujan==='off')s+='.pts{display:none}';else if(g.hujan&&O.hujan[1][g.hujan])s+=`.pts b::before{content:"${g.hujan}"!important}`;
 return s}
// halaman tamu
window.pakaiTema=D=>{const g=D.gaya;if(!g)return;const L=D.lux=D.lux||{};if(!L.bg)L.bg=g.cover;if(!L.orn)L.orn=g.orn;window.GULIR=+g.cepat||2;const e=document.createElement('style');e.textContent=css(g);document.body.appendChild(e)};
// panel master
let T=[];
const ref=()=>FB.db.collection('setting').doc('tema');
const daftar=()=>{Object.keys(TH).filter(k=>k.startsWith('k_')).forEach(k=>delete TH[k]);T.forEach(t=>{const b=TH[t.g.base]||TH.putih;TH[t.id]={n:t.n+' (Kustom)',bg:t.g.bg||b.bg,ink:t.g.ink||b.ink,ac:t.g.ac||b.ac,on:t.g.on||b.on,gaya:t.g}});themes()};
window.temaMuat=async()=>{try{if(FB.cloud){const d=await ref().get();T=d.exists?d.data().list||[]:[]}else T=JSON.parse(localStorage.getItem('tema-kustom')||'[]')}catch(e){toast('Gagal memuat tema')}daftar()};
const simpan=async L=>{if(FB.cloud)await ref().set({list:L});else localStorage.setItem('tema-kustom',JSON.stringify(L));T=L;daftar()};
window.temaEditor=()=>{
 const box=document.createElement('div');$('themes').after(box);
 box.innerHTML='<div class="row" style="margin-top:10px"><button type="button" class="ghost" id="tBuka">Buat / ubah tema</button></div><div class="card hide" id="tEd" style="margin-top:10px"></div>';
 const ed=$('tEd');let id='';
 const opsi=(o,v)=>(Array.isArray(o)?o.map((x,i)=>[i?x:'',x]):Object.entries(o)).map(([k,l])=>`<option value="${k}"${k===(v||'')?' selected':''}>${l}</option>`).join('');
 const baca=()=>{const g={};ed.querySelectorAll('[data-g]').forEach(e=>g[e.dataset.g]=e.value);const b=TH[g.base]||TH.putih;Object.keys(C).forEach(k=>{if(g[k]&&g[k].toLowerCase()===b[k].toLowerCase())g[k]=''});return g};
 const isi=(g,n)=>{const b=TH[g.base]||TH.putih;
  ed.innerHTML=`<label>Nama tema<input id="tNama" value="${esc(n)}"></label><label>Dasar tema<select data-g="base">${Object.entries(TH).filter(([k])=>!k.startsWith('k_')).map(([k,t])=>`<option value="${k}"${k===g.base?' selected':''}>${t.n}</option>`).join('')}</select></label>`
  +Object.entries(C).map(([k,l])=>`<label>${l}<input type="color" data-g="${k}" value="${g[k]||b[k]}" style="height:44px"></label>`).join('')
  +Object.entries(O).map(([k,[l,o]])=>`<label>${l}<select data-g="${k}">${opsi(o,g[k])}</select></label>`).join('')
  +Object.entries(IMG).map(([k,l])=>`<label>${l}<input data-g="${k}" type="url" value="${esc(g[k]||'')}" placeholder="https://..."></label><label class="mut">Upload dari galeri HP<input type="file" data-to="${k}" accept="${k==='orn'?'image/png':'image/*'}"></label>`).join('')
  +'<div class="row" style="margin-top:14px"><button type="button" id="tLihat">Preview</button><button type="button" id="tSim">Simpan tema</button><button type="button" class="ghost" id="tBaru">Simpan sebagai baru</button><button type="button" class="ghost" id="tHapus">Hapus tema</button></div><div id="tPv"></div>'};
 $('tBuka').onclick=()=>{if(!ed.classList.toggle('hide')){const c=TH[theme];id=c.gaya?theme:'';isi(c.gaya||{base:theme},c.gaya?c.n.replace(' (Kustom)',''):'')}};
 ed.onchange=async e=>{const f=e.target.files&&e.target.files[0],k=e.target.dataset.to;
  if(e.target.dataset.g==='base'){const g=baca();Object.keys(C).forEach(x=>delete g[x]);return isi(g,$('tNama').value)}
  if(!k||!f)return;const c=cld();if(!c.cn||!c.up)return toast('Isi Cloudinary di Setting dulu');
  toast('Mengupload...');try{ed.querySelector(`[data-g="${k}"]`).value=await upOne(f,c);toast('Terupload')}catch(x){toast('Gagal: '+x.message)}};
 ed.onclick=async e=>{const a=e.target.id;
  if(a==='tLihat'){const x={jenis:'Pernikahan',versi:'islam'};F_ISI(x);x.gaya=baca();
   $('tPv').innerHTML=`<iframe title="Preview tema" style="width:100%;height:640px;border:1px solid var(--line);border-radius:16px;margin-top:12px" src="${(S.page||'index-tamu.html')}?d=${b64(JSON.stringify(toInv(x)))}"></iframe>`}
  if(a==='tSim'||a==='tBaru'){const n=$('tNama').value.trim();if(!n)return toast('Isi nama tema');const nid=a==='tSim'&&id?id:'k_'+Date.now();
   try{await simpan([...T.filter(t=>t.id!==nid),{id:nid,n,g:baca()}]);id=theme=nid;themes();pv();toast('Tema tersimpan')}catch(x){toast('Gagal menyimpan tema')}}
  if(a==='tHapus'&&id){if(!e.target.dataset.sure){e.target.dataset.sure=1;e.target.textContent='Yakin?';return}
   try{await simpan(T.filter(t=>t.id!==id));theme='putih';id='';themes();pv();ed.classList.add('hide')}catch(x){toast('Gagal menghapus')}}};
 const F_ISI=x=>{const d={nama:'Budi & Sinta',tanggal:'2027-02-14',mulai:'10:00',tempat:'Gedung Melati',alamat:'Bandung',rekening:'BCA|1234567890|Budi Santoso'};
  for(const k of [...Object.keys(d),'cover','galeri','foto1','foto2','musik','acara2']){const el=$('f_'+k);x[k]=(el&&el.value.trim())||d[k]||''}};
 temaMuat()};
})();
