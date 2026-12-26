// Tahap 4: bagian wajib + opsional (centang), dan tema tersimpan
(()=>{
const st=document.createElement('style');
st.textContent='.sec{border:1px solid var(--line);border-radius:14px;padding:4px 14px 14px;margin:12px 0;background:var(--card)}.sec>h3{margin:12px 0 4px}.sec>.sw{border:0;padding:10px 0 0;font-weight:700}.sec:has(>.sw input:not(:checked))>.isi{display:none}.sec:has(>.sw input:not(:checked)){padding-bottom:12px}details.sec>summary{padding:12px 0 2px;font-weight:700;cursor:pointer}';
document.head.appendChild(st);
const buat=h=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
let F={};
// Ambil label beserta semua isian di bawahnya
function ambil(k){const l=$('fields').querySelector('label[for="f_'+k+'"]');if(!l)return[];const a=[l];let n=l.nextElementSibling;while(n&&!n.matches('label[for^="f_"]')){a.push(n);n=n.nextElementSibling}return a}
const WAJIB=[['1. Sampul dan nama tamu','cover nama','Nama tamu terisi otomatis dari link.'],
 ['2. Mempelai','foto1 m1 ortu1 ig1 tt1 foto2 m2 ortu2 ig2 tt2',''],
 ['3. Waktu dan tempat','tanggal mulai selesai tempat alamat peta foto_akad jam acara2 foto_resepsi',''],
 ['4. Konfirmasi hadir','','Otomatis, tidak perlu diisi.']];
const OPS=[['latar','Sampul latar belakang','lux_bg foto_full video video_full video_on','Tidak dicentang: bawaan tema.'],
 ['galeri','Galeri foto (maks. 8)','galeri'],['musik','Musik','musik'],['teaser','Video teaser','video_isi_judul video_isi video_isi_auto video_isi_on'],
 ['ornamen','Ornamen','orn_bebas garis_samping garis_img j3 pembatas pembatas_vid pembatas_img pembatas_tinggi orn_lanjut j1 hias_pos hias lux_orn lux_orn_vid hias_gerak hias_cepat hias_ukuran hias_sudut j2 hias_samping hias_tinggi j4 kb_semua kb_mempelai kb_kisah kb_akad kb_resepsi kb_rundown kb_dress kb_rsvp kb_amplop kb_kado kb_live kb_penutup'],
 ['cerita','Kisah cinta','cerita cerita_on'],['rundown','Rundown acara','rundown'],['live','Siaran langsung','live'],
 ['dress','Dress code','dress dress_foto dress_on'],['amplop','Amplop digital','rekening qris'],
 ['mundur','Hitung mundur',''],['galtamu','Galeri tamu','ftamu_jam ftamu_hari galtamu'],['eksklusif','Undangan eksklusif','']];
const PAKSA={latar:'video_on',teaser:'video_isi_on',cerita:'cerita_on',dress:'dress_on',galtamu:'galtamu'};
const sembunyi=k=>ambil(k).forEach(e=>e.classList.add('off'));
function nyala(){
 const jl=$('jLatar'),video=jl&&jl.value==='video';
 Object.entries(PAKSA).forEach(([k,f])=>{const c=$('f_'+f);if(c)c.checked=k==='latar'?!!F[k]&&video:!!F[k]});
 atur();
 ['lux_bg','foto_full'].forEach(k=>ambil(k).forEach(e=>e.classList.toggle('off',video)));
 ['video','video_full'].forEach(k=>ambil(k).forEach(e=>e.classList.toggle('off',!video)));
 const nikah=$('f_jenis').value==='Pernikahan';
 ['m2','ortu2','ig2','tt2','foto2'].forEach(k=>ambil(k).forEach(e=>e.classList.toggle('off',!nikah)));
 Object.values(PAKSA).forEach(sembunyi);['jenis','jam'].forEach(sembunyi)}
window.susun=f=>{F=f;const root=$('fields');if(root.querySelector('.sec')){root.querySelectorAll('[data-s]').forEach(c=>c.checked=!!F[c.dataset.s]);nyala();return}
 const awal=[...root.children],vid=$('f_video_on').checked;
 const kotak=(judul,keys,ket,cek)=>{const s=buat('<section class="sec">'+(cek?'<label class="sw">'+judul+'<input type="checkbox" data-s="'+cek+'"'+(F[cek]?' checked':'')+'></label>':'<h3>'+judul+'</h3>')+(ket?'<p class="mut">'+ket+'</p>':'')+'<div class="isi"></div></section>');keys.split(' ').filter(Boolean).forEach(k=>s.lastElementChild.append(...ambil(k)));return s};
 const hasil=[buat('<h2>Wajib diisi</h2>'),...WAJIB.map(w=>kotak(w[0],w[1],w[2])),buat('<h2>Opsional, centang yang dipakai</h2>')];
 OPS.forEach(([k,l,keys,ket],i)=>{const s=kotak((i+5)+'. '+l,keys,ket,k);
  if(k==='latar')s.lastElementChild.prepend(buat('<label>Jenis latar<select id="jLatar"><option value="foto">Pakai foto</option><option value="video"'+(vid?' selected':'')+'>Pakai video</option></select></label>'));
  hasil.push(s)});
 // Sisa isian (teks, status, preview WA, kado) tetap bisa diubah
 const lain=buat('<details class="sec"><summary>Pengaturan lain: teks, status, preview WA, kado</summary><div></div></details>');
 [...root.querySelectorAll('label[for^="f_"]')].filter(l=>!l.closest('.sec')&&!hasil.some(h=>h.contains(l))).map(l=>l.htmlFor.slice(2)).forEach(k=>lain.lastElementChild.append(...ambil(k)));
 const simpan=buat('<div class="row" style="margin-top:16px"><button type="button" class="ghost" id="tSimpan">Simpan tema</button></div>');
 awal.forEach(e=>e.classList.add('off'));root.append(...hasil,lain,simpan);
 $('tSimpan').onclick=simpanTema;nyala()};
$('fields').addEventListener('change',e=>{const k=e.target.dataset.s;if(k){F[k]=e.target.checked;nyala()}else if(e.target.id==='jLatar')nyala()});
// Yang tidak dicentang dikosongkan agar tidak tampil di undangan
window.bersihkan=(o,f)=>{const k=(...a)=>a.forEach(x=>o[x]='');const video=$('jLatar')&&$('jLatar').value==='video';
 o.video_on=!!f.latar&&video;if(!f.latar)k('lux_bg','video');else if(video)k('lux_bg');
 if(!f.latar||video)o.foto_full=false;
 else k('video');
 if(!f.galeri)k('galeri');if(!f.musik)k('musik');o.video_isi_on=!!f.teaser;if(!f.teaser)k('video_isi');
 if(!f.ornamen){k('hias_pos','lux_orn','lux_orn_vid','orn_bebas','garis_samping','garis_img');o.pembatas='Tidak ada';k('pembatas_vid')}
 o.cerita_on=!!f.cerita;if(!f.cerita)k('cerita');if(!f.rundown)k('rundown');if(!f.live)k('live');
 o.dress_on=!!f.dress;if(!f.dress)k('dress','dress_foto');if(!f.amplop)k('rekening','qris');
 o.mundur=!!f.mundur;o.galtamu=!!f.galtamu;o.fitur=f;return o};

// ---- Tema tersimpan (Firebase: setting/tpl_..., hanya admin) ----
const IKUT=/^(tema|gaya|jenis|versi|tx_.*|lux_bg|foto_full|video|video_on|video_full|musik|hias.*|lux_orn|lux_orn_vid|pembatas.*|kb_.*|orn_bebas|garis_.*|galtamu|ftamu_.*|mundur)$/;
let T=[];try{T=JSON.parse(localStorage.getItem('tema-simpan'))||[]}catch(e){}
const kartu=buat('<div class="card"><h3>Tema tersimpan</h3><div></div></div>'),isiK=kartu.lastElementChild;
$('list').before(kartu);
function gambar(){isiK.innerHTML=T.length?T.map((t,i)=>'<div class="row" style="align-items:center;margin:8px 0"><b style="flex:1">'+esc(t.nama)+'</b><button type="button" class="sm" data-p="'+i+'">Pakai</button><button type="button" class="sm ghost" data-h="'+i+'">Hapus</button></div>').join(''):'<p class="mut">Belum ada. Buat undangan, atur centangnya, lalu tekan Simpan tema.</p>'}
const lokal=()=>{try{localStorage.setItem('tema-simpan',JSON.stringify(T))}catch(e){}};
async function muat(){if(!FB.cloud)return;try{const q=await FB.db.collection('setting').get();T=q.docs.filter(d=>d.id.startsWith('tpl_')).map(d=>({id:d.id,...d.data()})).sort((a,b)=>a.nama.localeCompare(b.nama));lokal();gambar()}catch(e){toast('Gagal memuat tema: '+(e.code||e.message))}}
async function simpanTema(){const n=(prompt('Nama tema, misalnya Ratu Zamrud Plus')||'').trim().slice(0,40);if(!n)return;
 const lama=T.find(t=>t.nama.toLowerCase()===n.toLowerCase());if(lama&&!confirm('Tema "'+lama.nama+'" sudah ada. Timpa?'))return;
 const o=readForm(),data={};Object.keys(o).forEach(k=>{if(IKUT.test(k))data[k]=o[k]});
 const t={id:lama?lama.id:'tpl_'+Date.now(),nama:n,data,fitur:o.fitur};
 try{if(FB.cloud)await FB.db.collection('setting').doc(t.id).set({nama:n,data,fitur:t.fitur})}catch(e){return toast('Gagal simpan tema: '+(e.code||e.message))}
 T=[...T.filter(x=>x.id!==t.id),t];lokal();gambar();toast(FB.cloud?'Tema tersimpan':'Tersimpan di HP ini saja, belum login')}
isiK.onclick=async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.p!==undefined){window.PRE=JSON.parse(JSON.stringify(T[+b.dataset.p]));open_(-1);window.PRE=null}
 else{const t=T[+b.dataset.h];if(!confirm('Hapus tema "'+t.nama+'"? Undangan yang sudah jadi tidak berubah.'))return;
  try{if(FB.cloud)await FB.db.collection('setting').doc(t.id).delete()}catch(x){return toast('Gagal hapus: '+(x.code||x.message))}
  T=T.filter(x=>x!==t);lokal();gambar()}};
gambar();
if(window.firebase&&firebase.apps.length)firebase.auth().onAuthStateChanged(u=>{if(u)setTimeout(muat,300)});
})();
