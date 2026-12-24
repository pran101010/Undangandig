// Menu Eksklusif di halaman pemilik acara
(async()=>{
if(!CLOUD)return;
const ref=FB.db.collection('undangan').doc(U);
let D;try{const u=await ref.get();if(!((u.data()||{}).inv||{}).eks)return;await masuk();D=(await ref.collection('eksAdmin').doc('data').get()).data()||{}}catch(e){console.error(e);return}
D.teman=D.teman||[];D.acara=D.acara||{};let lama=D.teman.map(t=>t.id).filter(Boolean),H={};
const box=document.createElement('details');box.style.cssText='margin:12px 0;padding:14px;border:2px solid #b8933f;border-radius:14px';
const el=(t,x,p=box)=>{const e=document.createElement(t);if(x)e.textContent=x;p.appendChild(e);return e};
const kolom=(label,o,k,tag='input',ph='',p=box)=>{const l=el('label',label,p);l.style.cssText='display:block;margin-top:10px';const i=el(tag,'',l);i.style.cssText='width:100%;box-sizing:border-box';i.value=o[k]||'';i.placeholder=ph;if(tag==='textarea')i.rows=4;i.oninput=()=>o[k]=i.value;return i};
el('summary','Eksklusif teman dekat').style.fontWeight='700';
kolom('Dress code',D,'dress','textarea');kolom('Rundown hari H (urutan acara teman)',D,'rundown','textarea','06.00 Kumpul di rumah\n08.00 Dampingi akad');
el('h3','Acara khusus');[['Nama acara','nama'],['Hari dan jam','waktu'],['Tempat','tempat'],['Link Google Maps','peta']].forEach(([l,k])=>kolom(l,D.acara,k));
el('h3','Mini quiz (isi 5 soal)');D.quiz=D.quiz||[];
for(let i=0;i<5;i++){const q=D.quiz[i]=D.quiz[i]||{q:'',a:['','',''],k:'0'};kolom('Soal '+(i+1),q,'q');[0,1,2].forEach(n=>kolom('Pilihan '+'ABC'[n],q.a,n));
 const s=el('select','',el('label','Jawaban benar '));'ABC'.split('').forEach((h,n)=>el('option',h,s).value=n);s.value=q.k;s.onchange=()=>q.k=s.value}
kolom('Pesan hadiah jika benar semua',D,'hadiah','textarea','Kamu dapat souvenir spesial!');
el('h3','Papan skor');const skor=el('div','Belum ada jawaban.');
el('h3','Live chat');const sakelar=el('button','Buka chat'),pesan=el('div');let buka=false,stop;
const status=ref.collection('eksStatus').doc('chat'),lihat=()=>{sakelar.textContent=buka?'Tutup chat':'Buka chat'};
status.get().then(x=>{buka=!!(x.data()||{}).buka;lihat()}).catch(()=>{});
sakelar.onclick=async()=>{if(!D.room)return alert('Tekan Simpan eksklusif dulu.');try{await masuk();await status.set({buka:!buka});buka=!buka;lihat()}catch(e){alert('Gagal: '+(e.code||e.message))}};
el('button','Lihat pesan').onclick=()=>{if(!D.room||stop)return;const P=ref.collection('eksRoom').doc(D.room).collection('pesan');
 stop=P.orderBy('w','desc').limit(30).onSnapshot(z=>{pesan.textContent='';z.docs.slice().reverse().forEach(a=>{const m=a.data(),r=el('div',m.n+': '+m.t+' ',pesan);el('button','Hapus',r).onclick=()=>P.doc(a.id).delete()})},e=>pesan.textContent='Gagal: '+e.code)};
const acak=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
el('h3','Teman, tugas, dan PIN');const daftar=el('div');
const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',pinBaru=()=>Array.from(crypto.getRandomValues(new Uint32Array(6)),n=>A[n%A.length]).join('');
const link=n=>{const x=encodeURIComponent(n).replace(/%20/g,'+');return location.hostname.endsWith('pranproject.my.id')?'https://'+U+'.pranproject.my.id/eksklusif/'+x:location.origin+'/eksklusif.html?u='+U+'&to='+x};
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
function gambar(){daftar.textContent='';el('p',D.teman.length+' dari 20 teman',daftar);D.teman.forEach((t,i)=>{const r=el('div','',daftar);r.style.cssText='border-bottom:1px solid #8886;padding:10px 0';
 el('b',t.n,r);el('div','PIN '+t.pin+(t.id in H?' · '+(H[t.id]?'Hadir':'Tidak hadir'):''),r);kolom('Tugas',t,'tugas','input','mis. pegang cincin',r);
 el('button','Kirim WA',r).onclick=()=>{if(!t.id)return alert('Tekan Simpan eksklusif dulu.');window.open('https://wa.me/?text='+encodeURIComponent('Hai '+t.n+', ini undangan khusus untukmu:\n'+link(t.n)+'\nPIN: '+t.pin))};
 el('button','Hapus',r).onclick=()=>{if(confirm('Hapus '+t.n+'?')){D.teman.splice(i,1);gambar()}}})}
const baru=el('input');baru.placeholder='Nama teman';
el('button','Tambah teman').onclick=()=>{const n=baru.value.replace(/[\/|?#]/g,' ').trim().slice(0,40);if(!n)return;if(D.teman.length>=20)return alert('Maksimal 20 teman.');if(D.teman.some(t=>t.n.toLowerCase()===n.toLowerCase()))return alert('Nama sudah ada.');D.teman.push({n,pin:pinBaru(),tugas:''});baru.value='';gambar()};
const simpan=el('button','Simpan eksklusif');simpan.style.cssText='display:block;width:100%;margin-top:14px;font-weight:700';const info=el('p');
simpan.onclick=async()=>{simpan.disabled=true;info.textContent='Menyimpan...';
 try{await masuk();const b=FB.db.batch();D.room=D.room||acak();
  const lengkap=D.quiz.every(q=>q.q.trim()&&Object.values(q.a).every(a=>a.trim()));
  const soal=lengkap?D.quiz.map(q=>({q:q.q,a:[q.a[0],q.a[1],q.a[2]]})):[];
  for(const t of D.teman){t.id=await hash(U+'|'+t.n.toLowerCase()+'|'+t.pin);t.p=t.p||acak();b.set(ref.collection('eksKunci').doc(t.id),{k:D.quiz.map(q=>+q.k),hadiah:D.hadiah||''});
   b.set(ref.collection('eks').doc(t.id),{p:t.p,room:D.room,soal,nama:t.n,tugas:t.tugas||'',dress:D.dress||'',rundown:D.rundown||'',acara:D.acara})}
  const kini=D.teman.map(t=>t.id);lama.filter(id=>!kini.includes(id)).forEach(id=>b.delete(ref.collection('eks').doc(id)));
  b.set(ref.collection('eksAdmin').doc('data'),D);await b.commit();lama=kini;info.textContent=lengkap?'Tersimpan.':'Tersimpan. Quiz belum tampil karena 5 soal belum lengkap.'}
 catch(e){info.textContent='Gagal menyimpan: '+(e.code||e.message)}simpan.disabled=false};
(document.getElementById('vT')||document.body).before(box);gambar();
ref.collection('eksSkor').onSnapshot(z=>{if(!z.docs.length)return;skor.textContent='';z.docs.map(a=>a.data()).sort((a,b)=>b.s-a.s).forEach(a=>el('div',a.n+': '+a.s,skor))},()=>{});
ref.collection('eksHadir').onSnapshot(z=>{H={};z.docs.forEach(d=>H[d.id]=d.data().h);gambar()},()=>{});
})();
