// Halaman teman: mini quiz, papan skor, live chat
window.tahap3=(d,ref,id,buatEl)=>{
const E=buatEl||el;
const C=n=>ref.collection(n);
const bag=j=>{const s=E('div');s.className='card';E('h3',j,s);return s};
if((d.soal||[]).length&&d.p){const s=bag('Mini quiz (sekali jawab)'),isi=E('div','',s),papan=E('div','',s);
 const hasil=async()=>{const k=(await C('eksKunci').doc(id).get()).data(),j=JSON.parse(localStorage.getItem('jawab-'+d.p)||'null'),sk=C('eksSkor').doc(d.p);
  let x=(await sk.get()).data();
  if(!x&&!j){isi.textContent='Jawaban sudah terkirim.';return}
  if(!x){const benar=j.filter((v,i)=>v===k.k[i]).length;x={n:d.nama,s:benar};await sk.set(x)}
  isi.textContent='';E('p','Skor kamu: '+x.s+' dari '+d.soal.length,isi);if(x.s===d.soal.length&&k.hadiah)E('p',k.hadiah,isi);
  const z=await C('eksSkor').get();papan.textContent='Papan skor';z.docs.map(a=>a.data()).sort((a,b)=>b.s-a.s).forEach(a=>E('div',a.n+': '+a.s,papan))};
 // jawaban disimpan sekali; kunci baru bisa dibaca setelahnya
 C('eksKunci').doc(id).get().then(hasil).catch(()=>{const J=[];d.soal.forEach((q,i)=>{E('p',(i+1)+'. '+q.q,isi);q.a.forEach((a,n)=>{const b=E('button',a,isi);b.className='g';b.dataset.i=i;b.onclick=()=>{J[i]=n;isi.querySelectorAll('[data-i="'+i+'"]').forEach(y=>y.className=y===b?'':'g')}})});
  const k=E('button','Kirim jawaban',isi);k.onclick=async()=>{if(J.filter(v=>v!==undefined).length<d.soal.length)return alert('Jawab semua soal dulu.');k.disabled=true;const P=[0,1,2,3,4].map(i=>J[i]||0);
   try{await C('eksJawab').doc(d.p).set({x:id,j:P});localStorage.setItem('jawab-'+d.p,JSON.stringify(P));await hasil()}catch(e){k.disabled=false;alert('Gagal mengirim. Kalau sudah pernah menjawab, muat ulang halaman.')}}})}
if(d.room){const s=bag('Live chat'),tombol=E('button','Buka chat',s),kotak=E('div','',s);let stop,jeda=0;
 const tutup=()=>{if(stop)stop();stop=null;kotak.textContent='';tombol.textContent='Buka chat'};
 tombol.onclick=async()=>{if(stop)return tutup();
  const st=(await C('eksStatus').doc('chat').get()).data();if(!st||!(st.buka||st.mulai<=Date.now())){kotak.textContent='Chat belum dibuka oleh pemilik acara.';return}
  kotak.textContent='';tombol.textContent='Tutup chat';const list=E('div','',kotak),i=E('input','',kotak);i.maxLength=200;i.placeholder='Tulis pesan';
  const P=C('eksRoom').doc(d.room).collection('pesan'),k=E('button','Kirim',kotak);
  k.onclick=()=>{const t=i.value.trim();if(!t||Date.now()-jeda<3000)return;jeda=Date.now();i.value='';P.add({n:d.nama,t,w:Date.now()}).catch(()=>{i.value=t;alert('Gagal. Chat mungkin sudah ditutup.')})};
  stop=P.orderBy('w','desc').limit(30).onSnapshot(z=>{list.textContent='';z.docs.slice().reverse().forEach(a=>{const m=a.data();E('div',m.n+': '+m.t,list)})},()=>{tutup();kotak.textContent='Chat sudah ditutup.'})};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)tutup()})}
};
