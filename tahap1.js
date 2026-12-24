// Tahap 1: alur 4 langkah, on/off fitur, daftar bank
(()=>{
const FT=[['ig','Instagram mempelai',['ig1','ig2']],['tt','TikTok mempelai',['tt1','tt2']],['acara2','Resepsi dan acara lain',['acara2','foto_resepsi']],['galeri','Galeri foto',['galeri']],['galtamu','Galeri tamu',['ftamu_jam','ftamu_hari'],'galtamu'],['rundown','Rundown acara',['rundown']],['live','Link siaran langsung',['live']],['video_on','Video di latar sampul',['video','video_full'],'video_on'],['video_isi_on','Video di isi undangan',['video_isi_judul','video_isi','video_isi_auto'],'video_isi_on'],['cerita_on','Kisah cinta',['cerita'],'cerita_on'],['kado','Kirim kado',['kado_nama','kado_alamat','kado_hp']],['amplop','Amplop digital',['rekening','qris']],['eksklusif','Eksklusif (menu pemilik menyusul di tahap 2)',[]]];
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
 const j=$('f_jenis');geser('jenis',false);
 if(j&&j.value!=='Pernikahan')['m2','ortu2','ig2','tt2','foto2'].forEach(n=>geser(n,false));
 else['m2','ortu2','foto2'].forEach(n=>geser(n,true));
}
const temaAsli=window.themes;
window.themes=()=>{temaAsli();const G=[...new Set(Object.values(TH).map(t=>t.g||'Tema sendiri'))];
 if(!G.includes(grup))grup=TH[theme].g||'Tema sendiri';
 kat.innerHTML=G.map(g=>'<button type="button" data-g="'+esc(g)+'" aria-pressed="'+(g===grup)+'">'+esc(g)+'</button>').join('');
 $('themes').querySelectorAll('.tg0').forEach(e=>e.remove());
 $('themes').querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('off',(TH[b.dataset.t].g||'Tema sendiri')!==grup))};
function pergi(n){step=n;
 [h2,mut,kat,$('themes'),$('tfoto'),$('pv')].forEach(e=>e.classList.toggle('off',n!==0));
 acr.classList.toggle('off',n!==1);fit.classList.toggle('off',n!==2);
 const tempel=$('fields').previousElementSibling;
 [$('fields'),$('save').parentElement].forEach(e=>e.classList.toggle('off',n!==3));
 [...form.children].forEach(e=>{if(e.querySelector('#dpT')||e.textContent==='Tempel data pembeli')e.classList.toggle('off',n!==3)});
 next.classList.toggle('off',n===3);
 bar.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 if(n===1){const s=$('f_jenis');acr.lastElementChild.innerHTML=[...s.options].map(o=>'<button type="button" data-j="'+o.value+'" aria-pressed="'+(o.value===s.value)+'">'+o.value+'</button>').join('')}
 if(n===2){fit.querySelectorAll('.sw').forEach(e=>e.remove());FT.forEach(([k,l])=>fit.append(el('<label class="sw">'+l+'<input type="checkbox" data-f="'+k+'"'+(F_[k]?' checked':'')+'></label>')))}
 if(n===3)terapkan();
 scrollTo(0,0)}
bar.onclick=e=>{const b=e.target.closest('[data-l]');if(b)pergi(+b.dataset.l)};
next.onclick=()=>pergi(step+1);
kat.onclick=e=>{const b=e.target.closest('[data-g]');if(b){grup=b.dataset.g;themes()}};
acr.onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;const s=$('f_jenis');s.value=b.dataset.j;s.dispatchEvent(new Event('change',{bubbles:true}));pv();pergi(1)};
fit.onchange=e=>{const k=e.target.dataset.f;if(k)F_[k]=e.target.checked};
$('fields').addEventListener('change',()=>{if(step===3)terapkan()});
const bukaAsli=window.open_;
window.open_=i=>{grup='';bukaAsli(i);F_=i<0?tebak({}):{...tebak(cur),...cur.fitur};pergi(i<0?0:3)};
const bacaAsli=window.readForm;
window.readForm=()=>({...bacaAsli(),fitur:{...F_}});
// Data dari "Tempel data pembeli" otomatis menyalakan fiturnya
document.addEventListener('click',e=>{if(e.target.id==='dpI')setTimeout(()=>{const b=tebak(bacaAsli());Object.keys(b).forEach(k=>{if(b[k])F_[k]=true});terapkan()},0)},true);

// Daftar bank
const AWAL=['BCA','Mandiri','BNI','BRI','BSI','DANA','OVO','GoPay'].map(n=>({n,logo:''}));
const bank=()=>{try{const L=JSON.parse(S.bank);if(Array.isArray(L))return L}catch(e){}return AWAL};
SK.push('bank');
const kartu=el('<div class="card"><h3>Daftar bank</h3><div></div><label>Nama bank / e-wallet<input id="bkN"></label><label>Logo (kosongkan jika logo otomatis)<input id="bkL" type="file" accept="image/*"></label><button type="button" class="sm" id="bkT" style="margin-top:8px">Tambah bank</button></div>');
$('sf').after(kartu);
const daftar=kartu.children[1];
function gambar(){daftar.innerHTML=bank().map((b,i)=>'<div class="gr"><span>'+(b.logo?'<img src="'+esc(b.logo)+'" alt="" style="height:20px;vertical-align:middle;margin-right:8px">':'')+esc(b.n)+'</span><button type="button" class="sm ghost" data-x="'+i+'">Hapus</button></div>').join('')}
async function simpan(L){S.bank=JSON.stringify(L);gambar();try{localStorage.setItem('setting-demo',JSON.stringify(S))}catch(e){}if(FB.cloud)try{await setRef().set({bank:S.bank},{merge:true});toast('Daftar bank tersimpan')}catch(e){toast('Gagal simpan bank: '+(e.code||e.message))}}
daftar.onclick=e=>{const b=e.target.closest('[data-x]');if(b&&confirm('Hapus bank ini dari daftar?'))simpan(bank().filter((_,i)=>i!==+b.dataset.x))};
$('bkT').onclick=async()=>{const n=$('bkN').value.replace(/\|/g,'/').trim(),f=$('bkL').files[0];if(!n)return toast('Isi nama bank dulu');let logo='';
 if(f){const c=cld();if(!c.cn||!c.up)return toast('Isi dan simpan setting Cloudinary dulu');try{toast('Mengupload logo...');logo=await upOne(f,c)}catch(e){return toast('Gagal upload: '+e.message)}}
 await simpan([...bank().filter(b=>b.n.toLowerCase()!==n.toLowerCase()),{n,logo}]);$('bkN').value=$('bkL').value=''};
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
