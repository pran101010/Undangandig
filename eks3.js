// Halaman teman: mini quiz, papan skor, live chat
window.tahap3=(d,ref,id)=>{
const C=n=>ref.collection(n);
const bag=j=>{const s=el('section');el('h2',j,s);return s};
if((d.soal||[]).length===5&&d.p){const s=bag('Mini quiz (sekali jawab)'),isi=el('div','',s),papan=el('div','',s);
 const hasil=async()=>{const k=(await C('eksKunci').doc(id).get()).data(),j=JSON.parse(localStorage.getItem('jawab-'+d.p)||'null'),sk=C('eksSkor').doc(d.p);
  let x=(await sk.get()).data();
  if(!x&&!j){isi.textContent='Jawaban sudah terkirim.';return}
  if(!x){const benar=j.filter((v,i)=>v===k.k[i]).length;x={n:d.nama,s:benar};await sk.set(x)}
  isi.textContent='';el('p','Skor kamu: '+x.s+' dari 5',isi);if(x.s===5&&k.hadiah)el('p',k.hadiah,isi);
  const z=await C('eksSkor').get();papan.textContent='Papan skor';z.docs.map(a=>a.data()).sort((a,b)=>b.s-a.s).forEach(a=>el('div',a.n+': '+a.s,papan))};
 // jawaban disimpan sekali; kunci baru bisa dibaca setelahnya
 C('eksKunci').doc(id).get().then(hasil).catch(()=>{const J=[];d.soal.forEach((q,i)=>{el('p',(i+1)+'. '+q.q,isi);q.a.forEach((a,n)=>{const b=el('button',a,isi);b.className='g';b.dataset.i=i;b.onclick=()=>{J[i]=n;isi.querySelectorAll('[data-i="'+i+'"]').forEach(y=>y.className=y===b?'':'g')}})});
  const k=el('button','Kirim jawaban',isi);k.onclick=async()=>{if(J.filter(v=>v!==undefined).length<5)return alert('Jawab semua soal dulu.');k.disabled=true;
   try{await C('eksJawab').doc(d.p).set({x:id,j:J});localStorage.setItem('jawab-'+d.p,JSON.stringify(J));await hasil()}catch(e){k.disabled=false;alert('Gagal mengirim. Kalau sudah pernah menjawab, muat ulang halaman.')}}})}
if(d.room){const s=bag('Live chat'),tombol=el('button','Buka chat',s),kotak=el('div','',s);let stop,jeda=0;
 const tutup=()=>{if(stop)stop();stop=null;kotak.textContent='';tombol.textContent='Buka chat'};
 tombol.onclick=async()=>{if(stop)return tutup();
  const st=(await C('eksStatus').doc('chat').get()).data();if(!st||!st.buka){kotak.textContent='Chat belum dibuka oleh pemilik acara.';return}
  kotak.textContent='';tombol.textContent='Tutup chat';const list=el('div','',kotak),i=el('input','',kotak);i.maxLength=200;i.placeholder='Tulis pesan';
  const P=C('eksRoom').doc(d.room).collection('pesan'),k=el('button','Kirim',kotak);
  k.onclick=()=>{const t=i.value.trim();if(!t||Date.now()-jeda<3000)return;jeda=Date.now();i.value='';P.add({n:d.nama,t,w:Date.now()}).catch(()=>{i.value=t;alert('Gagal. Chat mungkin sudah ditutup.')})};
  stop=P.orderBy('w','desc').limit(30).onSnapshot(z=>{list.textContent='';z.docs.slice().reverse().forEach(a=>{const m=a.data();el('div',m.n+': '+m.t,list)})},()=>{tutup();kotak.textContent='Chat sudah ditutup.'})};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)tutup()})}
};
