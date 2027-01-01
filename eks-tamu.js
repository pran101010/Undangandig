// Link eksklusif: PIN saat "Buka undangan" dan logo eksklusif di pojok
(()=>{
const Q=new URLSearchParams(window.QS||location.search),U=Q.get('u')||'',N=(Q.get('to')||'').trim();
const buat=(t,css,p=document.body,x='')=>{const e=document.createElement(t);if(css)e.style.cssText=css;e.textContent=x;p.appendChild(e);return e};
let inv={};const data=()=>inv;
// Semua warna mengikuti tema undangan
const gaya=buat('style','',document.head,`#eksSec .card{text-align:center;white-space:pre-line;overflow-wrap:anywhere}#eksSec h3,#eksPin h3{margin:0 0 10px;color:var(--ac)}
#eksSec button,#eksPin button{font:inherit;font-weight:700;padding:11px 20px;margin:6px 4px;border-radius:99px;border:1px solid var(--ac);background:var(--ac);color:var(--on);cursor:pointer}
#eksSec button.g,#eksPin button.g{background:transparent;color:var(--ac)}
#eksSec input,#eksPin input{font:inherit;width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid var(--ac);background:var(--bg,#fff);color:var(--ink,#222);text-align:center;margin-top:10px}`);
if(!document.getElementById('eks3js')){const j=buat('script','',document.head);j.id='eks3js';j.src='/eks3.js'}
let pub={},lolos=false,isiData,ref,id,sec;
const logo=buat('button','position:fixed;top:calc(12px + env(safe-area-inset-top,0px));left:12px;z-index:100000;border:0;background:none;padding:0;cursor:pointer');
logo.setAttribute('aria-label','Menu eksklusif');
// Tombol sampul khusus undangan eksklusif: gaya tombol bawaan tema, tulisannya beda
buat('style','',document.head,`#open.eksBtn{font-size:0!important;outline:1px solid var(--ac);outline-offset:4px}#open.eksBtn::before{content:"★  Buka Undangan Eksklusif"!important;font-size:1rem}`);
{const b=document.getElementById('open');if(b){b.classList.add('eksBtn');b.setAttribute('aria-label','Buka undangan eksklusif')}}
const gambar=()=>{logo.textContent='';const u=pub.eksLogo||data().eksLogo;if(/^https:\/\//.test(u||'')){const i=buat('img','display:block;width:120px;max-width:32vw;max-height:100px;object-fit:contain;object-position:left top',logo);i.src=u;i.alt='Eksklusif'}else buat('span','display:block;padding:8px 14px;border-radius:99px;background:var(--ac,#14211d);color:var(--on,#fff);font:700 13px system-ui',logo,'★ Eksklusif')};
gambar();
// Cadangan: logo yang ikut tersimpan di undangan
try{if(FB.ok&&U)FB.db.collection('undangan').doc(U).get().then(x=>{if(x.exists){inv=x.data().inv||{};gambar()}}).catch(()=>{})}catch(e){}
// Logo dan keterangan dibaca langsung dari Setting panel (dokumen publik situs/eksklusif)
try{if(FB.ok)FB.db.collection('situs').doc('eksklusif').get().then(x=>{if(x.exists){pub=x.data();gambar()}}).catch(()=>{})}catch(e){}
function tampil(){const d=isiData;sec=buat('section','');sec.className='sec';sec.id='eksSec';document.getElementById('isi').after(sec);
 buat('h2','',sec,'Khusus untuk '+(d.nama||N));
 const kartu=(j,t)=>{const c=buat('div','',sec);c.className='card';buat('h3','',c,j);if(t)buat('div','',c,t);return c};
 if(/^https:\/\/res\.cloudinary\.com\/[^\s"']+$/.test(d.foto||'')){const s=kartu(d.nama||N);if(d.kata)buat('p','',s,d.kata);
 const i=buat('img','',s);i.src=d.foto.replace('/upload/','/upload/f_auto,q_auto,c_limit,w_900/');i.alt='Foto spesial untuk '+(d.nama||'kamu');i.style.cssText='display:block;width:100%;height:auto;border-radius:14px'}
 if(d.tugas)kartu('Tugas kamu',d.tugas);if(d.dress)kartu('Dress code',d.dress);if(d.rundown)kartu('Rundown hari H',d.rundown);
 const a=d.acara||{},w=[a.waktu,a.tempat].filter(Boolean).join('\n');
 if(a.nama||w){const c=kartu(a.nama||'Acara khusus',w);if(/^https:\/\//.test(a.peta||'')){const l=buat('a','display:block;margin:8px 0;color:var(--ac)',c,'Buka peta');l.href=a.peta;l.target='_blank'}
  const st=buat('p','',c),h=ref.collection('eksHadir').doc(id),tulis=v=>st.textContent=v?'Kamu menjawab: Hadir':'Kamu menjawab: Tidak hadir';
  [['Hadir',true],['Tidak hadir',false]].forEach(([t,v])=>{const b=buat('button','',c,t);if(!v)b.className='g';b.onclick=()=>h.set({h:v}).then(()=>tulis(v),()=>st.textContent='Gagal mengirim. Coba lagi.')});
  h.get().then(x=>{if(x.exists)tulis(x.data().h)}).catch(()=>{})}
 // quiz dan chat
 const tiga=()=>window.tahap3?window.tahap3(d,ref,id,(t,x,p=sec)=>buat(t,'',p,x||'')):setTimeout(tiga,300);tiga()}
// Undangan contoh: PIN tetap 1234, isinya data tiruan dan tidak menulis apa pun ke database
function demo(){const S={};
 ref={collection:n=>({doc:k=>({get:async()=>{if(n==='eksKunci'&&!S.jawab)throw 0;const v=n==='eksKunci'?{k:[0,1],hadiah:'Selamat! Kamu dapat suvenir spesial.'}:S[n+k];return{exists:!!v,data:()=>v}},set:async v=>{S[n+k]=v;if(n==='eksJawab')S.jawab=1}}),get:async()=>({docs:Object.keys(S).filter(k=>k.startsWith(n)).map(k=>({data:()=>S[k]}))})})};
 id='contoh';const nama=N||'Tamu Contoh',I=data().demoEks;
 // skor dan status hadir asli dari inti; jawaban pengunjung hanya sementara
 if(I){(I.skor||[]).forEach((x,i)=>S['eksSkorasli'+i]=x);if(typeof I.hadir==='boolean')S['eksHadir'+id]={h:I.hadir}}
 if(I){if(I.k)ref={collection:n=>({doc:k=>({get:async()=>{if(n==='eksKunci'){if(!S.jawab)throw 0;return{exists:true,data:()=>I.k}}const v=S[n+k];return{exists:!!v,data:()=>v}},set:async v=>{S[n+k]=v;if(n==='eksJawab')S.jawab=1}}),get:async()=>({docs:Object.keys(S).filter(k=>k.startsWith(n)).map(k=>({data:()=>S[k]}))})})};const a=I.d.nama,g=N&&a?String(I.d.kata||'').replace(new RegExp('(?<![\\p{L}\\p{N}])'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}\\p{N}])','giu'),()=>N):I.d.kata;return{...I.d,nama:N||a,kata:g,p:'contoh'}}
 return{nama,p:'contoh',kata:'Terima kasih sudah jadi bagian dari cerita kami.',tugas:'Menjadi pendamping pengantin saat akad.',dress:'Sage green dan krem.',rundown:'07.00 Berkumpul\n08.00 Akad\n11.00 Resepsi',acara:{nama:'Makan malam bersama',waktu:'Pukul 19.00',tempat:'Rumah mempelai'},soal:[{q:'Di mana kami pertama bertemu?',a:['Kampus','Kantor']},{q:'Siapa yang lebih sering telat?',a:['Dia','Kami berdua']}]}}
function mintaPin(){if(document.getElementById('eksPin'))return;
 const l=buat('div','position:fixed;inset:0;z-index:100001;background:#000b;display:flex;align-items:center;justify-content:center;padding:20px'),
  k=buat('div','max-width:360px;width:100%;background:var(--bg2,#fff);color:var(--ink,#222);border-radius:24px;padding:24px;text-align:center',l);l.id='eksPin';
 buat('h3','',k,'Undangan eksklusif');buat('p','margin:0;white-space:pre-line',k,pub.eksKet||data().eksKet||'Ada tempat istimewa untuk Anda di hari bahagia kami.\nUndangan ini kami siapkan khusus, hanya untuk orang-orang terpilih.\nMasukkan PIN Anda untuk membukanya.');
 const pin=buat('input','text-transform:uppercase',k);pin.placeholder=data().contoh?'PIN contoh: 1234':'PIN 6 karakter';pin.maxLength=6;
 const ok=buat('button','',k,'Masuk'),batal=buat('button','',k,'Batal'),info=buat('p','margin:8px 0 0',k);batal.className='g';batal.onclick=()=>l.remove();
 ok.onclick=async()=>{if(lolos){l.remove();document.getElementById('open').click();return}
  const p=pin.value.trim().toUpperCase();ok.disabled=true;info.textContent='Memeriksa...';
  if(data().contoh&&p==='1234'){lolos=true;isiData=demo();tampil();pin.style.display=batal.style.display='none';ok.textContent='Buka undangan';info.textContent='PIN benar.';ok.disabled=false;return}
  try{const h=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(U+'|'+N.toLowerCase()+'|'+p)));id=[...h].map(b=>b.toString(16).padStart(2,'0')).join('');
   ref=FB.db.collection('undangan').doc(U);const x=await ref.collection('eks').doc(id).get();
   if(x.exists){lolos=true;isiData=x.data();tampil();pin.style.display=batal.style.display='none';ok.textContent='Buka undangan';info.textContent='PIN benar.'}
   else info.textContent='PIN salah.'}
  catch(e){info.textContent='Gagal tersambung. Coba lagi.'}ok.disabled=false}}
document.addEventListener('click',e=>{if(!lolos&&e.target.closest&&e.target.closest('#open')){e.stopPropagation();e.preventDefault();mintaPin()}},true);
logo.onclick=()=>{if(!lolos)return mintaPin();document.body.classList.remove('lock');sec.scrollIntoView({behavior:'smooth'})};
})();
