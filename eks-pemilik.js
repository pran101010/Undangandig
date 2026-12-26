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
el('h3','Eksklusif teman dekat');el('p','Isi dari nomor 1, lalu tekan Simpan. Yang tidak dipakai boleh dikosongkan.');
const grup=(judul,ket,p=box)=>{const g=el('details','',p);g.className='eg';el('summary',judul,g);el('small',ket,g);return g};
const g1=grup('1. Daftar teman','Tambah nama, Simpan, lalu Kirim WA.'),g2=grup('2. Dress code dan jadwal','Pakaian dan urutan acara di hari H.'),g3=grup('3. Acara khusus teman','Contoh: makan bersama sehari setelahnya.'),g4=grup('4. Mini quiz','1 sampai 5 pertanyaan tentang kalian.'),g5=grup('5. Live chat','Buka saat ingin mulai mengobrol.'),g6=grup('6. Check-in tamu','Pindai QR teman atau ketik kodenya.'),g7=grup('7. Album rahasia','Foto kenangan dari teman.');g1.open=true;
cur=g2;
kolom('Dress code',D,'dress','textarea');kolom('Rundown hari H (urutan acara teman)',D,'rundown','textarea','06.00 Kumpul di rumah\n08.00 Dampingi akad');
cur=g3;[['Nama acara','nama'],['Hari dan jam','waktu'],['Tempat','tempat'],['Link Google Maps','peta']].forEach(([l,k])=>kolom(l,D.acara,k));
cur=g4;D.quiz=D.quiz||[];
for(let i=0;i<5;i++){const q=D.quiz[i]=D.quiz[i]||{q:'',a:['','',''],k:'0'};cur=grup('Soal '+(i+1),'',g4);const tanya=kolom('Pertanyaan',q,'q'),bank=el('select','',el('label','Atau pilih dari bank soal '));
 ['Pilih soal','Di mana kami pertama bertemu?','Siapa yang duluan bilang suka?','Apa makanan favorit kami?','Ke mana kencan pertama kami?','Tahun berapa kami mulai pacaran?','Apa panggilan sayang kami?','Siapa yang paling sering telat?','Siapa yang lebih pandai memasak?','Apa lagu kenangan kami?','Di mana lamaran dilakukan?'].forEach((s,n)=>el('option',s,bank).value=n?s:'');
 bank.onchange=()=>{if(bank.value)tanya.value=q.q=bank.value};[0,1,2].forEach(n=>kolom('Pilihan '+'ABC'[n],q.a,n));
 const s=el('select','',el('label','Jawaban benar '));'ABC'.split('').forEach((h,n)=>el('option',h,s).value=n);s.value=q.k;s.onchange=()=>q.k=s.value}
cur=g4;kolom('Pesan hadiah jika benar semua',D,'hadiah','textarea','Kamu dapat souvenir spesial!');
el('h3','Papan skor');const skor=el('div','Belum ada jawaban.');
cur=g5;const sakelar=el('button','Buka chat'),pesan=el('div');let buka=false,stop;
const status=ref.collection('eksStatus').doc('chat'),lihat=()=>{sakelar.textContent=buka?'Tutup chat':'Buka chat'};
status.get().then(x=>{buka=!!(x.data()||{}).buka;lihat()}).catch(()=>{});
sakelar.onclick=async()=>{if(!D.room)return alert('Tekan Simpan dulu.');try{await masuk();await status.set({buka:!buka});buka=!buka;lihat()}catch(e){alert('Gagal: '+(e.code||e.message))}};
const jam=el('input','',el('label','Atau buka otomatis pada '));jam.type='datetime-local';
el('button','Pasang jadwal').onclick=async()=>{const m=new Date(jam.value).getTime();if(!D.room)return alert('Tekan Simpan dulu.');if(!m)return alert('Isi tanggal dan jam.');
 try{await masuk();await status.set({buka:false,mulai:m});buka=false;lihat();alert('Chat terbuka otomatis pada jadwal itu. "Buka chat" lalu "Tutup chat" membatalkan jadwal.')}catch(e){alert('Gagal: '+(e.code||e.message))}};
el('button','Lihat pesan').onclick=()=>{if(!D.room||stop)return;const P=ref.collection('eksRoom').doc(D.room).collection('pesan');
 stop=P.orderBy('w','desc').limit(30).onSnapshot(z=>{pesan.textContent='';z.docs.slice().reverse().forEach(a=>{const m=a.data(),r=el('div',m.n+': '+m.t+' ',pesan);el('button','Hapus',r).onclick=()=>P.doc(a.id).delete()})},e=>pesan.textContent='Gagal: '+e.code)};
const acak=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
cur=g1;D.wa=D.wa||'Hai [nama]! 🤍\n\nAda kabar bahagia, dan kamu termasuk orang terdekat yang ingin kami ajak merayakannya.\n\nIni undangan khusus untukmu:\n[link]\nPIN: [pin]\n\nPIN ini hanya untukmu, ya. Kami tunggu kehadiranmu!';
kolom('Pesan WhatsApp (bisa diubah). [nama], [link], [pin] terisi otomatis.',D,'wa','textarea');cur.lastChild.lastChild.rows=10;
const daftar=el('div');
const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',pinBaru=()=>Array.from(crypto.getRandomValues(new Uint32Array(6)),n=>A[n%A.length]).join('');
const link=n=>{const x=encodeURIComponent(n).replace(/%20/g,'+');return location.hostname.endsWith('pranproject.my.id')?'https://'+U+'.pranproject.my.id/eksklusif/'+x:location.origin+'/eksklusif.html?u='+U+'&to='+x};
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
let jawab=0,ringkas=()=>{},C={},B={};
const PERAN={'Bridesmaid':'Dampingi pengantin wanita dari persiapan sampai akad.','Groomsmen':'Dampingi pengantin pria dan bantu barisan keluarga.','Penerima tamu':'Sambut tamu dan arahkan ke buku tamu.','Pembawa cincin':'Pegang cincin dan serahkan saat akad.','Dokumentasi':'Abadikan momen lewat foto dan video.'};
cur=g6;const kode=el('input');kode.placeholder='Kode tiket (8 karakter)';kode.maxLength=8;
const tandai=el('button','Check-in'),pindai=el('button','Pindai QR'),kamera=el('video'),hasil=el('p'),hadirList=el('div');kamera.hidden=true;kamera.playsInline=true;kamera.muted=true;kamera.style.width='100%';
const cek=ref.collection('eksAdmin').doc('checkin');
const masukkan=async k=>{k=k.trim().toUpperCase();const t=D.teman.find(t=>t.id&&t.id.slice(0,8).toUpperCase()===k);if(!t)return hasil.textContent='Kode tidak dikenal.';
 if(t.id in C)return hasil.textContent=t.n+' sudah check-in sebelumnya.';
 try{await cek.set({[t.id]:Date.now()},{merge:true});kode.value='';hasil.textContent='✓ '+t.n+' berhasil check-in.'}catch(e){hasil.textContent='Gagal: '+(e.code||e.message)}};
tandai.onclick=()=>masukkan(kode.value);
let aliran;const matikan=()=>{if(aliran)aliran.getTracks().forEach(x=>x.stop());aliran=null;kamera.hidden=true;pindai.textContent='Pindai QR'};
pindai.onclick=async()=>{if(aliran)return matikan();if(!('BarcodeDetector'in window))return hasil.textContent='HP ini belum bisa memindai. Ketik kodenya saja.';
 try{const det=new BarcodeDetector({formats:['qr_code']});aliran=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});kamera.srcObject=aliran;kamera.hidden=false;await kamera.play();pindai.textContent='Tutup kamera';
  const ulang=async()=>{if(!aliran)return;if(!kamera.offsetParent)return matikan();const r=await det.detect(kamera).catch(()=>[]);if(r[0]){matikan();return masukkan(r[0].rawValue)}setTimeout(ulang,300)};ulang()}
 catch(e){matikan();hasil.textContent='Kamera tidak bisa dibuka. Ketik kodenya saja.'}};
cur=g1;
function gambar(){ringkas();daftar.textContent='';el('p',D.teman.length+' dari 20 teman',daftar);D.teman.forEach((t,i)=>{const r=el('div','',daftar);r.style.cssText='border-bottom:1px solid #8886;padding:10px 0';
 el('b',t.n,r);el('div','PIN '+t.pin+(t.id in H?' · '+(H[t.id]?'Hadir':'Tidak hadir'):'')+(t.id in C?' · Sudah check-in':'')+(t.id in B?' · Sudah dibuka':t.kirim?' · Terkirim':' · Belum dikirim'),r);
 const s=el('select','',el('label','Peran (tugas terisi otomatis)',r));['',...Object.keys(PERAN)].forEach(n=>el('option',n||'Pilih peran',s).value=n);s.value=t.peran||'';
 const tg=kolom('Tugas',t,'tugas','input','mis. pegang cincin',r);s.onchange=()=>{t.peran=s.value;if(s.value&&(!t.tugas||Object.values(PERAN).includes(t.tugas)))tg.value=t.tugas=PERAN[s.value]};
 const lain=el('details','',r);el('summary','Pesan pribadi (teks, foto, video)',lain);
 kolom('Pesan untuk '+t.n,t,'pesan','textarea','Ingat waktu kita...',lain);
 const foto=kolom('Link foto kenangan',t,'foto','input','Terisi otomatis setelah upload',lain),file=el('input','',lain),ket=el('div','',lain);file.type='file';file.accept='image/*';
 file.onchange=async()=>{const f=file.files[0],c=(window.CONFIG||{}).cloudinary||{};if(!f)return;ket.textContent='Mengupload...';
  try{const fd=new FormData();fd.append('file',f);fd.append('upload_preset',c.uploadPreset);const j=await(await fetch('https://api.cloudinary.com/v1_1/'+c.cloudName+'/image/upload',{method:'POST',body:fd})).json();
   if(!j.secure_url)throw 0;foto.value=t.foto=j.secure_url.replace('/upload/','/upload/c_limit,w_900,q_auto,f_auto/');ket.textContent='Foto masuk. Tekan Simpan.'}catch(e){ket.textContent='Upload gagal. Coba lagi.'}};
 kolom('Link video (opsional)',t,'video','input','https://...',lain);
 el('button','Kirim WA',r).onclick=()=>{if(!t.id)return alert('Tekan Simpan dulu.');t.kirim=1;window.open('https://wa.me/?text='+encodeURIComponent(D.wa.replace(/\[nama\]/g,()=>t.n).replace(/\[link\]/g,()=>link(t.n)).replace(/\[pin\]/g,()=>t.pin)))};
 el('button','Hapus',r).onclick=()=>{if(confirm('Hapus '+t.n+'?')){D.teman.splice(i,1);gambar()}}})}
const baru=el('input');baru.placeholder='Nama teman';
el('button','Tambah teman').onclick=()=>{const n=baru.value.replace(/[\/|?#]/g,' ').trim().slice(0,40);if(!n)return;if(D.teman.length>=20)return alert('Maksimal 20 teman.');if(D.teman.some(t=>t.n.toLowerCase()===n.toLowerCase()))return alert('Nama sudah ada.');D.teman.push({n,pin:pinBaru(),tugas:''});baru.value='';gambar()};
cur=box;const simpan=el('button','Simpan');simpan.style.cssText='display:block;width:100%;margin-top:14px;font-weight:700;position:sticky;bottom:12px';const info=el('p');
simpan.onclick=async()=>{simpan.disabled=true;info.textContent='Menyimpan...';
 try{await masuk();const b=FB.db.batch();D.room=D.room||acak();
  const isi=D.quiz.filter(q=>q.q.trim()&&Object.values(q.a).every(a=>a.trim()));
  const soal=isi.map(q=>({q:q.q,a:[q.a[0],q.a[1],q.a[2]]}));
  const kunci=[0,1,2,3,4].map(i=>isi[i]?+isi[i].k:9); // 9 = tidak ada soal
  for(const t of D.teman){t.id=await hash(U+'|'+t.n.toLowerCase()+'|'+t.pin);t.p=t.p||acak();b.set(ref.collection('eksKunci').doc(t.id),{k:kunci,hadiah:D.hadiah||''});
   b.set(ref.collection('eks').doc(t.id),{p:t.p,room:D.room,soal,nama:t.n,tugas:t.tugas||'',pesan:t.pesan||'',foto:t.foto||'',video:t.video||'',dress:D.dress||'',rundown:D.rundown||'',acara:D.acara})}
  const kini=D.teman.map(t=>t.id);lama.filter(id=>!kini.includes(id)).forEach(id=>b.delete(ref.collection('eks').doc(id)));
  b.set(ref.collection('eksAdmin').doc('data'),D);await b.commit();lama=kini;info.textContent='Tersimpan. '+(isi.length?'Quiz tampil '+isi.length+' soal.':'Quiz tidak tampil (belum ada soal lengkap).')}
 catch(e){info.textContent='Gagal menyimpan: '+(e.code||e.message)}simpan.disabled=false};
// Tampilan dashboard: angka ringkas + kartu menu
const gaya=document.createElement('style');gaya.textContent=`
.ed{background:var(--card,#fff);box-shadow:0 6px 24px #0000000f}.ed .eg{border:0}.ed .eg>summary{display:none}.ed .eg>.eg{border-bottom:1px solid #8883}.ed .eg>.eg>summary{display:list-item}.ed [hidden]{display:none!important}
.ed input,.ed textarea,.ed select{border-radius:12px;padding:12px;border:1px solid var(--line,#ddd);font:inherit;width:100%;box-sizing:border-box}
.ed button{border-radius:12px;min-height:44px;padding:10px 16px;margin:8px 8px 0 0}
.es{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}.es div{background:var(--pri,#2f5d50);color:var(--on,#fff);border-radius:14px;padding:12px 4px;text-align:center;font-size:.8rem}.es b{display:block;font-size:1.6rem}
.em{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ed .em button{margin:0;min-height:104px;text-align:left;background:var(--card,#fff);color:var(--ink,#222);border:1px solid var(--line,#ddd);font-weight:700}.em span{display:block;font-size:1.7rem}.em small{display:block;font-weight:400;opacity:.7}`;
document.head.appendChild(gaya);box.className='ed';
const G=[g1,g2,g3,g4,g5,g6,g7],angka=el('div','',box);angka.className='es';
const menu=el('div','',box);menu.className='em';
const balik=el('button','‹ Menu',box),judul=el('h3','',box);
const buka1=i=>{G.forEach((g,n)=>{g.hidden=n!==i;g.open=n===i});menu.hidden=angka.hidden=i>=0;if(i===6)lihatAlbum();balik.hidden=judul.hidden=i<0;judul.textContent=i<0?'':G[i].querySelector('summary').textContent.slice(3)};
[['👥','Teman','Nama, tugas, kirim WA'],['👗','Dress code','Pakaian dan jadwal'],['🍽️','Acara khusus','Waktu dan tempat'],['🏆','Mini quiz','Soal dan skor'],['💬','Live chat','Buka atau tutup'],['🎟️','Check-in','Pindai tiket QR'],['📷','Album','Foto dari teman']].forEach(([ik,n,k],i)=>{const b=el('button','',menu);b.type='button';el('span',ik,b);el('b',n,b);el('small',k,b);b.onclick=()=>buka1(i)});
balik.onclick=()=>buka1(-1);
[angka,menu,balik,judul,...G,info.previousSibling,info].forEach(e=>box.appendChild(e));
box.querySelector(':scope>p').textContent='Pilih menu, isi, lalu tekan Simpan.';
ringkas=()=>{angka.textContent='';[[D.teman.length+'/20','Teman'],[Object.values(H).filter(Boolean).length,'Hadir'],[jawab,'Ikut quiz']].forEach(([v,l])=>{const d=el('div','',angka);el('b',String(v),d);el('span',l,d)})};
buka1(-1);
(document.getElementById('vP')||document.body).prepend(box);gambar();
ref.collection('eksSkor').onSnapshot(z=>{if(!z.docs.length)return;jawab=z.docs.length;ringkas();skor.textContent='';z.docs.map(a=>a.data()).sort((a,b)=>b.s-a.s).forEach(a=>el('div',a.n+': '+a.s,skor))},()=>{});
let album;
const lihatAlbum=()=>{if(!D.room||album)return;const A=ref.collection('eksAlbum').doc(D.room).collection('foto'),isi=el('div','',g7);
 album=A.onSnapshot(z=>{isi.textContent='';if(!z.docs.length)el('p','Belum ada foto.',isi);z.docs.forEach(d=>{const r=el('div','',isi),i=el('img','',r);i.src=d.data().s;i.style.cssText='width:100%;border-radius:10px';el('small',d.data().n,r);el('button','Hapus',r).onclick=()=>A.doc(d.id).delete()})},e=>el('p','Gagal: '+e.code,isi))};
ref.collection('eksBuka').onSnapshot(z=>{B={};z.docs.forEach(d=>B[d.id]=1);gambar()},()=>{});
cek.onSnapshot(x=>{C=x.data()||{};gambar();hadirList.textContent='';el('p','Sudah datang: '+D.teman.filter(t=>t.id in C).length,hadirList);D.teman.filter(t=>t.id in C).forEach(t=>el('div','✓ '+t.n,hadirList))},()=>{});
ref.collection('eksHadir').onSnapshot(z=>{H={};z.docs.forEach(d=>H[d.id]=d.data().h);gambar()},()=>{});
})();
