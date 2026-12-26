// Tambahan panel master: pesanan masuk, draf otomatis, daftar periksa, paket gaya, link demo
(()=>{
const tombol=(t,fn)=>{const b=document.createElement('button');b.type='button';b.className='ghost';b.textContent=t;b.style.margin='0 8px 8px 0';b.onclick=fn;return b};
const salin=t=>{copy(t);toast('Link disalin')};
// Pesanan dari formulir.html
const kotak=document.createElement('div');
const isiForm=(id,v)=>{open_(-1);$('dpT').value=v.d;$('dpI').click();let F={};try{F=JSON.parse(v.f)}catch(e){}
 if(TH[F.tema]){theme=F.tema;themes()}
 ['cover','foto1','foto2','galeri','qris'].forEach(k=>{const e=$('f_'+k);if(e&&/^https:\/\/res\.cloudinary\.com\//.test(F[k]||'')){e.value=F[k];e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}});pv()};
const pesanan=async()=>{kotak.textContent='Memuat...';try{if(!FB.cloud)throw new Error('Masuk ke Firebase dulu');const z=await FB.db.collection('pesanan').orderBy('w','desc').limit(30).get();kotak.textContent=z.docs.length?'':'Belum ada pesanan.';
  z.docs.forEach(d=>{const v=d.data(),c=document.createElement('div');c.className='card';const n=document.createElement('p');n.textContent=String(v.d).split('\n')[0].split(': ').slice(1).join(': ')+' · '+new Date(v.w).toLocaleDateString('id-ID');c.append(n,tombol('Masukkan ke form',()=>isiForm(d.id,v)),tombol('Hapus',()=>{if(confirm('Hapus pesanan ini?'))d.ref.delete().then(pesanan)}));kotak.appendChild(c)})}
 catch(e){kotak.textContent='Gagal memuat: '+(e.code||e.message)}};
$('list').before(tombol('Pesanan masuk',pesanan),tombol('Salin link formulir pembeli',()=>salin(new URL('formulir.html',location.href).href)),kotak);
// Draf otomatis
let kunci='',tunda;
const baca=()=>{try{return JSON.parse(localStorage.getItem(kunci))}catch(e){return null}};
const catat=()=>{clearTimeout(tunda);tunda=setTimeout(()=>{if(!$('vForm').classList.contains('hide'))try{localStorage.setItem(kunci,JSON.stringify(readForm()))}catch(e){}},600)};
$('vForm').addEventListener('input',catat);$('vForm').addEventListener('change',catat);
const bukaAsli=open_;
open_=i=>{clearTimeout(tunda);kunci='draf:'+(i>=0?D[i].slug:'baru');const d=baca();
 if(!d||!d.nama||!confirm('Ada isian "'+d.nama+'" yang belum disimpan. Lanjutkan?')){localStorage.removeItem(kunci);return bukaAsli(i)}
 if(i>=0){const a=D[i];D[i]={...a,...d};try{bukaAsli(i)}finally{D[i]=a}}
 else{D.unshift(d);try{bukaAsli(0)}finally{D.shift()}edit=-1;$('fTitle').textContent='Undangan baru'}};
// Daftar periksa sebelum simpan
const simpanAsli=$('save').onclick;
$('save').onclick=e=>{const o=readForm(),kurang=[['cover','Foto sampul'],['tanggal','Tanggal'],['tempat','Nama tempat'],['peta','Link Google Maps']].filter(([k])=>!o[k]).map(x=>x[1]);
 if(kurang.length&&!confirm('Belum diisi:\n- '+kurang.join('\n- ')+'\n\nTetap simpan?'))return;
 simpanAsli.call($('save'),e);if(!$('vDone').classList.contains('hide')){clearTimeout(tunda);localStorage.removeItem(kunci)}};
// Paket gaya sekali klik
const PAKET={'Polos':['Tidak ada','Tidak ada'],'Elegan emas':['Garis berlian','Garis emas'],'Alam':['Sulur daun','Sulur'],'Mewah':['Tirai rumbai','Untaian permata']};
const paket=document.createElement('div');paket.style.marginBottom='12px';paket.append('Paket gaya (sekali klik): ',...Object.entries(PAKET).map(([n,[p,g]])=>tombol(n,()=>{[['pembatas',p],['garis_samping',g]].forEach(([k,v])=>{const e=$('f_'+k);if(e){e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}))}});catat();toast('Paket '+n+' dipasang')})));
const pasang=()=>{const e=$('f_pembatas');if(e&&!e.parentElement.contains(paket))e.parentElement.prepend(paket)};
new MutationObserver(pasang).observe($('fields'),{childList:true,subtree:true});
// Link demo tema dengan data contoh
$('save').parentElement.append(tombol('Salin link demo tema ini',()=>{const o={...dflt('islam'),tema:theme,gaya:TH[theme].gaya||null,jenis:'Pernikahan',nama:'Budi & Sinta',m1:'Budi Santoso',m2:'Sinta Lestari',tanggal:new Date(Date.now()+60*864e5).toISOString().slice(0,10),mulai:'09:00',selesai:'12:00',tempat:'Gedung Serbaguna',alamat:'Jl. Melati No. 1',mundur:true};
 salin(new URL((S.page||'index-tamu.html')+'?d='+b64(JSON.stringify(toInv(o))),location.href).href)}));
})();
