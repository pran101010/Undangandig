// Link eksklusif: PIN saat "Buka undangan" dan logo eksklusif di pojok
(()=>{
const Q=new URLSearchParams(window.QS||location.search),U=Q.get('u')||'',N=(Q.get('to')||'').trim();
const buat=(t,css,p=document.body,x='')=>{const e=document.createElement(t);e.style.cssText=css;e.textContent=x;p.appendChild(e);return e};
const data=()=>typeof D==='undefined'?{}:D;
const emas='font:700 15px system-ui,sans-serif;padding:12px;border-radius:10px;border:1px solid #e3c27a;width:100%;box-sizing:border-box;margin-top:10px;';
let lolos=false,bingkai;
const logo=buat('button','position:fixed;top:calc(12px + env(safe-area-inset-top,0px));left:12px;z-index:100000;border:0;background:none;padding:0;cursor:pointer');
logo.setAttribute('aria-label','Menu eksklusif');
const gambar=()=>{logo.textContent='';const u=data().eksLogo;if(/^https:\/\//.test(u||'')){const i=buat('img','display:block;max-width:72px;max-height:72px',logo);i.src=u;i.alt='Eksklusif'}else buat('span','display:block;padding:8px 14px;border-radius:99px;background:#14211d;color:#e3c27a;border:1px solid #e3c27a;font:700 13px system-ui',logo,'★ Eksklusif')};
gambar();[800,2000,4000].forEach(t=>setTimeout(gambar,t));
function mintaPin(){
 const l=buat('div','position:fixed;inset:0;z-index:100001;background:#000c;display:flex;align-items:center;justify-content:center;padding:20px'),
  k=buat('div','max-width:360px;width:100%;background:#14211d;color:#f3ead7;border-radius:16px;padding:22px;text-align:center;font:15px/1.5 system-ui,sans-serif',l);
 buat('p','margin:0;white-space:pre-line',k,data().eksKet||'Ini undangan eksklusif untuk teman dekat dan tamu yang dihormati pengundang. Masukkan PIN Anda.');
 const pin=buat('input',emas+'text-align:center;text-transform:uppercase',k);pin.placeholder='PIN 6 karakter';pin.maxLength=6;
 const ok=buat('button',emas+'background:#e3c27a;color:#14211d',k,'Masuk'),info=buat('p','margin:8px 0 0',k);
 buat('button',emas+'background:none;color:#e3c27a',k,'Batal').onclick=()=>l.remove();
 ok.onclick=async()=>{if(lolos){l.remove();document.getElementById('open').click();return}
  const p=pin.value.trim().toUpperCase();ok.disabled=true;info.textContent='Memeriksa...';
  try{const h=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(U+'|'+N.toLowerCase()+'|'+p))),id=[...h].map(b=>b.toString(16).padStart(2,'0')).join('');
   if((await FB.db.collection('undangan').doc(U).collection('eks').doc(id).get()).exists){lolos=true;try{sessionStorage.setItem('eksPin',p)}catch(e){}pin.style.display='none';ok.textContent='Buka undangan';info.textContent='PIN benar.'}
   else info.textContent='PIN salah.'}
  catch(e){info.textContent='Gagal tersambung. Coba lagi.'}ok.disabled=false}}
document.addEventListener('click',e=>{if(!lolos&&e.target.closest&&e.target.closest('#open')){e.stopPropagation();e.preventDefault();mintaPin()}},true);
logo.onclick=()=>{if(!lolos)return mintaPin();
 if(bingkai){bingkai.remove();bingkai=null;return}
 bingkai=buat('div','position:fixed;inset:0;z-index:99999;background:#14211d;display:flex;flex-direction:column');
 buat('button',emas+'width:auto;align-self:flex-end;margin:10px;background:none;color:#e3c27a',bingkai,'Kembali ke undangan').onclick=()=>logo.onclick();
 const f=buat('iframe','flex:1;border:0;width:100%',bingkai);f.title='Menu eksklusif';f.src='/eksklusif.html?'+new URLSearchParams({u:U,to:N})};
})();
