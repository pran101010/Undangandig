// Halaman teman: mini quiz, papan skor, foto spesial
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
if(/^https:\/\/res\.cloudinary\.com\/[^\s"']+$/.test(d.foto||'')){const s=bag('Foto spesial');if(d.kata)E('p',d.kata,s);
 const i=E('img','',s);i.src=d.foto.replace('/upload/','/upload/f_auto,q_auto,c_limit,w_900/');i.alt='Foto spesial untuk '+(d.nama||'kamu');i.style.cssText='display:block;width:100%;height:auto;border-radius:14px'}
};
