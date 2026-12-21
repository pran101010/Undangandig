// Atur posisi dan zoom foto sebelum diupload. Selain JPG/PNG/WEBP dilewatkan.
window.aturFoto=(file,rasio)=>new Promise((ok,batal)=>{
 if(!/^image\/(jpe?g|png|webp)$/.test(file.type))return ok(file);
 const img=new Image(),url=URL.createObjectURL(file);
 img.onerror=()=>{URL.revokeObjectURL(url);ok(file)};
 img.onload=()=>{
  const asli=img.width/img.height,d=document.createElement('div');
  d.style.cssText='position:fixed;inset:0;z-index:99999;background:#000e;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;color:#fff;font:15px system-ui';
  d.innerHTML='<div>Geser foto dengan jari, atur besar kecilnya</div><canvas style="touch-action:none;max-width:100%;border:2px solid #fff"></canvas><input type="range" min="1" max="4" step="0.01" value="1" style="width:260px" aria-label="Zoom"><select aria-label="Bentuk"></select><div></div>';
  const c=d.querySelector('canvas'),z=d.querySelector('input'),s=d.querySelector('select'),bar=d.lastChild;
  [['Sesuai tempatnya',rasio||asli],['Foto asli',asli],['Kotak 1:1',1],['Tegak 3:4',3/4],['Layar HP 9:16',9/16],['Lebar 4:3',4/3],['Preview WA 1.91:1',1.91]].forEach(([n,v])=>s.add(new Option(n,v)));
  let x=0,y=0,w,h,p=null;
  const gambar=()=>{const k=Math.max(w/img.width,h/img.height)*z.value,iw=img.width*k,ih=img.height*k;x=Math.min(0,Math.max(w-iw,x));y=Math.min(0,Math.max(h-ih,y));const g=c.getContext('2d');g.clearRect(0,0,w,h);g.drawImage(img,x,y,iw,ih)};
  const ukur=()=>{const r=+s.value,L=Math.min(innerWidth-40,520),T=innerHeight*.55;w=Math.round(Math.min(L,T*r));h=Math.round(w/r);c.width=w;c.height=h;z.value=1;const k=Math.max(w/img.width,h/img.height);x=(w-img.width*k)/2;y=(h-img.height*k)/2;gambar()};
  let lama=1;z.oninput=()=>{const f=z.value/lama;x=w/2-(w/2-x)*f;y=h/2-(h/2-y)*f;lama=z.value;gambar()};
  s.onchange=()=>{lama=1;ukur()};
  c.onpointerdown=e=>{p=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};
  c.onpointermove=e=>{if(!p)return;const f=w/c.clientWidth;x+=(e.clientX-p[0])*f;y+=(e.clientY-p[1])*f;p=[e.clientX,e.clientY];gambar()};
  c.onpointerup=c.onpointercancel=()=>p=null;
  const tutup=()=>{d.remove();URL.revokeObjectURL(url)};
  const tombol=(t,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.style.cssText='margin:4px;padding:10px 16px;border-radius:8px;border:0;background:#fff;color:#000';b.onclick=fn;bar.appendChild(b)};
  tombol('Batal',()=>{tutup();batal(new Error('Dibatalkan'))});
  tombol('Pakai foto ini',()=>{
   const k=Math.max(w/img.width,h/img.height)*z.value,sw=w/k,sh=h/k,m=Math.min(1,1600/Math.max(sw,sh)),o=document.createElement('canvas');
   o.width=Math.round(sw*m);o.height=Math.round(sh*m);o.getContext('2d').drawImage(img,-x/k,-y/k,sw,sh,0,0,o.width,o.height);
   const t=file.type==='image/jpeg'?'image/jpeg':'image/png';
   o.toBlob(b=>{tutup();ok(new File([b],t==='image/png'?'foto.png':'foto.jpg',{type:t}))},t,.9)});
  document.body.appendChild(d);ukur()};
 img.src=url});
