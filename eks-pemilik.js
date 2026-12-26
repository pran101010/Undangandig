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
const g1=grup('1. Daftar teman','Langkah: tulis nama → Tambah teman → Simpan → Kirim WA. Tiap teman mendapat PIN sendiri.'),g2=grup('2. Dress code dan jadwal','Hanya dilihat teman di undangan eksklusif. Boleh dikosongkan.'),g3=grup('3. Acara khusus teman','Acara tambahan untuk teman, mereka bisa menjawab Hadir atau Tidak hadir.'),g4=grup('4. Mini quiz','Isi pertanyaan, 3 pilihan, dan jawaban benar. Tiap teman hanya bisa menjawab sekali.'),g5=grup('5. Live chat','Teman baru bisa mengirim pesan setelah Anda menekan Buka chat.');g1.open=true;
cur=g2;
kolom('Dress code',D,'dress','textarea');kolom('Rundown hari H (urutan acara teman)',D,'rundown','textarea','06.00 Kumpul di rumah\n08.00 Dampingi akad');
cur=g3;[['Nama acara','nama'],['Hari dan jam','waktu'],['Tempat','tempat'],['Link Google Maps','peta']].forEach(([l,k])=>kolom(l,D.acara,k));
cur=g4;D.quiz=D.quiz||[];
for(let i=0;i<5;i++){const q=D.quiz[i]=D.quiz[i]||{q:'',a:['','',''],k:'0'};cur=grup('Soal '+(i+1),'',g4);kolom('Pertanyaan',q,'q');[0,1,2].forEach(n=>kolom('Pilihan '+'ABC'[n],q.a,n));
 const s=el('select','',el('label','Jawaban benar '));'ABC'.split('').forEach((h,n)=>el('option',h,s).value=n);s.value=q.k;s.onchange=()=>q.k=s.value}
cur=g4;kolom('Pesan hadiah jika benar semua',D,'hadiah','textarea','Kamu dapat souvenir spesial!');
el('h3','Papan skor');const skor=el('div','Belum ada jawaban.');
cur=g5;const sakelar=el('button','Buka chat'),pesan=el('div');let buka=false,stop;
const status=ref.collection('eksStatus').doc('chat'),lihat=()=>{sakelar.textContent=buka?'Tutup chat':'Buka chat'};
status.get().then(x=>{buka=!!(x.data()||{}).buka;lihat()}).catch(()=>{});
sakelar.onclick=async()=>{if(!D.room)return alert('Tekan Simpan dulu.');try{await masuk();await status.set({buka:!buka});buka=!buka;lihat()}catch(e){alert('Gagal: '+(e.code||e.message))}};
el('button','Lihat pesan').onclick=()=>{if(!D.room||stop)return;const P=ref.collection('eksRoom').doc(D.room).collection('pesan');
 stop=P.orderBy('w','desc').limit(30).onSnapshot(z=>{pesan.textContent='';z.docs.slice().reverse().forEach(a=>{const m=a.data(),r=el('div',m.n+': '+m.t+' ',pesan);el('button','Hapus',r).onclick=()=>P.doc(a.id).delete()})},e=>pesan.textContent='Gagal: '+e.code)};
// Layar live chat penuh untuk pemilik acara (link: alamat halaman pemilik + #chat)
const layarChat=()=>{if(!D.room)return alert('Tekan Simpan dulu, lalu buka lagi.');if(document.getElementById('lc'))return;
 const l=el('div','',document.body);l.id='lc';l.style.cssText='position:fixed;inset:0;z-index:100000;background:#f6f4ef;color:#222;display:flex;flex-direction:column;padding:14px;gap:10px;box-sizing:border-box';
 const tb='font:inherit;font-weight:700;padding:11px 14px;border-radius:12px;border:0;background:#2f5d50;color:#fff';
 const atas=el('div','',l);atas.style.cssText='display:flex;gap:8px;align-items:center';el('b','Live chat teman',atas).style.flex='1';
 const sk=el('button','...',atas),x=el('button','Tutup layar',atas),list=el('div','Memuat pesan...',l);list.style.cssText='flex:1;overflow:auto';
 const bw=el('div','',l);bw.style.cssText='display:flex;gap:8px';const i=el('input','',bw),k=el('button','Kirim',bw);i.maxLength=200;i.placeholder='Balas sebagai Pengantin';i.style.cssText='flex:1;min-width:0;font:inherit;padding:12px;border-radius:12px;border:1px solid #ccc';sk.style.cssText=x.style.cssText=k.style.cssText=tb;
 const st=ref.collection('eksStatus').doc('chat'),P=ref.collection('eksRoom').doc(D.room).collection('pesan');let on=false;
 const s1=st.onSnapshot(z=>{on=!!(z.data()||{}).buka;sk.textContent=on?'Tutup chat':'Buka chat';buka=on;lihat()},()=>{});
 sk.onclick=()=>st.set({buka:!on}).catch(e=>alert('Gagal: '+(e.code||e.message)));
 const s2=P.orderBy('w','desc').limit(50).onSnapshot(z=>{list.textContent=z.docs.length?'':'Belum ada pesan.';z.docs.slice().reverse().forEach(a=>{const m=a.data(),r=el('div','',list);r.style.cssText='background:#fff;border-radius:12px;padding:8px 12px;margin-bottom:8px;overflow-wrap:anywhere';el('b',m.n,r);el('div',m.t,r);const h=el('button','Hapus',r);h.style.cssText='font-size:.75rem;border:0;background:none;color:#a33;padding:4px 0';h.onclick=()=>P.doc(a.id).delete()});list.scrollTop=list.scrollHeight},e=>list.textContent='Gagal memuat: '+e.code);
 k.onclick=()=>{const t=i.value.trim();if(!t)return;if(!on)return alert('Buka chat dulu.');i.value='';P.add({n:'Pengantin',t,w:Date.now()}).catch(e=>{i.value=t;alert('Gagal: '+e.code)})};
 x.onclick=()=>{s1();s2();l.remove()}};
el('button','Buka layar chat',g5).onclick=layarChat;
el('button','Salin link live chat',g5).onclick=()=>{const u=location.href.split('#')[0]+'#chat';navigator.clipboard.writeText(u).then(()=>alert('Link tersalin. Link ini khusus pemilik acara, jangan dibagikan ke tamu.'),()=>prompt('Salin link ini',u))};
const acak=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
cur=g1;
const WA={'Teman dekat':'Hai [nama]! 🤍\n\nAkhirnya hari yang kami tunggu datang juga, dan rasanya belum lengkap tanpa kamu.\n\nKamu bukan sekadar tamu. Kamu bagian dari cerita kami, jadi kami siapkan undangan khusus buat kamu:\n[link]\nPIN rahasiamu: [pin]\n\nJangan dibagikan, ya. Sampai ketemu di hari bahagia kami! ✨',
'Formal':'Kepada Yth. [nama],\n\nDengan penuh hormat dan rasa syukur, kami mengundang Anda untuk hadir dan menjadi bagian dari hari bahagia pernikahan kami.\n\nSebagai tamu istimewa, kami menyiapkan undangan khusus untuk Anda:\n[link]\nPIN: [pin]\n\nPIN ini bersifat pribadi, mohon tidak dibagikan. Kehadiran dan doa restu Anda merupakan kehormatan bagi kami.\n\nHormat kami.'};
if(!D.wa||D.wa==='Hai [nama]! 🤍\n\nAda kabar bahagia, dan kamu termasuk orang terdekat yang ingin kami ajak merayakannya.\n\nIni undangan khusus untukmu:\n[link]\nPIN: [pin]\n\nPIN ini hanya untukmu, ya. Kami tunggu kehadiranmu!')D.wa=WA['Teman dekat'];
el('p','Pilih gaya pesan:');Object.keys(WA).forEach(n=>{el('button',n).onclick=()=>{if(!Object.values(WA).includes(D.wa)&&!confirm('Ganti pesan yang sudah diubah dengan gaya '+n+'?'))return;D.wa=WA[n];waIsi.value=D.wa}});
const waIsi=kolom('Pesan WhatsApp (bisa diubah). [nama], [link], [pin] terisi otomatis.',D,'wa','textarea');waIsi.rows=10;
const daftar=el('div');
const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',pinBaru=()=>Array.from(crypto.getRandomValues(new Uint32Array(6)),n=>A[n%A.length]).join('');
const link=n=>{const x=encodeURIComponent(n).replace(/%20/g,'+');return location.hostname.endsWith('pranproject.my.id')?'https://'+U+'.pranproject.my.id/eksklusif/'+x:location.origin+'/eksklusif.html?u='+U+'&to='+x};
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
let jawab=0,ringkas=()=>{};
function gambar(){ringkas();daftar.textContent='';el('p',D.teman.length+' dari 20 teman',daftar);D.teman.forEach((t,i)=>{const r=el('div','',daftar);r.style.cssText='border-bottom:1px solid #8886;padding:10px 0';
 el('b',t.n,r);el('div','PIN '+t.pin+(t.id in H?' · '+(H[t.id]?'Hadir':'Tidak hadir'):''),r);kolom('Tugas',t,'tugas','input','mis. pegang cincin',r);
 el('button','Kirim WA',r).onclick=()=>{if(!t.id)return alert('Tekan Simpan dulu.');window.open('https://wa.me/?text='+encodeURIComponent(D.wa.replace(/\[nama\]/g,()=>t.n).replace(/\[link\]/g,()=>link(t.n)).replace(/\[pin\]/g,()=>t.pin)))};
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
   b.set(ref.collection('eks').doc(t.id),{p:t.p,room:D.room,soal,nama:t.n,tugas:t.tugas||'',dress:D.dress||'',rundown:D.rundown||'',acara:D.acara})}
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
const G=[g1,g2,g3,g4,g5],angka=el('div','',box);angka.className='es';
const menu=el('div','',box);menu.className='em';
const balik=el('button','‹ Menu',box),judul=el('h3','',box);
const buka1=i=>{G.forEach((g,n)=>{g.hidden=n!==i;g.open=n===i});menu.hidden=angka.hidden=i>=0;balik.hidden=judul.hidden=i<0;judul.textContent=i<0?'':G[i].querySelector('summary').textContent.slice(3)};
[['👥','Teman','Nama, tugas, kirim WA'],['👗','Dress code','Pakaian dan jadwal'],['🍽️','Acara khusus','Waktu dan tempat'],['🏆','Mini quiz','Soal dan skor'],['💬','Live chat','Buka atau tutup']].forEach(([ik,n,k],i)=>{const b=el('button','',menu);b.type='button';el('span',ik,b);el('b',n,b);el('small',k,b);b.onclick=()=>buka1(i)});
balik.onclick=()=>buka1(-1);
[angka,menu,balik,judul,...G,info.previousSibling,info].forEach(e=>box.appendChild(e));
box.querySelector(':scope>p').textContent='Pilih menu, isi, lalu tekan Simpan.';
ringkas=()=>{angka.textContent='';[[D.teman.length+'/20','Teman'],[Object.values(H).filter(Boolean).length,'Hadir'],[jawab,'Ikut quiz']].forEach(([v,l])=>{const d=el('div','',angka);el('b',String(v),d);el('span',l,d)})};
buka1(-1);
(document.getElementById('vP')||document.body).prepend(box);gambar();
if(location.hash==='#chat')layarChat();
ref.collection('eksSkor').onSnapshot(z=>{if(!z.docs.length)return;jawab=z.docs.length;ringkas();skor.textContent='';z.docs.map(a=>a.data()).sort((a,b)=>b.s-a.s).forEach(a=>el('div',a.n+': '+a.s,skor))},()=>{});
ref.collection('eksHadir').onSnapshot(z=>{H={};z.docs.forEach(d=>H[d.id]=d.data().h);gambar()},()=>{});
})();
