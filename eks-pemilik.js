// Menu Eksklusif di halaman pemilik acara
(async()=>{
if(!CLOUD)return;
const ref=FB.db.collection('undangan').doc(U);
let D;try{const u=await ref.get();if(!((u.data()||{}).inv||{}).eks)return;await masuk();D=(await ref.collection('eksAdmin').doc('data').get()).data()||{}}catch(e){console.error(e);return}
D.teman=D.teman||[];D.acara=D.acara||{};let lama=D.teman.map(t=>t.id).filter(Boolean),H={};
const box=document.createElement('div');box.style.cssText='margin:0 0 16px;padding:14px;border:2px solid #b8933f;border-radius:14px';let cur=box;
const el=(t,x,p=cur)=>{const e=document.createElement(t);if(x)e.textContent=x;p.appendChild(e);return e};
const kolom=(label,o,k,tag='input',ph='',p=cur)=>{const l=el('label',label,p);l.style.cssText='display:block;margin-top:10px';const i=el(tag,'',l);i.style.cssText='width:100%;box-sizing:border-box';i.value=o[k]||'';i.placeholder=ph;if(tag==='textarea')i.rows=4;i.oninput=()=>o[k]=i.value;return i};
const css=document.createElement('style');css.textContent='.eg{border-top:1px solid #8884;padding:4px 0}.eg>summary{padding:12px 0;font-weight:700;cursor:pointer}.eg button{margin:8px 8px 0 0}.eg small{display:block;opacity:.75}';document.head.appendChild(css);
el('h3','Eksklusif teman dekat');el('p','1. Isi data teman. 2. Tekan Simpan teman. 3. Tekan Kirim WA.');
const grup=(judul,ket,p=box)=>{const g=el('details','',p);g.className='eg';el('summary',judul,g);if(ket)el('small',ket,g);return g};
const angka=el('div');angka.className='es';const g1=el('div');
const g2=grup('Dress code dan jadwal','Boleh dikosongkan.'),g3=grup('Acara khusus teman','Teman bisa menjawab Hadir atau Tidak hadir.'),g4=grup('Mini quiz','Boleh dikosongkan. Tiap teman menjawab sekali.'),g5=grup('Ubah pesan WhatsApp','[nama], [link], [pin] terisi otomatis.');
cur=g2;
kolom('Dress code',D,'dress','textarea');kolom('Rundown hari H (urutan acara teman)',D,'rundown','textarea','06.00 Kumpul di rumah\n08.00 Dampingi akad');
cur=g3;[['Nama acara','nama'],['Hari dan jam','waktu'],['Tempat','tempat'],['Link Google Maps','peta']].forEach(([l,k])=>kolom(l,D.acara,k));
cur=g4;D.quiz=D.quiz||[];
for(let i=0;i<5;i++){const q=D.quiz[i]=D.quiz[i]||{q:'',a:['','',''],k:'0'};cur=grup('Soal '+(i+1),'',g4);kolom('Pertanyaan',q,'q');[0,1,2].forEach(n=>kolom('Pilihan '+'ABC'[n],q.a,n));
 const s=el('select','',el('label','Jawaban benar '));'ABC'.split('').forEach((h,n)=>el('option',h,s).value=n);s.value=q.k;s.onchange=()=>q.k=s.value}
cur=g4;kolom('Pesan hadiah jika benar semua',D,'hadiah','textarea','Kamu dapat souvenir spesial!');
el('h3','Papan skor');const skor=el('div','Belum ada jawaban.');
const KATA='Hai [nama], terima kasih sudah menjadi bagian dari cerita kami. Momen bersamamu selalu kami simpan di hati. 🤍';
D.kata=D.kata||KATA;
D.kata=D.kata||KATA;
const unggah=async file=>{const c=(window.CONFIG&&CONFIG.cloudinary)||{},v=((await ref.get()).data().inv||{}).cld||{},cn=c.cloudName||v.cn,up=c.uploadPreset||v.up;if(!cn||!up)throw Error('Cloudinary belum diatur.');
 const fd=new FormData();fd.append('file',file);fd.append('upload_preset',up);
 const r=await fetch('https://api.cloudinary.com/v1_1/'+encodeURIComponent(cn)+'/image/upload',{method:'POST',body:fd}),j=await r.json().catch(()=>({}));if(!j.secure_url)throw Error((j.error&&j.error.message)||'Unggah gagal.');return j.secure_url};
const acak=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
cur=g1;
const WA={'Teman dekat':'Hai [nama]! 🤍\n\nAkhirnya hari yang kami tunggu datang juga, dan rasanya belum lengkap tanpa kamu.\n\nKamu bukan sekadar tamu. Kamu bagian dari cerita kami, jadi kami siapkan undangan khusus buat kamu:\n[link]\nPIN rahasiamu: [pin]\n\nJangan dibagikan, ya. Sampai ketemu di hari bahagia kami! ✨',
'Formal':'Kepada Yth. [nama],\n\nDengan penuh hormat dan rasa syukur, kami mengundang Anda untuk hadir dan menjadi bagian dari hari bahagia pernikahan kami.\n\nSebagai tamu istimewa, kami menyiapkan undangan khusus untuk Anda:\n[link]\nPIN: [pin]\n\nPIN ini bersifat pribadi, mohon tidak dibagikan. Kehadiran dan doa restu Anda merupakan kehormatan bagi kami.\n\nHormat kami.'};
if(!D.wa||D.wa==='Hai [nama]! 🤍\n\nAda kabar bahagia, dan kamu termasuk orang terdekat yang ingin kami ajak merayakannya.\n\nIni undangan khusus untukmu:\n[link]\nPIN: [pin]\n\nPIN ini hanya untukmu, ya. Kami tunggu kehadiranmu!')D.wa=WA['Teman dekat'];
cur=g5;Object.keys(WA).forEach(n=>{el('button','Gaya '+n).onclick=()=>{if(!Object.values(WA).includes(D.wa)&&!confirm('Ganti pesan yang sudah diubah dengan gaya '+n+'?'))return;D.wa=WA[n];waIsi.value=D.wa}});
const waIsi=kolom('Pesan WhatsApp',D,'wa','textarea');waIsi.rows=10;
cur=g1;const form=el('div'),daftar=el('div');
const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',pinBaru=()=>Array.from(crypto.getRandomValues(new Uint32Array(6)),n=>A[n%A.length]).join('');
const link=n=>{const x=encodeURIComponent(n).replace(/%20/g,'+');return location.hostname.endsWith('pranproject.my.id')?'https://'+U+'.pranproject.my.id/eksklusif/'+x:location.origin+'/eksklusif.html?u='+U+'&to='+x};
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
let jawab=0,ringkas=()=>{};
let F={},edit=null;
const nomor=v=>{const n=String(v||'').replace(/\D/g,'');return n.startsWith('0')?'62'+n.slice(1):n.startsWith('8')?'62'+n:n};
const kirim=t=>window.open('https://wa.me/'+nomor(t.hp)+'?text='+encodeURIComponent(D.wa.replace(/\[nama\]/g,()=>t.n).replace(/\[link\]/g,()=>link(t.n)).replace(/\[pin\]/g,()=>t.pin)));
function isiForm(t){edit=t||null;F=t?{...t,kata:t.kata||D.kata}:{n:'',tugas:'',foto:'',kata:D.kata,hp:''};form.textContent='';
 el('h3',t?'Ubah '+t.n:'Tambah teman',form);
 const nm=kolom('Nama',F,'n','input','Nama teman',form);nm.readOnly=!!t;
 kolom('Instruksi (boleh kosong)',F,'tugas','input','mis. pegang cincin',form);
 const f=el('input','',el('label','Foto (boleh kosong)',form)),st=el('small','',form);f.type='file';f.accept='image/*';
 const pv=el('img','',form);pv.alt='Pratinjau foto';pv.style.cssText='max-width:160px;border-radius:12px;margin:8px 0';
 const tautan=kolom('Tautan foto (terisi otomatis)',F,'foto','input','https://res.cloudinary.com/...',form),lihat=()=>{pv.style.display=F.foto?'block':'none';if(F.foto)pv.src=F.foto};tautan.addEventListener('input',lihat);lihat();
 f.onchange=async()=>{if(!f.files[0])return;const o=F;simpanT.disabled=true;st.textContent='Mengunggah...';try{o.foto=await unggah(f.files[0]);tautan.value=o.foto;lihat();st.textContent='Foto terunggah.'}catch(e){st.textContent=e.message}simpanT.disabled=false};
 kolom('Kata-kata ([nama] terisi otomatis)',F,'kata','textarea','',form);
 kolom('No. HP WhatsApp (boleh kosong)',F,'hp','input','08123456789',form).inputMode='tel';
 const simpanT=el('button','Simpan teman',form),info=el('p','',form);
 if(t)el('button','Batal',form).onclick=()=>isiForm();
 simpanT.onclick=async()=>{const n=F.n.replace(/[\\/|?#]/g,' ').trim().slice(0,40);if(!n)return alert('Isi nama teman.');
  if(!edit&&D.teman.length>=20)return alert('Maksimal 20 teman.');if(D.teman.some(x=>x!==edit&&x.n.toLowerCase()===n.toLowerCase()))return alert('Nama sudah ada.');
  if(F.foto&&!/^https:\/\/res\.cloudinary\.com\/[^\s"']+$/.test(F.foto))return alert('Tautan foto harus dari Cloudinary.');
  const data={...F,n,kata:F.kata.trim()===D.kata.trim()?'':F.kata};let o=edit;if(o)Object.assign(o,data);else{o={...data,pin:pinBaru()};D.teman.push(o);edit=o}
  simpanT.disabled=true;info.textContent='Menyimpan...';
  if(await commit()){isiForm();gambar()}else{info.textContent='Gagal menyimpan. Coba lagi.';simpanT.disabled=false;gambar()}}}
function gambar(){ringkas();daftar.textContent='';el('h3','Daftar teman ('+D.teman.length+'/20)',daftar);D.teman.forEach((t,i)=>{const r=el('div','',daftar);r.style.cssText='border-bottom:1px solid #8886;padding:10px 0';
 el('b',t.n,r);el('div','PIN '+t.pin+(t.id in H?' · '+(H[t.id]?'Hadir':'Tidak hadir'):''),r);
 el('button','Kirim WA',r).onclick=()=>{if(!t.id)return alert('Belum tersimpan. Tekan Simpan.');kirim(t)};
 el('button','Ubah',r).onclick=()=>{isiForm(t);form.scrollIntoView({behavior:'smooth'})};
 el('button','Hapus',r).onclick=async()=>{if(!confirm('Hapus '+t.n+'?'))return;D.teman.splice(i,1);if(edit===t)isiForm();gambar();if(!await commit())alert('Gagal menghapus. Tekan Simpan.')}})}
cur=box;const simpan=el('button','Simpan');simpan.style.cssText='display:block;width:100%;margin-top:14px;font-weight:700;position:sticky;bottom:12px';const info=el('p');
const commit=async()=>{simpan.disabled=true;info.textContent='Menyimpan...';
 try{await masuk();const b=FB.db.batch();
  const isi=D.quiz.filter(q=>q.q.trim()&&Object.values(q.a).every(a=>a.trim()));
  const soal=isi.map(q=>({q:q.q,a:[q.a[0],q.a[1],q.a[2]]}));
  const kunci=[0,1,2,3,4].map(i=>isi[i]?+isi[i].k:9); // 9 = tidak ada soal
  for(const t of D.teman){t.id=await hash(U+'|'+t.n.toLowerCase()+'|'+t.pin);t.p=t.p||acak();b.set(ref.collection('eksKunci').doc(t.id),{k:kunci,hadiah:D.hadiah||''});
   b.set(ref.collection('eks').doc(t.id),{p:t.p,foto:t.foto||'',kata:(t.kata||D.kata).replace(/\[nama\]/g,()=>t.n),soal,nama:t.n,tugas:t.tugas||'',dress:D.dress||'',rundown:D.rundown||'',acara:D.acara})}
  const kini=D.teman.map(t=>t.id);lama.filter(id=>!kini.includes(id)).forEach(id=>b.delete(ref.collection('eks').doc(id)));
  b.set(ref.collection('eksAdmin').doc('data'),D);await b.commit();lama=kini;info.textContent='Tersimpan. '+(isi.length?'Quiz tampil '+isi.length+' soal.':'Quiz tidak tampil (belum ada soal lengkap).');simpan.disabled=false;return true}
 catch(e){info.textContent='Gagal menyimpan: '+(e.code||e.message);simpan.disabled=false;return false}};
simpan.onclick=commit;
// Tampilan dashboard: angka ringkas + kartu menu
const gaya=document.createElement('style');gaya.textContent=`
.ed{background:var(--card,#fff);box-shadow:0 6px 24px #0000000f}.ed label{display:block;margin-top:10px}.ed [hidden]{display:none!important}
.ed input,.ed textarea,.ed select{border-radius:12px;padding:12px;border:1px solid var(--line,#ddd);font:inherit;width:100%;box-sizing:border-box}
.ed button{border-radius:12px;min-height:44px;padding:10px 16px;margin:8px 8px 0 0}
.es{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}.es div{background:var(--pri,#2f5d50);color:var(--on,#fff);border-radius:14px;padding:12px 4px;text-align:center;font-size:.8rem}.es b{display:block;font-size:1.6rem}`;
document.head.appendChild(gaya);box.className='ed';
ringkas=()=>{angka.textContent='';[[D.teman.length+'/20','Teman'],[D.teman.filter(t=>H[t.id]).length,'Hadir'],[jawab,'Ikut quiz']].forEach(([v,l])=>{const d=el('div','',angka);el('b',String(v),d);el('span',l,d)})};
(document.getElementById('vE')||document.body).prepend(box);const tab=document.getElementById('tabE');if(tab)tab.hidden=false;isiForm();gambar();
ref.collection('eksSkor').onSnapshot(z=>{if(!z.docs.length)return;jawab=z.docs.length;ringkas();skor.textContent='';z.docs.map(a=>a.data()).sort((a,b)=>b.s-a.s).forEach(a=>el('div',a.n+': '+a.s,skor))},()=>{});
ref.collection('eksHadir').onSnapshot(z=>{H={};z.docs.forEach(d=>H[d.id]=d.data().h);gambar()},()=>{});
})();
