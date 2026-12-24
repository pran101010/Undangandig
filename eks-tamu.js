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
// Tombol "Buka undangan" di sampul diganti logo eksklusif dari panel master
buat('style','',document.head,`#open.eksBtn{display:block!important;width:min(260px,70vw)!important;height:104px!important;padding:0!important;margin-left:auto!important;margin-right:auto!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:var(--eksImg) center/contain no-repeat!important;font-size:0!important;color:transparent!important;cursor:pointer}#open.eksBtn::before,#open.eksBtn::after{content:none!important}`);
const tombol=u=>{const b=document.getElementById('open');if(!b)return;const i=new Image();i.onload=()=>{b.style.setProperty('--eksImg','url('+JSON.stringify(u)+')');b.classList.add('eksBtn');b.setAttribute('aria-label','Buka undangan')};i.src=u};
const gambar=()=>{logo.textContent='';const u=pub.eksLogo||data().eksLogo;if(/^https:\/\//.test(u||'')){tombol(u);const i=buat('img','display:block;max-width:72px;max-height:72px',logo);i.src=u;i.alt='Eksklusif'}else buat('span','display:block;padding:8px 14px;border-radius:99px;background:var(--ac,#14211d);color:var(--on,#fff);font:700 13px system-ui',logo,'★ Eksklusif')};
gambar();
// Cadangan: logo yang ikut tersimpan di undangan
try{if(FB.ok&&U)FB.db.collection('undangan').doc(U).get().then(x=>{if(x.exists){inv=x.data().inv||{};gambar()}}).catch(()=>{})}catch(e){}
// Logo dan keterangan dibaca langsung dari Setting panel (dokumen publik situs/eksklusif)
try{if(FB.ok)FB.db.collection('situs').doc('eksklusif').get().then(x=>{if(x.exists){pub=x.data();gambar()}}).catch(()=>{})}catch(e){}
function tampil(){const d=isiData;sec=buat('section','');sec.className='sec';sec.id='eksSec';document.getElementById('isi').after(sec);
 buat('h2','',sec,'Khusus untuk '+(d.nama||N));
 const kartu=(j,t)=>{const c=buat('div','',sec);c.className='card';buat('h3','',c,j);if(t)buat('div','',c,t);return c};
 if(d.tugas)kartu('Tugas kamu',d.tugas);if(d.dress)kartu('Dress code',d.dress);if(d.rundown)kartu('Rundown hari H',d.rundown);
 const a=d.acara||{},w=[a.waktu,a.tempat].filter(Boolean).join('\n');
 if(a.nama||w){const c=kartu(a.nama||'Acara khusus',w);if(/^https:\/\//.test(a.peta||'')){const l=buat('a','display:block;margin:8px 0;color:var(--ac)',c,'Buka peta');l.href=a.peta;l.target='_blank'}
  const st=buat('p','',c),h=ref.collection('eksHadir').doc(id),tulis=v=>st.textContent=v?'Kamu menjawab: Hadir':'Kamu menjawab: Tidak hadir';
  [['Hadir',true],['Tidak hadir',false]].forEach(([t,v])=>{const b=buat('button','',c,t);if(!v)b.className='g';b.onclick=()=>h.set({h:v}).then(()=>tulis(v),()=>st.textContent='Gagal mengirim. Coba lagi.')});
  h.get().then(x=>{if(x.exists)tulis(x.data().h)}).catch(()=>{})}
 // quiz dan chat
 const tiga=()=>window.tahap3?window.tahap3(d,ref,id,(t,x,p=sec)=>buat(t,'',p,x||'')):setTimeout(tiga,300);tiga()}
function mintaPin(){if(document.getElementById('eksPin'))return;
 const l=buat('div','position:fixed;inset:0;z-index:100001;background:#000b;display:flex;align-items:center;justify-content:center;padding:20px'),
  k=buat('div','max-width:360px;width:100%;background:var(--bg2,#fff);color:var(--ink,#222);border-radius:24px;padding:24px;text-align:center',l);l.id='eksPin';
 buat('h3','',k,'Undangan eksklusif');buat('p','margin:0;white-space:pre-line',k,pub.eksKet||data().eksKet||'Ini undangan eksklusif untuk teman dekat dan tamu yang dihormati pengundang. Masukkan PIN Anda.');
 const pin=buat('input','text-transform:uppercase',k);pin.placeholder='PIN 6 karakter';pin.maxLength=6;
 const ok=buat('button','',k,'Masuk'),batal=buat('button','',k,'Batal'),info=buat('p','margin:8px 0 0',k);batal.className='g';batal.onclick=()=>l.remove();
 ok.onclick=async()=>{if(lolos){l.remove();document.getElementById('open').click();return}
  const p=pin.value.trim().toUpperCase();ok.disabled=true;info.textContent='Memeriksa...';
  try{const h=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(U+'|'+N.toLowerCase()+'|'+p)));id=[...h].map(b=>b.toString(16).padStart(2,'0')).join('');
   ref=FB.db.collection('undangan').doc(U);const x=await ref.collection('eks').doc(id).get();
   if(x.exists){lolos=true;isiData=x.data();tampil();pin.style.display=batal.style.display='none';ok.textContent='Buka undangan';info.textContent='PIN benar.'}
   else info.textContent='PIN salah.'}
  catch(e){info.textContent='Gagal tersambung. Coba lagi.'}ok.disabled=false}}
document.addEventListener('click',e=>{if(!lolos&&e.target.closest&&e.target.closest('#open')){e.stopPropagation();e.preventDefault();mintaPin()}},true);
logo.onclick=()=>{if(!lolos)return mintaPin();document.body.classList.remove('lock');sec.scrollIntoView({behavior:'smooth'})};
})();
