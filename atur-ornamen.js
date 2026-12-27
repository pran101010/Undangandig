// Editor posisi ornamen bebas: geser dengan jari, atur ukuran. Disimpan sebagai JSON di isian orn_bebas.
document.addEventListener('click',e=>{const F=e.target.closest&&e.target.closest('#f_orn_bebas');if(!F)return;F.blur();
 let L=[];try{L=JSON.parse(F.value)||[]}catch(x){}
 const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99998;background:#111;font:14px system-ui;color:#fff;text-align:center';
 d.innerHTML='<iframe title="Pratinjau undangan" style="display:block;width:100%;max-width:430px;height:100%;margin:auto;border:0;background:#000"></iframe><div data-panel style="position:absolute;left:0;right:0;bottom:0;max-height:45%;overflow:auto;padding:6px;background:rgba(17,17,17,.92)">Gerak <select></select> Ukuran <input type="range" min="5" max="100" value="30" style="width:35%;vertical-align:middle"><br>Putar <input type="range" data-putar min="-180" max="180" value="0" style="width:60%;vertical-align:middle"> <span>0°</span><div></div></div><input type="file" accept="image/*,video/*" hidden>';
 const fr=d.querySelector('iframe'),U=d.querySelector('input[type=range]'),I=d.querySelector('input[type=file]'),R=d.querySelector('[data-putar]'),RT=R.nextElementSibling,bar=RT.nextElementSibling,E=d.querySelector('select');[['','Diam'],['layang','Melayang'],['goyang','Goyang'],['putar','Berputar'],['denyut','Berdenyut'],['kelip','Berkelip']].forEach(([v,n])=>E.add(new Option(n,v)));let W=null,pilih=null,waktu=0;
 const panel=d.querySelector('[data-panel]'),sh=document.createElement('button');sh.type='button';sh.textContent='Sembunyikan tombol';sh.style.cssText='position:absolute;left:8px;top:8px;z-index:2;padding:8px 10px;border-radius:8px;border:0;background:#fd5;color:#000';sh.onclick=()=>{const s=panel.style.display!=='none';panel.style.display=s?'none':'';sh.textContent=s?'Tampilkan tombol':'Sembunyikan tombol'};d.append(sh);
 const vid=u=>/\/video\/upload\/|\.(mp4|webm|mov)(\?|$)/i.test(u),G={sampul:'#cover',mempelai:'#mp',acara:'#acr',galeri:'#gl',rsvp:'#rn',amplop:'#ah',penutup:'#penutup'};
 const induk=o=>{const D=W.document;if(o.s==='layar')return D.body;if(o.s==='sampul')return D.querySelector('#cover');if(o.s.startsWith('id:')){const n=D.getElementById(o.s.slice(3));return n&&n.closest('.sec')}if(o.s.startsWith('sec:'))return D.querySelectorAll('.sec:not(#hdh)')[+o.s.slice(4)];const e=D.querySelector(G[o.s]);return e&&e.closest('.sec')};
 const tampak=e=>{if(!e)return false;const r=e.getBoundingClientRect(),c=W.getComputedStyle(e);return r.height>0&&c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>0};
 // Tentukan bagian undangan di bawah titik (cx,cy), lalu simpan posisi relatif terhadap bagian itu
 const taruh=(o,cx,cy,layar)=>{const D=W.document,kena=e=>{if(!tampak(e))return false;const r=e.getBoundingClientRect();return cy>=r.top&&cy<=r.bottom&&r.right>0&&r.left<W.innerWidth};
  let p=null;if(!layar){const c=D.querySelector('#cover');if(kena(c)){o.s='sampul';p=c}else{const a=[...D.querySelectorAll('.sec:not(#hdh)')],i=a.findIndex(kena);if(i>=0){p=a[i];const id=p.id||(p.querySelector('[id]')||{}).id;o.s=id?'id:'+id:'sec:'+i}}}
  if(!p)o.s='layar';const r=p?p.getBoundingClientRect():{left:0,top:0,width:W.innerWidth,height:W.innerHeight};
  o.x=Math.round((cx-r.left)/r.width*1000)/10;o.y=Math.round((cy-r.top)/r.height*1000)/10};
 const gaya=(m,o,p)=>{m.style.cssText='position:'+(p===W.document.body?'fixed':'absolute')+'!important;left:'+o.x+'%;top:'+o.y+'%;width:'+o.w+'%;max-width:none;height:auto;margin:0;translate:-50% -50%;rotate:'+(+o.r||0)+'deg;scale:'+(o.f?-1:1)+' 1;touch-action:none;pointer-events:auto;z-index:99999;outline:'+(o===pilih?'2px dashed #fd5':'0')};
 const gambar=()=>{if(!W)return;W.document.querySelectorAll('.obe').forEach(m=>m.remove());pasang()};
 const pasang=()=>{if(!W)return;const D=W.document;L.forEach((o,i)=>{const p=induk(o);if(!p||p.querySelector(':scope>.obe[data-i="'+i+'"]'))return;
  const v=vid(o.u),m=D.createElement(v?'video':'img');m.className='obe'+(o.e?' gr-'+o.e:'');m.dataset.i=i;if(v){m.muted=m.loop=m.autoplay=m.playsInline=true;m.setAttribute('playsinline','')}m.src=o.u;m.draggable=false;
  if(p!==D.body&&W.getComputedStyle(p).position==='static')p.style.position='relative';gaya(m,o,p);if(v)m.play().catch(()=>{});
  m.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();pilih=o;U.value=o.w;R.value=o.r||0;RT.textContent=(o.r||0)+'°';E.value=o.e||'';const r=m.getBoundingClientRect(),dx=r.left+r.width/2-ev.clientX,dy=r.top+r.height/2-ev.clientY;let cx=null,cy;
   D.body.append(m);m.style.position='fixed';m.style.setProperty('position','fixed','important');m.style.width=m.offsetWidth+'px';m.style.left=(r.left+r.width/2)+'px';m.style.top=(r.top+r.height/2)+'px';m.style.outline='2px dashed #fd5';m.setPointerCapture(ev.pointerId);
   m.onpointermove=q=>{cx=q.clientX+dx;cy=q.clientY+dy;m.style.left=cx+'px';m.style.top=cy+'px'};
   m.onpointerup=m.onpointercancel=()=>{m.onpointermove=null;if(cx!==null)taruh(o,cx,cy,o.s==='layar');gambar()}};
  p.append(m)})};
 E.onchange=()=>{if(pilih){pilih.e=E.value;gambar()}};
 R.oninput=()=>{RT.textContent=R.value+'°';if(pilih){pilih.r=+R.value;gambar()}};
 U.oninput=()=>{if(pilih){pilih.w=+U.value;gambar()}};
 const tambah=u=>{if(!/^https:\/\/res\.cloudinary\.com\//.test(u))return toast('Pakai link Cloudinary');if(!W)return toast('Pratinjau belum siap');if(L.length>=12)return toast('Maksimal 12 ornamen');pilih={u,w:+U.value||30,e:E.value};taruh(pilih,W.innerWidth/2,W.innerHeight/2);L.push(pilih);gambar()};
 I.onchange=async()=>{const f=I.files[0];if(!f)return;try{toast('Mengupload...');tambah(await upOne(f,cld()))}catch(x){toast('Gagal: '+x.message)}I.value=''};
 const tutup=()=>{clearInterval(waktu);window.ORN_EDIT=null;d.remove()};
 const tombol=(t,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.style.cssText='margin:3px;padding:9px 12px;border-radius:8px;border:0;background:#fff;color:#000';b.onclick=fn;bar.append(b)};
 tombol('+ Tambah ornamen',()=>I.click());
 tombol('Tempel link',()=>{const u=prompt('Link Cloudinary');if(u)tambah(u.trim())});
 tombol('Ikut layar / ikut bagian',()=>{if(!pilih||!W)return toast('Pilih ornamen dulu');const m=[...W.document.querySelectorAll('.obe')].find(e=>L[e.dataset.i]===pilih);if(!m)return;const r=m.getBoundingClientRect();taruh(pilih,r.left+r.width/2,r.top+r.height/2,pilih.s!=='layar');toast(pilih.s==='layar'?'Selalu tampil di layar':'Menempel di bagian ini');gambar()});
 tombol('Salin link',()=>{if(!pilih)return toast('Ketuk ornamennya dulu');const u=pilih.u;navigator.clipboard.writeText(u).then(()=>toast('Link tersalin'),()=>prompt('Salin link ini',u))});
 tombol('Gandakan',()=>{if(!pilih||!W)return toast('Ketuk ornamennya dulu');if(L.length>=12)return toast('Maksimal 12 ornamen');const m=[...W.document.querySelectorAll('.obe')].find(e=>L[e.dataset.i]===pilih);if(!m)return;const r=m.getBoundingClientRect();pilih={...pilih};taruh(pilih,Math.min(W.innerWidth-20,r.left+r.width/2+40),r.top+r.height/2+40,pilih.s==='layar');L.push(pilih);gambar()});
 tombol('Balik kiri ↔ kanan',()=>{if(!pilih)return toast('Ketuk ornamennya dulu');pilih.f=pilih.f?0:1;gambar()});
 tombol('Cermin ke seberang',()=>{if(!pilih||!W)return toast('Ketuk ornamennya dulu');if(L.length>=12)return toast('Maksimal 12 ornamen');const m=[...W.document.querySelectorAll('.obe')].find(e=>L[e.dataset.i]===pilih);if(!m)return;const r=m.getBoundingClientRect();pilih={...pilih,f:pilih.f?0:1,r:-(+pilih.r||0)};taruh(pilih,W.document.documentElement.clientWidth-(r.left+r.width/2),r.top+r.height/2,pilih.s==='layar');L.push(pilih);R.value=pilih.r;RT.textContent=pilih.r+'°';gambar()});
 tombol('Hapus',()=>{L=L.filter(o=>o!==pilih);pilih=null;gambar()});
 tombol('Batal',tutup);
 tombol('Selesai',()=>{F.value=L.length?JSON.stringify(L):'';tutup()});
 window.ORN_EDIT={siap:w=>{W=w;clearInterval(waktu);waktu=setInterval(pasang,600);pasang()}};
 document.body.append(d);
 try{const x=readForm();x.orn_bebas='';fr.src='index-tamu.html?d='+b64(JSON.stringify(toInv(x)))}catch(err){tutup();toast('Lengkapi data undangan dulu: '+err.message)}});

// Menu ornamen ringkas: pengaturan lama disembunyikan sampai "lanjutan" dicentang
(()=>{const LAMA='j1 hias_pos hias lux_orn lux_orn_vid hias_gerak hias_cepat hias_ukuran hias_sudut j2 hias_samping hias_tinggi garis_mode garis_bentuk kotak_transparan pembatas_tinggi'.split(' ');
 // Bentuk kotak ditentukan tema: pilihan per kotak tidak ditampilkan lagi (nilai lama tetap tersimpan)
 const BENTUK='j4 kb_semua kb_mempelai kb_kisah kb_akad kb_resepsi kb_rundown kb_dress kb_rsvp kb_amplop kb_kado kb_live kb_penutup'.split(' ');
 const sembunyikan=(k,ya)=>{let e=document.querySelector('label[for="f_'+k+'"]');while(e){e.classList.toggle('ringkas-sembunyi',ya);e=e.nextElementSibling;if(e&&(e.matches('label[for^="f_"]')||e.querySelector('#f_orn_lanjut')||e.matches('.sec,.row:last-child,.tema-bentuk')))break}};
 const atur=()=>{const c=document.getElementById('f_orn_lanjut');if(!c)return;LAMA.forEach(k=>sembunyikan(k,!c.checked));BENTUK.forEach(k=>sembunyikan(k,true))};
 document.addEventListener('change',e=>{if(e.target.id==='f_orn_lanjut')atur()});let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(atur,100)}).observe(document.documentElement,{childList:true,subtree:true})})();
