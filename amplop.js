// Undangan eksklusif: amplop rahasia, pesan pribadi, dan tiket QR
(()=>{
const el=(t,c,p,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;p.appendChild(e);return e};
const aman=u=>/^https:\/\/[^\s"'<>]+$/.test(u||'');
const css=document.createElement('style');css.textContent=`
.am{position:fixed;inset:0;z-index:100002;overflow:auto;display:flex;flex-direction:column;align-items:center;padding:24px 18px;box-sizing:border-box;background:var(--bg,#14211d);color:var(--ink,#f3ead7);text-align:center}
.am>*{flex:none}.am>:first-child{margin-top:auto}.am>:last-child{margin-bottom:auto}
.am-env{position:relative;width:min(300px,82vw);aspect-ratio:3/2;margin:22px 0;padding:0;border:1px solid var(--ac,#e3c27a);border-radius:10px;background:var(--bg2,#1d2f29);box-shadow:0 18px 40px #0006;perspective:700px;cursor:pointer}
.am-env i{position:absolute;left:0;top:0;width:100%;height:58%;background:var(--ac,#e3c27a);opacity:.35;clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .7s .3s}
.am-env b{position:absolute;left:50%;top:58%;translate:-50% -50%;width:70px;height:70px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#b8323a,#6e0f17);color:#fbe9c0;font:700 20px Georgia,serif;box-shadow:0 4px 10px #0008;transition:transform .5s,opacity .5s}
.am-env.buka i{transform:rotateX(180deg)}.am-env.buka b{transform:scale(1.6);opacity:0}
.am-surat{width:100%;max-width:360px;padding:22px 18px;box-sizing:border-box;border:1px solid var(--ac,#e3c27a);border-radius:16px;animation:am 1s both}
.am-surat img{width:100%;border-radius:12px;margin-bottom:12px}.am-surat p{white-space:pre-line;overflow-wrap:anywhere}
.am h2{color:var(--ac,#e3c27a);margin:0;overflow-wrap:anywhere}
.am-btn{font:700 1rem system-ui,sans-serif;width:auto;margin-top:16px;padding:12px 24px;border-radius:99px;border:1px solid var(--ac,#e3c27a);background:var(--ac,#e3c27a);color:var(--on,#14211d);cursor:pointer}
.am-qr{background:#fff;padding:12px;width:max-content;margin:10px auto;border-radius:10px}
@keyframes am{from{opacity:0;transform:translateY(40px)}}
@media(prefers-reduced-motion:reduce){.am *{animation:none!important;transition:none!important}}`;
document.head.appendChild(css);
window.pesanPribadi=(d,p)=>{
 if(aman(d.foto)){const i=el('img','',p);i.src=d.foto;i.alt='Foto kenangan';i.style.cssText='max-width:100%;border-radius:12px'}
 if(d.pesan){const t=el('p','',p,d.pesan);t.style.whiteSpace='pre-line'}
 if(aman(d.video)){const a=el('a','',p,'▶ Putar video untukmu');a.href=d.video;a.target='_blank';a.rel='noopener';a.style.cssText='display:block;color:var(--ac,#e3c27a)'}};
window.amplopRahasia=(d,nama,inisial,lanjut)=>{
 const l=el('div','am',document.body);
 el('p','',l,'Ada surat rahasia untuk');el('h2','',l,d.nama||nama);
 const env=el('button','am-env',l);env.type='button';env.setAttribute('aria-label','Buka amplop');el('i','',env);el('b','',env,inisial||'★');
 const petunjuk=el('p','',l,'Ketuk segel untuk membuka');
 env.onclick=()=>{env.onclick=null;env.classList.add('buka');setTimeout(()=>{env.remove();petunjuk.remove();
  const s=el('div','am-surat',l);window.pesanPribadi(d,s);if(!s.childNodes.length)el('p','',s,'Kamu termasuk orang terdekat yang kami undang secara khusus.');
  const b=el('button','am-btn',l,'Buka undangan');b.type='button';b.onclick=()=>{l.remove();lanjut&&lanjut()}},1100)}};
const muatQR=()=>window.QRCode?Promise.resolve():new Promise((ok,gagal)=>{const s=el('script','',document.head);s.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';s.onload=ok;s.onerror=()=>{s.remove();gagal()}});
window.tiketQR=(p,id)=>{const kode=id.slice(0,8).toUpperCase(),q=el('div','am-qr',p);
 el('div','',p,'Kode: '+kode);el('div','',p,'Tunjukkan di lokasi acara. Screenshot agar mudah dibuka.');
 muatQR().then(()=>new QRCode(q,{text:kode,width:180,height:180})).catch(()=>q.remove())};
})();
// Album rahasia: hanya pemegang PIN yang tahu alamat ruangnya
window.albumRahasia=(p,ref,room,nama)=>{
 const tambah=(t,x)=>{const e=document.createElement(t);if(x)e.textContent=x;p.appendChild(e);return e};
 const C=ref.collection('eksAlbum').doc(room).collection('foto');
 tambah('div','Unggah foto kenangan bersama pengantin.');const f=tambah('input'),ket=tambah('div'),g=tambah('div');f.type='file';f.accept='image/*';
 g.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px';
 const muat=()=>C.orderBy('w','desc').limit(30).get().then(z=>{g.textContent='';z.docs.forEach(d=>{const v=d.data();if(!/^https:\/\/res\.cloudinary\.com\//.test(v.s))return;const i=document.createElement('img');i.src=v.s;i.alt='Dari '+v.n;i.loading='lazy';i.style.cssText='width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px';g.appendChild(i)})}).catch(()=>ket.textContent='Album belum bisa dimuat.');
 f.onchange=async()=>{const file=f.files[0],c=(window.CONFIG||{}).cloudinary||{};if(!file)return;ket.textContent='Mengupload...';
  try{const d=new FormData();d.append('file',file);d.append('upload_preset',c.uploadPreset);const j=await(await fetch('https://api.cloudinary.com/v1_1/'+c.cloudName+'/image/upload',{method:'POST',body:d})).json();if(!j.secure_url)throw 0;
   await C.add({n:String(nama).slice(0,60),s:j.secure_url.replace('/upload/','/upload/c_limit,w_900,q_auto,f_auto/'),w:Date.now()});ket.textContent='Foto masuk.';muat()}catch(e){ket.textContent='Gagal. Coba lagi.'}f.value=''};
 muat()};
window.tandaiBuka=(ref,id)=>ref.collection('eksBuka').doc(id).set({w:Date.now()}).catch(()=>{});
