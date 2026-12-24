// Tahap 1: alur 4 langkah, on/off fitur, daftar bank
(()=>{
const FT=[['ig','Instagram mempelai',['ig1','ig2']],['tt','TikTok mempelai',['tt1','tt2']],['acara2','Resepsi dan acara lain',['acara2','foto_resepsi']],['galeri','Galeri foto',['galeri']],['galtamu','Galeri tamu',['ftamu_jam','ftamu_hari'],'galtamu'],['rundown','Rundown acara',['rundown']],['live','Link siaran langsung',['live']],['video_on','Video di latar sampul',['video','video_full'],'video_on'],['video_isi_on','Video di isi undangan',['video_isi_judul','video_isi','video_isi_auto'],'video_isi_on'],['cerita_on','Kisah cinta',['cerita'],'cerita_on'],['kado','Kirim kado',['kado_nama','kado_alamat','kado_hp']],['amplop','Amplop digital',['rekening','qris']],['eksklusif','Eksklusif (dress code, tugas teman, acara khusus)',[]]];
const st=document.createElement('style');
st.textContent='.off{display:none!important}.lk{display:flex;gap:6px;margin:12px 0}.lk button{flex:1;padding:8px 4px;font-size:.82rem;background:var(--card);color:var(--ink);border-color:var(--line)}.lk button[aria-pressed=true],.pil button[aria-pressed=true]{background:var(--pri);color:var(--on);border-color:var(--pri)}.pil{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.pil button{background:var(--card);color:var(--ink);border-color:var(--line)}.sw{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)}.sw input{width:22px;height:22px;flex:none}';
document.head.appendChild(st);
const el=(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
const form=$('vForm'),h2=form.querySelector(':scope>h2'),mut=h2.nextElementSibling;
h2.textContent='Pilih tema';
const bar=el('<div class="lk">'+['Tema','Acara','Fitur','Isi data'].map((t,i)=>'<button type="button" data-l="'+i+'">'+(i+1)+'. '+t+'</button>').join('')+'</div>');
const kat=el('<div class="pil"></div>'),acr=el('<div><h2>Jenis acara</h2><div class="pil"></div></div>'),fit=el('<div><h2>Fitur yang ditampilkan</h2></div>'),next=el('<div class="row" style="margin-top:24px"><button type="button">Lanjut</button></div>');
h2.before(bar);mut.after(kat);$('fields').before(acr,fit);$('save').parentElement.before(next);
let step=0,grup='',F_={};
const isi=(x,k)=>!!String(x[k]||'').trim();
const tebak=x=>Object.fromEntries(FT.map(([k,,f,c])=>[k,c?!!x[c]:f.some(n=>isi(x,n))]));
const geser=(k,on)=>{let e=document.querySelector('label[for="f_'+k+'"]');while(e){e.classList.toggle('off',!on);e=e.nextElementSibling;if(e&&e.matches('label[for^="f_"]'))break}};
function terapkan(){
 FT.forEach(([k,,f,c])=>{if(c){const e=$('f_'+c);if(e&&e.checked!==F_[k]){e.checked=F_[k];e.dispatchEvent(new Event('change',{bubbles:true}))}}});
 atur();
 FT.forEach(([k,,f,c])=>{f.forEach(n=>geser(n,F_[k]));if(c)geser(c,false)});
 ['dress_on','dress','dress_foto'].forEach(n=>geser(n,false));
 const j=$('f_jenis');geser('jenis',false);
 if(j&&j.value!=='Pernikahan')['m2','ortu2','ig2','tt2','foto2'].forEach(n=>geser(n,false));
 else['m2','ortu2','foto2'].forEach(n=>geser(n,true));
}
let kelola=false;
// Kategori: Silver, Gold, Diamond + tambahan sendiri. Pindahan disimpan di S.kat
const katData=()=>{let d={};try{d=JSON.parse(S.kat)||{}}catch(e){}return{tambah:d.tambah||[],peta:d.peta||{}}};
const semuaKat=()=>['Silver','Gold','Diamond',...katData().tambah];
const gol=k=>{const d=katData();if(semuaKat().includes(d.peta[k]))return d.peta[k];
 const t=TH[k],s=t.g||((String(t.n0||t.n||'').match(/\(([^)]+)\)\s*$/)||[])[1]||'');
 return /VIP|Platinum|Sultan|Eksklusif|Luxury/.test(s)?'Diamond':/Premium|Adat|Vintage/.test(s)?'Gold':'Silver'};
SK.push('kat');
async function simpanKat(d){S.kat=JSON.stringify(d);saringTema();try{localStorage.setItem('setting-demo',JSON.stringify(S))}catch(e){}if(FB.cloud)try{await setRef().set({kat:S.kat},{merge:true})}catch(e){toast('Gagal simpan kategori: '+(e.code||e.message))}}
const tombolKelola=el('<div class="row" style="margin-top:14px"><button type="button" class="ghost">Kelola tema</button></div>');
form.appendChild(tombolKelola);
function saringTema(){const G=semuaKat(),keys=Object.keys(TH),d=katData();
 if(!G.includes(grup))grup='';
 const tb=(a,t)=>'<button type="button" '+a+'>'+t+'</button>';
 let h;
 if(!grup)h=G.map(g=>tb('data-g="'+esc(g)+'" style="flex:1 1 100%;padding:18px"',esc(g)+'<br><small>'+keys.filter(k=>gol(k)===g).length+' tema</small>')).join('')+tb('data-baru','+ Tambah kategori');
 else{h=tb('data-g=""','Kembali ke kategori')+'<h3 style="width:100%">Tema '+esc(grup)+'</h3>';
  if(TH[theme]&&gol(theme)===grup)h+='<label style="width:100%;margin:0">Pindahkan "'+esc(TH[theme].nm||TH[theme].n)+'" ke<select data-pindah>'+G.map(g=>'<option'+(g===grup?' selected':'')+'>'+esc(g)+'</option>').join('')+'</select></label>';
  if(d.tambah.includes(grup)&&!keys.some(k=>gol(k)===grup))h+='<p class="mut" style="width:100%">Belum ada tema. Pilih tema di kategori lain, lalu pindahkan ke sini.</p>'+tb('data-hapus','Hapus kategori ini')}
 kat.innerHTML=h;
 const sembunyi=!kelola&&(step!==0||!grup);[$('themes'),$('pv')].forEach(e=>e.classList.toggle('off',sembunyi));
 next.classList.toggle('off',step===3||(step===0&&!grup));
 $('themes').querySelectorAll('.tg0').forEach(e=>e.classList.add('off'));
 $('themes').querySelectorAll('[data-t]').forEach(c=>{c.classList.toggle('off',!kelola&&gol(c.dataset.t)!==grup);
  c.childNodes.forEach(n=>{if(n.nodeType===3)n.textContent=n.textContent.replace(/\s*\((Platinum|Eksklusif|Luxury|Spek Sultan)\)/,'')})});
 // Kategori/favorit lama milik editor tema disembunyikan agar tidak dobel
 form.querySelectorAll(':scope>.row button').forEach(x=>{if(x.textContent==='+ Kategori')x.parentElement.style.display='none';if(x.textContent==='☆ Favorit')x.style.display='none'})}
new MutationObserver(saringTema).observe($('themes'),{childList:true});
// Tiap langkah hanya menampilkan bagiannya sendiri; alat edit tema disembunyikan di balik "Kelola tema"
function tampil(){const n=step,top=form.querySelector(':scope>.top'),simpanBaris=$('save').parentElement;
 [...form.children].forEach(e=>{let on;
  if(e===top||e===bar)on=true;
  else if(e===next)on=n<3;
  else if(e===acr)on=n===1;
  else if(e===fit)on=n===2;
  else if(e===kat)on=n===0&&!kelola;
  else if([h2,mut,$('themes'),$('pv'),tombolKelola].includes(e))on=n===0;
  else if(e===$('fields')||e===simpanBaris||e===$('err')||e.querySelector('#dpT')||e.textContent==='Tempel data pembeli')on=n===3;
  else on=n===0&&kelola;
  e.classList.toggle('off',!on)});
 tombolKelola.firstElementChild.textContent=kelola?'Selesai kelola tema':'Kelola tema';
 saringTema()}
function pergi(n){step=n;kelola=false;tampil();
 bar.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 if(n===1){const s=$('f_jenis');acr.lastElementChild.innerHTML=[...s.options].map(o=>'<button type="button" data-j="'+o.value+'" aria-pressed="'+(o.value===s.value)+'">'+o.value+'</button>').join('')}
 if(n===2){fit.querySelectorAll('.sw').forEach(e=>e.remove());FT.forEach(([k,l])=>fit.append(el('<label class="sw">'+l+'<input type="checkbox" data-f="'+k+'"'+(F_[k]?' checked':'')+'></label>')))}
 if(n===3)terapkan();
 scrollTo(0,0)}
// Kembali ke filter "Semua" milik editor tema agar daftar tidak kosong
const semua=()=>{const b=[...form.querySelectorAll(':scope>.row button')].find(x=>x.textContent==='Semua');if(b)b.click()};
tombolKelola.onclick=()=>{kelola=!kelola;if(!kelola)semua();tampil()};
bar.onclick=e=>{const b=e.target.closest('[data-l]');if(b)pergi(+b.dataset.l)};
next.onclick=()=>pergi(step+1);
kat.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=katData();
 if(b.dataset.g!==undefined){grup=b.dataset.g;saringTema()}
 else if('baru' in b.dataset){const n=(prompt('Nama kategori baru')||'').trim().slice(0,25);if(!n)return;if(semuaKat().some(x=>x.toLowerCase()===n.toLowerCase()))return toast('Kategori sudah ada');d.tambah.push(n);simpanKat(d);toast('Kategori ditambahkan')}
 else if('hapus' in b.dataset){d.tambah=d.tambah.filter(x=>x!==grup);grup='';simpanKat(d)}};
kat.onchange=e=>{if(!e.target.matches('[data-pindah]'))return;const d=katData(),g=e.target.value;d.peta[theme]=g;grup=g;simpanKat(d);toast('Tema dipindahkan ke '+g)};
acr.onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;const s=$('f_jenis');s.value=b.dataset.j;s.dispatchEvent(new Event('change',{bubbles:true}));pv();pergi(1)};
fit.onchange=e=>{const k=e.target.dataset.f;if(k)F_[k]=e.target.checked};
$('fields').addEventListener('change',()=>{if(step===3)terapkan()});
const bukaAsli=window.open_;
window.open_=i=>{grup='';bukaAsli(i);semua();F_=i<0?tebak({}):{...tebak(cur),...cur.fitur};pergi(i<0?0:3)};
const bacaAsli=window.readForm;
window.readForm=()=>({...bacaAsli(),fitur:{...F_}});
// Data dari "Tempel data pembeli" otomatis menyalakan fiturnya
document.addEventListener('click',e=>{if(e.target.id==='dpI')setTimeout(()=>{const b=tebak(bacaAsli());Object.keys(b).forEach(k=>{if(b[k])F_[k]=true});terapkan()},0)},true);

// Cloudinary mengecilkan logo otomatis supaya ringan
const ringan=(u,w)=>u&&!/f_auto/.test(u)?u.replace('/image/upload/','/image/upload/f_auto,q_auto,c_limit,w_'+w+'/'):u||'';
// Logo dan keterangan eksklusif
SK.push('eksLogo','eksKet');
const ek=el('<div class="card"><h3>Undangan eksklusif</h3><label>Logo eksklusif (tampil di pojok)<input id="ekU" placeholder="https://res.cloudinary.com/..."><input id="ekL" type="file" accept="image/*"></label><p class="mut" id="ekI"></p><label>Keterangan saat diminta PIN<textarea id="ekK" placeholder="Ini undangan eksklusif untuk teman dekat dan tamu yang dihormati pengundang."></textarea></label><button type="button" class="sm" id="ekS" style="margin-top:8px">Simpan eksklusif</button></div>');
$('sf').after(ek);
const isiEk=()=>{$('ekK').value=S.eksKet||'';$('ekU').value=S.eksLogo||'';$('ekI').innerHTML=S.eksLogo?'Logo sudah terpasang.<br><img src="'+esc(S.eksLogo)+'" alt="Logo" style="max-height:72px;max-width:100%">':'Belum ada logo.'};
$('tabs').addEventListener('click',isiEk);isiEk();
$('ekL').onchange=()=>uploadLogo($('ekL'),$('ekU'),200);
$('ekS').onclick=async()=>{const f=$('ekL').files[0],u=$('ekU').value.trim();if(u&&!u.startsWith('https://res.cloudinary.com/'))return toast('Link logo harus dari Cloudinary');if(!f)S.eksLogo=u;if(f){const c=cld();if(!c.cn||!c.up)return toast('Isi dan simpan setting Cloudinary dulu');try{toast('Mengupload logo...');S.eksLogo=await upOne(f,c)}catch(e){return toast('Gagal upload: '+e.message)}}
 S.eksLogo=ringan(S.eksLogo,200);S.eksKet=$('ekK').value.trim();try{localStorage.setItem('setting-demo',JSON.stringify(S))}catch(e){}
 if(FB.cloud)try{const v={eksLogo:S.eksLogo||'',eksKet:S.eksKet};await setRef().set(v,{merge:true});await FB.db.collection('situs').doc('eksklusif').set(v)}catch(e){return toast('Gagal simpan: '+(e.code||e.message))}
 $('ekL').value='';isiEk();toast('Tersimpan')};

// Daftar bank
// Begitu file dipilih: upload ke Cloudinary, link terisi sendiri
async function uploadLogo(input,target,w){const f=input.files[0];if(!f)return;const c=cld();
 if(!c.cn||!c.up){input.value='';return toast('Isi dan simpan setting Cloudinary dulu')}
 try{target.value='';target.placeholder='Mengupload...';input.disabled=true;target.value=ringan(await upOne(f,c),w);toast('Logo terupload, tekan tombol simpan')}
 catch(e){toast('Gagal upload: '+e.message)}
 target.placeholder='https://res.cloudinary.com/...';input.value='';input.disabled=false}
const AWAL=['BCA','Mandiri','BNI','BRI','BSI','DANA','OVO','GoPay'].map(n=>({n,logo:''}));
const bank=()=>{try{const L=JSON.parse(S.bank);if(Array.isArray(L))return L}catch(e){}return AWAL};
SK.push('bank');
const kartu=el('<div class="card"><h3>Daftar bank</h3><div></div><label>Nama bank / e-wallet<input id="bkN"></label><label>Logo (kosongkan jika logo otomatis)<input id="bkU" placeholder="https://res.cloudinary.com/..."><input id="bkL" type="file" accept="image/*"></label><button type="button" class="sm" id="bkT" style="margin-top:8px">Tambah bank</button></div>');
$('sf').after(kartu);
const daftar=kartu.children[1];
function gambar(){if(!bank().length){daftar.innerHTML='<p class="mut">Belum ada bank.</p>';return}daftar.innerHTML=bank().map((b,i)=>'<div class="gr"><span>'+(b.logo?'<img src="'+esc(b.logo)+'" alt="" style="height:20px;vertical-align:middle;margin-right:8px">':'')+esc(b.n)+'</span><button type="button" class="sm ghost" data-x="'+i+'">Hapus</button></div>').join('')}
async function simpan(L){S.bank=JSON.stringify(L);gambar();try{localStorage.setItem('setting-demo',JSON.stringify(S))}catch(e){}if(FB.cloud)try{await setRef().set({bank:S.bank},{merge:true});toast('Daftar bank tersimpan')}catch(e){toast('Gagal simpan bank: '+(e.code||e.message))}}
daftar.onclick=e=>{const b=e.target.closest('[data-x]');if(b&&confirm('Hapus bank ini dari daftar?'))simpan(bank().filter((_,i)=>i!==+b.dataset.x))};
$('bkL').onchange=()=>uploadLogo($('bkL'),$('bkU'),240);
$('bkT').onclick=async()=>{const n=$('bkN').value.replace(/\|/g,'/').trim(),f=$('bkL').files[0];if(!n)return toast('Isi nama bank dulu');let logo=$('bkU').value.trim();if(logo&&!logo.startsWith('https://res.cloudinary.com/'))return toast('Link logo harus dari Cloudinary');
 if(f){const c=cld();if(!c.cn||!c.up)return toast('Isi dan simpan setting Cloudinary dulu');try{toast('Mengupload logo...');logo=await upOne(f,c)}catch(e){return toast('Gagal upload: '+e.message)}}
 await simpan([...bank().filter(b=>b.n.toLowerCase()!==n.toLowerCase()),{n,logo:ringan(logo,240)}]);$('bkN').value=$('bkU').value=$('bkL').value=''};
$('tabs').addEventListener('click',gambar);gambar();
function pasang(){$('fields').querySelectorAll('.kol:not([data-bank])').forEach(r=>{
 if(!r.textContent.includes('Upload logo'))return;r.dataset.bank=1;
 const I=r.querySelectorAll('input:not([type=file])'),nama=I[0],logo=I[3],L=bank();
 const ada=L.findIndex(b=>b.n.toLowerCase()===nama.value.toLowerCase()&&(!logo.value||logo.value===b.logo));
 const w=el('<label>Pilih bank<select><option value="">Pilih...</option>'+L.map((b,i)=>'<option value="'+i+'">'+esc(b.n)+'</option>').join('')+'<option value="x">Bank lain (isi manual)</option></select></label>'),s=w.querySelector('select');
 r.prepend(w);s.value=ada>=0?ada:nama.value?'x':'';
 const atau=()=>[nama.closest('label'),logo.closest('label'),logo.closest('label').nextElementSibling].forEach(e=>e&&e.classList.toggle('off',s.value!=='x'));
 s.onchange=e=>{e.stopPropagation();const b=L[s.value];nama.value=b?b.n:'';logo.value=b?b.logo:'';atau();nama.dispatchEvent(new Event('input',{bubbles:true}))};
 atau()})}
new MutationObserver(pasang).observe($('fields'),{childList:true,subtree:true});
})();
