// Demo: satu alur berurutan untuk membuat dan mengatur undangan contoh
(()=>{
const FV=[['latar','Video/foto latar sampul'],['galeri','Galeri foto'],['musik','Musik'],['teaser','Video teaser'],['ornamen','Ornamen'],['cerita','Kisah cinta'],['rundown','Rundown acara'],['live','Siaran langsung'],['dress','Dress code'],['amplop','Amplop digital'],['mundur','Hitung mundur'],['galtamu','Galeri tamu'],['eksklusif','Undangan eksklusif']];
const LANGKAH=['Master dan acara','Pasangan dan isi','Isi sebagai tamu','Isi eksklusif','Simpan'];
const SEMUA=Object.fromEntries(FV.map(([k])=>[k,true]));
const AWAL=[['Standard','galeri musik ornamen amplop mundur'],['Premium','galeri musik ornamen amplop mundur latar teaser cerita rundown dress live galtamu'],['Eksklusif',FV.map(f=>f[0]).join(' ')]].map(([nama,a])=>({nama,fitur:a.split(' ')}));
const paketList=()=>{try{const l=JSON.parse(S.paket);if(Array.isArray(l))return l}catch(e){}return AWAL};
SK.push('paket');
// fitur yang tidak dipilih dikosongkan di demo, isi master tetap utuh
function saringPaket(o,on){const f=Object.fromEntries(FV.map(([k])=>[k,on.includes(k)])),k=(...a)=>a.forEach(n=>o[n]='');
 if(!f.latar){o.video_on=false;o.foto_full=false;k('lux_bg','video')}if(!f.galeri)k('galeri');if(!f.musik)k('musik');if(!f.teaser){o.video_isi_on=false;k('video_isi')}
 if(!f.ornamen){k('orn_bebas','garis_samping','garis_img','pembatas_img','pembatas_vid','lux_orn','lux_orn_vid');o.pembatas='Tidak ada';o.pk_pembatas=o.pk_samping=o.pk_gerak='Mati'}
 if(!f.cerita){o.cerita_on=false;k('cerita')}if(!f.rundown)k('rundown');if(!f.live)k('live');if(!f.dress){o.dress_on=false;k('dress','dress_foto')}if(!f.amplop)k('rekening','qris');
 o.mundur=f.mundur;o.galtamu=f.galtamu;o.fitur=f;return o}
const E=(t,attr={},...anak)=>{const e=document.createElement(t);Object.entries(attr).forEach(([k,v])=>k in e?e[k]=v:e.setAttribute(k,v));e.append(...anak);return e};
const api=()=>window.DEMOAPI;
const doc=s=>FB.db.collection('undangan').doc(s);
const sid=z=>z.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'tamu';
const acak=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const pilihTema=()=>{const s=E('select');Object.entries(TH).forEach(([k,t])=>s.append(E('option',{value:k},t.n)));return s};
const namaLink=v=>{const s=slug(v);if(!s||!pakaiSub(s))throw new Error('Nama link belum bisa dipakai. Gunakan huruf, angka, atau tanda -.');if(D.some(x=>x.slug===s))throw new Error('Nama link "'+s+'" sudah dipakai.');return s};

const view=E('section',{id:'vDemo',className:'hide'});$('vList').after(view);
const tutup=()=>{view.classList.add('hide');list();show('vList')};
document.head.append(E('style',{},'#list article.dsembunyi{display:none}#dPanel label{display:block;margin-top:10px}#dPanel .card{margin:12px 0}#dPanel .cek{display:flex;gap:10px;align-items:center;margin-top:6px}#dPanel .cek input{width:auto}#vDemo label{display:block;margin-top:10px}#vDemo .kotak{border:1px solid var(--line);border-radius:14px;padding:4px 14px 14px;margin:12px 0;background:var(--card)}#vDemo .cek{display:flex;gap:10px;align-items:center}#vDemo .cek input{width:auto}#vDemo img{max-width:120px;border-radius:10px;margin-top:6px;display:block}'));

async function simpanUndangan(x,ct){
 await api().tulisCt(x.slug,ct);
 const i=D.findIndex(z=>z.slug===x.slug);
 await saveCloud(x);
 i<0?D.unshift(x):D[i]=x;SN[x.slug]=JSON.stringify(x)}

// ---- Wizard ----
async function wizard(lama){
 if(!FB.cloud)return toast('Masuk dulu dengan akun Firebase');
 const besok=new Date(Date.now()+30*864e5).toISOString().slice(0,10);
 const x=lama?{...lama}:{...dflt('islam'),jenis:'Pernikahan',status:'Aktif',tanggal:besok,mulai:'09:00',ftamu_jam:2,ftamu_hari:14,mundur:true,galtamu:true};
 let komentar=[],galeri=[],eks={};
 view.textContent='Memuat...';view.classList.remove('hide');show('vList');$('vList').classList.add('hide');$('tabs').classList.add('hide');scrollTo(0,0);
 if(lama)try{const r=doc(x.slug);
  komentar=(await r.collection('respon').get()).docs.map(d=>({id:d.id,...d.data()})).filter(k=>k.u&&!k.x).sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,4);
  galeri=(await r.collection('foto').get()).docs.map(d=>({id:d.id,...d.data()})).filter(k=>!k.x).sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,2);
  eks=(await r.collection('eksAdmin').doc('data').get()).data()||{}}catch(e){console.error(e);view.textContent='';view.append(E('p',{},'Gagal memuat data: '+(e.code||e.message)),E('button',{onclick:tutup},'Kembali'));return}
 view.textContent='';
 const teman=(eks.teman||[])[0]||{},acara=eks.acara||{};
 const panel=LANGKAH.map(()=>E('div'));let p=panel[0];
 const isian=(label,nilai='',jenis='text',induk=p)=>{const i=jenis==='area'?E('textarea'):E('input',{type:jenis});i.value=nilai||'';induk.append(E('label',{},label,i));return i};
 const foto=(label,nilai,rasio,induk=p)=>{const i=isian(label+' (tempel link)',nilai,'url',induk),f=E('input',{type:'file',accept:'image/*',hidden:true}),img=E('img',{alt:''}),
  b=E('button',{type:'button',className:'sm ghost',onclick:()=>f.click()},'Upload dari HP'),lihat=()=>{img.hidden=!/^https:/.test(i.value);if(!img.hidden)img.src=i.value.trim()};
  i.oninput=lihat;f.onchange=async()=>{if(!f.files[0])return;b.disabled=true;b.textContent='Mengupload...';try{i.value=await upOne(f.files[0],cld(),rasio);lihat()}catch(e){toast('Gagal: '+e.message)}b.disabled=false;b.textContent='Upload dari HP';f.value=''};
  induk.append(b,f,img);lihat();return i};
 const kotak=(judul,induk=p)=>{const k=E('div',{className:'kotak'},E('h3',{},judul));induk.append(k);return k};

 // 1. Master dan acara
 const nLink=isian('Nama master (jadi alamat link)',lama?x.slug:'');nLink.readOnly=!!lama;nLink.placeholder='pras-elfebi';
 const ac={tanggal:isian('Tanggal',x.tanggal,'date'),mulai:isian('Jam mulai',x.mulai,'time'),selesai:isian('Jam selesai',x.selesai,'time'),tempat:isian('Nama tempat',x.tempat),alamat:isian('Alamat',x.alamat),peta:isian('Link Google Maps',x.peta,'url')};
 // 2. Pasangan dan isi. Isi lengkap di sini; yang tampil diatur oleh paket
 p=panel[1];
 const ps={nama:isian('Nama panggilan (contoh Budi & Sinta)',x.nama),m1:isian('Nama lengkap mempelai 1',x.m1),ortu1:isian('Orang tua mempelai 1',x.ortu1),m2:isian('Nama lengkap mempelai 2',x.m2),ortu2:isian('Orang tua mempelai 2',x.ortu2),cover:foto('Foto sampul',x.cover,9/16),foto1:foto('Foto mempelai 1',x.foto1,1),foto2:foto('Foto mempelai 2',x.foto2,1)};
 const ft={galeri:isian('Link foto galeri, satu per baris',x.galeri,'area'),musik:isian('Link musik',x.musik,'url'),video:isian('Link video latar sampul',x.video,'url'),video_isi:isian('Link video teaser',x.video_isi,'url'),cerita:isian('Kisah cinta, satu per baris: Tahun|Judul|Cerita',x.cerita,'area'),rundown:isian('Rundown, satu per baris: Mulai|Selesai|Kegiatan',x.rundown,'area'),live:isian('Link siaran langsung',x.live,'url'),dress:isian('Teks dress code',x.dress),rekening:isian('Rekening, satu per baris: Bank|Nomor|Atas nama',x.rekening,'area')};
 const penuh=E('input',{type:'checkbox',checked:!!x.video_full});p.append(E('label',{className:'cek'},penuh,'Video sampul jadi latar seluruh undangan'));
 // 4. Tamu
 p=panel[2];p.append(E('p',{className:'mut'},'Ucapan dan foto ini tampil di demo. Mengganti nama akan mengganti isian lamanya.'));
 const um=[0,1,2,3].map(i=>{const k=komentar[i]||{},b=kotak('Tamu '+(i+1));return{lama:k,n:isian('Nama',k.n,'text',b),u:isian('Ucapan',k.u,'area',b)}});
 const gl=[0,1].map(i=>{const k=galeri[i]||{},b=kotak('Foto galeri tamu '+(i+1));return{lama:k,n:isian('Nama tamu',k.n,'text',b),s:foto('Foto',k.s,3/4,b)}});
 // 5. Eksklusif
 p=panel[3];
 const ek={n:isian('Nama tamu eksklusif',teman.n),kata:isian('Ucapan untuk tamu ([nama] terisi otomatis)',teman.kata||eks.kata||'Hai [nama], terima kasih sudah menjadi bagian dari cerita kami.','area'),foto:foto('Foto tamu',teman.foto,3/4),tugas:isian('Tugas tamu',teman.tugas),dress:isian('Dress code',eks.dress),rundown:isian('Jadwal tamu',eks.rundown,'area')};
 const ka=kotak('Acara khusus'),ea={nama:isian('Nama acara',acara.nama,'text',ka),waktu:isian('Hari dan jam',acara.waktu,'text',ka),tempat:isian('Tempat',acara.tempat,'text',ka),peta:isian('Link Google Maps',acara.peta,'url',ka)};
 const kq=kotak('Mini quiz (boleh sebagian)'),quiz=[0,1,2,3,4].map(i=>{const q=(eks.quiz||[])[i]||{q:'',a:{},k:0},d=E('details',{open:i===0},E('summary',{},'Soal '+(i+1)));kq.append(d);
  const o={q:isian('Pertanyaan',q.q,'text',d),a:[0,1,2].map(n=>isian('Pilihan '+'ABC'[n],(q.a||{})[n],'text',d)),k:E('select')};'ABC'.split('').forEach((h,n)=>o.k.append(E('option',{value:n},h)));o.k.value=q.k||0;d.append(E('label',{},'Jawaban benar',o.k));return o});
 const hadiah=isian('Pesan hadiah jika benar semua',eks.hadiah,'area',kq);
 // 6. Simpan
 p=panel[4];p.append(E('p',{},'Simpan master, lalu pilih tema dan paket untuk membuat demo. PIN demo eksklusif: 1234.'));
 const info=E('p',{className:'mut'});

 const val=i=>i.value.trim();
 const cekFoto=(v,nama)=>{if(v&&!/^https:\/\/res\.cloudinary\.com\/[^\s"']+$/.test(v))throw new Error(nama+' harus link Cloudinary.')};
 async function simpan(){
  // semua diperiksa dulu, baru ditulis
  const s=lama?x.slug:namaLink(val(nLink)||val(ps.nama));
  if(!lama&&s.includes('--'))throw new Error('Nama master tidak boleh memakai --');
  if(!val(ps.nama))throw new Error('Nama pasangan belum diisi.');
  if(!val(ac.tanggal))throw new Error('Tanggal acara belum diisi.');
  [['cover','Foto sampul'],['foto1','Foto mempelai 1'],['foto2','Foto mempelai 2']].forEach(([k,n])=>cekFoto(val(ps[k]),n));
  um.forEach((r,i)=>{if(!val(r.n)!==!val(r.u))throw new Error('Tamu '+(i+1)+': isi nama dan ucapannya.')});
  gl.forEach((r,i)=>{if(!val(r.n)!==!val(r.s))throw new Error('Foto galeri tamu '+(i+1)+': isi nama dan fotonya.');cekFoto(val(r.s),'Foto galeri tamu')});
  const nEks=val(ek.n).replace(/[\\/|?#]/g,' ').trim().slice(0,40);
  const pakaiEks=!!nEks;cekFoto(val(ek.foto),'Foto tamu eksklusif');

  const tm=x.tema||(TH.ratu?'ratu':'putih'),o={...x,slug:s,tema:tm,gaya:x.gaya||TH[tm].gaya||null};
  Object.entries(ac).forEach(([k,i])=>o[k]=val(i));Object.entries(ps).forEach(([k,i])=>o[k]=val(i));Object.entries(ft).forEach(([k,i])=>o[k]=val(i));
  o.fitur={...SEMUA};o.cerita_on=!!o.cerita;o.dress_on=!!o.dress;o.video_on=!!o.video;o.video_full=penuh.checked;o.video_isi_on=!!o.video_isi;o.mundur=true;o.galtamu=true;
  info.textContent='Menyimpan undangan...';
  await simpanUndangan(o,{contoh:true,inti:true,ikut:''});
  lama=o;Object.assign(x,o);nLink.value=s;nLink.readOnly=true;
  const r=doc(s),t0=Date.now();

  info.textContent='Menyimpan ucapan dan galeri...';
  const pakaiId=um.filter(m=>val(m.n)).map(m=>sid(val(m.n)));
  for(const[i,m]of um.entries()){const n=val(m.n),id=n&&sid(n);
   if(m.lama.id&&!pakaiId.includes(m.lama.id))await r.collection('respon').doc(m.lama.id).delete();
   if(n){const v={n,h:m.lama.h||1,j:m.lama.j||1,u:val(m.u),t:m.lama.t||t0-i*1000};await r.collection('respon').doc(id).set(v,{merge:true});m.lama={id,...v}}else m.lama={}}
  const semua=(await r.collection('respon').get()).docs.map(d=>({id:d.id,...d.data()})).filter(k=>k.h!==undefined);
  const jml=h=>semua.filter(k=>k.h===h);
  await r.collection('ekstra').doc('ringkas').set({hadir:jml(1).reduce((a,k)=>a+(k.j||1),0),ragu:jml(2).length,tidak:jml(0).length,resp:semua.length,u:semua.filter(k=>k.u&&!k.x).sort((a,b)=>b.t-a.t).slice(0,30).map(k=>({id:k.id,n:k.n,h:k.h,u:k.u,t:k.t}))});
  const fotoId=gl.filter(g=>val(g.n)).map(g=>sid(val(g.n)));
  for(const[i,g]of gl.entries()){const n=val(g.n).slice(0,60),id=n&&sid(n);
   if(g.lama.id&&!fotoId.includes(g.lama.id))await r.collection('foto').doc(g.lama.id).delete();
   if(n){const v={n,s:val(g.s),t:g.lama.t||t0-i*1000};await r.collection('foto').doc(id).set(v);g.lama={id,...v}}else g.lama={}}

  if(pakaiEks){info.textContent='Menyimpan isi eksklusif...';
   const K=quiz.map(q=>({q:val(q.q),a:{0:val(q.a[0]),1:val(q.a[1]),2:val(q.a[2])},k:q.k.value}));
   const isiQ=K.filter(q=>q.q&&Object.values(q.a).every(Boolean)),soal=isiQ.map(q=>({q:q.q,a:[q.a[0],q.a[1],q.a[2]]})),kunci=[0,1,2,3,4].map(i=>isiQ[i]?+isiQ[i].k:9);
   const lamaId=(eks.teman||[]).map(t=>t.id).filter(Boolean),L=[...(eks.teman||[])];
   L[0]={...teman,n:nEks,kata:val(ek.kata),foto:val(ek.foto),tugas:val(ek.tugas),pin:teman.pin||'1234'};
   const Dx={...eks,teman:L,quiz:K,hadiah:val(hadiah),dress:val(ek.dress),rundown:val(ek.rundown),acara:Object.fromEntries(Object.entries(ea).map(([k,i])=>[k,val(i)])),kata:eks.kata||val(ek.kata)};
   const b=FB.db.batch();
   for(const t of L){t.id=await hash(s+'|'+t.n.toLowerCase()+'|'+t.pin);t.p=t.p||acak();b.set(r.collection('eksKunci').doc(t.id),{k:kunci,hadiah:Dx.hadiah});
    b.set(r.collection('eks').doc(t.id),{p:t.p,foto:t.foto||'',kata:(t.kata||Dx.kata).replace(/\[nama\]/g,()=>t.n),soal,nama:t.n,tugas:t.tugas||'',dress:Dx.dress,rundown:Dx.rundown,acara:Dx.acara})}
   lamaId.filter(id=>!L.some(t=>t.id===id)).forEach(id=>b.delete(r.collection('eks').doc(id)));
   b.set(r.collection('eksAdmin').doc('data'),Dx);await b.commit();eks=Dx;Object.assign(teman,L[0]);
   await api().demoInti(s)}
  // semua demo dari master ini diperbarui, tema dan paket tetap
  for(const v of turunan(s)){info.textContent='Memperbarui '+v.slug+'...';const c=api().CT[v.slug];await buatDemo(o,v.tema,paketList().find(q=>q.nama===c.paket)||{nama:c.paket,fitur:FV.map(f=>f[0]).filter(k=>(v.fitur||{})[k])})}
  toast('Master tersimpan');tutup()}

 const judul=E('h1'),maju=E('button'),mundur=E('button',{className:'ghost'},'Sebelumnya');let n=0;
 const pindah=i=>{n=i;panel.forEach((q,j)=>q.hidden=j!==i);judul.textContent=(i+1)+'. '+LANGKAH[i];mundur.hidden=!i;maju.textContent=i===panel.length-1?'Simpan master':'Lanjut';info.textContent='';scrollTo(0,0)};
 mundur.onclick=()=>pindah(n-1);
 maju.onclick=async()=>{if(n<panel.length-1)return pindah(n+1);maju.disabled=mundur.disabled=true;try{await simpan()}catch(e){console.error(e);info.textContent='Gagal: '+(e.code||e.message)}maju.disabled=mundur.disabled=false};
 view.append(E('div',{className:'top'},judul,E('button',{className:'ghost',onclick:()=>{if(confirm('Keluar? Isian yang belum disimpan hilang.'))tutup()}},'Tutup')),...panel,E('div',{className:'row',style:'margin-top:20px'},mundur,maju),info);
 pindah(0)}

// ---- Demo turunan, paket, dan panel ----
const turunan=m=>D.filter(z=>(api().CT[z.slug]||{}).induk===m);
const ekor=(m,s)=>s.slice(m.length+2);
async function buatDemo(m,tema,paket){
 const seg='demo-'+slug(TH[tema].nm||TH[tema].n)+'-'+slug(paket.nama),s=m.slug+'--'+seg;
 if(s.length>80)throw new Error('Nama tema atau paket terlalu panjang.');
 const o=saringPaket({...m,slug:s,tema,gaya:TH[tema].gaya||null},paket.fitur);PRIV.forEach(k=>delete o[k]);
 await api().tulisCt(s,{contoh:true,inti:false,ikut:'',induk:m.slug,paket:paket.nama});
 await api().siapkan(s,m.slug);
 await simpanUndangan(o,{})}
async function hapus(x){const i=D.indexOf(x);if(i<0)return;await delCloud(x);D.splice(i,1);delete SN[x.slug];delete api().CT[x.slug]}
const tombol=(l,fn,cls='ghost sm')=>E('button',{type:'button',className:cls,onclick:async e=>{const b=e.currentTarget;b.disabled=true;try{await fn()}catch(err){console.error(err);alert('Gagal: '+(err.code||err.message))}b.disabled=false}},l);
const panelD=E('div',{id:'dPanel',hidden:true});$('list').before(panelD);
let sunting=null,pilih={},ubah=null;
function formPaket(daftar){
 const q=sunting.i<0?{nama:'',fitur:[]}:daftar[sunting.i],n=E('input',{value:q.nama,placeholder:'Nama paket'}),c=E('div',{className:'card'},E('label',{},'Nama paket',n));
 const cek=FV.map(([k,l])=>{const i=E('input',{type:'checkbox',checked:q.fitur.includes(k),value:k});c.append(E('label',{className:'cek'},i,l));return i});
 c.append(E('div',{className:'row'},tombol('Simpan paket',async()=>{const nama=n.value.trim().slice(0,20);
   if(!slug(nama))throw new Error('Isi nama paket.');if(daftar.some((p,i)=>i!==sunting.i&&slug(p.nama)===slug(nama)))throw new Error('Nama paket sudah ada.');
   const baru={nama,fitur:cek.filter(i=>i.checked).map(i=>i.value)},L=[...daftar],lamaN=q.nama;sunting.i<0?L.push(baru):L[sunting.i]=baru;await simpanPaket(L);
   // demo yang memakai paket ini ikut diperbarui
   for(const v of D.filter(z=>(api().CT[z.slug]||{}).paket===lamaN&&lamaN)){const m=D.find(z=>z.slug===api().CT[v.slug].induk);if(!m)continue;const tm=v.tema;if(lamaN!==nama)await hapus(v);await buatDemo(m,tm,baru)}
   sunting=null;list();toast('Paket tersimpan')},'sm'),tombol('Batal',()=>{sunting=null;render()})));
 return c}
async function simpanPaket(L){const v=JSON.stringify(L);await setRef().set({paket:v},{merge:true});S.paket=v}
function render(){
 if(panelD.hidden||!api())return;
 const CT=api().CT,masters=D.filter(x=>(CT[x.slug]||{}).contoh&&CT[x.slug].inti),paket=paketList();
 panelD.textContent='';
 // 1. Master
 panelD.append(E('h2',{},'1. Master demo'));
 masters.forEach(m=>panelD.append(E('div',{className:'card'},E('h3',{},m.nama||m.slug),E('p',{className:'mut'},m.slug+' · '+turunan(m.slug).length+' demo'),E('div',{className:'row'},tombol('Ubah isi',()=>wizard(m)),
   tombol('Hapus master',async()=>{const t=turunan(m.slug);if(!confirm('Hapus master "'+m.slug+'" beserta '+t.length+' demonya?'))return;
    if(D.some(z=>(CT[z.slug]||{}).ikut===m.slug))throw new Error('Master ini masih diikuti contoh lama. Hapus contoh itu dulu.');
    for(const v of t)await hapus(v);await hapus(m);list();toast('Master dihapus')})))));
 panelD.append(tombol('Tambah master demo',()=>wizard(null),'sm'));
 // 2. Paket
 panelD.append(E('h2',{},'2. Paket fitur'));
 paket.forEach((q,i)=>panelD.append(E('div',{className:'card'},E('h3',{},q.nama),E('p',{className:'mut'},FV.filter(f=>q.fitur.includes(f[0])).map(f=>f[1]).join(', ')||'Tanpa fitur tambahan'),E('div',{className:'row'},tombol('Ubah',()=>{sunting={i};render()}),
   tombol('Hapus',async()=>{if(!confirm('Hapus paket "'+q.nama+'"? Demo yang sudah jadi tidak ikut terhapus.'))return;await simpanPaket(paket.filter((_,j)=>j!==i));sunting=null;render()})))));
 if(sunting)panelD.append(formPaket(paket));else panelD.append(tombol('Tambah paket',()=>{sunting={i:-1};render()},'sm'));
 // 3. Demo
 panelD.append(E('h2',{},'3. Buat demo'));
 if(!masters.length||!paket.length){panelD.append(E('p',{className:'mut'},'Buat master demo dan paket dulu.'));return}
 const sm=E('select'),st=pilihTema(),sp=E('select');
 masters.forEach(m=>sm.append(E('option',{value:m.slug},m.slug)));paket.forEach(q=>sp.append(E('option',{value:q.nama},q.nama)));
 [[sm,'m'],[st,'t'],[sp,'p']].forEach(([e,k])=>{if([...e.options].some(o=>o.value===pilih[k]))e.value=pilih[k];pilih[k]=e.value;e.onchange=()=>pilih[k]=e.value});
 panelD.append(E('div',{className:'card'},E('label',{},'Master',sm),E('label',{},'Tema',st),E('label',{},'Paket fitur',sp),E('div',{className:'row',style:'margin-top:12px'},tombol('Simpan demo',async()=>{
   await buatDemo(D.find(z=>z.slug===sm.value),st.value,paket.find(q=>q.nama===sp.value));list();toast('Demo tersimpan')},''))));
 masters.forEach(m=>turunan(m.slug).forEach(v=>{const dasar='https://'+m.slug+'.'+SUB+'/'+ekor(m.slug,v.slug),eks=v.fitur&&v.fitur.eksklusif;
  const row=E('div',{className:'row'},tombol('Link undangan',()=>copy(dasar+'/Tamu'),'sm'));
  if(eks)row.append(tombol('Link eksklusif',()=>copy(dasar+'/eksklusif/Tamu')));
  row.append(tombol('Kirim ke toko',()=>HUB.demo(dasar+'/Tamu')));
  row.append(tombol('Link pemilik',()=>ownCopy(v)),tombol('Ubah',()=>{ubah={slug:v.slug,t:v.tema,p:CT[v.slug].paket};render()}),tombol('Hapus',async()=>{if(!confirm('Hapus demo ini?'))return;await hapus(v);list();toast('Demo dihapus')}));
  const kartu=E('div',{className:'card'},E('h3',{},ekor(m.slug,v.slug).replace(/-/g,' ')),E('p',{className:'mut'},dasar.replace('https://','')+'/Tamu'),row);
  if(ubah&&ubah.slug===v.slug){row.remove();kartu.append(formDemo(m,v,paket))}
  panelD.append(kartu)}))}
// ganti tema atau paket sebuah demo. Link mengikuti nama tema dan paket
function formDemo(m,v,paket){
 const st=pilihTema(),sp=E('select');paket.forEach(q=>sp.append(E('option',{value:q.nama},q.nama)));
 st.value=ubah.t;if(paket.some(q=>q.nama===ubah.p))sp.value=ubah.p;
 st.onchange=()=>ubah.t=st.value;sp.onchange=()=>ubah.p=sp.value;
 return E('div',{},E('label',{},'Tema',st),E('label',{},'Paket fitur',sp),E('p',{className:'mut'},'Kalau tema atau paket diganti, link demo ikut berubah.'),E('div',{className:'row'},tombol('Simpan perubahan',async()=>{
   const q=paket.find(z=>z.nama===sp.value),baru=m.slug+'--demo-'+slug(TH[st.value].nm||TH[st.value].n)+'-'+slug(q.nama);
   if(baru!==v.slug&&D.some(z=>z.slug===baru))throw new Error('Demo dengan tema dan paket itu sudah ada.');
   await buatDemo(m,st.value,q);if(baru!==v.slug)await hapus(v);ubah=null;list();toast('Demo diubah')},'sm'),tombol('Batal',()=>{ubah=null;render()})))}
let antreR;
function atur(){const CT=api().CT;$('list').querySelectorAll('article').forEach(a=>{const b=a.querySelector('[data-i]'),x=b&&D[+b.dataset.i],c=x&&CT[x.slug],s=!!(c&&c.contoh&&(c.inti||c.induk));if(a.classList.contains('dsembunyi')!==s)a.classList.toggle('dsembunyi',s)});
 clearTimeout(antreR);antreR=setTimeout(()=>{if(!sunting)render()},150)}
new MutationObserver(atur).observe($('list'),{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
document.addEventListener('click',e=>{const b=e.target.closest('.lk button');if(b){panelD.hidden=b.textContent!=='Contoh';render()}},true);
})();
